"""Score, foley and stereo room for X002. Run from film/ after opening.f32 is made."""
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
sections=[
 (15,'AFCG',.8),(27,'ADF',.32),(36,'AFCDAG',.62),(54,'FDGCFA',.76),
 (72,'G',.23),(75,'AFCGADFE',.9),(99,'ADC',.46),(108,'FCAGDFACGF',.84),
 (138,'DC',.5),(144,'FCGA',1.0),(156,'FDGC',.8),(168,'FGC',.72)]
for start,seq,amp in sections:
    for bar,sym in enumerate(seq):
        t=start+3*bar;ch=harm[sym]
        bright=144<=t<168
        if t in (27,30,72,99,141,153):continue
        if 45<=t<=69:amp=.52
        for i,m in enumerate(ch[:5]):
            pad(t-.3,m,.037*amp*(1 if i<3 else .64),4.6,[-.03,.08,-.56,.6,.43][i])
            if bright and i>1:pad(t,m+12,.012,4.1,-.44)
        bell(t,ch[1],.125*amp,-.17,1.2)
        if 75<=t<96 or 108<=t<138 or bright:
            impact(t,.52 if not bright else .32)
            for u,i in enumerate([2,3,4,5,3,4,2,3]):
                if u==0 or (u in (3,6) and bar%2):continue
                bell(t+u*.375,ch[i],.065*amp*(.54+.45*rng.random()),rng.uniform(-.58,.58),.67)
        elif bar%2==0:
            bell(t+.75,ch[3],.074*amp,.38)
        if 36<=t<69 or 75<=t<96:
            for j in range(4):tick(t+.75*j,.017,-.53 if j%2 else .52,740 if j%2 else 1130)
# A recurring five-note phrase opens out into a longer line at the train.
for start,level,notes in [
 (15,.93,[(0,69),(1.5,72),(3,76),(4.5,69),(6.75,67),(8.25,64),(9,62)]),
 (30,.8,[(0,57),(2.5,64),(3.2,60)]),
 (36,.65,[(0,69),(1.5,72),(3,76),(6,67),(9,65),(10.5,64),(13.5,60),(15,59)]),
 (54,.63,[(0,69),(3,65),(4.5,64),(7.5,62),(9,60),(12,64),(13.5,69),(16.5,64)]),
 (75,.85,[(0,69),(1.5,72),(3,76),(4.5,72),(6,67),(7.125,69),(9,71),(12,72),(12.75,71),(13.5,69),(15,65),(17.25,64),(18,60),(19.5,62)]),
 (99,.6,[(0,57),(3,62),(4.5,64),(6,67)]),
 (108,.83,[(0,69),(1.5,72),(3,76),(5.25,67),(6,69),(10.5,62),(12,65),(13.5,64),(15,60),(18,64),(19.5,69),(21,72),(22.5,76),(24,74),(27,72)]),
 (138,.6,[(0,65),(1.5,64),(2.25,62),(3,60)]),
 (144,.98,[(0,69),(1.5,72),(3,76),(4.5,79),(5.25,76),(6,74),(7.5,71),(9,69),(11.25,67),(12,65),(13.5,69),(15,64),(18,62),(20.25,67),(21,64)]),
 (168,.85,[(0,69),(1.5,72),(3,74),(4.5,71),(6,72),(6.13,76),(6.28,79),(9,60)])]:
    for j,(dt,key) in enumerate(notes):
        bell(start+dt,key,.12*level,(-1)**j*.22,1.16)
for t in [15,16.5,18,19.5,27.7,30,36,45,54,60.75,75,96,102,108,114,120,126,129,144,154,165,174]:
    impact(t,.85)
    tick(t,.105,h=1190 if t in (15,16.5,18) else 610)
for t in [14.4,18.9,25.9,27.7,35.3,41.2,49.4,53.25,60,74,95.3,101.15,106.8,113.34,119.34,125.34,137.3,143.1,153.8,164.4,173]:
    whoosh(t,1.14,.024)
# Projector mechanism and a synthetic auditorium.
for i in range(153):
    tick(15+i/13,.018+.008*(i%3==0),-.48,315+13*(i%5))
for p in [-.75,.7]:
    x=time(6)
    applause=noise(6,475,5600)*.012*np.sin(np.pi*x/6)**1.9
    add(air,20,applause,p)
    for i in range(104):
        s=rng.random()
        add(air,20+s*5.8,noise(.09,600,2450)*np.exp(-time(.09)*62)*.053*np.sin(np.pi*s),p)
for i in range(49):
    tick(36+.028*i,.031,2*i/49-1,560+18*i)
    tick(42+(i%9)*.23+(i//9)*.045,.021,(-.5 if i<23 else .5),1160+7*i)
for i in range(2):
    for j in range(20):tick(54+i*6.75+j*.085,.019,.4,934+j*21)
for i in range(225):
    tick(75+i*.092,.011+.009*(i%8==0),.63*math.sin(i*.05),450+(i%2)*270)
whoosh(82.18,2,.043,85,670)
for t in [96,108,114,120,126,144,154]:
    for j in range(2):
        add(fx,t+.054*j,noise(.065,350,6400)*np.exp(-time(.065)*69)*.14)
        tick(t+.06*j,.08,.12,1920-670*j)
    if 108<=t<138:
        for i in range(7):tick(t-.45+.07*i,.036,.1,500+i*67)
# Window ambience, close rolling noise, a distant whistle and rail joints.
for p in [-.82,.82]:
    x=time(24)
    y=noise(24,140,1250)*np.sin(np.pi*x/24)**1.4
    add(air,137,y*.015,p)
    x=time(12)
    y=(noise(12,47,210)*.038+noise(12,450,3200)*.013)*np.sin(np.pi*x/12)**1.6
    add(air,142.7+p*.47,y,p)
for j in range(24):
    t=144.65+j*.375
    for d in [0,.094]:
        x=time(.2)
        y=(noise(.2,130,670)*.78+np.sin(math.tau*99*x))*np.exp(-x*24)
        add(fx,t+d,y*.062*math.sin(math.pi*(j+.5)/24),.64*(j/12-1))
for i,m in enumerate([61,65,68]):
    x=time(3.7)
    add(air,142.1+i*.04,np.sin(math.tau*hz(m)*(x-.005*x*x))*np.sin(np.pi*x/3.7)**2*.021,-.63)
for j in range(2):
    x=time(2.1)
    ir=noise(2.1,220,5900)*np.exp(-x*3.25)*np.minimum(1,x/.06)
    ir*=.29/np.linalg.norm(ir)
    music[:,j]+=oaconvolve(music[:,j]+.26*fx[:,j],ir)[:len(music)]
mix=music+fx+air
intro=np.fromfile('out/opening.f32','<f4')
mix[:len(intro)]+=intro[:,None]*.84
mix[:R*14]=intro[:R*14,None]*.84
mix[-R*2:]*=np.linspace(1,0,R*2)[:,None]
mix=np.tanh(mix*1.31)*.89
write('out/score.wav',R,(mix*32767).astype('<i2'))
print('peak',np.max(abs(mix)),'rms',np.sqrt(np.mean(mix**2)))
