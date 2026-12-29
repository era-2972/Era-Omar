#!/usr/bin/env python3
"""mult.py — «мульт» стилі: беж фон, мульт кейіпкер (Мысық Мырза), жоғарыда сөзбе-сөз шығатын мәтін,
ортада анимациялы карточкалар. Дауыс — пайдаланушының дайын аудиосы.

  prep        PLAN.json            -> .matin/<аты>/data.json (сөз уақыттары + ауыз анимациясы)
  raskadrovka PLAN.json            -> Раскадровка/<аты>_раскадровка.jpg
  render      PLAN.json [--max-mb 90] -> Дайын/<аты>_vN.mp4
"""
import argparse, difflib, json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
MULT = os.path.join(os.path.dirname(HERE), "mult")
FPS = 30


def load(plan):
    P = json.load(open(plan, encoding="utf-8"))
    wd = os.path.join(".matin", P["name"]); os.makedirs(wd, exist_ok=True)
    return P, wd


def norm(s):
    return re.sub(r"[^0-9a-zа-яёәғқңөұүһі]", "", s.lower())


def transcribe(audio, wd, lang="kk"):
    f = os.path.join(wd, "whisper_words.json")
    if os.path.exists(f):
        return json.load(open(f, encoding="utf-8"))
    from faster_whisper import WhisperModel
    w16 = os.path.join(wd, "a16.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", audio, "-ar", "16000", "-ac", "1", w16], check=True)
    wv = wave.open(w16); a = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(np.float32) / 32768
    segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(a, language=lang, word_timestamps=True)
    W = [[x.word.strip(), x.start, x.end] for s in segs for x in s.words]
    json.dump(W, open(f, "w"), ensure_ascii=False)
    return W


def prep(plan):
    P, wd = load(plan)
    W = transcribe(P.get("audio_orig", P["audio"]), wd, P.get("lang", "kk"))
    # whisper таңбалары + уақыты
    hc, ht = [], []
    for w, s, e in W:
        n = norm(w)
        for k, ch in enumerate(n):
            hc.append(ch); ht.append(s + (e - s) * k / max(1, len(n)))
    # пайдаланушы мәтіні
    words = []
    for si, sc in enumerate(P["scenes"]):
        for m in re.finditer(r"\*([^*]+)\*([^\s*]*)|(\S+)", sc["text"]):
            if m.group(3):
                words.append({"w": m.group(3), "e": False, "s": si}); continue
            ws = m.group(1).split()
            for k, w in enumerate(ws):
                words.append({"w": w, "e": True, "s": si, "p": m.group(2) if k == len(ws) - 1 else ""})
    uc, uw = [], []
    for i, w in enumerate(words):
        for ch in norm(w["w"]):
            uc.append(ch); uw.append(i)
    sm = difflib.SequenceMatcher(None, uc, hc, autojunk=False)
    ct = [None] * len(uc)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            ct[a + k] = ht[b + k]
    # әр сөздің басталу уақыты
    for i, w in enumerate(words):
        ts = [ct[k] for k in range(len(uc)) if uw[k] == i and ct[k] is not None]
        w["t"] = min(ts) if ts else None
    # бос орындарды интерполяциялау
    known = [(i, w["t"]) for i, w in enumerate(words) if w["t"] is not None]
    for i, w in enumerate(words):
        if w["t"] is None:
            prv = max([k for k in known if k[0] < i], default=(-1, 0.0))
            nxt = min([k for k in known if k[0] > i], default=(len(words), W[-1][2]))
            w["t"] = prv[1] + (nxt[1] - prv[1]) * (i - prv[0]) / (nxt[0] - prv[0])
    for i in range(1, len(words)):
        words[i]["t"] = max(words[i]["t"], words[i - 1]["t"] + 0.05)
    # ауыз анимациясы
    wav = os.path.join(wd, "env.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", P["audio"], "-ar", "16000", "-ac", "1", wav], check=True)
    wv = wave.open(wav); a = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(np.float32) / 32768
    hop = 16000 // FPS
    rms = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)])
    rms = rms / (np.percentile(rms, 95) + 1e-6)
    env = np.clip((rms - 0.12) / 0.8, 0, 1)
    env = np.convolve(env, [0.25, 0.5, 0.25], "same")
    dur = len(a) / 16000 + 1.0
    scenes = []
    for si, sc in enumerate(P["scenes"]):
        ws = [w for w in words if w["s"] == si]
        scenes.append({**{k: v for k, v in sc.items() if k not in ("text", "card", "label", "pose", "els")},
                       "card": sc.get("card", "custom"), "label": sc.get("label", ""), "pose": sc.get("pose", "talk"),
                       **({"els": sc["els"]} if "els" in sc else {}),
                       "t0": max(0.0, ws[0]["t"] - 0.25) if si else 0.0,
                       "words": [{"w": w["w"], "e": w["e"], "p": w.get("p", ""), "t": round(w["t"], 3)} for w in ws]})
    for si, sc in enumerate(scenes):
        sc["t1"] = scenes[si + 1]["t0"] if si + 1 < len(scenes) else dur + 1
    data = {"fps": FPS, "dur": round(dur, 3), "env": [round(float(x), 3) for x in env], "scenes": scenes,
            "character": P.get("character", "mysyk"), "nocat": bool(P.get("nocat")),
            **({"page": "room.html", "vw": 640, "vh": 360} if P.get("orient") == "h" else {}),
            **({"page": P["page"], "vw": P.get("vw", 360), "vh": P.get("vh", 640)} if P.get("page") else {})}
    json.dump(data, open(os.path.join(wd, "data.json"), "w"), ensure_ascii=False)
    for sc in scenes:
        print(f"{sc['t0']:6.2f}  " + " ".join(f"{w['w']}@{w['t']:.1f}" for w in sc["words"][:6]) + " …")
    return data, wd


def voice(plan):
    """Piper кез келген модельмен (мысалы en_US-ryan-high): сахналарды бөлек оқып, үзіліспен біріктіреді."""
    import io, warnings; warnings.filterwarnings("ignore")
    P, wd = load(plan)
    vc = P["voice"]; model = vc.get("model", "en_US-ryan-high")
    pd = os.path.expanduser("~/.cache/matin-piper"); os.makedirs(pd, exist_ok=True)
    mp = os.path.join(pd, model + ".onnx")
    if not os.path.exists(mp):
        lang, rest = model.split("-", 1); name, q = rest.rsplit("-", 1)
        base = f"https://huggingface.co/rhasspy/piper-voices/resolve/main/{lang.split('_')[0]}/{lang}/{name}/{q}/{model}"
        for ext in (".onnx", ".onnx.json"):
            subprocess.run(["curl", "-sSL", "-o", mp.replace(".onnx", "") + ext, base + ext], check=True)
    from piper import PiperVoice, SynthesisConfig
    v = PiperVoice.load(mp); sr = v.config.sample_rate
    out = [np.zeros(int(sr * 0.15), np.int16)]
    def synth(txt, speed, ns=None, nw=None):
        b = io.BytesIO()
        with wave.open(b, "wb") as w:
            v.synthesize_wav(txt, w, syn_config=SynthesisConfig(length_scale=1 / speed, noise_scale=ns, noise_w_scale=nw))
        b.seek(0)
        with wave.open(b) as r:
            return np.frombuffer(r.readframes(r.getnframes()), np.int16)
    def shift(x, st, gain_db):
        """Тон (полутоны, форманты сохраняются) + громкость через ffmpeg rubberband."""
        if abs(st) < 0.05 and abs(gain_db) < 0.05: return x
        import tempfile
        with tempfile.TemporaryDirectory() as td:
            i, o = os.path.join(td, "i.wav"), os.path.join(td, "o.wav")
            with wave.open(i, "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes())
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", i, "-af", f"rubberband=pitch={2 ** (st / 12):.4f}:formant=preserved,volume={gain_db}dB,alimiter=limit=0.97", "-ar", str(sr), "-ac", "1", o], check=True)
            with wave.open(o) as r:
                return np.frombuffer(r.readframes(r.getnframes()), np.int16)
    import re as _re
    for sc in P["scenes"]:
        if not vc.get("expressive"):
            out.append(synth(sc["text"].replace("*", ""), vc.get("speed", 1.0)))
        else:
            # фразы по знакам препинания: свой тон, темп и громкость у каждой — живая интонация
            parts = [p.strip() for p in _re.findall(r"[^.,:;?!]+[.,:;?!]*", sc["text"]) if p.strip()]
            for k, ph in enumerate(parts):
                words = ph.replace("*", "").split(); last = ph.rstrip()[-1:]
                punch = k == 0 and len(words) <= 3 and last in ".:,!"
                emph = "*" in ph; quest = last == "?"
                sp = vc.get("speed", 1.0); st = (0.6 if k % 2 == 0 else -0.4); g = 0.0
                if punch: sp *= 0.93; st = 2.6; g = 3.5
                elif emph: sp *= 0.94; st = 1.4; g = 2.5
                if quest: st = 2.2; g = max(g, 1.5)
                if k == len(parts) - 1 and not quest and not emph: st -= 0.8  # конец мысли — вниз
                x = shift(synth(ph.replace("*", ""), sp, 0.8, 0.95), st, g)
                out.append(x)
                ps = {",": 0.07, ":": 0.2, ";": 0.12, ".": 0.16, "!": 0.16, "?": 0.22}.get(last, 0.0)
                if punch: ps += 0.12
                if k < len(parts) - 1 and ps: out.append(np.zeros(int(sr * ps), np.int16))
        out.append(np.zeros(int(sr * (vc.get("gap", 0.45) + sc.get("pause", 0))), np.int16))
    a = np.concatenate(out)
    if vc.get("expressive"):  # «радио»-окраска: компрессор + присутствие
        import tempfile
        with tempfile.TemporaryDirectory() as td:
            i, o = os.path.join(td, "i.wav"), os.path.join(td, "o.wav")
            with wave.open(i, "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.tobytes())
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", i, "-af", "highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,equalizer=f=3200:t=q:w=1:g=3,equalizer=f=180:t=q:w=1:g=2,alimiter=limit=0.95", o], check=True)
            with wave.open(o) as r:
                a = np.frombuffer(r.readframes(r.getnframes()), np.int16)
    dst = P["audio"]; os.makedirs(os.path.dirname(dst), exist_ok=True)
    with wave.open(dst, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.tobytes())
    for f in ("whisper_words.json",):
        if os.path.exists(os.path.join(wd, f)): os.remove(os.path.join(wd, f))
    print(dst, round(len(a) / sr, 1), "сек")


SR = 44100


def _env(n, a, r):
    e = np.ones(n); a = max(1, int(a * SR)); r = max(1, int(r * SR))
    e[:a] = np.linspace(0, 1, a); e[-r:] *= np.exp(-np.linspace(0, 6, r)); return e


def music(dur, seed=7):
    """Авторлық құқықсыз фон музыка — осы жерде синтезделеді (лоу-фай, 88 BPM)."""
    rng = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n)
    bpm = 88; beat = 60 / bpm; bar = beat * 4
    prog = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 65]]  # Am7 Fmaj7 C G7
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    t_bar = np.arange(int(bar * SR)) / SR
    k = 0; t0 = 0.0
    while t0 < dur:
        ch = prog[k % 4]; i0 = int(t0 * SR); seg = np.zeros(len(t_bar))
        for m in ch:
            f = hz(m); seg += (np.sin(2 * np.pi * f * t_bar) + 0.3 * np.sin(4 * np.pi * f * t_bar + 0.5)) * 0.06
        seg *= _env(len(t_bar), 0.4, 0.6)
        bass = np.sin(2 * np.pi * hz(ch[0] - 24) * t_bar) * 0.16 * _env(len(t_bar), 0.01, 1.5)
        seg += bass
        # пианино арпеджио
        for j in range(8):
            ts = int(j * beat / 2 * SR); m = ch[[0, 2, 1, 3, 2, 0, 3, 1][j]] + 12
            ln = int(beat * SR); tt = np.arange(ln) / SR
            note = np.sin(2 * np.pi * hz(m) * tt) * np.exp(-tt * 5) * 0.05
            e = min(len(seg), ts + ln); seg[ts:e] += note[:e - ts]
        # барабан
        for j in range(4):
            ts = int(j * beat * SR); ln = int(0.25 * SR); tt = np.arange(ln) / SR
            if j in (0, 2):
                kick = np.sin(2 * np.pi * (50 + 70 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * 0.28
                e = min(len(seg), ts + ln); seg[ts:e] += kick[:e - ts]
            else:
                sn = rng.standard_normal(ln) * np.exp(-tt * 22) * 0.06
                e = min(len(seg), ts + ln); seg[ts:e] += sn[:e - ts]
            for hh in (0, 0.5):
                h0 = ts + int(hh * beat * SR); hl = int(0.05 * SR)
                hat = np.diff(rng.standard_normal(hl + 1)) * np.exp(-np.arange(hl) / SR * 80) * 0.02
                e = min(len(seg), h0 + hl); seg[h0:e] += hat[:e - h0]
        e = min(n, i0 + len(seg)); out[i0:e] += seg[:e - i0]
        t0 += bar; k += 1
    out = np.convolve(out, np.ones(3) / 3, "same")
    fade = int(2 * SR); out[-fade:] *= np.linspace(1, 0, fade); out[:int(0.5 * SR)] *= np.linspace(0, 1, int(0.5 * SR))
    return out / (np.abs(out).max() + 1e-9) * 0.5


def sfx(dur, events, seed=3):
    """Дыбыс эффектілері (синтез): hit — басында, whoosh — сахна ауысқанда, pop — элемент шыққанда."""
    rng = np.random.default_rng(seed); n = int((dur + 1) * SR); out = np.zeros(n)
    def put(t, x):
        i = int(t * SR); e = min(n, i + len(x))
        if 0 <= i < n: out[i:e] += x[:e - i]
    for t, kind in events:
        if kind == "pop":
            ln = int(0.09 * SR); tt = np.arange(ln) / SR; f = 900 + rng.uniform(-150, 250)
            put(t, np.sin(2 * np.pi * (f * tt - 2500 * tt ** 2)) * np.exp(-tt * 45) * 0.22)
        elif kind == "whoosh":
            ln = int(0.35 * SR); tt = np.arange(ln) / SR; nz = rng.standard_normal(ln)
            nz = np.convolve(nz, np.ones(14) / 14, "same"); env = np.sin(np.pi * tt / tt[-1]) ** 2
            put(t - 0.2, nz * env * 0.35)
        elif kind == "hit":
            ln = int(0.8 * SR); tt = np.arange(ln) / SR
            boom = np.sin(2 * np.pi * (40 + 90 * np.exp(-tt * 12)) * tt) * np.exp(-tt * 5) * 0.8
            put(t, boom + rng.standard_normal(ln) * np.exp(-tt * 18) * 0.25)
        elif kind == "ding":
            ln = int(0.6 * SR); tt = np.arange(ln) / SR
            put(t, (np.sin(2 * np.pi * 1320 * tt) + 0.5 * np.sin(2 * np.pi * 1980 * tt)) * np.exp(-tt * 7) * 0.18)
    return out


def room_events(data):
    """Бөлме күйінен дыбыстар (room.html анимация уақыттарымен сәйкес)."""
    ev = []; prev = {}
    for sc in data["scenes"]:
        st = sc.get("st", {}); t0, t1 = sc["t0"], sc["t1"]; d = t1 - t0
        if st.get("dim"):
            prev = prev; continue
        w = st.get("win", "closed")
        if w == "opening": ev += [(t0 + 0.5, "creak", 1.0), (t0 + 0.55, "latch", 0), (t0 + 1.0, "wind", d - 1.0, 0.32)]
        elif w == "closing": ev += [(t0 + 0.5, "creak", 1.0), (t0 + 1.5, "latch", 0), (t0, "wind", 1.5, 0.25)]
        elif w == "open": ev.append((t0, "wind", d, 0.3))
        elif w == "crack": ev.append((t0, "wind", d, 0.1))
        if st.get("fan"): ev.append((t0, "hum", d, 0.08))
        if st.get("ac"): ev.append((t0, "hum", d, 0.06))
        if st.get("door") == "closing": ev.append((t0 + 1.05, "thud", 0))
        if st.get("lamp") == "off" and prev.get("lamp") != "off" and not st.get("morning"): ev.append((t0 + 0.4, "click", 0))
        if st.get("alarm"): ev.append((t0, "alarm", 2.6))
        if st.get("beep"): ev += [(t0 + k, "beep", 0) for k in range(4) if k < d]
        if not st.get("morning") and st.get("pose") in ("sleep", "toss", "none", "stand"):
            k = 0.3
            while k < d: ev.append((t0 + k, "tick", 0)); k += 1.0
        if st.get("pose") == "sleep" and sc.get("cam") in ("face", "bed", "wide"):
            k = 0.8
            while k < d - 1: ev.append((t0 + k, "breath", 0)); k += 4.2
        if st.get("pose") == "toss":
            k = 0.4
            while k < d: ev.append((t0 + k, "rustle", 0)); k += 1.4
        prev = st
    return ev


def kitchen_events(data):
    """kitchen.html: су, шашырау, қуыру, басулар."""
    ev = []; S = data["scenes"]
    for sc in S:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a in ("wash", "micro", "splash", "spread", "cold", "double", "hands"): ev.append((t0, "water", d, 0.32))
        if a in ("sinkstat", "stat"): ev.append((t0, "water", d, 0.1))
        if a == "splash":
            k = 0.05
            while k < d: ev.append((t0 + k, "splash", 0)); k += 0.9
        if a == "spread": ev.append((t0 + 0.1, "splash", 0))
        if a in ("stat", "sinkstat"): ev.append((t0 + 0.3, "thud", 0))
        if a == "cook": ev += [(t0 + 1.0, "thud", 0), (t0 + 1.0, "sizzle", d - 1.0, 0.2)]
        if a in ("color", "board", "hands", "end", "end2") and any(x.get("act") == "cook" for x in S): ev.append((t0, "sizzle", d, 0.06))
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def bath_events(data):
    """bathroom.html: смыв, вода, ёршик, крышка."""
    ev = []
    for sc in data["scenes"]:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a == "hook":
            ev += [(t0 + 0.02, "splash", 0), (t0 + 0.02, "thud", 0), (t0, "flush", min(3.0, d), 0.95)]
        if a in ("flush", "nodiff"):
            ev += [(t0 + 0.05, "click", 0), (t0 + 0.15, "splash", 0), (t0 + 0.1, "flush", min(3.2, d), 0.95)]
        if a == "preflush":
            ev += [(t0 + 0.5, "water", 1.0, 0.18), (t0 + 1.6, "click", 0), (t0 + 1.7, "flush", max(0.6, d - 1.7), 0.8)]
        if a in ("end", "end2"):
            k = 0.0
            while k < d - 0.3: ev.append((t0 + k, "spray", 0)); k += 1.5
        if a in ("brushonly", "clean"):
            k = 0.2
            while k < d - 0.2: ev.append((t0 + k, "rustle", 0)); k += 0.35
        if a == "hands": ev.append((t0, "water", d, 0.3))
        if a == "lid": ev.append((t0 + 1.15, "thud", 0))
        if a == "seat": ev.append((t0 + 0.6, "latch", 0))
        if a == "laser": ev.append((t0 + 0.9, "beep", 0))
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def cola_events(data):
    """cola.html: ПШШ, пузырьки, тиканье, звон стекла."""
    ev = []
    for sc in data["scenes"]:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a == "hook": ev += [(t0 + 0.02, "cork", 0), (t0 + 0.04, "pssh", 1.3), (t0 + 0.3, "fizz", max(0.5, d - 0.3), 0.16)]
        if a in ("pet_leak", "lining", "glass", "glass2"): ev.append((t0, "fizz", d, 0.07))
        if a == "tongue": ev.append((t0, "fizz", d, 0.16))
        if a in ("pet_week", "pet_flat", "lab"):
            k = 0.2
            while k < d - 0.1: ev.append((t0 + k, "tick", 0)); k += 0.25
        if a == "pet_flat": ev.append((t1 - 1.2, "pssh", 0.8))
        if a in ("can", "glass"): ev += [(t0 + 0.5, "clink", 0), (t0 + 1.0, "clink", 0)]
        if a == "final": ev += [(t0 + 0.3, "clink", 0)]
        if a == "end": ev += [(t0 + 0.1, "cork", 0), (t0 + 0.12, "pssh", 0.7)]
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def botu_events(data):
    """botulism.html: удары, тиканье, пар, сердце."""
    ev = []
    for sc in data["scenes"]:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a in ("factory", "symptoms"):
            k = 0.1
            while k < d - 0.2: ev += [(t0 + k, "thud", 0), (t0 + k + 0.18, "thud", 0)]; k += 0.75
        if a == "boil": ev.append((t0, "water", d, 0.2))
        if a in ("temp", "rule1"): ev.append((t0 + 0.8, "pssh", 0.9))
        if a == "ohio":
            k = 0.6
            while k < 2.0: ev.append((t0 + k, "tick", 0)); k += 0.12
        if a == "nooxy": ev.append((t0 + 0.55, "latch", 0))
        if a == "rule2": ev += [(t0 + 0.3, "cork", 0), (t0 + d * 0.45, "thud", 0)]
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def salami_events(data):
    """salami.html: нож, календарь, штамп, таймер, весы."""
    ev = []
    def wt(sc, w):
        for x in sc.get("words", []):
            if "".join(c for c in x["w"].lower() if c.isalnum()).startswith(w): return x["t"]
        return sc["t0"] + 0.3
    for sc in data["scenes"]:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a == "hook": ev += [(t0 + c, "thud", 0) for c in (0.12, 0.55, 0.98)] + [(t0 + 0.13, "cork", 0)]
        if a == "days": ev += [(t0 + d * k, "rustle", 0) for k in (0.0, 0.3, 0.62)]
        if a == "nitrite": ev.append((wt(sc, "nitrite"), "clink", 0))
        if a == "gut":
            k = 0.3
            while k < d: ev.append((t0 + k, "thud", 0)); k += 0.7
        if a == "cancer": ev.append((wt(sc, "colon"), "thud", 0))
        if a == "who": ev += [(wt(sc, "group") + k, "thud", 0) for k in (0, 0.15, 0.3)]
        if a == "timer":
            k = 0.1
            while k < d - 0.2: ev.append((t0 + k, "tick", 0)); k += 0.25
            ev.append((t1 - 0.2, "beep", 0))
        if a == "grams": ev += [(wt(sc, "fifty") + 0.1, "click", 0), (wt(sc, "two") + 0.2, "click", 0), (wt(sc, "eighteen"), "beep", 0)]
        if a == "family": ev += [(wt(sc, w), "click", 0) for w in ("hot", "bacon", "ham", "pepperoni")] + [(wt(sc, "uncured"), "rustle", 0)]
        if a in ("rule1", "rule2", "rule3"): ev.append((t0 + 0.15, "clink", 0))
        if a == "share": ev.append((t0, "creak", 0.6))
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def fast_events(data, wd):
    """fasting.html: шаги и холодильник из steps.json (node steps.js)."""
    f = os.path.join(wd, "steps.json")
    if not os.path.exists(f): return []
    S = json.load(open(f)); ev = []
    for t in S.get("steps", []): ev.append((t, "step", 0.2))
    for t in S.get("fopen", []): ev += [(t, "latch", 0), (t + 0.05, "creak", 0.5)]
    for t in S.get("fclose", []): ev.append((t, "thud", 0))
    return ev


def roach_events(data):
    """roach.html: вертикальный Short про тараканов."""
    ev = []; sc_ = data["scenes"]; A = {}
    for sc in sc_:
        a = sc.get("act"); A.setdefault(a, {"t0": sc["t0"], "t1": sc["t1"], "w": []}); A[a]["t1"] = sc["t1"]; A[a]["w"] += sc.get("words", [])
    def aw(a, w):
        for x in A.get(a, {"w": []})["w"]:
            if "".join(c for c in x["w"].lower() if c.isalnum()).startswith(w): return x["t"]
        return A.get(a, {"t0": 0})["t0"] + 0.5
    for i, sc in enumerate(sc_[:-1]):
        if sc["act"] != sc_[i + 1]["act"]: ev.append((sc_[i + 1]["t0"] - 0.05, "pssh", 0.35))
    ev += [(0.0, "spray", 0.9), (0.6, "thud", 0), (aw("hook", "wrong") - 0.1, "thud", 0)]
    ev += [(A["fear"]["t0"] + 1.2, "thud", 0), (aw("fear", "dinosaurs"), "click", 0)] + [(aw("fear", "three") + j * 0.25, "click", 0) for j in range(3)]
    t0 = A["water"]["t0"]; ev += [(t0 + 0.2 + j * 0.71, "tick", 0) for j in range(6)] + [(aw("water", "dry"), "rustle", 0), (aw("water", "closed") - 0.2, "click", 0)]
    ev += [(A["cold"]["t0"], "wind", A["cold"]["t1"] - A["cold"]["t0"], 0.28), (aw("cold", "hours"), "clink", 0)]
    ev += [(aw("poison", "spray"), "thud", 0), (aw("poison", "survivors"), "spray", 0.8), (aw("poison", "four"), "click", 0), (aw("poison", "youre"), "clink", 0), (aw("poison", "training"), "clink", 0)]
    ev += [(aw("gel", "fipronil") - 0.2, "click", 0), (aw("gel", "goes"), "click", 0), (aw("gel", "babies"), "thud", 0), (aw("gel", "then"), "thud", 0), (aw("gel", "eats") + 4.6, "thud", 0), (aw("gel", "trojan"), "creak", 0.8)]
    ev += [(aw("end", "dry") + j * 0.4, "click", 0) for j in range(3)] + [(aw("end", "more") + 1.0, "click", 0), (aw("end", "more") + 1.9, "click", 0)]
    return ev


def ffs_events(data):
    """fastfood-short.html: вертикальный Short."""
    ev = []; sc_ = data["scenes"]; A = {}
    for sc in sc_:
        a = sc.get("act"); A.setdefault(a, {"t0": sc["t0"], "t1": sc["t1"], "w": []}); A[a]["t1"] = sc["t1"]; A[a]["w"] += sc.get("words", [])
    def aw(a, w):
        for x in A.get(a, {"w": []})["w"]:
            if "".join(c for c in x["w"].lower() if c.isalnum()).startswith(w): return x["t"]
        return A.get(a, {"t0": 0})["t0"] + 0.5
    for i, sc in enumerate(sc_[:-1]):
        if sc["act"] != sc_[i + 1]["act"]: ev.append((sc_[i + 1]["t0"] - 0.05, "pssh", 0.35))
    ev += [(0.03, "thud", 0), (aw("hook", "meal") + 0.1, "rustle", 0), (aw("hook", "24") - 0.1, "beep", 0)]
    ev += [(aw("brain", "dopamine"), "clink", 0)] + [(aw("brain", "thats") + 0.2 + j * 0.12, "tick", 0) for j in range(10)]
    ev += [(aw("sugar", "seventy"), "click", 0), (aw("sugar", "three"), "thud", 0), (aw("sugar", "soda"), "fizz", 1.5, 0.2)]
    k = aw("teeth", "twenty"); ev += [(k + j * 0.25, "tick", 0) for j in range(10)]
    ev += [(aw("fat", "peak"), "click", 0), (aw("fat", "test"), "clink", 0), (aw("fat", "cloudy"), "click", 0)]
    ev += [(aw("crash", "nih"), "click", 0), (aw("crash", "five"), "thud", 0)]
    k = aw("burn", "four") - 0.6; ev += [(k + j * 0.14, "tick", 0) for j in range(10)]
    ev += [(aw("end", "like"), "click", 0), (aw("end", "subscribe"), "click", 0)]
    return ev


def ff_events(data):
    """fastfood.html: главы, таблицы, фритюр, газировка."""
    ev = []
    sc_ = data["scenes"]
    A = {}
    for i, sc in enumerate(sc_):
        a = sc.get("act"); A.setdefault(a, {"t0": sc["t0"], "t1": sc["t1"], "w": []}); A[a]["t1"] = sc["t1"]; A[a]["w"] += sc.get("words", [])
    def aw(a, w):
        for x in A[a]["w"]:
            if "".join(c for c in x["w"].lower() if c.isalnum()).startswith(w): return x["t"]
        return A[a]["t0"] + 0.5
    for i, sc in enumerate(sc_[:-1]):
        if sc["act"] != sc_[i + 1]["act"] and sc.get("words"):
            ev.append((sc["words"][-1]["t"] + 0.5, "pssh", 0.5))
    for a, v in A.items():
        t0, t1 = v["t0"], v["t1"]; d = t1 - t0
        if a == "hook": ev += [(t0 + 0.05, "thud", 0), (aw(a, "tastes") + 0.05, "rustle", 0), (aw(a, "heaven") + 0.05, "rustle", 0), (aw(a, "inside"), "beep", 0)] + [(aw(a, w), "click", 0) for w in ("burger", "fries", "soda", "chain", "brain", "blood", "sleep")]
        if a == "order": ev += [(aw(a, w), "click", 0) for w in ("thousand", "sodium", "sugar", "portions")]
        if a == "brain": ev += [(aw(a, "dopamine"), "clink", 0), (aw(a, "sixty"), "click", 0)]
        if a == "fries": ev += [(t0, "fizz", min(6, d), 0.22), (aw(a, "acrylamide"), "click", 0)]
        if a == "sugar": ev += [(t0 + 0.2, "pssh", 0.8), (t0 + 0.4, "fizz", 3.0, 0.15), (aw(a, "insulin"), "clink", 0)]
        if a == "teeth":
            k = aw(a, "twenty")
            for j in range(10): ev.append((k + j * 0.25, "tick", 0))
        if a == "salt": ev += [(aw(a, "thirsty"), "water", 1.0, 0.25), (aw(a, "thirty"), "thud", 0)]
        if a == "fat": ev += [(t0 + 0.3, "clink", 0), (aw(a, "cloudy"), "click", 0)]
        if a == "crash": ev += [(aw(a, "strict"), "click", 0), (aw(a, "five"), "beep", 0)]
        if a == "gut": ev += [(aw(a, "six"), "click", 0), (aw(a, "ninety"), "click", 0)]
        if a == "sleep":
            k = t0 + 0.3
            while k < t0 + 4: ev.append((k, "tick", 0)); k += 1.0
        if a == "morning": ev += [(t0 + 0.1, "alarm", 1.5), (aw(a, "scale"), "click", 0)]
        if a == "habit":
            k = t0 + 0.4
            while k < t0 + 3.4: ev.append((k, "rustle", 0)); k += 0.4
        if a == "burn": ev += [(aw(a, "four"), "beep", 0)]
        if a == "rules": ev += [(aw(a, w), "clink", 0) for w in ("one", "two", "three")]
    ev += [(0.55, "click", 0), (1.25, "click", 0), (aw("end", "like"), "click", 0), (aw("end", "subscribe"), "click", 0)]
    return ev


def egg_events(data):
    """eggs.html: вода, двери, тиканье."""
    ev = []
    for sc in data["scenes"]:
        a, t0, t1 = sc.get("act"), sc["t0"], sc["t1"]; d = t1 - t0
        if a == "hook": ev += [(t0, "water", d, 0.5), (t0 + 0.38, "thud", 0), (t0 + 0.4, "cork", 0)]
        if a == "hook2": ev += [(t0, "water", 1.2, 0.3), (t0 + 0.4, "creak", 0.6)]
        if a in ("wash", "rule12"): ev += [(t0, "water", d, 0.55), (t0 + 0.1, "splash", 0)]
        if a == "cold": ev += [(t0, "water", d, 0.35), (t0 + d * 0.6, "pssh", 0.5)]
        if a in ("us", "salmo", "shield"): ev.append((t0, "water", d, 0.12 if a != "us" else 0.3))
        if a == "float":
            for w in sc.get("words", []):
                ww = "".join(ch for ch in w["w"].lower() if ch.isalnum())
                if ww in ("water", "sink", "stand", "float"): ev.append((w["t"] + 0.25, "splash", 0))
            ev.append((t0, "water", 0.8, 0.15))
        if a == "door":
            k = 0.2
            while k < d: ev.append((t0 + k, "latch", 0)); k += 1.0
        if a in ("stat", "pores"):
            k = 0.2
            while k < 1.3: ev.append((t0 + k, "tick", 0)); k += 0.1
    ev += [(0.55, "click", 0), (1.25, "click", 0)]
    t = 2.2 + 4.6 + 0.6
    while t < data["dur"] - 4: ev.append((t, "click", 0)); t += 5.5
    return ev


def room_sfx(dur, events, seed=11):
    rng = np.random.default_rng(seed); n = int((dur + 1) * SR); out = np.zeros(n)
    def put(t, x):
        i = int(t * SR); e = min(n, i + len(x))
        if 0 <= i < n: out[i:e] += x[:e - i]
    def lp(x, k): return np.convolve(x, np.ones(k) / k, "same")
    for e in events:
        t, kind = e[0], e[1]
        if kind == "pssh":
            L = e[2] if len(e) > 2 and e[2] else 0.9; ln = int(L * SR); tt = np.arange(ln) / SR
            nz = rng.standard_normal(ln); nz = nz - lp(nz, 3)
            put(t, nz * np.minimum(1, tt / 0.01) * np.exp(-tt * 3.2 / L) * 0.55)
            continue
        if kind == "cork":
            ln = int(0.12 * SR); tt = np.arange(ln) / SR
            put(t, (np.sin(2 * np.pi * (520 * tt + 2600 * tt ** 2)) * np.exp(-tt * 40) * 0.5 + rng.standard_normal(ln) * np.exp(-tt * 90) * 0.4))
            continue
        if kind == "fizz":
            L = e[2]; vol = e[3] if len(e) > 3 else 0.12; ln = int(L * SR); out_ = np.zeros(ln)
            for _ in range(int(L * 90)):
                i = rng.integers(0, max(1, ln - 400)); k = rng.integers(60, 300)
                out_[i:i + k] += rng.standard_normal(k) * np.exp(-np.arange(k) / (k / 4)) * rng.uniform(0.3, 1)
            env = np.minimum(1, np.arange(ln) / (0.05 * SR)) * np.minimum(1, (ln - np.arange(ln)) / (0.2 * SR))
            put(t, (out_ - lp(out_, 4)) * env * vol)
            continue
        if kind == "clink":
            ln = int(0.7 * SR); tt = np.arange(ln) / SR
            put(t, sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d_) for f, d_ in ((2650, 7), (3920, 9), (5310, 12))) * 0.09)
            continue
        if kind == "tick":
            ln = int(0.03 * SR); tt = np.arange(ln) / SR
            put(t, np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 300) * 0.07)
        elif kind == "beep":
            ln = int(0.12 * SR); tt = np.arange(ln) / SR
            put(t, np.sign(np.sin(2 * np.pi * 2300 * tt)) * 0.05 * (tt < 0.11))
        elif kind == "alarm":
            L = e[2]; k = 0.0
            while k < L:
                for q in range(3):
                    ln = int(0.07 * SR); tt = np.arange(ln) / SR
                    put(t + k + q * 0.11, np.sign(np.sin(2 * np.pi * 1900 * tt)) * 0.09)
                k += 0.6
        elif kind == "creak":
            L = e[2]; ln = int(L * SR); tt = np.arange(ln) / SR
            f = 180 + 120 * np.sin(np.pi * tt / L) + 30 * np.sin(2 * np.pi * 7 * tt)
            saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
            env = np.sin(np.pi * tt / L) ** 1.5
            put(t, lp(saw, 6) * env * 0.12)
        elif kind == "latch":
            ln = int(0.08 * SR); tt = np.arange(ln) / SR
            put(t, (rng.standard_normal(ln) * 0.5 + np.sin(2 * np.pi * 1400 * tt)) * np.exp(-tt * 90) * 0.25)
        elif kind == "step":
            ln = int(0.12 * SR); tt = np.arange(ln) / SR; v = e[2] if len(e) > 2 and e[2] else 0.22
            put(t, (np.sin(2 * np.pi * (90 + 60 * np.exp(-tt * 40)) * tt) * 0.7 + lp(rng.standard_normal(ln), 5) * 0.5) * np.exp(-tt * 45) * v)
        elif kind == "thud":
            ln = int(0.5 * SR); tt = np.arange(ln) / SR
            put(t, (np.sin(2 * np.pi * (60 + 40 * np.exp(-tt * 20)) * tt) * 0.6 + lp(rng.standard_normal(ln), 8) * 0.3) * np.exp(-tt * 12) * 0.6)
        elif kind == "click":
            ln = int(0.04 * SR); tt = np.arange(ln) / SR
            put(t, rng.standard_normal(ln) * np.exp(-tt * 200) * 0.2)
        elif kind == "breath":
            ln = int(2.6 * SR); tt = np.arange(ln) / SR
            nz = lp(lp(rng.standard_normal(ln), 20), 20)
            env = np.where(tt < 1.1, np.sin(np.pi * tt / 1.1), np.where(tt > 1.3, np.sin(np.pi * (tt - 1.3) / 1.3), 0)) ** 2
            put(t, nz * env * 0.18)
        elif kind == "rustle":
            ln = int(0.7 * SR); tt = np.arange(ln) / SR
            nz = rng.standard_normal(ln); nz = nz - lp(nz, 6)
            put(t, nz * np.sin(np.pi * tt / 0.7) ** 2 * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt)) * 0.08)
        elif kind == "splash":
            ln = int(0.45 * SR); tt = np.arange(ln) / SR; nz = rng.standard_normal(ln); nz = nz - lp(nz, 4)
            put(t, nz * np.exp(-tt * 9) * (1 + 0.5 * np.sin(2 * np.pi * 37 * tt)) * 0.22)
        elif kind == "spray":
            ln = int(0.5 * SR); tt = np.arange(ln) / SR; nz = rng.standard_normal(ln); nz = nz - lp(nz, 3)
            put(t, nz * np.minimum(1, tt / 0.03) * np.exp(-np.maximum(0, tt - 0.3) * 18) * 0.16)
        elif kind == "flush":
            L, vol = max(0.5, e[2]), e[3]; ln = int(L * SR); tt = np.arange(ln) / SR
            nz = rng.standard_normal(ln); rush = lp(nz, 3) - lp(nz, 40); rush /= (np.abs(rush).max() + 1e-9)
            swell = np.minimum(1, tt / 0.25) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.3 * tt)) * np.clip((L - tt) / 0.6, 0, 1)
            low = lp(lp(nz, 60), 30); low /= (np.abs(low).max() + 1e-9)
            sig = rush * 0.7 + low * 0.5
            k = L * 0.45  # бульканье слива в конце
            while k < L - 0.15:
                bl = int(0.07 * SR); bt = np.arange(bl) / SR; f0 = rng.uniform(180, 520); i = int(k * SR)
                sig[i:i + bl] += np.sin(2 * np.pi * (f0 * bt + 2500 * bt ** 2)) * np.exp(-bt * 45) * 1.2
                k += rng.uniform(0.05, 0.14)
            sig /= (np.abs(sig).max() + 1e-9); put(t, sig * swell * vol)
        elif kind in ("water", "sizzle"):
            L, vol = max(0.1, e[2]), e[3]; ln = int(L * SR); tt = np.arange(ln) / SR
            nz = rng.standard_normal(ln)
            if kind == "water":
                nz = lp(nz, 2) - lp(nz, 24); nz *= 0.75 + 0.25 * np.sin(2 * np.pi * 5.3 * tt) * np.sin(2 * np.pi * 0.9 * tt + 1)
                nz /= (np.abs(nz).max() + 1e-9)
                k = 0.0  # бульканье: короткие «плюх»-чирпы, как вода бьётся о раковину
                while k < L - 0.1:
                    bl = int(0.05 * SR); bt = np.arange(bl) / SR; f0 = rng.uniform(350, 1100)
                    i = int(k * SR); nz[i:i + bl] += np.sin(2 * np.pi * (f0 * bt + 4000 * bt ** 2)) * np.exp(-bt * 70) * 0.9
                    k += rng.uniform(0.06, 0.2)
            else: nz = (nz - lp(nz, 3)) * (rng.random(ln) < 0.08) * 3 + (nz - lp(nz, 6)) * 0.4
            nz /= (np.abs(nz).max() + 1e-9); fade = np.minimum(1, np.minimum(tt / 0.3, (L - tt) / 0.3))
            put(t, nz * fade * vol)
        elif kind in ("wind", "hum"):
            L, vol = max(0.1, e[2]), e[3]; ln = int(L * SR); tt = np.arange(ln) / SR
            if kind == "wind":
                nz = lp(lp(rng.standard_normal(ln), 30), 10); nz /= (np.abs(nz).max() + 1e-9)
                mod = 0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * tt + rng.uniform(0, 6)) * np.sin(2 * np.pi * 0.07 * tt + 1)
            else:
                nz = np.sin(2 * np.pi * 110 * tt) * 0.5 + lp(rng.standard_normal(ln), 12) * 3; nz /= (np.abs(nz).max() + 1e-9); mod = 1
            fade = np.minimum(1, np.minimum(tt / 0.6, (L - tt) / 0.6))
            put(t, nz * mod * fade * vol)
    return out


def write_wav(path, a):
    a = np.clip(a, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a * 32767).astype(np.int16).tobytes())


def node(*args, stdout=None):
    env = dict(os.environ)
    return subprocess.Popen(["node", os.path.join(MULT, "render.js"), *args], stdout=stdout, env=env)


def raskadrovka(plan):
    P, wd = load(plan)
    data, _ = prep(plan)
    ts = []
    for sc in data["scenes"]:
        t = min(sc["t1"] - 0.25, sc["words"][-1]["t"] + 0.5)
        ts.append(round(t, 2))
    fd = os.path.join(wd, "rf"); os.makedirs(fd, exist_ok=True)
    for f in os.listdir(fd): os.remove(os.path.join(fd, f))
    node(os.path.join(wd, "data.json"), "frames", ",".join(map(str, ts)), fd).wait()
    os.makedirs("Раскадровка", exist_ok=True)
    out = f"Раскадровка/{P['name']}_раскадровка.jpg"
    n = len(ts); cols = 3 if n <= 9 else 4
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(fd, "f%02d.jpg"),
                    "-vf", (f"scale=480:270,pad=496:286:8:8:color=0x2b2b2b,tile=4x{(n + 3) // 4}:color=0x2b2b2b" if P.get("orient") == "h" else
                            f"scale=360:640,pad=376:656:8:8:color=0x2b2b2b,tile={cols}x{(n + cols - 1) // cols}:color=0x2b2b2b"),
                    "-frames:v", "1", "-q:v", "3", out], check=True)
    print(out)


def mixdown(plan, data=None):
    """Дауыс + музыка + SFX -> mix.wav (видеосыз)."""
    P, wd = load(plan)
    if data is None: data = json.load(open(os.path.join(wd, "data.json")))
    audio = P["audio"]
    if P.get("music") or P.get("sfx"):
        tf = os.path.join(wd, "times.json")
        node(os.path.join(wd, "data.json"), "times", "", tf).wait()
        T = json.load(open(tf))
        ev = [(0.0, "hit")]
        for si, sc in enumerate(T):
            if si: ev.append((sc["t0"], "whoosh"))
            for k, et in enumerate(sc["els"]):
                ev.append((et, "ding" if sc["kinds"][k] in ("stamp", "btn") else "pop"))
        mix = os.path.join(wd, "fx.wav")
        bed = np.zeros(int((data["dur"] + 1) * SR))
        if P.get("sfx"): bed += sfx(data["dur"], ev) * P.get("sfx_volume", 0.5)
        if P.get("room_sfx"): bed += room_sfx(data["dur"], room_events(data))
        if P.get("kitchen_sfx"): bed += room_sfx(data["dur"], kitchen_events(data))
        if P.get("bath_sfx"): bed += room_sfx(data["dur"], bath_events(data))
        if P.get("egg_sfx"): bed += room_sfx(data["dur"], egg_events(data))
        if P.get("salami_sfx"): bed += room_sfx(data["dur"], salami_events(data))
        if P.get("ff_sfx"): bed += room_sfx(data["dur"], ff_events(data))
        if P.get("ffs_sfx"): bed += room_sfx(data["dur"], ffs_events(data))
        if P.get("fast_sfx"): bed += room_sfx(data["dur"], fast_events(data, wd))
        if P.get("roach_sfx"): bed += room_sfx(data["dur"], roach_events(data))
        if P.get("botu_sfx"): bed += room_sfx(data["dur"], botu_events(data))
        if P.get("cola_sfx"): bed += room_sfx(data["dur"], cola_events(data))
        if P.get("ev_sfx"): bed += room_sfx(data["dur"], [tuple(e) for e in P["ev_sfx"]])
        mus = os.path.join(wd, "music.wav")
        if P.get("music") == "auto": write_wav(mus, music(data["dur"] + 1))
        write_wav(mix, bed)
        audio = os.path.join(wd, "mix.wav")
        mv = P.get("music_volume", 0.16)
        fc = (f"[0:a]aresample=44100,aformat=channel_layouts=mono,asplit=2[v][sc];"
              f"[2:a]volume={mv}[m];[m][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md];"
              f"[v][1:a][md]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95[o]")
        ins = ["-i", P["audio"], "-i", mix] + (["-i", mus if P.get("music") == "auto" else P["music"]] if P.get("music") else ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono"])
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", "[o]", audio], check=True)
    return audio


def render(plan, max_mb):
    P, wd = load(plan)
    data, _ = prep(plan)
    os.makedirs("Дайын", exist_ok=True)
    v = 1
    while os.path.exists(f"Дайын/{P['name']}_v{v}.mp4"): v += 1
    out = f"Дайын/{P['name']}_v{v}.mp4"
    br = int(min(12000, max_mb * 8 * 1024 * 0.92 / data["dur"] - 192))
    audio = mixdown(plan, data)
    # бірнеше процесспен параллель рендер (бөліктер), сосын біріктіру
    n = int(np.ceil(data["dur"] * FPS)); J = max(1, min(4, (os.cpu_count() or 2) - 1))
    step = int(np.ceil(n / J)); parts, procs = [], []
    for j in range(J):
        pf = os.path.join(wd, f"part{j}.mp4"); parts.append(pf)
        pr = node(os.path.join(wd, "data.json"), "video", f"{j * step}:{(j + 1) * step}", "", stdout=subprocess.PIPE)
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "medium", "-b:v", f"{br}k", "-maxrate", f"{br}k", "-bufsize", f"{2 * br}k",
                               "-pix_fmt", "yuv420p", pf], stdin=pr.stdout)
        pr.stdout.close(); procs += [pr, ff]
    for p_ in procs: p_.wait()
    lst = os.path.join(wd, "parts.txt")
    open(lst, "w").write("".join(f"file '{os.path.abspath(p_)}'\n" for p_ in parts))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-i", audio,
                    "-filter_complex", "[1:a]apad[a]", "-map", "0:v", "-map", "[a]", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], check=True)
    print(out, os.path.getsize(out) // 1024 // 1024, "MB")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("cmd"); ap.add_argument("plan"); ap.add_argument("--max-mb", type=float, default=90)
    a = ap.parse_args()
    {"voice": lambda: voice(a.plan), "prep": lambda: prep(a.plan), "raskadrovka": lambda: raskadrovka(a.plan), "render": lambda: render(a.plan, a.max_mb), "mix": lambda: print(mixdown(a.plan))}[a.cmd]()
