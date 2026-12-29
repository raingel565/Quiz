# Собирает живого Рексуса: assets/deck/rex_parts.glb → assets/rexus/ (body.bin + 3 текстуры). Кости и точки суставов — из «Анатомии Рексуса».
# Веса: каждой точке — ближайшая кость, затем сглаживание по соседям. Запуск: python3 tools/rexpack.py
import json,struct,os,numpy as np
from scipy.spatial import cKDTree
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
b=open('assets/deck/rex_parts.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+n]);B=20+n+8
def acc(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];t={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']];c={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    o=B+v.get('byteOffset',0)+a.get('byteOffset',0);z=np.dtype(t).itemsize*c;q=v.get('byteStride') or z;r=np.frombuffer(b,'u1',(a['count']-1)*q+z,o);x=np.lib.stride_tricks.as_strided(r,(a['count'],z),(q,1)).copy().view(t);return x if c>1 else x.ravel()
RIG={"nj":[[-.0613,-.059,.2474],[-.0717,-.0032,.3384],[-.0765,.0705,.4169],[-.0755,.141,.4985]],"hj":[-.072,.205,.585],"jj":[-.0703,.1501,.5966],"jx":[.9955,0,-.0946],"fu":[.0944,-.0547,.994],
"tj":[[-.021,-.1038,-.3781],[-.0101,-.1051,-.4822],[-.0089,-.1168,-.5864],[.019,-.1363,-.6857],[.0683,-.1651,-.7734],[.1401,-.1981,-.842],[.234,-.2337,-.8679],[.3239,-.2747,-.836],[.39,-.3081,-.7624],[.4328,-.3298,-.6691],[.4644,-.342,-.5697],[.4859,-.3507,-.4673],[.4898,-.3567,-.3626],[.4786,-.3747,-.2598],[.466,-.405,-.16]],
"mouth":[-.0419,.1457,.8955],"leg":{"1":{"h":[.1,-.072,-.235],"k":[.243,-.268,-.09],"a":[.198,-.385,-.368],"m":[.225,-.56,-.262]},"-1":{"h":[-.19,-.072,-.235],"k":[-.292,-.285,.1],"a":[-.29,-.415,-.16],"m":[-.3,-.56,-.03]}},
"arm":{"1":[[.095,-.135,.262],[.128,-.232,.246],[.14,-.262,.318]],"-1":[[-.185,-.15,.262],[-.178,-.232,.205],[-.15,-.262,.16]]}}
P=[];UV=[];I=[];K=[]
for m in g['meshes']:
    p=m['primitives'][0];o=sum(map(len,P));P.append(acc(p['attributes']['POSITION']));UV.append(acc(p['attributes']['TEXCOORD_0']));I.append(acc(p['indices']).reshape(-1,3).astype(int)+o);K.append(np.full(len(P[-1]),int(m['name'][-1])))
P=np.concatenate(P).astype(float);UV=np.concatenate(UV);I=np.concatenate(I);K=np.concatenate(K);N=len(P)
def proj(p,L):  # ближайшая точка ломаной: номер отрезка, доля, расстояние
    L=np.array(L);bd=np.full(len(p),9.);bi=np.zeros(len(p),int);bt=np.zeros(len(p))
    for i in range(len(L)-1):
        d=L[i+1]-L[i];t=((p-L[i])@d)/(d@d);c=np.clip(t,0,1);r=np.linalg.norm(p-L[i]-c[:,None]*d,axis=1);k=r<bd-1e-9;bd[k]=r[k];bi[k]=i;bt[k]=t[k]
    return bi,bt,bd
lab=np.zeros(N,int)
x,y,z=P.T
tail=(K==1)|(((K==4)|(K==6))&(z<-.378)&(y>-.36))
i,t,d=proj(P,[[-.03,-.1,-.2]]+RIG['tj']);lab[tail]=np.where(i[tail]==0,0,6+i[tail])
hd=K==5;i,t,d=proj(P,[[-.05,-.12,.12]]+RIG['nj']+[RIG['hj'],RIG['mouth']]);lab[hd]=np.minimum(i[hd],5)
for s,b0 in((-1,21),(1,25)):
    L=RIG['leg'][str(s)];C=[L['h'],L['k'],L['a'],L['m']];i,t,d=proj(P,C);part=(K==0) if s<0 else (K==3)
    m=part.copy()
    if s<0:m|=(K==4)&(x<-.20)&(d<.20)&(z>-.36)&(z<.24)&(y<.03)
    q=b0+i;q=np.where((i==0)&(t<.10),0,q);toe=(y<L['m'][1]+.035)&((z>L['m'][2]+.0)|(y<L['m'][1]-.01));q=np.where(part&toe&(i==2),b0+3,q);q=np.where((K==4)&(i>0),b0,q);lab[m]=q[m]
for s,b0 in((-1,29),(1,31)):
    i,t,d=proj(P,RIG['arm'][str(s)]);m=(K==2) if s>0 else ((K==6)&(d<.05)&(y<-.165)&(x<-.09)&(z>.1));q=np.where((i==0)&(t<.15),0,b0+i);lab[m]=q[m]
# сглаживание
U,inv=np.unique(np.round(P,5),axis=0,return_inverse=True);inv=inv.ravel();lu=np.zeros(len(U),int);lu[inv]=lab;ku=np.zeros(len(U),int);ku[inv]=K
sg=np.full(33,.045);sg[[22,23,26,27]]=.032;sg[[24,28]]=.022;sg[29:]=.014
T=cKDTree(U);W=np.zeros((len(U),33));nb=T.query_ball_point(U,.085)
for a,q in enumerate(nb):
    q=np.array(q);r2=((U[q]-U[a])**2).sum(1);s=np.minimum(sg[lu[a]],sg[lu[q]]);w=np.exp(-r2/(2*s*s));np.add.at(W[a],lu[q],w)
W/=W.sum(1,keepdims=True)
# город на спине жёсткий: столбом следует за тем, что под ним
JJ=np.array(RIG['jj']);FU=np.array(RIG['fu']);MO=np.array(RIG['mouth']);dv=(MO-JJ)/np.linalg.norm(MO-JJ);f=(U-JJ)@dv;up=np.array([0,1,0])-dv*dv[1];up/=np.linalg.norm(up);h=(U-JJ)@up
# челюсть: расстояние по поверхности до заведомо нижних и верхних точек — так зубы достаются своей челюсти, даже если заходят друг за друга
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import dijkstra
E_=np.concatenate([inv[I[:,[0,1]]],inv[I[:,[1,2]]],inv[I[:,[2,0]]]]);ok=(ku[E_]==5).all(1)&(f[E_]>-.06).all(1);E_=E_[ok];ln=np.linalg.norm(U[E_[:,0]]-U[E_[:,1]],axis=1)+1e-6
G=coo_matrix((ln,(E_[:,0],E_[:,1])),shape=(len(U),)*2).tocsr();lo_=np.where((ku==5)&(f>.03)&(h<-.05)&(h>-.2))[0];hi_=np.where((ku==5)&(f>-.06)&(h>.045))[0]
dl=dijkstra(G,False,lo_,min_only=True);du=dijkstra(G,False,hi_,min_only=True);jw=(ku==5)&(f>0)&((dl<du)|(np.isinf(dl)&np.isinf(du)&(h<-.01)));sm=np.clip(f/.10,0,1);sm=sm*sm*(3-2*sm);w=jw*sm;W=W*(1-w[:,None]);W[:,6]+=w
jv=w[inv];fj=f[inv];tri=jv[I];I=I[~(((tri.max(1)-tri.min(1))>.5)&(fj[I].mean(1)>.11))] # между челюстями поверхность разрезаем: пасть раскрывается, а не растягивается
W=W[inv];top=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,top,1);w[w<.02]=0;w/=w.sum(1,keepdims=True);w8=np.round(w*255).astype(int);w8[:,0]+=255-w8.sum(1)
# сглаженные нормали
I0=I;fn=np.cross(P[I0[:,1]]-P[I0[:,0]],P[I0[:,2]]-P[I0[:,0]]);nr=np.zeros((len(U),3))
for k in range(3):np.add.at(nr,inv[I[:,k]],fn)
nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12;nr=nr[inv]
os.makedirs('assets/rexus',exist_ok=True);out=b'';H={'rig':RIG,'parts':{}}
def put(a):
    global out
    while len(out)%4:out+=b'\0'
    o=len(out);out+=a.tobytes();return o
for nm,ks in(('body',(0,1,2,3,4,5)),('city',(6,))):
    vi=np.where(np.isin(K,ks))[0];mp=np.full(N,-1);mp[vi]=np.arange(len(vi));f=mp[I[np.isin(K[I[:,0]],ks)]];p=P[vi];lo=p.min(0);sz=p.max(0)-lo;u=UV[vi];ul=u.min(0);us=u.max(0)-ul
    H['parts'][nm]={'n':len(vi),'ic':f.size,'lo':lo.tolist(),'sz':sz.tolist(),'ul':ul.tolist(),'us':us.tolist(),'p':put(np.round((p-lo)/sz*65535).astype('<u2')),'uv':put(np.round((u-ul)/us*65535).astype('<u2')),'nr':put(np.c_[np.round(nr[vi]*127),np.zeros(len(vi))].astype('i1')),'j':put(top[vi].astype('u1')),'w':put(w8[vi].astype('u1')),'i':put(f.ravel().astype('<u2'))};assert len(vi)<65536
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-(len(h)+4)%4);open('assets/rexus/body.bin','wb').write(struct.pack('<I',len(h))+h+out)
for nm,i in zip(('map','nrm','orm'),g['images']):v=g['bufferViews'][i['bufferView']];open(f'assets/rexus/{nm}.webp','wb').write(b[B+v['byteOffset']:B+v['byteOffset']+v['byteLength']])
print(np.bincount(lab,minlength=33),os.path.getsize('assets/rexus/body.bin'),(top[:,0]==6).sum())
