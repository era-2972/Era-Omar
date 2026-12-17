#!/usr/bin/env python3
"""shorts.py — ұзын «room» видеодан тік (9:16) Shorts жасау. Әр клип қайта салынады (кесіп алу емес).

  raskadrovka PLAN.json CLIPS.json            -> Раскадровка/<clips>_раскадровка.jpg (әр клиптен 3 кадр)
  render      PLAN.json CLIPS.json [--only N] -> Дайын/<аты>_dayN.mp4

CLIPS.json: {"name": "...", "clips": [{"day":1,"a":118.3,"b":153.3,"hook":"Your bedroom hits *2,000*","end":"▶ Full video on my channel"}]}
Алдымен PLAN бойынша mult.py render (немесе raskadrovka) жасалған болуы керек: data.json және mix.wav керек.
"""
import argparse, json, os, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
MULT = os.path.join(os.path.dirname(HERE), "mult")
FPS = 30


def load(plan, clips):
    P = json.load(open(plan, encoding="utf-8")); C = json.load(open(clips, encoding="utf-8"))
    wd = os.path.join(".matin", P["name"]); D = json.load(open(os.path.join(wd, "data.json")))
    for c in C["clips"]:  # "s": [бірінші, соңғы] сахна -> уақыт
        if "s" in c: c["a"] = round(D["scenes"][c["s"][0]]["t0"], 2); c["b"] = round(D["scenes"][c["s"][1]]["t1"], 2)
    return P, C, wd, D


def clip_data(D, c, wd):
    d = dict(D); d.update({"vert": True, "vw": 360, "vh": 640, "hook": c.get("hook", ""), "endText": c.get("end", ""),
                           "clip0": c["a"], "clip1": c["b"]})
    f = os.path.join(wd, f"short{c['day']}.json"); json.dump(d, open(f, "w"), ensure_ascii=False); return f


def node(*args, stdout=None):
    return subprocess.Popen(["node", os.path.join(MULT, "render.js"), *args], stdout=stdout)


def raskadrovka(plan, clips):
    P, C, wd, D = load(plan, clips)
    fd = os.path.join(wd, "sf"); os.makedirs(fd, exist_ok=True)
    shutil.rmtree(fd, ignore_errors=True); os.makedirs(fd)
    for c in C["clips"]:
        df = clip_data(D, c, wd); a, b = c["a"], c["b"]
        ts = [a + 1.2, a + (b - a) * 0.5, b - 1.0]
        sub = os.path.join(fd, f"d{c['day']}"); os.makedirs(sub, exist_ok=True)
        node(df, "frames", ",".join(f"{t:.2f}" for t in ts), sub).wait()
        for k in range(3): os.rename(os.path.join(sub, f"f{k:02d}.jpg"), os.path.join(fd, f"c{c['day']}_{k}.jpg"))
    rows = []
    for c in C["clips"]:
        row = os.path.join(fd, f"row{c['day']}.jpg")
        subprocess.run(["ffmpeg", "-v", "error", "-y"] + sum([["-i", os.path.join(fd, f"c{c['day']}_{k}.jpg")] for k in range(3)], []) +
                       ["-filter_complex", "[0]scale=300:533[a];[1]scale=300:533[b];[2]scale=300:533[c];[a][b][c]hstack=3,pad=iw+16:ih+16:8:8:0x2b2b2b", row], check=True)
        rows.append(row)
    os.makedirs("Раскадровка", exist_ok=True)
    out = f"Раскадровка/{C['name']}_раскадровка.jpg"
    # 2 баған: 4+3 қатар
    half = (len(rows) + 1) // 2
    L = rows[:half]; R = rows[half:]
    tmpL, tmpR = os.path.join(fd, "L.jpg"), os.path.join(fd, "R.jpg")
    def vst(lst, o, n):
        ins = sum([["-i", x] for x in lst], [])
        pad = "" if len(lst) == n else f",pad=iw:ih*{n}/{len(lst)}:0:0:0x2b2b2b"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", f"{''.join(f'[{i}]' for i in range(len(lst)))}vstack={len(lst)}{pad}" if len(lst) > 1 else f"[0]null{pad}", o], check=True)
    vst(L, tmpL, half); vst(R, tmpR, half)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmpL, "-i", tmpR, "-filter_complex", "[0][1]hstack=2", "-q:v", "3", out], check=True)
    print(out)


def covers(plan, clips):
    """Әр клипке обложка 1080x1920: үлкен хук + жапсырма. cs = сахна, cf = сахнаның қай бөлігі, cl = жапсырма."""
    P, C, wd, D = load(plan, clips)
    fd = os.path.join(wd, "cov"); shutil.rmtree(fd, ignore_errors=True); os.makedirs(fd)
    os.makedirs("Раскадровка", exist_ok=True); outs = []
    for c in C["clips"]:
        df = clip_data(D, c, wd); d = json.load(open(df)); d.update({"cover": True, "coverLabel": c.get("cl", ""), "hook": c.get("ct", c.get("hook", ""))}); json.dump(d, open(df, "w"), ensure_ascii=False)
        sc = D["scenes"][c.get("cs", c["s"][0])]; t = sc["t0"] + (sc["t1"] - sc["t0"]) * c.get("cf", 0.7)
        sub = os.path.join(fd, str(c["day"])); os.makedirs(sub)
        node(df, "frames", f"{t:.2f}", sub).wait()
        out = f"Раскадровка/{C['name']}_day{c['day']}_обложка.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(sub, "f00.jpg"), "-q:v", "2", out], check=True); outs.append(out)
    prev = f"Раскадровка/{C['name']}_обложки.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *sum([["-i", o] for o in outs], []), "-filter_complex",
                    "".join(f"[{i}]scale=300:533,pad=316:549:8:8:0x2b2b2b[v{i}];" for i in range(len(outs))) + "".join(f"[v{i}]" for i in range(len(outs))) + f"hstack={len(outs)}",
                    "-q:v", "3", prev], check=True)
    print(prev)


def render(plan, clips, only=None, max_mb=60):
    P, C, wd, D = load(plan, clips)
    mix = os.path.join(wd, "mix.wav")
    os.makedirs("Дайын", exist_ok=True)
    todo = [c for c in C["clips"] if only is None or c["day"] == only]
    J = max(1, min(3, (os.cpu_count() or 2) - 1))
    running = []
    def start(c):
        df = clip_data(D, c, wd); a, b = c["a"], c["b"]
        i0, i1 = int(round(a * FPS)), int(round(b * FPS))
        out = f"Дайын/{C['name']}_day{c['day']}.mp4"
        br = int(min(14000, max_mb * 8 * 1024 * 0.92 / (b - a) - 192))
        pr = node(df, "video", f"{i0}:{i1}", "", stdout=subprocess.PIPE)
        fade = f"afade=t=in:st=0:d=0.15,afade=t=out:st={b - a - 0.4:.2f}:d=0.4"
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-ss", f"{a:.3f}", "-t", f"{b - a:.3f}", "-i", mix, "-filter_complex", f"[1:a]{fade},apad[a]",
                               "-map", "0:v", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-b:v", f"{br}k", "-maxrate", f"{br}k",
                               "-bufsize", f"{2 * br}k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest",
                               "-movflags", "+faststart", out], stdin=pr.stdout)
        pr.stdout.close(); return (pr, ff, out)
    q = list(todo)
    while q or running:
        while q and len(running) < J: running.append(start(q.pop(0)))
        pr, ff, out = running.pop(0); pr.wait(); ff.wait()
        print(out, os.path.getsize(out) // 1024 // 1024, "MB", flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("cmd"); ap.add_argument("plan"); ap.add_argument("clips")
    ap.add_argument("--only", type=int); ap.add_argument("--max-mb", type=float, default=60)
    a = ap.parse_args()
    if a.cmd == "raskadrovka": raskadrovka(a.plan, a.clips)
    elif a.cmd == "covers": covers(a.plan, a.clips)
    else: render(a.plan, a.clips, a.only, a.max_mb)
