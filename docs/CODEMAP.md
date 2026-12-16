# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2188, 2189, 2190, 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2253, 2256, 5920, 6632 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

## Главные якоря (куда смотреть)

- Состояние игры: `G` (внутри IIFE). Игроки `G.players`, текущий `G.cur`, очки действий `G.ap`. Миры/моря: `genWorld`, `setWorld`, `worldFor`.
- Персонажи `CH`, корабли `SHIPS` (base64!), моря `SEAS`.
- Ход: `actions()` собирает список действий → `act(a)` выполняет → `endTurn()` завершает. Всё идёт через `submit({t:'a',i})`.
- Дуэль: `runDuel`, `applyDuelCards`, `duelSpect`; сцена дуэли — `assets/duel-scene.js`.
- Интерфейс: `render()` (главный перерисовщик), `topHtml/sideHtml/nowHtml`; палуба (карта-корабль) — `dkRender`, `dkZoomTo`.
- Боты: `botActing`, `botMove`, `botSchedule`, `botTurnLock`.
- Сеть (Firebase, онлайн): `NET`, `netRebuild`, `netLeave`, `netBanner`.
- Мини-игры: гонка `assets/race/index.html`, заплыв `assets/race/endless.html`, дуэль кораблей `assets/shipbattle.html`, вечеринка `assets/party.html`.
- Консольная версия (`?console=1`): `assets/pad.js` (рамка управления), `assets/conlobby.js` (лобби), `DK_CONS`/`DK_WIDE` в index.html.
- Стили: блок `<style>` с начала до ~2053 строки; поздние слои переопределяют ранние (киберт-тема N164/N165, N304/N305 «спокойный» вид).

## Как экономить лимит (правила для Claude)

1. Сначала этот файл, потом `grep -n "имя" index.html | cut -c1-160`, потом `Read` с `offset/limit` ~60–120 строк. Целиком index.html не читать.
2. Строки с base64 не выводить (всегда `cut -c1-160` у grep/sed).
3. Правки точечные: `Edit`/python-замена с `assert count==1`, без пересоздания файлов.
4. Тесты гонять один раз перед PR (`tools/smoke.py`), а не после каждой мелочи; скриншоты — только когда правка видимая.
5. После крупных правок index.html: `python3 tools/codemap.py` (обновляет номера строк).


## Блоки index.html (style/script)

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2135:`</style>` · 2138:`<script src="assets/ships.js?v` · 2139:`<script src="assets/duel-scene` · 2140:`<script src="assets/deck/sea.j` · 2141:`<script>` · 9018:`</script>`

## Разделы и функции верхнего уровня (имя:строка)

### (начало) (с 1)

### Soft dark theme: выпуклые панели, градиенты, мягкие тени (с 248)

### блоки и микроблоки (с 308)

### V67: заставка при входе (с 397)

### V44: графит + золото, интерфейс в стиле gaming-app (с 771)

### V45: окно дуэли — ровная сетка (с 864)

### V46: выбор персонажа и моря — шаги (с 880)

### V47: счётчик «в игре сейчас» (с 901)

### V48: зал славы (с 909)

### V49: Кинг — огненная стена (с 922)

### V51: босс Адская гончая (с 927)

### стартовый экран (лобби) (с 932)

### режим трансляции (ТВ): карта и журнал (с 1006)

### дуэль: аккуратная вёрстка (N28) (с 1088)

### галерея временно скрыта (13.12). Вернуть: ?gal=1 или localStorage.gal=1 (с 1120)

### дуэль: компактный вид (N353, 12.12). Откат: ?dsold=1 или localStorage.dsold=1 (с 1122)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1748)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1875)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1934)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2028)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2072)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2120)
isQ:2152, oppImg:2178, dk3dCv:2181, dkShipArt:2182, av:2209, activeC:2246, islOf:2255, SW_ON:2276, swOn:2277, swSeas:2278, swDraw:2279, swInit:2286, swCur:2287, swOfP:2288, apModOf:2289, swShow:2290, seedv:2315, rnd:2316, d:2317, shuffle:2318, card:2320, link:2323, rebuildAdj:2324, mulb:2336, segX:2337, segDist:2338, genWorld:2340, setWorld:2414, worldFor:2418, worldDist:2419, baseGraph:2427, seaOf:2428, P:2431, SFX:2458, coinSnd:2581, coinWatch:2582, fxSnd:2583, logSnd:2584, logGroups:2612, logOpen:2619, toastTick:2632, toastClose:2640, toastSync:2641, toastPush:2642, logBanner:2678, logTn:2680, log:2681, lgViewer:2683, lgv:2684, logP:2685, pname:2686, typeOf:2687, isCombat:2688, baseStat:2691, shipAb:2693, stats:2694, newGame:2696, pay:2762, recycleAtk:2763, drawDeck:2764, drawFor:2771, cfull:2782, cname:2790, cdesc:2798, ask:2799, optsOf:2806, deadAt:2807, iceOn:2808, iceEdge:2809, walled:2810, nbrsOf:2811, revealed:2819, drawToken:2820, guardPlace:2834, GINT:2848, guardSpawn:2849, guardOpen:2855, guardDueNow:2856, guardNext:2859, guardMove:2864, ponRestore:2874, guardRelocate:2878, nodeNum:2894, locName:2895, flagCount:2896, playersAt:2897, gA:2903, gLimit:2904, guardFree:2906, guardOk:2907, mgMount:2910, mgFinish:2922, mgDraw:2929, keyVid:2973, guardTake:2992, guardP:3006, guardTrial:3008, gtOpen:3021, guardMind:3030, qlAvail:3038, qlStart:3039, qlGo:3043, qlWin:3048, kidDuel:3052, arrive:3064, tokenFx:3085, resolveFog:3101, hasTre:3108, jailEntry:3109, discardCard:3124, discardTre:3129, discardTre2:3139, TKN:3141, incomeRoll:3145, beginTurn:3168, galRoll:3199, eggOk:3201, penRoll:3202, dolRoll:3204, catRoll:3206, startTurnMain:3207, endTurn:3208, ridersAll:3229, RD:3230, adm:3231, plocOf:3233, akPath:3234, hardJail:3240, akainuDuels:3247, riderSeas:3258, lavaRain:3259, kizaruBlind:3295, fujiMarks:3314, admRetreat:3330, admDefeat:3335, akainuPhase:3351, akainuPhaseOne:3373, spawnMonster:3414, monsterReward:3422, startMonsterFight:3432, outAt:3454, outOf:3455, ponStored:3456, ponN:3457, outDrop:3458, outStorm:3459, outGate:3493, endRound:3503, isDock:3552, bdgK:3553, shipOf:3554, shipSteps:3555, shipName:3556, shipSync:3557, shipNew:3558, fleetOf:3559, shipOwned:3560, shipCount:3562, shipTaken:3563, shipShop:3564, giveLaser:3565, shipInfo:3566, shipLine0:3570, dockOpen:3571, dockBuy:3582, dockSwap:3590, dockUp:3598, ndKey:3612, ndWhy:3614, ndCan:3626, navalChallenge:3627, navalFightBot:3638, navalFight:3646, navalDone:3653, finShip:3670, imuFight:3686, teamSide:3702, teamApply:3707, teamPreps:3712, imuCoop:3713, imuTeam:3714, tkOk:3737, passItems:3738, passMenu:3744, passCards:3755, busterFights:3765, swReveal:3772, swForecast:3810, busterFight:3818, shipMount:3836, ndStart:3856, ndStop:3877, moveZunToSea:3892, setZun:3897, modeOf:3908, ownersKey:3910, searchStep:3911, doSearchEasy:3929, doSearchRoll:3945, rogerGold:3970, checkLaftelArrival:3977, coopLose:3983, win:3984, giveTask:3986, taskDone:3991, checkTasks:4006, giveCards:4018, statRoom:4022, mileGive:4023, mileStep:4027, treLeft:4031, giveRearm:4032, applyOpt:4037, taskReward:4044, evT:4049, evSlot:4050, cancelTask:4051, taskEvent:4055, marchCheck:4070, completeTask:4074, prepKey:4085, validPrep:4086, randomPrep:4096, sideFromPrep:4106, runDuel:4113, applyDuelCards:4171, duelChoice:4185, manualOk:4191, duelProbe:4192, duelDry:4193, mdClose:4194, mdKey:4196, manualDuel:4197, reqPrep:4295, startPvp:4298, afterPvp:4325, smokerArrest:4372, vaultCount:4383, smokerDeliver:4384, gadmFight:4392, huntPrice:4415, huntV:4419, huntIntro:4420, huntOf:4430, huntLoc:4431, huntPath:4432, huntPhase:4437, huntFight:4461, huntResolve:4470, pactOn:4487, dealText:4488, dealOk:4492, dealAsk:4494, bDeal:4505, dealSend:4513, dealCan:4514, dealOpen:4520, retreat:4537, riderTeamFight:4557, startNpcFight:4572, uniqueFight:4635, kingWill:4651, useTre:4660, bfsNear:4717, ownFlagNum:4722, actions:4724, act:4933, after:4940, $:4951, esc:4952, dmore:4954, duelSpect:4957, viewerNeeded:4963, ponFaceUrl:4975, ponDie:4989, fxRoll:4993, fxNavH:4995, fxMine:5004, incLock:5006, fxGate:5007, fxEvent:5013, fxGuard:5014, fxAkainu:5015, fxAbyssFound:5016, SPLV:5017, abfFx:5018, AKVID:5034, akFx:5035, KWVID:5057, kwFx:5058, wxSrc:5102, aquaFx:5104, admUnlock:5130, admMusicStart:5138, admMusicStop:5149, akTheme:5155, akScene:5177, ponFx:5201, ponGotFx:5214, grFx:5215, eventFx:5234, gojoSnd:5252, fxCard:5255, cardInfo:5257, cardFace:5264, cardFx:5277, fxBd:5307, fxAnchor:5313, botActing:5331, botSkipGo:5332, botSkipSync:5340, padSkip:5347, flushFx:5356, diceFx:5374, splitDice:5413

### сколько человек сейчас в игре (Firebase presence) (с 5416)
DEVT:5419, ccGuess:5422, ccGet:5427, modelGet:5439, devInfo:5465, presBadge:5469, presPaint:5470, presSet:5471, presInit:5477, render:5493, goalHtml:5544, advHtml:5556, nowHtml:5573, turnPill:5604, isMob:5613, mobHead:5614, topHtml:5625, actLbl:5648, sideHtml:5649, abilHtml:5689, handHtml:5695, curtainHtml:5721, winHtml:5725, pendingHtml:5730, prepHtml:5747

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5774)
dsMode:5775, dsWanted:5777, dzSig:5778, dzRoll:5779, dsCompactHtml:5798, dzNext:5826, dzAuto:5837, dzMode:5844, dsMount:5853, mav:5867, resultHtml:5868, rulesSecs:5922, rulesRender:5926, rulesOpen:5934, rulesClose:5940, helpHtml:5955, musShort:5975, musLabel:5976, musicWant:5979, musicSync:5980, isStandalone:6006, verStamp:6008, refreshRow:6009, gameRefresh:6014, installRow:6042, setSave:6053, applyTheme:6054, fwBind:6059, ecoOn:6083, ecoApply:6084, achLoad:6098, ST0:6099, achCheck:6100, statLine:6111, statsHtml:6126, replayHtml:6134, setHtml:6149

### Зал славы (Firebase hall/) (с 6167)
hallSave:6168

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6175)
logLocalGet:6177, logLocalPut:6178, devInfo:6179, logRec:6189, logSave:6197, logCsv:6203, logGate:6210, logLoad:6220, hallHtml:6241, hallLoad:6242, sha256hex:6259, admClose:6274, admOpen:6275, galInfo:6318, galPhotos:6320, galHtml:6321, galOpen:6330, galClose:6343, galStep:6344, qoOpen:6355, qoClose:6360

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6361)
raceSeed:6362, raceBest:6363, swimBest:6364

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6365)
lsg:6368, msSeg:6369, msetupHtml:6370, msHtml:6376, msBind:6384, miniHtml:6390, miniBind:6401, swimTop:6402, raceTop:6410, raceOpen:6419, raceClose:6425

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6426)
rlName:6428, rlCode:6429, rlRef:6430, rlRender:6431, rlErr:6432, rlInit:6433, rlPlayers:6440, liveHtml:6441, liveBind:6463, rlCreate:6478, rlJoin:6488, rlEnter:6502, rlStart:6518, rlOpenGame:6525, rlSend:6543, rlLeave:6548, duelStats:6557, duelWins:6558, miniShip:6561, shipLine:6562, shipPickHtml:6563, shipPickBind:6565, duelHtml:6566, duelBind:6571, duelOpen:6572, duelDone:6578, mduelStats:6585, mduelWins:6586, mduelHtml:6588, mduelBind:6594, mduelPlay:6595, swimSave:6607, raceSave:6614, newsSeen:6634, newsPopSeen:6635, newsMark:6636, newsItem:6637, newsBannerHtml:6638, newsBannerInit:6642, newsHtml:6645, newsPopHtml:6646, notifyTurn:6674, hintHtml:6687, hintMark:6701, endAsk:6706, endAskClose:6713, bind:6714, nodePos:6776, mapBase:6781, mapVert:6792, vertify:6793, smokerSees:6808, dkBgSrc:6828, asp3On:6836, dkOn:6837, dkFocus:6838, dkSea:6844, dkImg:6845, dkArt:6847, dkWeather:6858, dkNeigh:6859, dkLabel:6860, dkAv:6866, dkWait:6868, dkOv:6869, dkShake:6871, dkFlash:6872, dkBanner:6873, dkSpot:6875, dkPlay:6938, dkEvents:6948, aspRoar:6967, dkRender:6973, dkHintOk:7128, dkHintHide:7129, dkPreload:7131, dkWv:7136, dkFx:7151, dkZoomTo:7170, dkZoomApply:7175, dkSailLaftel:7195, deckLoader:7233, dkSail:7246, dkReveal:7281, navBfs:7290, navFor:7292, navPlan:7298, navDanger:7309, navRisk:7315, navName:7316, navQuick:7317, navOpen:7331, mapCourse:7362, navClose:7376, renderMap:7386, worldPreviewHtml:7479, seaInfo:7500, pickSteps:7501, autoSea:7505, seaTaken:7506, seaPick:7513, pickBar:7517, pickNudge:7521, heroHtml:7526, gdFind:7530, gdSteps:7531, gdClose:7555, gdDraw:7556, startGuide:7581, gdAsk:7587, secHash:7618, secretOk:7619, secretAsk:7620, charBtn:7627, chBtn:7630, chSnap:7634, chFlip:7635, chSndReset:7646, chVid:7647, chInfo:7682, modalKey:7684, setModalKeep:7685, renderSetup:7686, safeId:7788, genCode:7789, hashState:7790, encMove:7795, decMove:7796, doMove:7797, botTurnLock:7808, submit:7813, pushMove:7821, onMoves:7830, drain:7834, netRebuild:7855, startOnline:7865, streamTop:7876, streamSide:7884, tvScene:7891, tvDecks:7914, renderStream:7933, netWatch:7954, streamLeave:7973, netErr:7978, loadScript:7983, fbLoad:7984, fbDb:7989, localUid:8002, netInit:8003, netJoin:8014, reactShow:8044, reactSend:8049, reactSub:8055, setSeat:8074, netRollOrder:8078, netStart:8084, netLeave:8092, netBanner:8098, renderLobby:8103, bNeed:8184, bPirateNames:8185, bWithRng:8186, bOppSide:8187, bSimWin:8200, bCardCost:8211, bPasCost:8212, bPrep:8213, bPrepCtx:8258, bPrepFor:8284, bNb:8289, bMap:8294, bStepToward:8315, bTypeNodes:8322, bUnknown:8323, bHolders:8324, bAvgWin:8326, bPvpWin:8332, bL:8339, bGuardReady:8340, bFreePons:8344, bFlagSpot:8346, bAllFreePons:8352, bGoal:8354, bVal:8408, bPend:8413, bFromNode:8488, bTurnSimple:8496, bTurn:8523, bGal:8659, botMove:8665, botSchedule:8679

### V143: обучающая партия — с нуля до победы за пару ходов (с 8700)
tutIntro:8706, startTutorial:8714, tutTarget:8729, tutRestrict:8741, tutCoach:8746, tutFinale:8766, tutOffer:8774

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8783)
backStep:8784, saveWrite:8951, saveClear:8952, saveBegin:8953, saveMove:8954, resumeInfo:8956, resumeCardHtml:8962, resumeLocal:8969, resumeNet:8970, exitGame:8971, saveRestore:8982

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (108 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:100
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (239 стр.) scrollAnc:20, vis:29, cands:44, ocBuild:50, ocTick:60, ocOff:67, islandImg:68, show:73, move:85, ok:116, skip:125, back:131, kbOk:168, labels:169, gameFrame:174, toGame:176, padGame:177, poll:189, pr:196, edge:207, relax:230, padToast:233
- `assets/padnav.js` (33 стр.) vis:7, btns:8, mark:10, exitGame:13
- `assets/party.html` (192 стр.) shipIdx:52, drawShips:54, shipMove:60, shipOk:63, showShips:64, drawSlots:67, addSlot:72, startMatch:79, send:96, finish:111, poll:153, pr:158, edge:159
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (613 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:207, fxm:208, seaUp:209, lowfx:210, say:212, later:213, setHp:214, dots:215, drawSel:216, layout:228, applyAll:229, dmgOf:236, fl:238, fx:240, dbSvg:246, poly:247, dbInit:257, dbPlace:261, dbLayout:264, dbBreak:266, dbBeam:271, beam:272, mz:278, shake:279, hitFlash:280, flick:281, anim:282, hb:285, tick:286, aim:297, fire:299, defend:307, showEnd:312
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (62 стр.) css:7, close:16, open:18
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (959 стр.) sh:307, sh:343, rng:369, mkObs:376, mineBoom:384, end:391, fb:392, addO:400, genTo:401, genTrack:432, mkShip:435, liveShips:437, liveNet:446, liveRecv:451, liveSend:459, pk:460, liveFx:463, liveShip:464, liveBoard:465, liveBegin:472, reset:475, proj:492, sy:493, lvlTxt:496, toggleLvl:497, dlTxt:500, toggleDl:501, kap:502, crvUpd:503, crvOff:504, sx:505, sc:506, wheelPt:509, wend:513, SSM:520, TURNK:521, dirNow:522, mkEl:523, fire:524, pkCtx:527, pkTone:528, pkNoise:530, pick:533, shoot:545, useLaser:547, updLZ:548, bossHit:549, laser:552, lzInit:559, prep:566
- `assets/race/endless.html` (885 стр.) sh:307, sh:343, rng:367, mkObs:374, mineBoom:382, end:389, fb:390, addO:398, genTo:399, genTrack:430, mkShip:433, reset:434, proj:449, sy:450, lvlTxt:453, toggleLvl:454, kap:455, crvUpd:456, crvOff:457, sx:458, sc:459, wheelPt:462, wend:466, SSM:473, TURNK:474, dirNow:475, mkEl:476, fire:477, pkCtx:481, pkTone:482, pkNoise:484, pick:487, shoot:499, useLaser:501, updLZ:502, bossRam:503, bossHit:504, laser:507, lzInit:513, prep:520, lzOk:530, lzDraw:531, bvInit:542, bvDraw:546, beam:547, boom:556, txt:557, say:558, hurt:559, step:564
