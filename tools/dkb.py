from playwright.sync_api import sync_playwright
import os
base=os.environ.get('THREE_DIR','/tmp/r3/node_modules/three/')  # npm i three@0.187.0 --prefix /tmp/r3
def route(r):
    u=r.request.url
    f=base+'build/'+u.split('/build/')[1] if 'three@0.187.0/build/' in u else base+'examples/jsm/'+u.split('/examples/jsm/')[1]
    r.fulfill(path=f,content_type='text/javascript')
def open_page(p):
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={'width':390,'height':780})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.route('**/cdn.jsdelivr.net/**',route);return b,pg,errs
