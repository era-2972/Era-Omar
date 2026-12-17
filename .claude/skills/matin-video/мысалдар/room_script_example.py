# Сценарий: (text, cam, state, els, extra)
# state keys: pose(sleep|toss|tired|window|stand|none), haze(a,b), win(closed|crack|open|opening|closing), morning, clock, ppm(a,b),
#             door(open|closed|closing), fan, plants, purifier, partner, dog, warm, heat, lamp(on/off), alarm, dim (cards scene)
S = []
def sc(text, cam="wide", els=None, pause=0.0, **st):
    S.append({"text": text, "cam": cam, "st": st, "els": els or [], "pause": pause})


RED, GRN, BLU = "#E5322D", "#2FA866", "#3E8EDE"
def P(txt, x, y, at, bg="#F7C948", fg="#1d1d2b", **k): return dict(k="pill", txt=txt, x=x, y=y, at=at, bg=bg, fg=fg, **k)
def S_(txt, x, y, at, ic=None, **k):
    d = dict(k="stk", txt=txt, x=x, y=y, at=at, **k)
    if ic: d["ic"] = ic
    return d
def IC(ic, x, y, at, **k): return dict(k="ic", ic=ic, x=x, y=y, at=at, **k)
def X(x, y, at, v="x", **k): return dict(k="stamp", v=v, x=x, y=y, at=at, **k)
def M(fr, to, x, y, at, **k): return {"k": "meter", "from": fr, "to": to, "x": x, "y": y, "at": at, **k}
def L(title, rows, x=180, y=60, w=280, icons=True): return dict(k="list", x=x, y=y, w=w, at=0.05, title=title, icons=icons, rows=rows)
def B(title, items, x=200, y=50, w=240, h=110, at=0.3, **k): return dict(k="bars", x=x, y=y, w=w, h=h, at=at, title=title, items=items, **k)

N = dict(haze=(.8, .9), clock="3:12", ppm=(2100, 2300))

# ---------- A. HOOK
sc("Your bedroom is *poisoning you* every single night. And you have no idea it's happening.", "monitor",
   [P("☠ TOXIC AIR?", 30, 40, "poisoning", bg=RED, fg="#fff", size=18, rot=-5)], pose="sleep", haze=(.9, 1), clock="3:12", ppm=(1900, 2400), beep=True)
sc("This is Jake. Jake sleeps eight hours a night. He goes to bed on time, and he never drinks coffee after lunch.", "wide",
   [P("JAKE", 300, 150, "jake", bg="#fff", size=16, rot=-3), S_("8 hrs sleep", 470, 60, "eight", ic="bed")], pose="sleep", haze=(.4, .4), clock="11:40", ppm=(900, 900))
sc("And yet, every single morning, Jake wakes up *wrecked*.", "face", [], pose="tired", haze=(.9, .9), morning=True, clock="7:00", ppm=(2300, 2300), alarm=True)
sc("Groggy. Heavy head. Zero energy. He's tired before the day even starts.", "bed",
   [P("😵 groggy", 40, 50, "groggy", bg="#fff"), P("heavy head", 40, 100, "heavy", bg="#fff", rot=4), P("zero energy", 40, 150, "energy", bg=RED, fg="#fff", rot=-3)], pose="tired", haze=(.9, .9), morning=True, clock="7:02", ppm=(2300, 2300))
sc("Jake blames his phone. His coffee. His stressful job.", "wide",
   [IC("phone", 200, 110, "phone", size=56), IC("coffee", 290, 110, "coffee", size=56), IC("brief", 380, 110, "job", size=56)], dim=True, pose="tired", morning=True)
sc("But the real problem is something he can't even see. It's the *air in his bedroom*.", "wide",
   [X(236, 100, "real", size=34), X(326, 100, "real", size=34), X(416, 100, "real", size=34), P("🫁 the AIR", 250, 200, "air", bg=BLU, fg="#fff", size=20, rot=-3)], dim=True, pose="tired", morning=True)
sc("Stick around, because by the end of this video, you'll know exactly how to fix it, in about *one minute* a night.", "wide",
   [IC("alarm", 210, 110, "minute", size=64), P("1 MINUTE FIX", 310, 125, "minute", bg=GRN, fg="#fff", size=20, rot=-3), S_("$0", 330, 190, "night", ic="dollar", size=22)], dim=True)

# ---------- B. THE EXPERIMENT
sc("So let's run a little experiment. Same bedroom. Same Jake. One single night.", "wide",
   [P("THE EXPERIMENT", 20, 20, "experiment", bg=RED, fg="#fff", size=18, rot=-3)], pose="stand", haze=(0, 0), clock="10:55", ppm=(480, 480), win="open", door="open")
sc("It's eleven p.m. Jake closes the window, because it's a little chilly outside.", "window",
   [], pose="window", win="closing", haze=(0, 0), clock="11:00", ppm=(480, 480), door="open", pause=1.2)
sc("He shuts the bedroom door too. Nice and cozy, right?", "door",
   [P("cozy?", 150, 60, "cozy", bg="#fff", size=18, rot=5)], pose="stand", door="closing", haze=(0, 0), clock="11:01", ppm=(480, 480), pause=0.8)
sc("He climbs into bed, turns off the lamp, and drifts off to sleep.", "bed",
   [], pose="sleep", lamp="off", haze=(0, .05), clock="11:05", ppm=(480, 520), pause=1.2)

# ---------- C. HOW CO2 BUILDS
sc("Now, every time Jake breathes out, he releases *carbon dioxide*. That's normal. That's just how breathing works.", "face",
   [IC("lungs", 30, 40, "breathes", size=60), IC("co2", 30, 120, "carbon", size=60, bg="#FFE1D6"), P("totally normal ✓", 20, 200, "normal", bg=GRN, fg="#fff")], pose="sleep", lamp="off", haze=(.05, .1), clock="11:30", ppm=(520, 600))
sc("One breath is no big deal. But you take around *seven thousand breaths* every single night.", "wide",
   [{"k": "count", "from": 1, "to": 7000, "x": 200, "y": 70, "at": "seven", "dur": 2.5, "label": "breaths per night", "suf": "+", "w": 240}], dim=True, pose="sleep", lamp="off")
sc("And each breath out has about *a hundred times* more carbon dioxide than the air you breathed in.", "wide",
   [B("○○○ CO₂ in each breath", [["breathed in", 1, BLU, "1×"], ["breathed out", 100, RED, "100×"]], at="hundred")], dim=True, pose="sleep", lamp="off")
sc("With the window and door shut, all that air has *nowhere to go*. It just builds up, hour after hour.", "wide",
   [P("nowhere to go", 470, 40, "nowhere", bg=RED, fg="#fff", rot=5)], pose="sleep", lamp="off", haze=(.1, .45), clock="12:30", ppm=(650, 900))
sc("Here's the scary part. Carbon dioxide has *no smell* and no color. You can't see it, and you can't feel it coming.", "wide",
   [IC("eye", 190, 100, "see", size=60), IC("nose", 290, 100, "smell", size=60), IC("co2", 390, 100, "color", size=60, bg="#eee"), P("can't feel it coming", 230, 200, "feel", bg=RED, fg="#fff", size=16)], dim=True, pose="sleep", lamp="off")
sc("And the smaller the room, the faster it fills up. A tiny bedroom can turn *stale* in just a couple of hours.", "wide",
   [S_("2 hrs", 30, 40, "couple", ic="alarm"), P("STALE", 30, 100, "stale", bg=RED, fg="#fff", size=18, rot=-5)], pose="sleep", lamp="off", haze=(.45, .6), clock="1:00", ppm=(950, 1050))

# ---------- D. THE NUMBERS
sc("Let's put some numbers on it. Outside, fresh air has about *four hundred* parts per million of carbon dioxide.", "wide",
   [IC("sun", 180, 100, "outside", size=56), M(0, 420, 270, 90, "four", w=170, title="○○○ outdoor air", dur=1.8), P("fresh ✓", 300, 210, "fresh", bg=GRN, fg="#fff")], dim=True, pose="sleep", lamp="off")
sc("Scientists say once a room goes over *one thousand*, the air is getting stale.", "wide",
   [M(420, 1000, 235, 80, "thousand", w=170, dur=2), P("over 1,000 = stale", 230, 200, "stale", size=15)], dim=True, pose="sleep", lamp="off")
sc("Now look at Jake's room. By one in the morning, it's already past one thousand.", "monitor",
   [], pose="sleep", lamp="off", haze=(.6, .65), clock="1:00", ppm=(1000, 1100), beep=True)
sc("By three, it's pushing *fifteen hundred*. Jake starts to toss and turn.", "bed",
   [P("toss & turn", 40, 40, "toss", bg=RED, fg="#fff", rot=-4)], pose="toss", lamp="off", haze=(.65, .8), clock="3:00", ppm=(1300, 1500))
sc("And by the time his alarm goes off, it's over *two thousand*. Sometimes way more.", "monitor",
   [P("2,000+", 40, 40, "two", bg=RED, fg="#fff", size=20, rot=-5)], pose="sleep", haze=(.85, 1), morning=True, clock="7:00", ppm=(1900, 2400), alarm=True)
sc("That's about *five times* more than the air outside. Sleep with a partner, or a dog on the bed, and it climbs even faster.", "wide",
   [B("○○○ CO₂ ppm", [["outside", 420, GRN, "420"], ["bedroom", 2100, RED, "2,100"]], x=40, y=30, w=210, at="five")], pose="sleep", partner=True, dog=True, haze=(.95, 1), morning=True, clock="7:01", ppm=(2400, 2500))

# ---------- E. WHAT IT DOES TO SLEEP
sc("So what does that actually do to you? The short answer: your body *never fully rests*.", "face",
   [P("never fully rests", 30, 40, "rests", bg=RED, fg="#fff", size=16, rot=-4)], pose="tired", haze=(.9, .9), morning=True, clock="7:05", ppm=(2400, 2400))
sc("Sleep comes in stages. Light sleep first, then *deep sleep*, where your brain and body actually recover.", "wide",
   [dict(k="stages", mode="good", x=160, y=70, w=320, at="stages", dur=3.5), P("🧠 recovery", 360, 190, "recover", bg=GRN, fg="#fff")], dim=True)
sc("Stuffy air keeps pulling you back up into *light sleep*. You toss, you turn, you wake up for a second, and you don't even remember it.", "wide",
   [dict(k="stages", mode="bad", x=160, y=70, w=320, at="stuffy", dur=4, title="○○○ sleep tracker · stuffy room"), P("toss & turn", 180, 190, "toss", bg=RED, fg="#fff", rot=-4)], dim=True, pose="toss", lamp="off")
sc("Researchers in Denmark actually tested this. When they *opened the windows* or turned on a fan, the air got fresher.", "window",
   [IC("flask", 30, 40, "researchers", size=50), P("🇩🇰 study", 30, 120, "denmark", bg="#fff")], pose="sleep", lamp="off", win="open", haze=(.6, .1), clock="2:00", ppm=(1500, 800))
sc("People slept *deeper*, woke up less, and even did better on concentration tests the next day.", "wide",
   [L("○○○ fresh air results", [["deeper sleep", "deeper", "check"], ["fewer wake-ups", "less", "check"], ["better focus", "concentration", "check"]])], dim=True, win="open")
sc("Now, to be clear, this isn't like carbon monoxide. It won't hurt you *overnight*. But it quietly steals the quality of your sleep.", "wide",
   [S_("not carbon MONOXIDE", 200, 90, "monoxide", ic="skull"), X(410, 80, "monoxide", size=36), P("steals sleep quality", 230, 170, "steals", bg=RED, fg="#fff", size=16, rot=-3)], dim=True)
sc("High carbon dioxide is linked to *headaches*, poor focus, and that slow, sluggish feeling all day long.", "wide",
   [L("○○○ high CO₂ linked to", [["headaches", "headaches", "cross"], ["poor focus", "focus", "cross"], ["sluggish all day", "sluggish", "cross"]])], dim=True)
sc("So that morning *headache*, the heavy head, the brain fog? It might not be Jake. It might be his room.", "face",
   [P("brain fog", 30, 40, "fog", bg="#fff", rot=-4), P("it's the ROOM", 30, 100, "room", bg=RED, fg="#fff", size=18, rot=4)], pose="tired", haze=(.9, .9), morning=True, clock="7:10", ppm=(2400, 2400))

# ---------- F. SIGNS
sc("How do you know if your bedroom is stale? Here are three signs.", "wide",
   [P("3 SIGNS", 260, 60, "signs", bg=RED, fg="#fff", size=24, rot=-4)], dim=True)
sc("Sign one. You wake up with a headache or a dry mouth, but it fades after you leave the room.", "face",
   [P("SIGN 1", 30, 30, "one", bg=RED, fg="#fff", size=16), S_("headache", 30, 80, "headache", ic="head")], pose="tired", haze=(.9, .9), morning=True, clock="7:12", ppm=(2400, 2400))
sc("Sign two. Your windows are foggy or wet on the inside in the morning.", "window",
   [P("SIGN 2", 30, 30, "two", bg=RED, fg="#fff", size=16), P("foggy glass", 30, 80, "foggy", bg="#fff")], pose="none", fog=True, haze=(.8, .8), morning=True, clock="7:12", ppm=(2400, 2400))
sc("Sign three. You step out, come back in, and the room smells *stuffy*. That's your nose telling you something.", "door",
   [P("SIGN 3", 150, 30, "three", bg=RED, fg="#fff", size=16), P("stuffy!", 150, 80, "stuffy", bg=RED, fg="#fff", rot=5)], pose="stand", door="open", haze=(.8, .8), morning=True, clock="7:30", ppm=(2400, 2400))

# ---------- G. MYTHS
sc("Okay, but wait. Isn't an open window how you *catch a cold*?", "window",
   [P("MYTH #1", 30, 30, "wait", bg=RED, fg="#fff", size=16), IC("virus", 30, 80, "cold", size=56, bg="#E9F7E4")], pose="none", haze=(.3, .3))
sc("Nope. Colds come from *viruses*, not from cool air. Fresh air won't make you sick.", "wide",
   [IC("virus", 200, 100, "viruses", size=60, bg="#E9F7E4"), dict(k="ic", ic="wind", x=310, y=100, at="cool", size=60), X(340, 90, "won't", size=34), P("BUSTED", 260, 200, "nope", bg=RED, fg="#fff", size=20, rot=6)], dim=True)
sc("In fact, sleep experts say the best bedroom temperature is around *sixty to sixty seven* degrees.", "wide",
   [dict(k="thermo", txt="60–67°F", x=220, y=100, at="sixty", size=34), P("best for sleep ✓", 250, 190, "degrees", bg=GRN, fg="#fff")], dim=True)
sc("Here's why. At night, your body temperature *naturally drops*. That's the signal that tells your brain it's time to sleep.", "wide",
   [B("○○○ body temp", [["evening", 98.6, RED, "98.6°"], ["night", 97.5, BLU, "97.5°"]], x=170, y=40, w=200, max=100, at="drops"), IC("moon", 400, 70, "sleep", size=54), IC("brain", 400, 150, "brain", size=50)], dim=True)
sc("A warm, stuffy room *fights* that signal. So you lie there, hot and restless, staring at the ceiling.", "bed",
   [P("🔥 hot & restless", 40, 40, "restless", bg=RED, fg="#fff", rot=4)], pose="toss", heat=True, lamp="off", haze=(.6, .8), clock="1:40", ppm=(1300, 1400))
sc("A cooler room actually helps your body *fall asleep faster* and stay asleep longer.", "wide",
   [IC("snow", 190, 100, "cooler", size=56), IC("zzz", 290, 100, "faster", size=56), IC("bolt", 390, 100, "longer", size=56), P("fall asleep faster", 230, 200, "faster", bg=GRN, fg="#fff", size=16)], dim=True)
sc("Myth number two. What about leaving the bedroom door open? It helps a little. But on its own, it's *usually not enough*.", "wide",
   [P("MYTH #2", 30, 30, "myth", bg=RED, fg="#fff", size=16), P("helps a little", 30, 80, "little", bg="#fff"), P("not enough", 30, 130, "enough", bg=RED, fg="#fff", rot=5)], pose="sleep", door="open", lamp="off", haze=(.8, .65), clock="3:00", ppm=(1800, 1600))
sc("Myth number three. Plants! Sorry, but you'd need *hundreds of plants* to make a real difference.", "wide",
   [P("MYTH #3", 30, 30, "myth", bg=RED, fg="#fff", size=16), P("× hundreds?!", 30, 80, "hundreds", bg=RED, fg="#fff", rot=6)], pose="sleep", plants=True, lamp="off", haze=(.8, .78), clock="3:00", ppm=(1800, 1780))
sc("Myth number four. An air purifier. It catches dust and pollen, but most of them *don't remove* carbon dioxide at all.", "wide",
   [P("MYTH #4", 30, 30, "myth", bg=RED, fg="#fff", size=16), S_("dust ✓", 30, 80, "dust"), S_("pollen ✓", 30, 125, "pollen"), S_("CO₂", 30, 170, "remove", ic="co2"), X(100, 162, "remove", size=30)], pose="sleep", purifier=True, lamp="off", haze=(.8, .8), clock="3:00", ppm=(1800, 1800))
sc("The only thing that really works is simple. *Fresh air* coming in, stale air going out.", "window",
   [P("fresh air IN", 30, 30, "coming", bg=BLU, fg="#fff", rot=-4), P("stale air OUT", 30, 80, "going", bg=RED, fg="#fff", rot=4)], pose="none", win="open", haze=(.7, 0))

# ---------- H. THE FIX
sc("So here's the easy fix. Just three steps. *Save this video* so you don't forget.", "wide",
   [IC("save", 180, 70, "save", size=70, bg="#E9F7E4"), L("○○○ 3 steps", [["air out", "three"], ["crack it", "three"], ["cool + blanket", "three"]], x=290, y=60, w=200, icons=False)], dim=True)
sc("Step one. About ten minutes before bed, open the window *all the way*. Let the whole room air out.", "window",
   [P("STEP 1", 30, 30, "step", bg=RED, fg="#fff", size=20, rot=-5), dict(k="clock", time="10 min", h=0, m=10, x=30, y=90, at="ten")], pose="window", win="opening", haze=(.7, 0), clock="10:50", ppm=(1200, 500), pause=1.5)
sc("Step two. Before you lie down, leave the window *cracked open*, just an inch or two, all night long.", "window",
   [P("STEP 2", 30, 30, "step", bg=RED, fg="#fff", size=20, rot=-5), P("1–2 inches", 30, 90, "inch", bg="#fff", rot=5)], pose="window", win="crack", haze=(0, 0), clock="11:00", ppm=(500, 500), pause=0.8)
sc("Even a tiny gap lets the stale air escape. And no, you *won't freeze*. I promise.", "wide",
   [P("won't freeze 👍", 470, 40, "freeze", bg=GRN, fg="#fff", rot=5)], pose="sleep", win="crack", lamp="off", haze=(.05, 0), clock="2:00", ppm=(650, 620))
sc("In winter, just ten minutes with the window wide open can swap out *most of the air* in the room.", "wide",
   [IC("snow", 170, 90, "winter", size=56), dict(k="clock", time="10 min", h=0, m=10, x=250, y=100, at="ten"), M(1800, 600, 360, 80, "most", w=150, dur=3, title="CO₂")], dim=True)
sc("Step three. Turn the heat down a little, and grab a *warmer blanket* instead.", "bed",
   [P("STEP 3", 30, 30, "step", bg=RED, fg="#fff", size=20, rot=-5), dict(k="thermo", txt="heat ↓", x=30, y=90, at="heat", size=18), S_("blanket", 30, 160, "blanket", ic="blanket")], pose="sleep", warm=True, win="crack", lamp="off", haze=(0, 0), clock="11:30", ppm=(550, 560))
sc("Warm body, cool fresh air. That's the *perfect combo* for deep sleep.", "face",
   [P("= DEEP SLEEP", 30, 40, "combo", bg=GRN, fg="#fff", size=18)], pose="sleep", warm=True, win="crack", lamp="off", haze=(0, 0), clock="3:00", ppm=(620, 640))

# ---------- I. SPECIAL CASES
sc("Live on a noisy street, or have bad allergies? Run a *ventilation fan*, and keep the bedroom door open.", "wide",
   [IC("noise", 30, 30, "noisy", size=46), IC("pollen", 30, 100, "allergies", size=46), P("fan ON", 30, 170, "fan", bg=BLU, fg="#fff", rot=5)], pose="sleep", door="open", fan=True, lamp="off", haze=(.4, .1), clock="1:00", ppm=(1000, 700))
sc("In summer, it's even easier. Put a *box fan* in the window, and let it pull cool air in all night.", "window",
   [IC("sun", 30, 30, "summer", size=50), P("box fan", 30, 100, "box", bg=BLU, fg="#fff", rot=5)], pose="none", win="open", fan=True, haze=(.3, 0))
sc("Got little kids? Use a *window lock* or a guard, so it only opens a few inches. Safe and fresh.", "wide",
   [IC("kid", 180, 90, "kids", size=56), IC("lock", 280, 90, "lock", size=56), P("opens a few inches", 180, 180, "inches", bg="#fff"), P("safe + fresh ✓", 350, 180, "safe", bg=GRN, fg="#fff")], dim=True)
sc("And if the air outside is really bad, like during wildfire smoke, keep the window closed that night and run a good filter instead.", "wide",
   [P("wildfire smoke?", 200, 70, "wildfire", bg=RED, fg="#fff", size=16, rot=-3), S_("window closed", 200, 130, "closed", ic="window"), S_("run a filter", 360, 130, "filter", ic="purifier")], dim=True)

# ---------- J. PROOF + RESULTS
sc("Want proof? Grab a cheap *carbon dioxide monitor*. You can find one for about thirty bucks.", "monitor",
   [S_("~$30", 40, 40, "thirty", ic="dollar", size=20, rot=4)], pose="stand", haze=(.2, .2), morning=True, clock="6:00", ppm=(800, 800))
sc("Put it next to your bed and watch the number climb. Once you see it, you'll *never sleep* with the window shut again.", "monitor",
   [], pose="sleep", lamp="off", haze=(.2, .9), clock="3:00", ppm=(700, 2200), beep=True)
sc("So Jake tried it. Window cracked, door open, heat down, warmer blanket. Seven nights in a row.", "wide",
   [dict(k="clock", time="night 1 → 7", h=11, m=0, x=30, y=30, at="seven")], pose="sleep", win="crack", door="open", warm=True, lamp="off", haze=(0, 0), clock="2:00", ppm=(650, 650))
sc("Look at the monitor now. Under eight hundred. All night long.", "monitor",
   [P("< 800 ✓", 40, 40, "eight", bg=GRN, fg="#fff", size=20)], pose="sleep", win="crack", warm=True, lamp="off", haze=(0, 0), clock="4:00", ppm=(760, 720))
sc("And the mornings? Totally different. No headache. Real energy. Jake actually wakes up *before* his alarm.", "window",
   [P("no headache ✓", 30, 30, "headache", bg=GRN, fg="#fff"), P("real energy ⚡", 30, 80, "energy", bg="#F7C948")], pose="window", win="opening", morning=True, haze=(0, 0), clock="6:50", ppm=(600, 480), pause=1.0)

# ---------- K. RECAP + CTA
sc("Let's recap. *Air out* before bed. Leave the window cracked. Turn the heat down, and use a warmer blanket.", "wide",
   [L("○○○ recap", [["air out before bed", "air", "check"], ["window cracked", "cracked", "check"], ["heat down", "heat", "check"], ["warmer blanket", "blanket", "check"]], x=170, y=40, w=300)], dim=True)
sc("Think about it. You spend about *a third of your life* in that bedroom. Make the air in there count.", "wide",
   [P("⅓ of your life", 30, 40, "third", bg=RED, fg="#fff", size=18, rot=-4), P("make it count", 30, 100, "count", bg=GRN, fg="#fff")], pose="sleep", win="crack", warm=True, lamp="off", haze=(0, 0), clock="2:00", ppm=(640, 640))
sc("Try it for just *one week*. And pay attention to how you feel in the morning.", "wide",
   [IC("cal", 190, 90, "week", size=70), S_("how do you feel?", 290, 110, "morning", ic="sun", size=16)], dim=True)
sc("Fewer headaches. More energy. A *better mood*. All from something that costs you nothing.", "wide",
   [S_("fewer headaches", 170, 60, "fewer", ic="head", size=15), S_("more energy", 330, 100, "energy", ic="bolt", size=15), S_("better mood", 190, 150, "mood", ic="heart", size=15), P("$0", 380, 170, "nothing", bg=GRN, fg="#fff", size=22, rot=6)], dim=True)
sc("*Subscribe for more* simple tricks that actually work. And send this to someone who always sleeps with the window shut!", "wide",
   [dict(k="pill", txt="🔔 SUBSCRIBE FOR MORE", x=190, y=90, at="subscribe", bg=RED, fg="#fff", size=22, anim="btn"), S_("send to a friend who sleeps window-shut", 180, 170, "send", size=13, ic="window")], dim=True, pose="window", win="open", morning=True)

# ---------- EXTRA SCENES (вставки)
def find(prefix): return next(i for i, s in enumerate(S) if s["text"].startswith(prefix))
def ins_after(prefix, text, cam="wide", els=None, pause=0.0, **st):
    cam = st.pop("cam", cam)
    i = find(prefix); S.insert(i + 1, {"text": text, "cam": cam, "st": st, "els": els or [], "pause": pause})
ins_after("So let's run a little experiment.", "Quick question before we start. Do you sleep with your window closed? Drop a *yes* or a *no* in the comments.", "wide",
   [P("YES or NO?", 250, 90, "yes", bg="#F7C948", size=24, rot=-4), S_("comment below 👇", 250, 160, "comments", size=14)], dim=True, pose="stand", win="open", door="open")
ins_after("And the smaller the room,", "Your body is smart. As carbon dioxide rises, your brain notices, and your sleep can get *lighter*, almost like it's nudging you to wake up and get some fresh air.", "face",
   [P("sleep gets lighter", 30, 40, "lighter", bg=RED, fg="#fff", rot=-3)], pose="toss", lamp="off", haze=(.55, .65), clock="1:30", ppm=(1050, 1150))
ins_after("Myth number four.", "Myth number five. I'll just open the window *in the morning*. Nice try. By then, you've already breathed stale air all night long.", "window",
   [P("MYTH #5", 30, 30, "five", bg=RED, fg="#fff", size=16), P("too late ⏰", 30, 80, "stale", bg="#fff", rot=4)], pose="window", win="opening", morning=True, haze=(.9, .6), clock="7:15", ppm=(2400, 1800), pause=0.6)
ins_after("Myth number five.", "And what about central air? Most home AC systems just *recirculate* the same indoor air. They cool it down, but they don't bring much fresh air in.", "ac",
   [P("AC = same air ↻", 20, 30, "recirculate", bg=BLU, fg="#fff", size=18, rot=-3), S_("cools ✓", 20, 90, "cool", size=14), S_("fresh air ✗", 20, 140, "fresh", size=14)], pose="sleep", ac=True, acLoop=True, lamp="off", haze=(.7, .7), clock="2:10", ppm=(1700, 1750))
ins_after("The only thing that really works", "Sure, screens and bedtime habits matter too. But fresh air is the easiest win, because it takes *zero willpower*.", "wide",
   [P("zero willpower 💪", 30, 30, "zero", bg=GRN, fg="#fff", rot=-3)], pose="none", win="open", haze=(0, 0))
ins_after("Put it next to your bed", "Let me know in the comments what your monitor shows. I bet you'll be *surprised*.", "wide",
   [S_("your number? 👇", 240, 100, "comments", ic="monitor", size=16)], dim=True)
ins_after("So Jake tried it.", "On night one, he noticed he wasn't waking up at three a.m. anymore. By night four, the morning *headaches* were gone.", "bed",
   [P("night 1: no 3 AM wake-ups", 30, 30, "one", bg="#fff", size=13), P("night 4: no headaches ✓", 30, 80, "four", bg=GRN, fg="#fff", size=13)], pose="sleep", win="crack", warm=True, lamp="off", haze=(0, 0), clock="3:00", ppm=(650, 650))
ins_after("Fewer headaches. More energy.", "And if this video helped you, hit that *like* button. It really helps the channel.", "wide",
   [dict(k="pill", txt="👍 LIKE", x=270, y=110, at="like", bg="#3E8EDE", fg="#fff", size=24, anim="btn")], dim=True)
ins_after("Stick around, because", "In this video, we'll follow Jake through one night, bust a few *myths*, and finish with a simple three step fix.", "wide",
   [L("○○○ in this video", [["one night with Jake", "night", "check"], ["myths busted", "myths", "check"], ["3-step fix", "three", "check"]], x=180, y=60, w=280)], dim=True)
ins_after("A cooler room actually helps", "And this gets even worse in *winter*. Windows stay shut for months, and the heat makes the air feel heavier and drier.", "wide",
   [IC("snow", 30, 30, "winter", size=50), P("shut for months", 30, 100, "months", bg=RED, fg="#fff", rot=-3)], pose="toss", heat=True, lamp="off", haze=(.8, .9), clock="2:30", ppm=(1800, 2000))
