"""Дымовой тест: python3 tools/smoke.py  (нужен запущенный `python3 -m http.server 8771` из корня репозитория).
Открывает главные страницы, ждёт, проверяет отсутствие JS-ошибок и что 3D-слой поднялся. Код выхода 1 при проблемах."""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from dkb import open_page,sync_playwright
BASE=os.environ.get('BASE','http://localhost:8771')
IGN=('TUNNEL','gstatic','fonts.g','preload')   # сетевой шум песочницы
CASES=[('index.html?nosplash',"typeof DK3D+','+typeof REX3D"),
       ('assets/race/index.html',"typeof __race"),
       ('assets/race/endless.html',"typeof __race"),
       ('assets/shipbattle.html',"typeof __d3"),
       ('assets/coopship/index.html?duel=1&mini=1&boss=1&ship=raid&sid=raid',"typeof __coop.DUEL.go"),
       ('assets/duel3d/index.html?m=show&l=orange&r=fire',"typeof (window.D3&&D3.round)"),
       ('assets/coopship/index.html?solo=1',"typeof __coop.step")]
bad=0
with sync_playwright() as p:
    for url,probe in CASES:
        b,pg,errs=open_page(p);pg.set_viewport_size({'width':412,'height':880})
        pg.goto(f'{BASE}/{url}');pg.wait_for_timeout(9000 if 'duel3d' in url else 4000)
        res=pg.evaluate(probe);errs=[e for e in errs if not any(i in e for i in IGN)]
        ok=not errs and 'undefined' not in str(res).split(',')[0]
        print('OK ' if ok else 'BAD',url,res,errs[:2]);bad+=0 if ok else 1;b.close()
sys.exit(1 if bad else 0)
