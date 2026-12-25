"""X.002, V6. Instrument palette from V5 with a new motif and a cue-based arrangement."""
import numpy as np
from scipy.signal import butter,sosfilt,oaconvolve
from scipy.io.wavfile import write
import math
R=48000
rng=np.random.default_rng(2002)
music=np.zeros((R*180,2),dtype='float32')
fx=np.zeros_like(music)
air=np.zeros_like(music)
def time(d):
    return np.arange(int(R*d))/R
def hz(m):
    return 440*2**((m-69)/12)
def add(buf,t,x,p=0):
    i=int(round(t*R))
    x=x[:max(0,len(buf)-i)]
    if len(x):
        buf[i:i+len(x),0]+=x*np.sqrt(1-p)
        buf[i:i+len(x),1]+=x*np.sqrt(1+p)
def noise(d,l,h):
    a=sosfilt(butter(2,[l,h],fs=R,btype='bandpass',output='sos'),rng.normal(size=int(R*d)))
    return a/(np.std(a)+1e-8)
def bell(t,m,v,p=0,k=1):
    x=time(4.6*k);f=hz(m);a=x*math.tau*f
    y=np.zeros_like(x)
    for b,w,d in [(1,.77,1.25),(2.002,.28,.91),(3.008,.11,.45),(4.025,.052,.29),(5.03,.043,.14),(7.08,.015,.11)]:
        y+=w*np.exp(-x/(d*k))*(np.sin(a*b)+.33*np.sin(a*b*1.0018))
    y*=np.minimum(1,x/.005)*np.minimum(1,(4.6*k-x)/.3)
    add(music,t,y*v,p)
    add(fx,t,noise(.08,440,2700)*np.exp(-time(.08)*61)*v*.14,p)
def pad(t,m,v,d,p):
    x=time(d);f=hz(m)
    phase=math.tau*f*x+.058*np.sin(x*math.tau*4.3)
    y=np.sin(phase)+.45*np.sin(phase*1.003)+.21*np.sin(phase*1.997)+.09*np.sin(phase*2.995)
    y*=np.sin(x*np.pi/d)**1.6
    add(music,t,y*v,p)
def impact(t,v=1):
    x=time(1.7)
    y=np.sin(math.tau*(55*x+1.9*(1-np.exp(-x*42))))*np.exp(-x*4.8)
    add(fx,t,y*np.minimum(1,x/.002)*v*.27)
    add(fx,t,noise(.6,65,315)*np.exp(-time(.6)*9)*v*.061)
def tick(t,v=.1,p=0,h=1320):
    x=time(.155)
    y=(np.sin(math.tau*x*h)+.33*np.sin(math.tau*x*h*2.53))*np.exp(-x*49)
    y+=noise(.155,1100,8900)*np.exp(-x*170)
    add(fx,t,v*y*np.minimum(1,1400*x),p)
def whoosh(t,d,v,l=160,h=1830):
    x=time(d)
    y=noise(d,l,h)*np.sin(np.pi*x/d)**3
    add(air,t,y*v,-.33)
    add(air,t+.025,noise(d,l,h)*np.sin(np.pi*x/d)**3*v*.8,.62)
harm={
'A':[33,45,52,60,64,71],'F':[29,41,48,57,60,64],'C':[36,43,52,55,62,64],
'G':[31,43,50,57,59,62],'D':[38,45,53,57,60,64],'E':[28,40,52,56,59,64],
'B':[35,47,50,55,62,67]}
def notice(s):
    # The exact same pair of pitches returns three times.
    for dt,m in [(0,81),(.153,88)]:
        x=time(1.8)
        a=2*np.pi*hz(m)*x
        tone=(np.sin(a)+.143*np.sin(a*2.004)+.025*np.sin(a*3.09))*np.exp(-4.2*x)
        add(fx,s+dt,tone*.137*np.minimum(1,x/.006))
def felt(s,m,v):
    bell(s,m,v,-.22,1.29)
    if v>.09:bell(s+.015,m-12,v*.53,.32,1.1)
def chord(s,name,v,d=4.2,lift=0):
    notes=harm[name]
    for j,m in enumerate(notes[:5]):
        pad(s-.45,m,.037*v*(1 if j<3 else .65),d,[-.02,.07,-.6,.46,.18][j])
        if lift and j>1:pad(s-.18,m+12,lift*.015,d,-.43+.24*j)
def arpeggio(t,name,v,step=.375,n=8):
    for j in range(n):
        i=[1,2,3,4,5,4,3,2][j%8]
        bell(t+step*j,harm[name][i],v*(.88 if j%2 else 1),.39*np.sin(j*1.25),.67)
def theme(t,v,step=1.5):
    for j,m in enumerate([69,72,76,72,67,69,71,67]):
        felt(t+step*j,m,v*(1-.25*(j%2)))
def latch(s,v):
    for j in range(2):
        add(fx,s+.048*j,noise(.052,350,5500)*np.exp(-time(.052)*72)*.12*v)
        tick(s+.052*j,.10*v,.08,1704-645*j)
    impact(s,v)
def softwind(s,d,v):
    for p in [-.65,.65]:
        x=time(d)
        y=noise(d,100,1100)*np.sin(np.pi*x/d)**1.5
        add(air,s,y*v,p)
for t in [.22,94.22,160.22]:notice(t)
# A message sprouts a future.
for s in [4.13,7.02,8.5,9.82,11.65]:
    tick(s,.044,0,1130)
whoosh(3.72,1.22,.015)
for j,ch in enumerate('AFCGAFCDAGFC'):
    s=6+3*j
    v=.35+.075*min(j,9)
    chord(s,ch,v,4.5,min(j*.11,.86))
    bell(s,harm[ch][1],.122*v,-.11,1.13)
    if j>2:arpeggio(s,ch,.066*v)
    if 4<=j<=10:
        impact(s,.56*v)
        for k in range(4):
            tick(s+k*.75,.023,.35*(-1)**k,1340 if k%2 else 906)
            if j>=6:impact(s+k*.75,.22)
    if j in [5,8,9]:
        for k in range(7):tick(s+.375*k,.018,-.32,1810+k*30)
theme(4.5,.088)
theme(16.5,.119)
for s,m in [(21,76),(22,79),(23,81),(24,76),(26.5,72),(28.5,69),(30,76),(32,79),(33,81),(34.5,84),(36,76),(37.5,72),(39,67)]:
    felt(s,m,.105)
for s in [11.7,16.5,21,22,23,30]:impact(s,.84)
for s in [10.7,14.82,20.32,29.35,35.22]:whoosh(s,1.26,.025)
for i in range(1,49):
    u=math.acos(1-2*i/48)/math.pi
    tick(32+4*u,.061,-.46+.92*i/48,670+i*21)
latch(36,1.03)
# The beam tilts. The harmonic bed thins out under the unasked question.
for j,ch in enumerate('DFAEE'):
    s=42+3*j
    chord(s,ch,.63,4.9)
    bell(s,harm[ch][2],.08,-.27,1.26)
    for i in range(5):
        tick(s+.6*i,.014,.26,470)
for s,m in [(42,65),(45,69),(48,64),(49.5,60),(52.5,59),(55.5,56),(58,52),(61.6,57)]:
    bell(s,m,.118,-.2,1.55)
for s in [51.55,56.25]:
    whoosh(s-.48,.63,.017)
    latch(s,.76)
    for i in range(3):tick(s+.12+i*.16,.046*.5**i,-.12,525)
softwind(56,10,.009)
tick(63.42,.052,0,720)
# Long waits. Small ticks become the loudest thing left.
for j in range(19):
    tick(66+j,.056 if j<14 else .034,.27*(-1)**j,748 if j%2 else 502)
    tick(66.047+j,.016,-.11,1200)
for s,n,d in [(67.5,6,1.5),(70.5,23,2),(73.5,60,3)]:
    for i in range(n):
        tick(s+d*math.acos(1-2*(i+1)/n)/math.pi,.036,0,320+i*6)
    latch(s+d,.55)
for j,ch in enumerate('AFDEA'):
    s=66+3*j
    chord(s,ch,.44,5)
    bell(s,harm[ch][1],.104,.13,1.5)
for s,m in [(66,69),(69,65),(72,64),(76.5,59),(80.5,57),(84.5,52),(89,57)]:
    bell(s,m,.125,.08,1.37)
whoosh(80.1,2.4,.017,140,720)
softwind(83,10,.015)
for i in range(80):
    tick(85+5*rng.random(),rng.uniform(.002,.012),rng.uniform(-.7,.7),rng.uniform(2200,4500))
# Second message. The same motif restarts, then compresses until it breaks.
theme(94.8,.10,1.2)
for j,ch in enumerate('AFCGAD'):
    s=96+3*j
    chord(s,ch,.72+.065*j,4.5,.29)
    arpeggio(s,ch,.066,3/(8+2*j),8+2*j)
    impact(s,.52+.064*j)
for j in range(88):
    t=99+14.45*(1-(1-j/88)**1.42)
    tick(t,.036,.4*np.sin(j*.1),547+j*6)
for j,m in enumerate([69,72,76,72,67,69,71,76,79,81,79,83]):
    bell(105+.717*j,m,.077,.2*(-1)**j,.67)
for s in [99,104.5,109,112.6]:whoosh(s-.5,1.27,.022)
for bus in (music,fx,air):
    bus[round(113.64*R):114*R]*=np.linspace(1,0,114*R-round(113.64*R))[:,None]
    bus[114*R:]=0
# The mirror and the hundreds of ordinary afternoons.
for j,ch in enumerate('DFCAFCG'):
    s=117+j*3
    chord(s,ch,.5+.082*j,4.8,.62 if j>=3 else 0)
    if j>=3:arpeggio(s,ch,.044)
for t,m in [(115.75,57),(117.5,65),(119,69),(122,67),(124,64),(126,69),(127.5,72),(129,76),(130.5,79),(131.5,76),(133.5,74),(135,71),(136.5,67)]:
    felt(t,m,.116)
softwind(123.5,16,.013)
for p in [-.78,.78]:
    x=time(11.98)
    y=(noise(11.98,47,209)*.032+noise(11.98,450,2070)*.009)*np.sin(np.pi*x/11.98)**1.64
    add(air,125.44+p*.41,y,p)
for j in range(24):
    t=126.78+j*.45
    for offset in [0,.095]:
        x=time(.2)
        y=(noise(.2,130,670)*.74+np.sin(math.tau*99*x))*np.exp(-x*23)
        add(fx,t+offset,y*.054*math.sin(math.pi*(j+.5)/24),.64*(j/12-1))
for i,m in enumerate([60,64,67]):
    x=time(3.7)
    add(air,125.2+i*.04,np.sin(math.tau*hz(m)*(x-.005*x*x))*np.sin(np.pi*x/3.7)**2*.018,-.63)
# Still water. A small note replaces the hard mechanical lock.
for t,m in [(138.55,60),(142.5,67),(146,69),(148.25,64),(151.5,72),(153.67,67),(155.84,64)]:
    bell(t,m,.106,-.23,1.55)
softwind(137,23,.009)
for t,ch in [(139,'C'),(145,'A'),(151,'F'),(155,'C')]:chord(t,ch,.36,6.6)
for s,m in [(165,57),(167.4,60),(169,64),(170.5,69),(174.56,60),(175.86,64),(176.42,67)]:
    bell(s,m,.11,-.14,1.35)
for t in [165.6,166.1,166.68,167.8,168.33,169,169.38,169.91]:tick(t,.023,.18,716)
tick(170.5,.057,0,527);tick(170.53,.021,.08,1170)
chord(165,'F',.47,6);chord(169.5,'A',.51,5.3);chord(174.38,'C',.54,5.2)
for j in range(2):
    x=time(2.1)
    ir=noise(2.1,220,5900)*np.exp(-x*3.25)*np.minimum(1,x/.06)
    ir*=.31/np.linalg.norm(ir)
    music[:,j]+=oaconvolve(music[:,j]+.24*fx[:,j],ir)[:len(music)]
mix=music+fx+air
mix[-R*2:]*=np.linspace(1,0,R*2)[:,None]
mix=np.tanh(mix*1.42)*.88
write('out/score.wav',R,(mix*32767).astype('<i2'))
print('peak',np.max(abs(mix)),'rms',np.sqrt(np.mean(mix**2)))
