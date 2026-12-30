import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from dkb import open_page,sync_playwright
N=int(sys.argv[1]);ex=sys.argv[2] if len(sys.argv)>2 else '';AIS=(sys.argv[3] if len(sys.argv)>3 else '.2,.45,.75').split(',')
JS="""async([N])=>{const g=__g,M=g.MOVES,F=g.F,me=F[0],bot=F[1],R=Math.random,pk=a=>a[R()*a.length|0],A=['thrust','side','over','sweep','kick','spin'],D=['block','back','jump','duck'],out={};g.nodraw=1;
 const spam=k=>()=>{if(!me.busy&&!me.q.length)g.cmd(k)};let i2=0,seen=null,go=0,df=null;
 const alt=(...L)=>()=>{if(!me.busy&&!me.q.length)g.cmd(L[i2++%L.length])};
 // живой игрок: разные удары с паузами, на замах отвечает верной защитой с вероятностью p после задержки
 const man=(p,gap)=>dt=>{const m=bot.mv;if(m&&m.atk&&!bot.done){if(seen!==m||bot.t<.03){if(seen!==m){seen=m;df=R()<p?pk(m.safe):null;go=Math.max(.05,m.hit/bot.sp-.2)}}if(df&&bot.t*1/bot.sp>=0&&bot.t/bot.sp>=go){g.cmd(df);df=null}return}seen=null;man.w=(man.w||0)-dt;if(!me.busy&&!me.q.length&&man.w<=0){g.cmd(pk([...A,...me.kitm]));man.w=gap*(.5+R())}};
 const P={thrust:spam('thrust'),side:spam('side'),over:spam('over'),sweep:spam('sweep'),kick:spam('kick'),spin:spam('spin'),'jab+side':alt('thrust','side'),'jab+kick':alt('thrust','kick'),random:()=>{if(!me.busy&&!me.q.length)g.cmd(pk(A))},'man.5':man(.5,.35),'man.8':man(.8,.3)};
 for(const n in P){let w=0,l=0,hp=0,tm=0,mh=0;for(let r=0;r<N;r++){g.startRound(0);await new Promise(r=>setTimeout(r,75));man.w=0;let t=0;const c0=g.clock;while(g.live&&t<60){P[n](.025);g.tick(.025);t+=.025}const a=me.hp/me.mx,b=bot.hp/bot.mx;a>b?w++:l++;hp+=b;mh+=a;tm+=c0-g.clock}out[n]=Math.round(w/N*100)+'% (мои хп '+Math.round(mh/N*100)+', бота '+Math.round(hp/N*100)+', '+(tm/N).toFixed(0)+'с)'}return out}"""
with sync_playwright() as p:
    b,pg,e=open_page(p);pg.add_init_script("const st=window.setTimeout;window.setTimeout=(f,t,...a)=>t===1800||t===1700||t===900?0:st(f,t,...a);try{localStorage.d3help='1'}catch(e){}")
    for ai in AIS:
        pg.goto(f'http://localhost:8771/assets/duel3d/index.html?still=1&m=fight&quick=1&snd=0&gq=low&l=sword&r=navy&ai={ai}'+ex);pg.wait_for_function('window.__g&&__g.ready',timeout=90000,polling=300)
        r=pg.evaluate(JS,[N]);print('ai',ai);[print('   ',k,v) for k,v in r.items()]
    print([x[:300] for x in e if not any(k in x for k in('TUNNEL','403','404'))][:3]);b.close()
