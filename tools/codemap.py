#!/usr/bin/env python3
"""Генерирует docs/CODEMAP.md — карту кода (разделы, функции, номера строк).
Запуск: python3 tools/codemap.py   (после крупных правок index.html, чтобы номера не уплывали)."""
import re,os,sys
os.chdir(os.path.join(os.path.dirname(__file__),'..'))
L=open('index.html',encoding='utf-8').read().split('\n')
out=['# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)','',
'Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.','']
# тяжёлые строки (base64 и т.п.) — их НЕЛЬЗЯ читать целиком
heavy=[(i+1,len(l)) for i,l in enumerate(L) if len(l)>3000]
if heavy:
    out+=['## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`','',
          'Строки: %s (всего %d, ~%d КБ). Это таблица `SHIPS` и подобные.'%(', '.join(str(x[0]) for x in heavy),len(heavy),sum(x[1] for x in heavy)//1024),'']
out+=open('docs/CODEMAP_NOTES.md',encoding='utf-8').read().split('\n')+['']
# границы блоков
bl=[(i+1,l.strip()) for i,l in enumerate(L) if re.match(r'\s*</?(style|script)\b',l)]
out+=['## Блоки index.html (style/script)','', ' · '.join('%d:`%s`'%(n,t[:30]) for n,t in bl[:40]),'']
sec=re.compile(r'^\s*(?:/\*|//)\s*={3,}\s*(.+?)\s*(?:={3,}\s*)?(?:\*/)?\s*$')
fn=re.compile(r'^(?:async\s+)?function\s+([A-Za-z0-9_$]+)')
cn=re.compile(r'^(?:const|let|var)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?(?:\(|[A-Za-z_$]+\s*=>)')
S=[];cur=['(начало)',1,[]]
for i,l in enumerate(L,1):
    m=sec.match(l)
    if m:
        S.append(cur);cur=[m.group(1)[:80],i,[]];continue
    m=fn.match(l) or cn.match(l)
    if m:cur[2].append('%s:%d'%(m.group(1),i))
S.append(cur)
out+=['## Разделы и функции верхнего уровня (имя:строка)','']
for name,start,fs in S:
    if not fs and not name.startswith('V') and 'стил' in name:continue
    out.append('### %s (с %d)'%(name,start))
    if fs:out.append(', '.join(fs));
    out.append('')
out+=['## Прочие файлы','']
for f in sorted(os.listdir('assets')):
    p='assets/'+f
    if os.path.isfile(p) and f.endswith(('.js','.html')):
        t=open(p,encoding='utf-8').read().split('\n')
        fs=[m.group(1)+':'+str(i) for i,l in enumerate(t,1) for m in [fn.match(l.strip())] if m][:40]
        out.append('- `%s` (%d стр.) %s'%(p,len(t),', '.join(fs)))
for f in ('race/index.html','race/endless.html'):
    t=open('assets/'+f,encoding='utf-8').read().split('\n')
    fs=[m.group(1)+':'+str(i) for i,l in enumerate(t,1) for m in [fn.match(l.strip())] if m][:50]
    out.append('- `assets/%s` (%d стр.) %s'%(f,len(t),', '.join(fs)))
open('docs/CODEMAP.md','w',encoding='utf-8').write('\n'.join(out)+'\n')
print('ok',len(out),'строк')
