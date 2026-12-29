/* 3D-дуэль: приёмы всех персонажей. Только данные; рисует их раздел «ПРИЁМЫ» в index.html.
 M(название, поза, эффекты, поправки). Поза даёт время удара, урон и защиту по умолчанию (таблица POSE в index.html).
 Эффект: [вид, настройки]. c: цвет (нет — цвет персонажа), s: форма, n: сколько штук, sz: размер.
 l — лёгкие приёмы, h — тяжёлые. Строка вместо M(...) — готовый приём движка. */
window.D3K=(()=>{
const M=(n,p,fx,o)=>({n,p,fx,...o});
const K={};
K.sword={col:0x46d98a,w:'katana',snd:'blade',
 l:{wave:M('Взмах клинка','side',[['cres',{sz:.95}]],{far:1}),dash:M('Рывок-пронзание','dash',[['cut',{n:3,len:1.5}]]),flurry:M('Серия ударов','flurry',[['cut',{n:6,len:1.1,at:[.52,.7,.86,1]}]])},
 h:{vortex:M('Вихрь клинков','spin',[['tw',{r:1}],['cut',{n:7,len:1.4}]]),cross:M('Крестовый разрез','over',[['cres',{n:2,sz:1.25,x:1}],['cut',{n:2,len:2.2,x:1}]],{far:1,dmg:17}),plunge:'plunge'}};
K.fire={col:0xff7a2e,snd:'fire',l:{shots:'shots',whip:'whip',firewave:'fwave'},h:{fire:'fist',pillar:'pillar',meteor:'meteor'}};
K.fire2={col:0xff7a2e,snd:'fire',
 l:{shots:M('Огненные выстрелы','shots',[['vol',{s:'orb',n:5,sz:.13,glow:1}]]),whip:M('Огненный хлыст','throw',[['beam',{w:.07}]]),wave:M('Огненная волна','ground',[['gw',{h:.9}]])},
 h:{fist:M('Ярость Огня','charge',[['big',{s:'fist',sz:1.5,glow:1}]]),pillar:M('Огненный столб','lift',[['col',{r:.5}]]),meteor:M('Огненный метеор','sky',[['big',{s:'rock',sz:1.1,from:'sky',c:0x5a2a18,e:.6,trail:1}]])}};
K.viol={col:0xa06bff,c2:0xf2e6ff,snd:'body',
 l:{donuts:M('Пончиковый залп','shots',[['vol',{s:'donut',n:6,sz:.2,c:0xe9d6ff,arc:.25}]]),mochikick:M('Раздутая нога','kick',[['limb',{s:'foot',sz:2.1,w:.13,c:0xf0e4ff,from:'foot'}]],{far:1,dmg:11,safe:['duck','back']}),ringroll:M('Катящееся кольцо','ground',[['big',{s:'donut',sz:1.15,from:'roll',c:0xd9bcff}],['mist',{n:8,c:0xb9a6d8}]],{safe:['jump','back']})},
 h:{trident:M('Трезубец','charge',[['big',{s:'trident',sz:1.5,c:0xc9b4ea,m:.8}],['cut',{n:3,len:1.4}]]),bigfists:M('Раздутые кулаки','over',[['limb',{s:'fist',n:2,sz:2.6,w:.16,c:0x4a3a6a,m:.35}]],{far:1,dmg:17,hit2:1}),donutstorm:M('Пончиковый шторм','sky',[['rain',{s:'donut',n:16,sz:.24,c:0xe9d6ff}]])}};
K.pink={col:0xff6a92,snd:'body',
 l:{gatling:M('Град резиновых рук','shots',[['limb',{s:'fist',n:9,sz:.85,w:.05}]]),longkick:M('Растянутая нога','kick',[['limb',{s:'foot',sz:1.15,w:.075,from:'foot'}]],{far:1,dmg:10,safe:['duck','back']}),sling:M('Рогатка','dash',[['mist',{n:7,c:0xf2b6c4,at:'path'}],['cut',{n:2,len:1.6}]])},
 h:{stretcharm:M('Растяжение руки','charge',[['limb',{s:'fist',sz:1.5,w:.075}],['crack',{sz:.7}]],{dmg:15}),balloon:M('Гигантский кулак','charge',[['limb',{s:'fist',sz:4,w:.2}],['mist',{n:10,c:0xffd0dc}]],{dmg:19}),gatlingH:M('Резиновый шквал','flurry',[['limb',{s:'fist',n:18,sz:1.15,w:.055}]],{far:1,dmg:17,safe:['back'],re:'fall'})}};
K.blue={col:0xff6fb5,c2:0x56c8ff,snd:'light',
 l:{cupid:M('Стрела купидона','throw',[['vol',{s:'arrow',n:1,sz:.62,c:0xff8cc4,e:.7}]]),kiss:M('Воздушный поцелуй','throw',[['vol',{s:'heart',n:3,sz:.2,glow:1,wob:1}]],{safe:['duck','back']}),heartburst:M('Сердечная вспышка','ground',[['vol',{s:'heart',n:8,sz:.15,from:'back',glow:1}],['dome',{r:.9}]])},
 h:{heartshot:M('Сердечный выстрел','charge',[['big',{s:'heart',sz:1.15,c:0xff3d8f,e:.3}]]),arrowrain:M('Дождь стрел','sky',[['rain',{s:'arrow',n:16,sz:.55,c:0xff9ccb,e:.7}]]),lovebeam:M('Любовный луч','charge',[['beam',{w:.19}],['vol',{s:'heart',n:5,sz:.16,glow:1,wob:1}]])}};
K.navy={col:0x4f86ff,w:'katana',snd:'space',
 l:{phase:M('Быстрый разрез','dash',[['cut',{n:4,len:1.7}]]),blink:M('Перемещение','side',[['cut',{n:3,len:1.5}]],{blink:1,dmg:11}),miniroom:M('Сфера-клинок','throw',[['dome',{r:.8}],['cut',{n:5,len:1}]])},
 h:{room:M('Сфера пространства','lift',[['dome',{r:1.35}],['vol',{s:'rock',n:5,sz:.15,from:'ground',c:0x7a86a8}],['cut',{n:4,len:1.9}]],{re:'toss'}),multiroom:'multiroom',collapse:'collapse'}};
K.orange={col:0x2fe08a,snd:'wind',l:{gust:'gust',rain:'rain',spark:'spark'},h:{stormcloud:'storm',tornado:'tornado',hail:'hail'}};
K.orange2={col:0x2fe08a,snd:'wind',w:'staff',
 l:{gust:M('Порыв ветра','side',[['cres',{n:3,sz:.8}]],{far:1}),rain:M('Ливень','sky',[['rain',{s:'drop',n:18,sz:.1,glow:1}]],{dmg:10}),spark:M('Искра','throw',[['bolt',{n:4,hand:1}]])},
 h:{storm:M('Грозовая туча','sky',[['mist',{n:12,c:0x3c4a46,at:'sky'}],['bolt',{n:7}]]),tornado:M('Торнадо','sky',[['tw',{r:1.2}]]),hail:M('Град','sky',[['rain',{s:'iceball',n:18,sz:.1,c:0xcfeeff}]])}};
K.lilac={col:0xc9a0ff,snd:'body',
 l:{grabhand:M('Рука из пола','ground',[['rise',{s:'hand',n:1,sz:1.05,c:0xe0b48c}],['petal',{n:12}]],{re:'fall'}),footkick:M('Нога из воздуха','throw',[['big',{s:'foot',sz:1,from:'side',c:0xe0b48c}],['petal',{n:10}]]),bodyhands:M('Руки из тела','lift',[['grab',{s:'hand',n:6,sz:.4,c:0xe0b48c}],['petal',{n:14}]],{dmg:12,re:'mid',safe:['jump','back'],lite:1})},
 h:{gianthand:M('Гигантская рука','sky',[['big',{s:'hand',sz:2.1,from:'sky',c:0xe0b48c}],['petal',{n:26}]]),giantfoot:M('Гигантская нога','sky',[['big',{s:'foot',sz:2.5,from:'sky',c:0xe0b48c}],['petal',{n:26}]],{dmg:20}),handforest:M('Лес рук','lift',[['rise',{s:'hand',n:10,sz:.72,c:0xe0b48c,w:.85}],['petal',{n:26}]])}};
K.red={col:0xff4d4d,snd:'metal',
 l:{junk:M('Железный град','shots',[['vol',{s:'gear plate pipe',n:8,sz:.17,c:0x8a8f9c,m:.9,from:'back'}]]),blades:M('Клинки','shots',[['vol',{s:'sword',n:5,sz:.6,c:0xbfc6d4,m:.95,from:'back'}]]),magthrow:M('Магнитный бросок','lift',[['bind',{n:4}],['bolt',{n:4,hand:1}]],{dmg:12,lite:1,re:'toss',safe:['back','jump']})},
 h:{bigmetal:M('Огромный кусок металла','sky',[['big',{s:'scrap',sz:1.25,from:'sky',c:0x6f7480,m:.85}],['bolt',{n:3,hand:1}]],{dmg:20}),metalfist:M('Железный кулак','charge',[['big',{s:'fist',sz:1.8,c:0x7c828f,m:.92}],['vol',{s:'gear plate pipe',n:6,sz:.13,c:0x8a8f9c,m:.9,from:'back'}]]),ironstorm:M('Железный шквал','flurry',[['vol',{s:'gear plate sword pipe',n:15,sz:.24,c:0x9aa0ad,m:.92,from:'back'}]],{far:1,dmg:17,safe:['back']})}};
K.yellow={col:0xffb52e,snd:'body',legs:1,
 l:{rapid:M('Серия пинков','kick',[['limb',{s:'foot',n:7,sz:.8,w:.045,from:'foot',c:0x23242a}]],{far:1,dmg:11,safe:['back','block']}),spinkick:M('Вращающийся пинок','spin',[['cres',{sz:.9,hold:1}]],{dmg:13,lite:1}),skykick:M('Пинок сверху','jkick',[['cres',{sz:.8,rot:-1}]])},
 h:{firekick:M('Воспламенённая нога','jspin',[['cres',{sz:1.05,c:0xff5a1a,hold:1}],['burst',{c:0xff6a1a}]],{dmg:18,c:0xff6a1a,snd:'fire'}),firewheel:M('Огненный вихрь','spin',[['tw',{r:1.05,c:0xff5a14}],['cres',{n:2,sz:.9,c:0xff6a1a}]],{dmg:18,far:1,c:0xff6a1a,snd:'fire'}),starkick:M('Падающая звезда','sky',[['big',{s:'star',sz:1.1,from:'sky',c:0xffb52e,e:1,trail:1}]],{c:0xff8a1a,snd:'fire'})}};
K.maroon={col:0x3aa8e8,c2:0xb02a4a,snd:'water',
 l:{jet:M('Водяная струя','throw',[['beam',{w:.1,water:1}]]),orb:M('Водяной шар','throw',[['vol',{s:'bubble',n:1,sz:.42,arc:.35}]],{safe:['duck','back']}),swell:M('Волна','ground',[['wall',{h:.85}]])},
 h:{whirl:M('Водяной вихрь','sky',[['tw',{r:1.25}],['drops',{}]]),geyser:M('Гейзер','lift',[['col',{r:.42}],['drops',{}]]),tsunami:M('Цунами','sky',[['wall',{h:2.3}],['drops',{}]],{dmg:20})}};
K.smoke={col:0xdfe6ee,w:'jitte',snd:'smoke',
 l:{smokefist:M('Кулак из дыма','throw',[['limb',{s:'fist',sz:1.7,w:.1,c:0xe6eaf0}],['mist',{n:10}]]),jittejab:M('Удар шестом','thrust',[['mist',{n:5}],['cut',{n:2,len:1.2}]],{dmg:11}),smokebind:M('Белая петля','lift',[['bind',{n:4,soft:1}],['mist',{n:14}]],{dmg:11,lite:1,re:'mid',safe:['jump','back']})},
 h:{whiteblow:M('Белый удар','charge',[['limb',{s:'fist',sz:3.6,w:.2,c:0xf1f4f8}],['mist',{n:16}]],{dmg:19}),smokestorm:M('Дымовой шквал','sky',[['vol',{s:'puff',n:10,sz:.26,from:'back',c:0xdfe4ea}],['mist',{n:20}],['tw',{r:1.15}]]),jittecrash:M('Сокрушение шестом','jover',[['mist',{n:16}],['crack',{sz:1,floor:1}]],{dmg:18})}};
K.akainu={col:0xff5a1f,snd:'fire',sz:1.1,
 l:{lavaballs:M('Лавовые шары','shots',[['vol',{s:'rock',n:5,sz:.2,c:0x3a120a,e:.8,trail:1,arc:.3}]]),lavawave:M('Лавовая волна','ground',[['gw',{h:.95}]]),lavaspear:M('Лавовое копьё','throw',[['vol',{s:'spike',n:1,sz:1.05,c:0x4a160a,e:.9,trail:1}]])},
 h:{lavameteor:M('Лавовые метеоры','sky',[['rain',{s:'rock',n:9,sz:.34,c:0x3a120a,e:.9,trail:1}]]),lavafist:M('Кулак из лавы','charge',[['big',{s:'fist',sz:2.1,c:0x47140a,e:.8,trail:1}]]),lavaerupt:M('Извержение','lift',[['col',{r:.55}],['rise',{s:'rock',n:6,sz:.3,c:0x3a120a,e:.7}]])}};
K.kizaru={col:0xffe14a,snd:'light',sz:1.12,
 l:{lasershots:M('Лазерные выстрелы','shots',[['vol',{s:'ray',n:7,sz:.5,glow:1}]]),flashstep:M('Световой шаг','spin',[['cut',{n:4,len:1.6}],['cres',{sz:.9,hold:1}]],{blink:1,dmg:12,lite:1}),lightmirrors:M('Зеркала света','lift',[['grab',{s:'mirror',n:5,sz:.4,glow:1}],['beam',{w:.045,n:5,grid:1}]],{dmg:12,lite:1,re:'mid'})},
 h:{lightkick:M('Пинок светом','kick',[['beam',{w:.17,from:'foot'}],['burst',{}]],{far:1,dmg:17,safe:['duck','back'],hit2:1}),lasergrid:M('Лазерная сетка','sky',[['beam',{w:.05,n:9,grid:1}]]),sunbeam:M('Солнечный столп','sky',[['col',{r:.75,light:1}]],{dmg:20})}};
K.fujitora={col:0xa98bff,w:'katana',snd:'dark',sz:1.1,
 l:{gravball:M('Гравитационный шар','throw',[['big',{s:'orb',sz:.62,dark:1}]]),floatrocks:M('Парящие камни','lift',[['vol',{s:'rock',n:8,sz:.2,from:'ground',c:0x6b6478}]],{dmg:12,lite:1,re:'mid',safe:['back','block']}),gravpull:M('Притяжение','throw',[['disc',{r:.9}],['bind',{n:3}]],{pb:-.6,safe:['jump','back']})},
 h:{meteorcall:M('Зов метеора','sky',[['big',{s:'rock',sz:1.7,from:'sky',c:0x4d3a4e,e:.12,trail:1}]],{dmg:20}),gravpress:'gravpress',blackhole:M('Чёрная дыра','charge',[['big',{s:'orb',sz:1.5,dark:1}],['disc',{r:1.3}]])}};
K.aokiji={col:0x8fdcff,snd:'ice',sz:1.12,
 l:{icicles:M('Сосульки','shots',[['vol',{s:'spike',n:6,sz:.5,c:0xbfe9ff,ice:1}]]),frostwave:M('Морозная волна','ground',[['rise',{s:'spike',n:8,sz:.55,c:0xbfe9ff,ice:1,line:1}]]),iceslash:M('Ледяной разрез','side',[['cres',{sz:1}]],{far:1})},
 h:{iceball:M('Ледяная глыба','charge',[['big',{s:'iceball',sz:1.45,c:0xaadfff,ice:1}]]),icesword:M('Ледяной меч','over',[['big',{s:'sword',sz:2.6,from:'swing',c:0xc4ecff,ice:1}]],{far:1,dmg:18,hit2:1}),icespikes:M('Ледяные шипы','lift',[['rise',{s:'spike',n:11,sz:1.15,c:0xbfe9ff,ice:1,w:.8}]])}};
K.shanks={col:0xe23a3a,w:'sabre',snd:'elec',sz:1.05,
 l:{swordbolt:M('Молния клинка','side',[['cres',{sz:.9}],['bolt',{n:3}]],{far:1}),sparkdash:M('Искровой рывок','dash',[['bolt',{n:4,hand:1}],['cut',{n:2,len:1.6}]]),redcut:M('Алый разрез','over',[['cut',{n:2,len:2}],['cres',{sz:.8}]],{far:1,dmg:12})},
 h:{stormslash:M('Грозовой разрез','spin',[['cres',{n:2,sz:1.15,x:1}],['bolt',{n:5}]],{far:1}),redstorm:M('Алая буря','sky',[['tw',{r:1.2}],['bolt',{n:7}]]),thunderblade:M('Громовой клинок','jover',[['bolt',{n:8}],['cut',{n:1,len:2.6,v:1}],['crack',{sz:1,floor:1}]],{dmg:19})}};
K.roger={...K.shanks,col:0xc8203a,sz:1.06};
K.wb={col:0xf3ead6,w:'glaive',snd:'quake',sz:1.18,
 l:{tremorpunch:M('Удар-трещина','side',[['crack',{sz:.9}]],{dmg:13}),shockstomp:M('Сотрясение земли','ground',[['crack',{sz:1.5,floor:1}],['rise',{s:'rock',n:6,sz:.18,c:0x6b5a48}]]),airshock:M('Трещина в воздухе','throw',[['crack',{sz:1}],['vol',{s:'ring',n:2,sz:.45,glow:1}]])},
 h:{quakebig:M('Великое сотрясение','charge',[['crack',{sz:1.7}],['crack',{sz:1.7,floor:1}]],{dmg:20}),airquake:M('Раскол неба','sky',[['crack',{sz:1.35,n:3}]]),tremorwave:M('Волна разрушения','lift',[['rise',{s:'rock',n:12,sz:.42,c:0x6b5a48,line:1}],['mist',{n:14,c:0x8f7d68}]],{re:'toss'})}};
K.kaido={col:0xe07a3a,w:'club',snd:'quake',sz:1.2,
 l:{clubswing:M('Взмах булавы','side',[['cres',{sz:1.05,hold:1}],['mist',{n:6,c:0x8f7d68}]],{dmg:14}),fireball:M('Огненный шар','throw',[['big',{s:'orb',sz:.7,fire:1,trail:1}]],{snd:'fire',c:0xff6a1a}),bullcharge:M('Бычий натиск','dash',[['mist',{n:12,c:0x8f7d68,at:'path'}]],{dmg:14})},
 h:{clubsmash:M('Сокрушение','over',[['crack',{sz:1.3,floor:1}],['mist',{n:12,c:0x8f7d68}],['cut',{n:1,len:2.4,v:1}]],{dmg:20}),firebreath:M('Огненное дыхание','charge',[['beam',{w:.34,fire:1}]],{snd:'fire',c:0xff6a1a}),clubspin:M('Смерч булавы','spin',[['tw',{r:1.2}],['cres',{n:2,sz:1.1}]])}};
K.bm={col:0x7fd4ff,w:'sabre',snd:'wind',sz:1.18,
 l:{gust:M('Порыв ветра','side',[['cres',{n:3,sz:.85}]],{far:1}),whirl:M('Вихрь','spin',[['tw',{r:.8}]],{far:1,dmg:12,lite:1}),skykick:M('Удар с небес','jkick',[['bolt',{n:4}]],{snd:'elec'})},
 h:{tornado:M('Торнадо','sky',[['tw',{r:1.35}]]),stormcloud:M('Грозовая туча','sky',[['mist',{n:14,c:0x39424e,at:'sky'}],['bolt',{n:9}]],{snd:'elec'}),hail:M('Град','sky',[['rain',{s:'iceball',n:22,sz:.12,c:0xcfeeff,ice:1}]],{snd:'ice'})}};
K.hero={col:0xdfe9ff,snd:'quake',
 l:{jab:M('Прямой удар','thrust',[['cut',{n:1,len:1.3}],['vol',{s:'ring',n:1,sz:.3,glow:1}]],{dmg:11}),combo:M('Серия ударов','flurry',[['cut',{n:5,len:.9,at:[.52,.7,.86,1]}]],{dmg:13,lite:1}),forcepulse:M('Импульс силы','throw',[['vol',{s:'ring',n:3,sz:.5,glow:1}]])},
 h:{giantfist:M('Гигантский кулак','charge',[['big',{s:'fist',sz:1.9,ghost:1}]]),wavebarrage:M('Шквал волн','shots',[['vol',{s:'ring',n:9,sz:.55,glow:1}]],{dmg:16}),shockpunch:M('Ударная волна','dupper',[['crack',{sz:1.1}],['vol',{s:'ring',n:2,sz:.6,glow:1}]],{dmg:17})}};
K.moria={col:0x8a6fd0,snd:'dark',sz:1.12,
 l:{shadowsteal:M('Кража тени','ground',[['clone',{n:1,mode:'pull'}],['disc',{r:.8,floor:1}]]),shadowbats:M('Теневые мыши','shots',[['vol',{s:'bat',n:11,sz:.24,c:0x1a1426,wob:1,from:'back'}]]),shadowblade:M('Теневой клинок','side',[['cres',{sz:1.05}]],{far:1})},
 h:{shadowclones:M('Теневые двойники','charge',[['clone',{n:3,mode:'rush'}]]),shadowarmy:M('Армия теней','ground',[['clone',{n:7,mode:'rush'}],['disc',{r:1,floor:1}]],{dmg:18,safe:['back']}),shadowgiant:M('Теневой гигант','sky',[['clone',{n:1,mode:'giant'}],['crack',{sz:1.2,floor:1}]],{dmg:20})}};
K.marco={col:0x4fb6ff,c2:0xffd23a,snd:'fire',sz:1.08,
 l:{bluekick:M('Синий пинок','kick',[['cres',{sz:.8}]],{far:1,dmg:11,safe:['back','block']}),phoenixdash:M('Рывок феникса','dash',[['petal',{n:16,c:1}],['burst',{}]]),flamekicks:M('Пламенные пинки','kick',[['limb',{s:'foot',n:6,sz:.85,w:.04,from:'foot',c:0x2a3a55}],['burst',{}]],{far:1,dmg:12,safe:['back','block']})},
 h:{phoenixkick:M('Удар феникса','jspin',[['cres',{n:2,sz:1.15,x:1}],['burst',{}]],{dmg:18}),phoenixdive:M('Пике феникса','sky',[['big',{s:'bird',sz:1.5,from:'sky',glow:1,trail:1}]]),bluewheel:M('Синее колесо','spin',[['tw',{r:1.1}],['cres',{sz:1.1,hold:1}]])}};
K.magellan={col:0xb04be0,snd:'water',sz:1.14,
 l:{poisonspit:M('Ядовитый плевок','throw',[['vol',{s:'drop',n:4,sz:.22,arc:.4,glow:1}]]),poisoncoat:M('Ядовитый удар','side',[['mist',{n:9,c:0x9a3fd0}],['cres',{sz:.8,hold:1}]],{dmg:12}),hydrabite:M('Укус гидры','throw',[['big',{s:'hydra',sz:1.25,neck:.09,c:0x8a2fc0,e:.45}]])},
 h:{hydra3:M('Трёхглавая гидра','charge',[['big',{s:'hydra',n:3,sz:1.35,neck:.1,c:0x8a2fc0,e:.45}]],{dmg:20}),poisonrain:M('Ядовитый дождь','sky',[['rain',{s:'drop',n:22,sz:.14,glow:1}],['mist',{n:10,c:0x7a35a8,at:'sky'}]]),poisonflood:M('Ядовитый потоп','ground',[['wall',{h:1.5}]],{dmg:17})}};
K.neptune={col:0x4fb6ff,w:'trident',snd:'water',sz:1.16,
 l:{tridentthrust:M('Выпад трезубца','thrust',[['cut',{n:3,len:1.3}],['drops',{}]],{dmg:11}),tridentwave:M('Волна трезубца','side',[['cres',{sz:1}],['drops',{}]],{far:1}),bubbles:M('Пузыри','shots',[['vol',{s:'bubble',n:9,sz:.17,wob:1}]])},
 h:{tridentthrow:M('Бросок трезубца','charge',[['big',{s:'trident',sz:1.8,c:0xd8b25a,m:.9}],['drops',{}]]),tidal:M('Приливная волна','sky',[['wall',{h:2.2}],['drops',{}]]),tridentstorm:M('Шторм трезубцев','sky',[['rain',{s:'trident',n:9,sz:.85,c:0xd8b25a,m:.9}]])}};
K.seaking={col:0x2fc9b8,snd:'water',sz:1.2,
 l:{serpbite:M('Змеиный укус','throw',[['big',{s:'hydra',sz:1.25,neck:.13,c:0x1f7f76,e:.3}],['drops',{}]],{dmg:14}),swell:K.maroon.l.swell},
 h:{abyssjet:M('Струя бездны','charge',[['beam',{w:.26,water:1}]],{dmg:19}),whirl:K.maroon.h.whirl}};
K.dofla={col:0xff6fae,snd:'blade',sz:1.12,
 l:{stringcut:M('Разрез нитью','side',[['cut',{n:5,len:2.2,w:.02}]],{far:1}),flamingokick:M('Пинок фламинго','jkick',[['petal',{n:18,c:1}],['cres',{sz:.75}]]),stringbullet:M('Нить-пуля','shots',[['vol',{s:'ray',n:6,sz:.42,glow:1}]])},
 h:{puppet:M('Марионетка','lift',[['bind',{n:5,str:1}]],{re:'toss'}),birdcage:M('Птичья клетка','sky',[['cage',{}],['cut',{n:5,len:1.4,w:.02}]]),overheat:M('Перегрев','charge',[['beam',{w:.09,fire:1}],['bind',{n:3}]],{dmg:18})}};
K.imu={col:0xe8e2ff,c2:0x5a1030,snd:'dark',sz:1.18,
 l:{demonclaws:M('Когти демона','side',[['cres',{n:3,sz:.95,par:1}]],{far:1,dmg:13}),shadowbolt:M('Теневой заряд','throw',[['vol',{s:'orb',n:3,sz:.22,dark:1}],['bolt',{n:2,hand:1}]]),soulgrab:M('Хватка души','ground',[['rise',{s:'hand',n:1,sz:1.3,c:0x1c1222,e:.12}],['disc',{r:.9,floor:1}]],{re:'fall'})},
 h:{giantclaws:M('Гигантские когти','over',[['cres',{n:3,sz:1.6,par:1}],['crack',{sz:1.2,floor:1}]],{far:1,dmg:19}),hellportal:M('Врата ада','lift',[['disc',{r:1.4,floor:1}],['rise',{s:'hand',n:8,sz:.85,c:0x1c1222,e:.12,w:.9}]]),soulstorm:M('Буря душ','sky',[['tw',{r:1.35}],['clone',{n:4,mode:'rush'}]],{dmg:20})}};
/* Соперники без своего набора: приёмы собираются из нескольких */
const MIX={gadm:['akainu','kizaru','fujitora','aokiji'],admpool:['akainu','kizaru','fujitora','aokiji'],shichi:['moria','dofla'],pirate:['shanks','wb','kaido','bm'],pirate5:['shanks','wb','kaido','bm'],unique:['shanks','wb','kaido','bm']};
const NAME={sword:'Рейд',fire:'Кинг',viol:'Кейран',pink:'Ронни',blue:'Найри',navy:'Марк',orange:'Наоми',lilac:'Роби',red:'Чилд',yellow:'Сэндо',maroon:'Олеся',roger:'Денвер',smoke:'Охотник'};
return{K,MIX,NAME}})();
