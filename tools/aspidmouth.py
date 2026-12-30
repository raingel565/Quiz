"""Пасть Аспида: губы с толщиной, дёсны, нёбо, язык, щёки, глотка и зубы из десны → assets/aspid/mouth.bin.
Берёт линию губ прямо с кожи (assets/aspid/body.bin), поэтому сидит точно по модели. Запуск: python3 tools/aspidmouth.py (нужны numpy, scipy, trimesh)."""
import struct,json,os,numpy as np,trimesh
from scipy.ndimage import gaussian_filter1d as gf
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','aspid');rng=np.random.default_rng(4)
nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def rot(q,v):u=q[:3];return v+2*np.cross(u,np.cross(u,v)+q[3]*v)
b=open(D+'/body.bin','rb').read();n=struct.unpack('<I',b[:4])[0];H=json.loads(b[4:4+n]);e=H['parts']['shell'];g=lambda o,c,t:np.frombuffer(b,t,c,4+n+o);m=e['n']
P0=g(e['p'],m*3,'<u2').reshape(-1,3)/65535*e['sz']+e['lo'];S=g(e['s'],m,'<u2')/65535*1.2-.1;J=g(e['j'],m,'u1')/255;I=g(e['i'],e['ic'],'<u2').reshape(-1,3)
FX=np.array(H['fix'],float);P=rot(FX,P0);IF=FX*[-1,-1,-1,1]   # выровненная голова: x назад, y вверх, z вбок
# ── край пасти: петля свободных рёбер кожи
key=np.unique(P0.round(4),axis=0,return_inverse=True)[1].ravel();rep=np.zeros(key.max()+1,int);rep[key]=np.arange(m);E=np.sort(key[np.vstack([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]])],1);u,c=np.unique(E,axis=0,return_counts=True);B=u[c==1]
q=P[rep[B]];B=B[(q[...,0]<-.125).all(1)&(q[...,1]>-.085).all(1)];v=rep[np.unique(B)];v=v[S[v]<.03]
def lip(sel):
    p=P[sel];a=np.arctan2(p[:,2]/.13,-(p[:,0]+.134)/.21);o=np.argsort(a);p,a=p[o],a[o];t=np.linspace(-np.pi/2,np.pi/2,241);c=np.stack([np.interp(t,a,p[:,k]) for k in range(3)],1);c[0]=c[1];c=np.stack([gf(c[:,k],9,mode='nearest') for k in range(3)],1);m_=c[::-1]*[1,1,-1];c=c*.6+m_*.4
    l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))];w=np.linspace(0,l[-1],NQ);return np.stack([np.interp(w,l,c[:,k]) for k in range(3)],1)
NQ=81
UP,LO=lip(v[J[v]<.5]),lip(v[J[v]>.5]);UP[:,1]=np.minimum(UP[:,1],-.012-.25*(UP[:,0]+.33).clip(0));print('губы',UP[0].round(3),UP[NQ//2].round(3),LO[NQ//2].round(3),LO[0].round(3))
xs=np.linspace(-.16,-.06,11);jx=np.array([J[(abs(P[:,0]-x)<.012)&(P[:,1]<-.08)&(S<.05)].mean() for x in xs]);jx=np.maximum.accumulate(jx[::-1])[::-1];jx[0]=1;jf=lambda x:np.interp(x,xs,jx);print('челюсть по x',jx.round(2))
OUT={'mouth':[], 'teeth':[]}
def put(k,V,F,C,Jw,cl=0):
    V=np.asarray(V,float);F=np.asarray(F,int);C=np.broadcast_to(C,(len(V),3)).astype(float);Jw=np.broadcast_to(Jw,len(V)).astype(float);OUT[k].append((V,F,C.copy(),Jw.copy(),np.full(len(V),cl)))
def grid(nu,nv,flip):
    i,j=np.meshgrid(np.arange(nu-1),np.arange(nv-1),indexing='ij');a=(i*nv+j).ravel();F=np.vstack([np.stack([a,a+1,a+nv],1),np.stack([a+1,a+nv+1,a+nv],1)]);return F[:,::-1] if flip else F
LIP=np.array([.125,.140,.140]);GUM=np.array([.185,.034,.044]);PAL=np.array([.40,.105,.095]);FLR=np.array([.34,.070,.072]);TNG=np.array([.43,.115,.125]);DRK=np.array([.018,.0015,.0025])
tx=np.array([(-.40,0),(-.17,0),(-.10,.5),(-.055,.93),(-.025,1)]);dark=lambda x:np.interp(x,tx[:,0],tx[:,1])[...,None]
shade=lambda C,x:C*(1-dark(x))+DRK*dark(x)
def inward(c):
    t=nz(gf(np.gradient(c,axis=0),3,axis=0,mode='nearest'));n_=nz(np.stack([-t[:,2],0*t[:,0],t[:,0]],1));return n_*np.sign((n_*(np.array([-.17,0,0])-c)).sum(1))[:,None]
# ── челюсти: валик губы, десна, нёбо или дно пасти
PR=np.array([(.013,.046),(.013,.030),(.0085,.012),(.0015,.0035),(-.0005,-.0025),(.0030,-.0070),(.008,-.0065),(.011,-.0050),(.015,-.0085),(.021,-.0085),(.026,-.003),(.030,.007),(.034,.016)])
def jaw(c,up):
    n_=inward(c);nu=len(c);f=np.interp(abs(np.linspace(-1,1,nu)),[0,.25,.5,1],[.78,.9,1,1])[:,None];sg=1 if up else -1;ps=[];cs=[]
    ax=np.linspace(-1,1,nu)
    for i,(d,y) in enumerate(PR):
        w=.0010*np.sin(np.arange(nu)*1.9+i)+.0008*rng.normal(size=nu);p=c+n_*(d*f+(w[:,None] if i<6 else 0));p[:,1]+=sg*(y if up else min(y,.030+.1*(y-.03)));ps.append(p);cs.append(shade((LIP*(1.25 if i in(3,4) else 1) if i<6 else GUM*(.8 if i in(6,7) else 1.1 if i<10 else .85)),p[:,0]))
    G=ps[-1];mid=G*[1,1,0]+[0,0,0];mid[:,0]=G[:,0]*.9-.17*.1+.0;mid[:,1]+=(np.interp(G[:,0],[-.32,-.25,-.14],[.006,.016,.022]) if up else -np.interp(G[:,0],[-.32,-.25,-.14],[.004,.010,.014]))
    nw=9
    for i in range(1,nw+1):
        w=i/nw;p=G*(1-w)+mid*w;h=np.sin(w*np.pi/2)**.8;p[:,1]=G[:,1]*(1-h)+mid[:,1]*h
        if up:rg=.0022*np.sin(p[:,0]*230+w*2.2)*np.sin(np.pi*min(1,w*1.15))*(w<.88);p[:,1]-=rg+.0045*np.exp(-((1-w)/.09)**2)
        col=(PAL if up else FLR)*(1+(.35*(rg/.0022)[:,None] if up else 0))*(.85+.25*w);ps.append(p);cs.append(shade(np.broadcast_to(col,p.shape),p[:,0]))
    nv=len(ps);V=np.stack(ps,1).reshape(-1,3);C=np.stack(cs,1).reshape(-1,3);put('mouth',V,grid(nu,nv,not up),C,0 if up else jf(V[:,0]));return n_
nU=jaw(UP,1);nL=jaw(LO,0)
# ── щёки и глотка: труба, которая тянется вместе с челюстью
K=np.array([(-.156,.106,-.004,-.092),(-.134,.121,.002,-.096),(-.10,.116,.000,-.094),(-.07,.094,-.008,-.083),(-.045,.070,-.014,-.074),(-.025,.040,-.026,-.062)]);nx=22;na=44;x=np.linspace(K[0,0],K[-1,0],nx);w,yt,yb=[np.interp(x,K[:,0],gf(K[:,i],.4,mode='nearest')) for i in(1,2,3)]
a=np.arange(na+1)/na*2*np.pi;V=[];C=[];Jt=[]
for i in range(nx):
    ys=-.052;up=np.sin(a)>=0;rp=1+.030*np.sin(x[i]*150)*np.interp(x[i],[-.12,-.05],[0,1])+.018*np.sin(a*9+i*.5);ca,sa=np.sign(np.cos(a))*abs(np.cos(a))**.82,np.sin(a);y=np.where(up,ys+(yt[i]-ys)*abs(sa)**.85*rp,ys-(ys-yb[i])*abs(sa)**.85*rp);z=w[i]*ca*(1-.03*np.sin(a*14+i*.7)*(abs(sa)<.6));V.append(np.stack([np.full(na+1,x[i]),y,z],1))
    sd=abs(sa);C.append(shade((PAL if 0 else FLR)*(.75+.35*sd[:,None]),np.full(na+1,x[i])));Jt.append(jf(x[i])*np.clip(.5-(y+.055)/.022,0,1))
V=np.vstack(V);put('mouth',V,grid(nx,na+1,0),np.vstack(C),np.hstack(Jt),1);z=len(V);put('mouth',np.vstack([V[-(na+1):],V[-(na+1):].mean(0)]),[[j,j+1,na+1] for j in range(na)],DRK*.5,0,1)
# ── язык: толстый у корня, желобок посередине, раздвоенный кончик
nt=34;nk=20;V=[];C=[];Jt=[];fl=np.interp;t=np.linspace(0,1,nt);X=-.112-.170*t;yf=np.interp(X,LO[:NQ//2+1,0][np.argsort(LO[:NQ//2+1,0])],LO[:NQ//2+1,1][np.argsort(LO[:NQ//2+1,0])])
for i in range(nt):
    W=np.interp(t[i],[0,.25,.6,.86,1],[.030,.040,.034,.021,.004]);Hh=np.interp(t[i],[0,.3,.7,1],[.013,.016,.012,.0035]);an=np.arange(nk+1)/nk*2*np.pi;z=W*np.cos(an);y=Hh*np.sin(an);gr=np.exp(-(z/(W*.22))**2);y=y-np.where(np.sin(an)>0,Hh*.22*gr,0);bz=.0012*np.sin(z*900)*np.sin(X[i]*700)*(np.sin(an)>0)
    fk=np.interp(t[i],[.86,1],[0,.020]);xx=X[i]+fk*np.exp(-(z/(W*.45+1e-4))**2);V.append(np.stack([np.broadcast_to(xx,nk+1),yf[i]-.021+Hh*.35+y+bz+.010*np.sin(t[i]*2.6)**2-.016*np.clip(1-t[i]/.22,0,1)**1.5,z],1));C.append(shade(TNG*(.80+.3*t[i])*(1-.35*gr[:,None]*(np.sin(an)>0)[:,None]),np.full(nk+1,X[i])));Jt.append((1-.14*np.interp(t[i],[.1,.8],[0,1])*np.ones(nk+1)))
V=np.vstack(V);put('mouth',V,grid(nt,nk+1,0),np.vstack(C),np.hstack(Jt))
# ── зубы: корень в десне, изгиб назад, клыки крупнее; верхние снаружи нижних и стоят в промежутках
RT=np.array([.30,.17,.075]);IV=np.array([.74,.64,.45]);TP=np.array([.90,.85,.72])
def tooth(a,d,back,L,r,Jw):
    rows=9;k=10;d=nz(d);bk=nz(back-d*(back@d));sd=np.cross(d,bk);V=[];C=[];uu=np.linspace(0,1,rows)
    for u in uu[:-1]:
        cc=a+d*L*u+bk*L*.24*u**2.1;R=r*(1-u**1.55)**.80;an=np.arange(k)/k*2*np.pi;V.append(cc+R*(np.cos(an)[:,None]*bk*1.12+np.sin(an)[:,None]*sd*.92)*(1+.035*np.cos(an*5))[:,None]);co=RT*(1-min(1,u/.30))+IV*min(1,u/.30) if u<.30 else IV+(TP-IV)*(u-.3)/.7;C.append(np.broadcast_to(co,(k,3)))
    V.append((a+d*L+bk*L*.24)[None]);C.append(TP[None]);n_=k*(rows-1);F=[[i*k+j,i*k+(j+1)%k,(i+1)*k+j] for i in range(rows-2) for j in range(k)]+[[i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j] for i in range(rows-2) for j in range(k)]+[[(rows-2)*k+j,(rows-2)*k+(j+1)%k,n_] for j in range(k)]
    V=np.vstack(V);F=np.array(F);t_=trimesh.Trimesh(V,F,process=False);F=F if np.einsum('ij,ij->i',V[F[:,0]]-V.mean(0),np.cross(V[F[:,1]]-V.mean(0),V[F[:,2]]-V.mean(0))).sum()>0 else F[:,::-1];put('teeth',V,F,np.vstack(C),Jw)
    # десневой валик вокруг корня
    V=[];C=[]
    for q_,(rr,hh) in enumerate([(1.22,-.0060),(1.26,.0),(1.14,.0040),(.94,.0036)]):
        an=np.arange(k)/k*2*np.pi;V.append(a+d*(hh+.006*(q_>0)*min(1,L/.04))+r*rr*(np.cos(an)[:,None]*bk+np.sin(an)[:,None]*sd));C.append(np.broadcast_to(GUM*[1,1.15,1.3,.7][q_],(k,3)))
    V=np.vstack(V);F=np.array([[i*k+j,i*k+(j+1)%k,(i+1)*k+j] for i in range(3) for j in range(k)]+[[i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j] for i in range(3) for j in range(k)]);nn=np.cross(V[F[0,1]]-V[F[0,0]],V[F[0,2]]-V[F[0,0]]);F=F if nn@(V[F[0]].mean(0)-a)>0 else F[:,::-1];put('mouth',V,F,np.vstack(C),Jw)
TU=[(.045,.020),(.125,.031),(.215,.056),(.31,.029),(.40,.041),(.49,.047),(.575,.034),(.65,.027),(.72,.022),(.785,.017),(.845,.013)];TL=[(.055,.027),(.165,.037),(.265,.025),(.355,.033),(.445,.037),(.535,.029),(.615,.023),(.69,.018),(.755,.014),(.815,.011)]
for lst,c,n_,up in((TU,UP,nU,1),(TL,LO,nL,0)):
    for fr,L in lst:
        for sd in(1,-1):
            i=(NQ-1)/2*(1+sd*fr);p=np.array([np.interp(i,np.arange(NQ),c[:,k]) for k in range(3)]);ni=nz(np.array([np.interp(i,np.arange(NQ),n_[:,k]) for k in range(3)]));L_=L*rng.uniform(.92,1.08);big=L>.04;y=1 if up else -1
            a_=p+ni*(.0135 if up else .0175)+[0,-y*.0055,0];tooth(a_,np.array([-.10,-y,0])-ni*((.30 if big else .16) if up else .10)+rng.normal(size=3)*.035,np.array([1.,0,0]),L_,.0042+L_*.125,0 if up else float(jf(p[0])))
# ── затенение в полуоткрытой пасти, упаковка
def opened(V,Jw,k):l=rot(IF,V);a=Jw*k;cs,sn=np.cos(a),np.sin(a);return np.stack([l[:,0]*cs-l[:,1]*sn,l[:,0]*sn+l[:,1]*cs,l[:,2]],1)
M={}
for k,L_ in OUT.items():
    o=0;Fs=[]
    for V,F,*_ in L_:Fs.append(F+o);o+=len(V)
    V,C,Jw,cl=[np.concatenate([q[i] for q in L_]) for i in(0,2,3,4)];F=np.vstack(Fs);n_=np.zeros_like(V);f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);[np.add.at(n_,F[:,i],f) for i in range(3)]
    kk=np.unique(V.round(5),axis=0,return_inverse=True)[1].ravel();nn=np.zeros((kk.max()+1,3));np.add.at(nn,kk,n_);M[k]=[V,F,C,Jw,nz(nn[kk])]
Va=[];Fa=[];o=0
for k in M:Va.append(opened(M[k][0],M[k][3],.45));Fa.append(M[k][1]+o);o+=len(M[k][0])
hd=S<.03;hf=I[hd[I].all(1)];Va.append(opened(P,J,.45));Fa.append(hf+o);tm=trimesh.Trimesh(np.vstack(Va),np.vstack(Fa),process=False);dirs=nz(rng.normal(size=(72,3)));buf=b'';HD={'parts':{}}
# куски старой кожи, которые торчат внутрь пасти: их треугольники прячем
yt_,yb_,w_=[np.interp(P[:,0],x,v_) for v_ in(yt,yb,w)];ins=(P[:,0]>-.150)&(P[:,0]<.03)&(P[:,1]<yt_-.004)&(P[:,1]>yb_+.006)&(abs(P[:,2])<w_*.93)&(S<.06);fl=(S<0)&(P[:,0]>-.10)&(P[:,0]<-.045)&(abs(P[:,2])<.094)&(P[:,1]>-.105)&(P[:,1]<-.045);cut=np.where(ins[I].all(1)&(P[I][:,:,0]<.02).all(1)|fl[I].all(1))[0];print('спрятано треугольников кожи',len(cut))
def add(a):
    global buf
    while len(buf)%4:buf+=b'\0'
    o=len(buf);buf+=a.tobytes();return o
for i,k in enumerate(M):
    V,F,C,Jw,N=M[k];vo=Va[i];no=nz(opened(N,Jw,.45));occ=np.zeros(len(V))
    for d in dirs:
        dd=np.where((no@d)[:,None]>0,d,-d);loc,ri,_=tm.ray.intersects_location(vo+no*.0025,dd,multiple_hits=False);h=np.zeros(len(V));h[ri]=np.exp(-np.linalg.norm(loc-vo[ri],axis=1)/.045);occ+=h*abs(no@d)*2
    ao=np.clip(1-occ/len(dirs)*.92,.06,1);lo=V.min(0);l=rot(IF,V);ln=rot(IF,N);lo=l.min(0);sz=np.ptp(l,axis=0)
    HD['parts'][k]=dict(n=len(V),lo=lo.tolist(),sz=sz.tolist(),p=add(np.round((l-lo)/sz*65535).astype('<u2')),nr=add(np.round(ln*127).astype('i1')),j=add(np.round(Jw*255).astype('u1')),a=add(np.round(ao*255).astype('u1')),c=add(np.round(np.clip(C,0,1)**.5*255).astype('u1')),i=add(F.astype('<u2')),ic=F.size);print(k,len(V),len(F),'затенение',ao.mean().round(2))
HD['cut']=dict(o=add(cut.astype('<u2') if len(I)<65536 else cut.astype('<u4')),n=len(cut));h=json.dumps(HD,separators=(',',':')).encode();h+=b' '*(-(4+len(h))%4);open(D+'/mouth.bin','wb').write(struct.pack('<I',len(h))+h+buf);print('КБ',(4+len(h)+len(buf))/1024)
