# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2314, 2317, 6143, 6857 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2191:`</style>` · 2194:`<script src="assets/ships.js?v` · 2195:`<script src="assets/cine.js?v=` · 2196:`<script src="assets/duel-scene` · 2197:`<script src="assets/deck/sea.j` · 2198:`<script>` · 9376:`</script>`

## Разделы и функции верхнего уровня (имя:строка)

### (начало) (с 1)

### Soft dark theme: выпуклые панели, градиенты, мягкие тени (с 255)

### блоки и микроблоки (с 315)

### V67: заставка при входе (с 404)

### V44: графит + золото, интерфейс в стиле gaming-app (с 778)

### V45: окно дуэли — ровная сетка (с 871)

### V46: выбор персонажа и моря — шаги (с 887)

### V47: счётчик «в игре сейчас» (с 908)

### V48: зал славы (с 916)

### V49: Кинг — огненная стена (с 929)

### V51: босс Адская гончая (с 934)

### стартовый экран (лобби) (с 939)

### режим трансляции (ТВ): карта и журнал (с 1016)

### дуэль: аккуратная вёрстка (N28) (с 1098)

### галерея временно скрыта (13.12). Вернуть: ?gal=1 или localStorage.gal=1 (с 1130)

### дуэль: компактный вид (N353, 12.12). Откат: ?dsold=1 или localStorage.dsold=1 (с 1132)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1804)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1931)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1990)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2084)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2128)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2176)
isQ:2209, oppImg:2235, dk3dCv:2239, dkShipArt:2240, av:2267, activeC:2307, islOf:2316, SW_ON:2337, swOn:2338, swSeas:2339, swDraw:2340, swInit:2347, swCur:2348, swOfP:2349, apModOf:2350, swShow:2351, seedv:2376, rnd:2377, d:2378, shuffle:2379, card:2381, link:2384, rebuildAdj:2385, mulb:2397, segX:2398, segDist:2399, genWorld:2401, setWorld:2475, worldFor:2479, worldDist:2480, baseGraph:2488, seaOf:2489, P:2492, SFX:2519, coinSnd:2642, coinWatch:2643, fxSnd:2644, logSnd:2645, logGroups:2673, logOpen:2680, toastTick:2693, toastClose:2701, toastSync:2702, toastPush:2703, logBanner:2739, logTn:2741, log:2742, lgViewer:2744, lgv:2745, logP:2746, pname:2747, typeOf:2748, isCombat:2749, baseStat:2752, shipBaseAp:2754, shipAb:2755, stats:2756, newGame:2758, pay:2828, recycleAtk:2829, drawDeck:2830, drawFor:2837, cfull:2848, cname:2856, cdesc:2864, ask:2865, optsOf:2872, deadAt:2873, iceOn:2874, iceEdge:2875, walled:2876, nbrsOf:2877, revealed:2885, drawToken:2886, guardPlace:2900, GINT:2914, guardSpawn:2915, guardOpen:2921, guardDueNow:2922, guardNext:2925, guardMove:2930, ponRestore:2940, guardRelocate:2944, nodeNum:2960, locName:2961, flagCount:2962, playersAt:2963, gA:2969, gLimit:2970, guardFree:2972, guardOk:2973, mgMount:2976, mgFinish:2988, mgDraw:2995, keyVid:3039, guardTake:3058, guardP:3074, dispWin:3078, dispLost:3079, simDispute:3080, guardTrial:3095, gtOpen:3110, guardMind:3119, qlAvail:3127, qlStart:3128, qlGo:3132, qlWin:3137, kidDuel:3141, arrive:3153, tokenFx:3174, resolveFog:3190, hasTre:3197, jailEntry:3198, discardCard:3213, discardTre:3218, discardTre2:3228, TKN:3230, incomeRoll:3234, beginTurn:3257, galRoll:3289, eggOk:3291, penRoll:3292, dolRoll:3294, catRoll:3296, startTurnMain:3297, CC_OFF:3301, ccHuman:3303, ccOn:3304, ccSnap:3305, ccLoad:3306, ccSwitch:3307, ccNext:3312, ccRoundStart:3322, ccIdle:3326, ccPump:3327, ccYield:3333, SIM_T:3339, simPaused:3341, simLeft:3342, simFmt:3343, simKey:3344, simPill:3345, simTick:3346, tlLoad:3362, tlRec:3363, tlRow:3368, endTurn:3373, ridersAll:3397, RD:3398, adm:3399, plocOf:3401, akPath:3402, hardJail:3408, akainuDuels:3415, riderSeas:3426, lavaRain:3427, kizaruBlind:3463, fujiMarks:3482, admRetreat:3498, admDefeat:3503, akainuPhase:3519, akainuPhaseOne:3541, spawnMonster:3582, monsterReward:3590, startMonsterFight:3600, outG:3622, outAt:3623, outOf:3624, ponStored:3625, ponN:3626, outDrop:3627, outStorm:3628, outGate:3662, endRound:3672, shipRange:3721, mvOk:3722, mvPay:3723, isDock:3725, bdgK:3726, shipOf:3727, shipSteps:3728, shipName:3729, shipSync:3730, PREVSHIP:3732, shipNew:3733, fleetOf:3734, shipOwned:3735, shipCount:3737, shipTaken:3738, shipShop:3739, giveLaser:3740, shipInfo:3741, shipLine0:3745, dockOpen:3746, dockBuy:3757, dockSwap:3765, dockUp:3773, ndKey:3787, ndWhy:3789, ndCan:3801, navalChallenge:3802, navalFightBot:3813, navalFight:3821, navalDone:3828, finShip:3845, imuFight:3861, teamSide:3877, teamApply:3882, teamPreps:3887, imuCoop:3888, imuTeam:3889, tkOk:3912, passItems:3913, passMenu:3919, passCards:3930, busterFights:3940, swReveal:3947, swForecast:3985, busterFight:3993, shipMount:4011, ndStart:4031, ndStop:4052, moveZunToSea:4067, setZun:4072, lenKeys:4086, lenOf:4087, vtOf:4088, lenCfg:4089, modeOf:4091, ownersKey:4093, searchStep:4094, doSearchEasy:4113, doSearchRoll:4129, doSearchRoll1:4135, rogerGold:4159, checkLaftelArrival:4166, coopLose:4172, win:4173, giveTask:4175, taskDone:4180, checkTasks:4195, giveCards:4207, statRoom:4211, mileGive:4212, mileStep:4216, treLeft:4220, giveRearm:4221, applyOpt:4226, taskReward:4233, evT:4238, evSlot:4239, cancelTask:4240, taskEvent:4244, marchCheck:4259, completeTask:4263, prepKey:4274, validPrep:4275, randomPrep:4285, sideFromPrep:4295, runDuel:4302, applyDuelCards:4360, duelChoice:4374, manualOk:4380, duelProbe:4381, duelDry:4382, mdClose:4383, mdKey:4385, manualDuel:4386, reqPrep:4484, startPvp:4487, afterPvp:4514, smokerArrest:4561, vaultCount:4572, smokerDeliver:4573, gadmFight:4581, huntPrice:4604, huntV:4608, huntIntro:4609, huntOf:4619, huntLoc:4620, huntPath:4621, huntPhase:4626, huntFight:4650, huntResolve:4659, pactOn:4676, dealText:4677, dealOk:4681, dealAsk:4683, bDeal:4694, dealSend:4702, dealCan:4703, dealOpen:4709, retreat:4726, riderTeamFight:4746, startNpcFight:4761, uniqueFight:4824, kingWill:4840, useTre:4849, bfsNear:4908, ownFlagNum:4913, actions:4915, act:5125, after:5132, $:5143, esc:5144, dmore:5146, duelSpect:5149, viewerNeeded:5155, ponFaceUrl:5167, ponDie:5181, fxRoll:5185, fxNavH:5187, fxMine:5196, incLock:5198, fxGate:5199, quickOn:5205, wxShort:5207, fxEvent:5208, fxGuard:5209, fxAkainu:5210, fxAbyssFound:5211, SPLV:5212, abfFx:5213, AKVID:5229, akFx:5230, KWVID:5252, kwFx:5253, wxSrc:5297, WX3ON_:5300, wx3Can:5301, wx3Ship:5302, wx3Amb:5305, wx3Geo:5306, wx3Was:5307, wx3Go:5308, aquaFx:5310, aquaFx0:5313, admUnlock:5341, admMusicStart:5349, admMusicStop:5360, akTheme:5366, akScene:5388, ponFx:5412, ponGotFx:5425, grFx:5426, eventFx:5445, gojoSnd:5463, fxCard:5466, cardInfo:5468, cardFace:5475, cardFx:5488, fxBd:5518, fxAnchor:5524, botActing:5542, botSkipGo:5543, botSkipSync:5551, padSkip:5558, flushFx:5567, diceFx:5585, splitDice:5624

### сколько человек сейчас в игре (Firebase presence) (с 5627)
DEVT:5630, ccGuess:5633, ccGet:5638, modelGet:5650, devInfo:5676, presBadge:5680, presPaint:5681, presSet:5682, presInit:5688, render:5705, render0:5711, lenUi:5762, goalHtml:5764, advHtml:5776, nowHtml:5793, turnPill:5824, isMob:5833, mobHead:5834, topHtml:5845, actLbl:5868, sideHtml:5869, abilHtml:5910, handHtml:5916, curtainHtml:5944, winHtml:5948, pendingHtml:5953, prepHtml:5970

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5997)
dsMode:5998, dsWanted:6000, dzSig:6001, dzRoll:6002, dsCompactHtml:6021, dzNext:6049, dzAuto:6060, dzMode:6067, dsMount:6076, mav:6090, resultHtml:6091, rulesSecs:6145, rulesRender:6149, rulesOpen:6157, rulesClose:6163, helpHtml:6178, musShort:6198, musLabel:6199, musicWant:6202, musicSync:6203, isStandalone:6229, verStamp:6231, refreshRow:6232, gameRefresh:6237, installRow:6265, setSave:6276, applyTheme:6277, fwBind:6282, ecoOn:6306, ecoApply:6307, achLoad:6321, ST0:6322, achCheck:6323, statLine:6334, statsHtml:6349, replayHtml:6357, setHtml:6372

### Зал славы (Firebase hall/) (с 6392)
hallSave:6393

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6400)
logLocalGet:6402, logLocalPut:6403, devInfo:6404, logRec:6414, logSave:6422, logCsv:6428, logGate:6435, logLoad:6445, hallHtml:6466, hallLoad:6467, sha256hex:6484, admClose:6499, admOpen:6500, galInfo:6543, galPhotos:6545, galHtml:6546, galOpen:6555, galClose:6568, galStep:6569, qoOpen:6580, qoClose:6585

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6586)
raceSeed:6587, raceBest:6588, swimBest:6589

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6590)
lsg:6593, msSeg:6594, msetupHtml:6595, msHtml:6601, msBind:6609, miniHtml:6615, miniBind:6626, swimTop:6627, raceTop:6635, raceOpen:6644, raceClose:6650

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6651)
rlName:6653, rlCode:6654, rlRef:6655, rlRender:6656, rlErr:6657, rlInit:6658, rlPlayers:6665, liveHtml:6666, liveBind:6688, rlCreate:6703, rlJoin:6713, rlEnter:6727, rlStart:6743, rlOpenGame:6750, rlSend:6768, rlLeave:6773, duelStats:6782, duelWins:6783, miniShip:6786, shipLine:6787, shipPickHtml:6788, shipPickBind:6790, duelHtml:6791, duelBind:6796, duelOpen:6797, duelDone:6803, mduelStats:6810, mduelWins:6811, mduelHtml:6813, mduelBind:6819, mduelPlay:6820, swimSave:6832, raceSave:6839, newsSeen:6859, newsPopSeen:6860, newsMark:6861, newsItem:6862, newsBannerHtml:6863, newsBannerInit:6867, newsHtml:6870, newsPopHtml:6871, notifyTurn:6902, hintHtml:6915, hintMark:6929, endAsk:6934, endAskClose:6941, bind:6942, nodePos:7004, mapBase:7009, mapVert:7020, vertify:7021, smokerSees:7036, tvWide:7044, tvInvOpen:7045, tvInvClose:7054, dkBgSrc:7071, FORT:7072, asp3On:7082, dkOn:7083, dkFocus:7084, dkSea:7090, dkBig:7091, dkImg:7092, dkArt:7094, dkWeather:7106, dkNeigh:7107, dkLabel:7108, dkAv:7114, dkWait:7116, dkOv:7117, dkShake:7119, dkFlash:7120, dkBanner:7121, dkSpot:7123, dkPlay:7186, dkEvents:7196, aspRoar:7215, dkRender:7221, dkHintOk:7390, dkHintHide:7391, dkPreload:7393, dkWv:7398, dkFx:7416, dkZoomTo:7435, dkZoomApply:7440, dkSailLaftel:7460, deckLoader:7498, SLN:7513, dkSailPath:7514, dkSailGo:7522, dkSail:7530, dkReveal:7566, navBfs:7575, navFor:7578, NAV2:7585, navW:7586, navNb:7588, navThreat:7593, navRoutes:7606, navPlan:7626, navPlan0:7632, navDanger:7643, navRisk:7649, navName:7650, navQuick:7651, navOpen:7671, mapCourse:7705, navClose:7719, renderMap:7729, worldPreviewHtml:7822, seaInfo:7843, pickSteps:7844, autoSea:7848, seaTaken:7849, seaPick:7856, pickBar:7860, pickNudge:7864, heroHtml:7869, gdFind:7873, gdSteps:7874, gdClose:7898, gdDraw:7899, startGuide:7924, gdAsk:7930, secHash:7961, secretOk:7962, secretAsk:7963, charBtn:7970, chBtn:7973, chSnap:7977, chFlip:7978, chSndReset:7989, chVid:7990, chInfo:8025, modalKey:8027, setModalKeep:8028, renderSetup:8029, safeId:8134, genCode:8135, hashState:8136, encMove:8141, decMove:8142, doMove:8143, botTurnLock:8154, submit:8159, pushMove:8168, onMoves:8177, drain:8181, netRebuild:8202, startOnline:8212, streamTop:8223, streamSide:8231, tvScene:8238, tvDecks:8261, renderStream:8280, netWatch:8301, streamLeave:8320, netErr:8325, loadScript:8330, fbLoad:8331, fbDb:8336, localUid:8349, netInit:8350, netJoin:8361, reactShow:8391, reactSend:8396, reactSub:8402, setSeat:8421, netRollOrder:8425, netStart:8431, netLeave:8439, netBanner:8445, renderLobby:8450, bNeed:8534, bPirateNames:8535, bWithRng:8536, bOppSide:8537, bSimWin:8550, bCardCost:8561, bPasCost:8562, bPrep:8563, bPrepCtx:8608, bPrepFor:8634, bNb:8639, bMap:8644, bStepToward:8665, bTypeNodes:8672, bUnknown:8673, bHolders:8674, bAvgWin:8676, bPvpWin:8682, bL:8689, bGuardReady:8690, bFreePons:8694, bFlagSpot:8696, bAllFreePons:8702, bGoal:8704, bVal:8758, bPend:8763, bFromNode:8838, bTurnSimple:8846, bTurn:8873, bGal:9009, botMove:9015, botSchedule:9029

### V143: обучающая партия — с нуля до победы за пару ходов (с 9053)
tutIntro:9059, startTutorial:9067, tutTarget:9082, tutRestrict:9094, tutCoach:9099, tutFinale:9119, tutOffer:9127

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9136)
backStep:9137, saveWrite:9304, saveClear:9305, saveBegin:9306, saveMove:9307, resumeInfo:9309, resumeCardHtml:9315, resumeLocal:9322, resumeNet:9323, exitGame:9324, saveRestore:9335

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/boomfx.js` (90 стр.) 
- `assets/cine.js` (30 стр.) on:6, tick:13
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (137 стр.) pennant:40, init:49, load:59, points:76, frame:80, dkPhys:94, mirror:103, drawMirror:109, draw:113, loop:129
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/duelrocks.js` (116 стр.) noiseTex:10, rockGeo:19, plankGeo:27, sailGeo:28, buildRock:31, buildWreck:35, mat:55, start:82, step:100
- `assets/env3d.js` (12 стр.) 
- `assets/neon.js` (66 стр.) patch:30
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (299 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:227, labels:228, gameFrame:233, toGame:235, padGame:236, poll:248, pr:255, edge:266, relax:290, padToast:293
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/rex3d.js` (99 стр.) rays:25, light:26, init:31, load:40, draw:66, loop:91
- `assets/rexlook.js` (20 стр.) 
- `assets/sea3d.js` (44 стр.) rippleTex:38
- `assets/shipbattle.html` (655 стр.) pn:202, updLZ:204, lvOf:205, baseArt:208, stat:209, pS:210, mkBoss:211, nx:217, fxm:218, seaUp:219, lowfx:220, say:222, later:223, setHp:224, dots:225, drawSel:226, layout:238, applyAll:239, dmgOf:246, fl:248, fx:252, dbSvg:258, poly:259, dbInit:269, dbPlace:273, dbLayout:276, dbBreak:278, dbBeam:283, beam:284, mz:290, shake:291, hitFlash:292, flick:293, anim:294, hb:297, tick:298, aim:309, fire:311, defend:319, showEnd:324
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (63 стр.) css:8, close:17, open:19
- `assets/sky.js` (74 стр.) on:15, noiseTex:51, hazeU:54, sh:59, set:63
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/wx3d.js` (101 стр.) css:21, shipOf:22, warm:28, audio:40, mix:44, run:49, play:62, deck:68, ghost:75, melt:76, ambStop:82, amb:83, wake:97, sail:98, drop:99
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (93 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1000 стр.) sh:313, sh:350, rng:377, mkObs:384, mineBoom:392, end:399, fb:400, addO:408, genTo:409, genTrack:440, mkShip:443, liveShips:445, liveNet:454, liveRecv:459, liveSend:467, pk:468, liveFx:471, liveShip:472, liveBoard:473, liveBegin:480, reset:483, proj:500, sy:501, lvlTxt:504, toggleLvl:505, dlTxt:508, toggleDl:509, kap:510, crvUpd:511, crvOff:512, sx:513, sc:514, wheelPt:517, wend:521, SSM:528, TURNK:529, dirNow:530, mkEl:531, fire:532, pkCtx:535, pkTone:536, pkNoise:538, pick:541, shoot:553, useLaser:555, updLZ:556, bossHit:557, laser:560, lzInit:567, prep:574
- `assets/race/endless.html` (926 стр.) sh:313, sh:350, rng:375, mkObs:382, mineBoom:390, end:397, fb:398, addO:406, genTo:407, genTrack:438, mkShip:441, reset:442, proj:457, sy:458, lvlTxt:461, toggleLvl:462, kap:463, crvUpd:464, crvOff:465, sx:466, sc:467, wheelPt:470, wend:474, SSM:481, TURNK:482, dirNow:483, mkEl:484, fire:485, pkCtx:489, pkTone:490, pkNoise:492, pick:495, shoot:507, useLaser:509, updLZ:510, bossRam:511, bossHit:512, laser:515, lzInit:521, prep:528, lzOk:538, lzDraw:539, bvInit:550, bvDraw:554, beam:555, boom:565, txt:566, say:567, hurt:568, step:573
