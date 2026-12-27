# python3 audio.py plan.json model.onnx out.wav  — дауыс + өз ырғағымыз (120 BPM)
import sys,json,wave,numpy as np
from piper import PiperVoice,SynthesisConfig
P=json.load(open(sys.argv[1]));SR=22050;N=int(P['dur']*SR);R=np.random.default_rng(3)
V=PiperVoice.load(sys.argv[2])
import re,difflib
from faster_whisper import WhisperModel
WM=WhisperModel('base.en',compute_type='int8',cpu_threads=1);RAW={}
nz=lambda x:re.sub('[^a-z]','',x.lower().replace('mr.','mister'))
def hear(a):
    b=np.concatenate([np.zeros(6000),a/abs(a).max()*.7,np.zeros(9000)]);n=int(len(b)*16000/SR)
    b=np.interp(np.arange(n)*SR/16000,np.arange(len(b)),b).astype('float32')
    return ' '.join(x.text for x in WM.transcribe(b,beam_size=1,language='en',condition_on_previous_text=False)[0])
def say(t,mx):   # бірнеше дубль → ең анық естілгені (whisper тексереді)
    base=t.rstrip('.!?');best=None;n=0
    for ls in(1.2,1.1,1.0,1.25,1.05,.95,.9,.85,.8):
        for v in dict.fromkeys([t,base+'.',base+'!',base.replace(',','')+'.']):
            a=np.concatenate([c.audio_int16_array for c in V.synthesize(v,SynthesisConfig(length_scale=ls))])/32768.
            i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-200):i[-1]+900]
            over=len(a)/SR>mx
            if over and best is not None:continue
            n+=1;h=hear(a);q=difflib.SequenceMatcher(None,nz(t),nz(h)).ratio()-(1 if over else 0)
            if best is None or q>best[0]:best=(q,a,h)
            if q>.985 or n>=16:break
        else:continue
        break
    q,a,h=best;print(f'q={q:.2f} {len(a)/SR:.2f}/{mx:.2f}',t,'|',h.strip());return a/abs(a).max()*.85
vo=np.zeros(N+SR);mu=np.zeros(N+SR)
def put(b,a,t,g=1.):
    i=int(t*SR);a=a[:len(b)-i];b[i:i+len(a)]+=a*g
def clean(t):
    for k,v in P.get('say',{}).items():t=t.replace(k,v)
    import re;t=t.replace('POLO','Polo').replace('WENDA','Wenda').replace('MR.','Mister').replace('Mr.','Mister').replace('Wait...','Wait,');t=re.sub(r"\b[A-Z']{2,}\b",lambda m:m[0].lower(),t).replace('?!','?').replace('...','.').replace(':','')
    return t[:1].upper()+t[1:]
put(vo,say(clean(P['hook']),1.38),.05);put(vo,say(clean(P['subs'][0]['text']),1.4),1.45)
for q in P['subs'][1:]:put(vo,say(clean(q['text']),q['t1']-q['t0']-.1),q['t0']+.04)
put(vo,say(clean(P['ask']),1.4),P['cta']+.05);put(vo,say(clean(P['button']),1.3),P['cta']+1.55)
T=lambda d:np.arange(int(d*SR))/SR
def kick():t=T(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13)
def hat():t=T(.06);n=R.standard_normal(len(t));return np.diff(n,prepend=0)*np.exp(-t*70)*.4
def clap():t=T(.16);n=R.standard_normal(len(t));return np.diff(n,prepend=0)*np.exp(-t*28)*.5
def hit():t=T(1.1);return (np.sin(2*np.pi*(38*t+6*(1-np.exp(-t*12))))+.25*np.convolve(R.standard_normal(len(t)),np.ones(12)/12,'same'))*np.exp(-t*4)
def whoosh(d=.35):t=T(d);return np.convolve(R.standard_normal(len(t)),np.ones(5)/5,'same')*(t/d)**2.5
HZ=lambda m:440*2**((m-69)/12)
A=[(750,130),(1200,160),(2600,250)];O=[(500,110),(900,150),(2400,250)];U=[(350,90),(800,120),(2300,250)];I=[(320,90),(2200,220),(3000,300)]
TIM=dict(oren=('v',A),raddy=('v',O),clukr=('bell',0),funbot=('sq',0),vineria=('v',A),gray=('v',U),brud=('v',U),garnold=('sq',0),owakcx=('v',I),sky=('v',U),sun=('v',A),durple=('v',O),tree=('v',U),simon=('pluck',0),tunner=('whistle',0),computer=('sq',0),wenda=('v',I),pinki=('v',A),jevin=('v',O),polo=('v',A))
def note(ch,ph,m,d):
    t=T(d);f=HZ(m+{1:0,2:-1,3:0,4:-12}[ph]);vib={1:.004,2:.02,3:.03,4:.012}[ph]
    phs=2*np.pi*f*(t+vib*np.sin(2*np.pi*(5.5 if ph!=3 else 9)*t)/(2*np.pi*5.5))
    kd,F=TIM[ch]
    if kd=='bell':w=np.sin(phs)*np.exp(-t*5)+.5*np.sin(phs*2.76)*np.exp(-t*8)+.25*np.sin(phs*5.4)*np.exp(-t*12)
    elif kd=='sq':w=np.tanh(4*np.sin(phs))+.3*np.sin(2*phs)
    elif kd=='whistle':w=np.sin(phs)+.06*R.standard_normal(len(t))
    elif kd=='pluck':w=sum(np.sin(k*phs)*np.exp(-t*(3+2*k))/k for k in range(1,8))
    else:
        w=0
        for k in range(1,24):
            if k*f>7000:break
            w=w+np.sin(k*phs)/k**.6*(.06+sum(np.exp(-((k*f-c)/b)**2) for c,b in F))
    w=w/(abs(w).max()+1e-9)
    if ph==3:w=np.tanh(w*6)*.7+.12*R.standard_normal(len(t))
    if ph==4:w=w*.55+np.convolve(R.standard_normal(len(t)),np.ones(6)/6,'same')*.5
    if ph==2:w*=1-.35*(np.sin(2*np.pi*11*t)>0)
    e=np.minimum(1,t/.02)*np.minimum(1,(d-t)/.07);return w*e
MEL=dict(oren=[60,63,67,63],raddy=[48,48,51,55],clukr=[72,75,79,72],funbot=[72,79,72,84],vineria=[67,70,72,75],gray=[63,62,60,58],brud=[48,51,48,46],garnold=[67,63,67,72],owakcx=[72,72,75,79],sky=[75,72,70,67],sun=[60,67,72,67],durple=[43,46,48,51],tree=[48,46,43,46],simon=[79,84,82,75],tunner=[84,82,79,75],computer=[84,72,79,87],wenda=[75,79,75,72],pinki=[72,75,79,82],jevin=[48,50,51,43],polo=[60,63,65,67])
K,H,C=kick(),hat(),clap()
put(mu,whoosh(1.2),0,.35);put(mu,hit(),1.2,.8)
s0=P['chars'][0]['start'];put(mu,whoosh(),s0-.35,.3)
for b in range(int((P['dur']-s0)*4)):
    t=s0+b*.25
    if t>=P['cta']+2.5:break
    if b%4==0:put(mu,K,t,.75)
    if b%8==4:put(mu,C,t,.3)
    if b%2==1:put(mu,H,t,.18)
    if b%2==0:
        m=[36,36,39,34][(b//8)%4];x=T(.24);put(mu,np.tanh(2*np.sin(2*np.pi*HZ(m)*x))*np.exp(-x*7),t,.25)
for c in P['chars']:
    for k in range(16):
        t=c['start']+k*.5;n=min(5,1+int(k*.5//1.5));m=MEL[c['id']][k%4]
        for ph in([1,2,3,4] if n==5 else [n]):put(mu,note(c['id'],ph,m,.46),t,(.34 if n<5 else .2)*(.7 if ph==3 else 1))
    for ph in range(1,5):put(mu,whoosh(.25),c['start']+1.5*ph-.25,.22)
    put(mu,hit(),c['start']+3,.6);put(mu,hit(),c['start']+6,.4)
put(mu,hit(),P['cta'],.7)
act=(np.convolve(abs(vo),np.ones(400)/400,'same')>.012).astype(float)
hold=(np.convolve(act,np.ones(int(.16*SR)),'same')>.5).astype(float)  # сөз айналасында музыка түседі
duck=np.convolve(hold,np.ones(int(.06*SR))/int(.06*SR),'same');mu*=1-.86*duck
mu=np.tanh(mu)*(0 if len(sys.argv)>4 else 1)
y=(vo+mu*.6)[:N];y=y/abs(y).max()*.92
f=T(.4);y[-len(f):]*=1-f/.4
w=wave.open(sys.argv[3],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
