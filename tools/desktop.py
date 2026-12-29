"""Сборка программы для Windows: python3 tools/desktop.py [win32|linux]
Берёт файлы игры из git, кладёт рядом three.js, Firebase и шрифты (чтобы запускалось без интернета),
меняет ссылки на них и упаковывает. Результат: /tmp/bezdna/out/. Папка сборки в репозиторий не входит."""
import os,re,shutil,subprocess,sys
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'));W=os.environ.get('WORK','/tmp/bezdna')
plat=sys.argv[1] if len(sys.argv)>1 else 'win32'
D=R+'/desktop';NM=W+'/node_modules';APP=W+'/app';G=APP+'/game'
SKIP=re.compile(r'^(CLAUDE\.md|docs/|tools/|desktop/|s\d\.png|game\.html|gl-new\.html|grandline-game\.html|host\.html|player\.html|quiz-data\.js|console\.html|gl-sw\.js|assets/(test3d.*|netcheck|col)\.html$)')
os.makedirs(W,exist_ok=True)
shutil.copy(D+'/package.json',W);shutil.copy(D+'/pack.mjs',W)
if not os.path.isdir(NM+'/@electron/packager') or not os.path.isdir(NM+'/three'):subprocess.run(['npm','i','--no-audit','--no-fund'],cwd=W,check=True)
shutil.rmtree(APP,ignore_errors=True);os.makedirs(G)
for f in ('main.js','preload.js','package.json'):shutil.copy(f'{D}/{f}',APP)
# сторонние библиотеки → game/vendor
V=G+'/vendor';T=NM+'/three'
os.makedirs(V+'/three/build')
for f in ('three.module.js','three.core.js'):shutil.copy(f'{T}/build/{f}',V+'/three/build')
for d in ('loaders','utils'):shutil.copytree(f'{T}/examples/jsm/{d}',f'{V}/three/examples/jsm/{d}')
for v in ('10.12.0','10.12.2'):
    os.makedirs(f'{V}/firebase/{v}')
    for m in ('app','database'):shutil.copy(f'{NM}/firebase/firebase-{m}-compat.js',f'{V}/firebase/{v}/')
os.makedirs(V+'/fonts');css=''
for fam,ws in {'manrope':['400','600','700','800'],'philosopher':['400','700'],'inter':['400','600','700'],'cinzel':['500','600','700'],'cormorant-garamond':['400','500','600','400-italic']}.items():
    p=f'{NM}/@fontsource/{fam}'
    for w in ws:
        if not os.path.exists(f'{p}/{w}.css'):continue
        for bl in re.findall(r'@font-face\s*{.*?}',open(f'{p}/{w}.css',encoding='utf8').read(),re.S):
            m=re.search(r'\./files/([\w.-]+\.woff2)',bl)
            if not m or not re.search(r'-(latin|latin-ext|cyrillic|cyrillic-ext)-\d',m[1]):continue
            shutil.copy(f'{p}/files/{m[1]}',V+'/fonts')
            css+=re.sub(r'src:.*?;',f"src: url({m[1]}) format('woff2');",bl,flags=re.S)+'\n'
open(V+'/fonts/fonts.css','w',encoding='utf8').write(css)
# файлы игры, ссылки на интернет → vendor
SUB=[(re.compile(r'https://cdn\.jsdelivr\.net/npm/three@0\.187\.0/'),'/vendor/three/'),
     (re.compile(r'https://www\.gstatic\.com/firebasejs/'),'/vendor/firebase/'),
     (re.compile(r'https://fonts\.googleapis\.com/css2\?[^"\'`\s)]*'),'/vendor/fonts/fonts.css')]
left=[]
for f in subprocess.run(['git','ls-files','-z'],cwd=R,capture_output=True,text=True,check=True).stdout.split('\0'):
    if not f or SKIP.match(f) or not os.path.exists(f'{R}/{f}'):continue
    os.makedirs(os.path.dirname(f'{G}/{f}'),exist_ok=True)
    if f.endswith(('.html','.js','.css')):
        s=open(f'{R}/{f}',encoding='utf8').read()
        for a,b in SUB:s=a.sub(b,s)
        left+=[f+': '+u for u in re.findall(r'https://(?:cdn\.|unpkg|www\.gstatic|fonts\.googleapis\.com/c)[^"\'`\s)]*',s)]
        open(f'{G}/{f}','w',encoding='utf8').write(s)
    else:shutil.copy(f'{R}/{f}',f'{G}/{f}')
if left:sys.exit('Остались ссылки на интернет:\n'+'\n'.join(left))
im=Image.open(R+'/gl-icon-512.png').convert('RGBA');im.save(APP+'/icon.png');im.save(APP+'/icon.ico',sizes=[(n,n) for n in (16,24,32,48,64,128,256)])
subprocess.run(['node','pack.mjs',APP,W+'/out',plat],cwd=W,check=True)
