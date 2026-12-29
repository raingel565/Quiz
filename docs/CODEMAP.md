# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2274, 2275, 2323, 2326, 6216, 6937 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2199:`</style>` · 2202:`<script src="assets/ships.js?v` · 2203:`<script src="assets/cine.js?v=` · 2204:`<script src="assets/duel-scene` · 2205:`<script src="assets/duel3d/hos` · 2206:`<script src="assets/deck/sea.j` · 2207:`<script>` · 9497:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1811)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1938)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1997)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2091)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2135)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2183)
isQ:2218, oppImg:2244, dk3dCv:2248, dkShipArt:2249, av:2276, activeC:2316, islOf:2325, SW_ON:2346, swOn:2347, swSeas:2348, swDraw:2349, swInit:2356, swCur:2357, swOfP:2358, apModOf:2359, swShow:2360, seedv:2385, rnd:2386, d:2387, shuffle:2388, card:2390, link:2393, rebuildAdj:2394, mulb:2406, segX:2407, segDist:2408, genWorld:2410, setWorld:2484, worldFor:2488, worldDist:2489, baseGraph:2497, seaOf:2498, P:2501, DUEL2:2506, d2pad:2508, duelBase:2509, SFX:2533, coinSnd:2656, coinWatch:2657, fxSnd:2658, logSnd:2659, logGroups:2687, logOpen:2694, toastTick:2707, toastClose:2715, toastSync:2716, toastPush:2717, logBanner:2753, logTn:2755, log:2756, lgViewer:2758, lgv:2759, logP:2760, pname:2761, typeOf:2762, isCombat:2763, baseStat:2766, shipBaseAp:2768, shipAb:2769, stats:2770, newGame:2772, pay:2845, recycleAtk:2846, drawDeck:2847, drawFor:2854, cfull:2865, cname:2873, cdesc:2881, ask:2882, optsOf:2889, deadAt:2890, iceOn:2891, iceEdge:2892, walled:2893, nbrsOf:2894, revealed:2902, drawToken:2903, guardPick:2917, guardPlace:2926, guardPut:2927, GINT:2933, guardSpawn:2934, visionCan:2944, visionRound:2945, visionWhere:2946, visionUse:2947, visionShow:2954, visionSpawn:2960, guardOpen:2968, guardDueNow:2969, guardNext:2972, guardMove:2977, ponRestore:2987, guardRelocate:2991, nodeNum:3007, locName:3008, flagCount:3009, playersAt:3010, gA:3016, gLimit:3017, guardFree:3019, guardOk:3020, mgMount:3023, mgFinish:3035, mgDraw:3042, keyVid:3086, guardTake:3105, guardP:3121, dispWin:3125, dispLost:3126, simDispute:3127, guardTrial:3142, gtOpen:3157, guardMind:3166, qlAvail:3174, qlStart:3175, qlGo:3179, qlWin:3184, kidDuel:3188, arrive:3200, tokenFx:3221, resolveFog:3237, hasTre:3244, jailEntry:3245, discardCard:3260, discardTre:3265, discardTre2:3275, TKN:3277, incomeRoll:3281, beginTurn:3306, galRoll:3338, eggOk:3340, penRoll:3341, dolRoll:3343, catRoll:3345, startTurnMain:3346, CC_OFF:3350, ccHuman:3352, ccOn:3353, ccSnap:3354, ccLoad:3355, ccSwitch:3356, ccNext:3361, ccRoundStart:3371, ccIdle:3375, ccPump:3376, ccYield:3382, SIM_T:3388, simPaused:3390, simLeft:3391, simFmt:3392, simKey:3393, simPill:3394, simTick:3395, tlLoad:3411, tlRec:3412, tlRow:3417, endTurn:3422, ridersAll:3446, RD:3447, adm:3448, plocOf:3450, akPath:3451, hardJail:3457, akainuDuels:3464, riderSeas:3475, lavaRain:3476, kizaruBlind:3512, fujiMarks:3531, admRetreat:3547, admDefeat:3552, akainuPhase:3568, akainuPhaseOne:3590, spawnMonster:3631, monsterReward:3639, startMonsterFight:3649, outG:3671, outAt:3672, outOf:3673, ponStored:3674, ponN:3675, outDrop:3676, outStorm:3677, outGate:3711, endRound:3721, shipRange:3770, mvOk:3771, mvPay:3772, isDock:3774, bdgK:3775, shipOf:3776, shipSteps:3777, shipName:3778, shipSync:3779, PREVSHIP:3781, shipNew:3782, fleetOf:3783, shipOwned:3784, shipCount:3786, shipTaken:3787, shipShop:3788, giveLaser:3789, shipInfo:3790, shipLine0:3794, dockOpen:3795, dockBuy:3806, dockSwap:3814, dockUp:3822, ndKey:3836, ndWhy:3838, ndCan:3850, navalChallenge:3851, navalFightBot:3862, navalFight:3870, navalDone:3877, finShip:3894, imuFight:3910, teamSide:3926, teamApply:3931, teamPreps:3936, imuCoop:3937, imuTeam:3938, tkOk:3961, passItems:3962, passMenu:3968, passCards:3979, busterFights:3989, swReveal:3996, swForecast:4034, busterFight:4042, shipMount:4060, ndStart:4080, ndStop:4101, moveZunToSea:4117, setZun:4122, lenKeys:4136, lenOf:4137, vtOf:4138, lenCfg:4139, modeOf:4141, ownersKey:4143, searchStep:4144, doSearchEasy:4163, doSearchRoll:4179, doSearchRoll1:4185, rogerGold:4209, checkLaftelArrival:4216, coopLose:4222, win:4223, giveTask:4225, taskDone:4230, checkTasks:4245, giveCards:4257, statRoom:4261, mileGive:4262, mileStep:4266, treLeft:4270, giveRearm:4271, applyOpt:4276, taskReward:4283, evT:4288, evSlot:4289, cancelTask:4290, taskEvent:4294, marchCheck:4309, completeTask:4313, prepKey:4324, validPrep:4325, randomPrep:4335, sideFromPrep:4345, runDuel:4352, applyDuelCards:4411, duelChoice:4425, manualOk:4431, duelProbe:4432, duelDry:4433, mdClose:4434, d3on:4437, DSC:4438, d3Rounds:4439, fight3d:4448, mdKey:4455, manualDuel:4456, reqPrep:4555, startPvp:4558, afterPvp:4585, smokerArrest:4632, vaultCount:4643, smokerDeliver:4644, gadmFight:4652, huntPrice:4675, huntV:4679, huntIntro:4680, huntOf:4690, huntLoc:4691, huntPath:4692, huntPhase:4697, huntFight:4721, huntResolve:4730, pactOn:4747, dealText:4748, dealOk:4752, dealAsk:4754, bDeal:4765, dealSend:4773, dealCan:4774, dealOpen:4780, retreat:4797, riderTeamFight:4817, startNpcFight:4832, uniqueFight:4895, kingWill:4911, useTre:4920, bfsNear:4979, ownFlagNum:4984, actions:4986, act:5197, after:5204, $:5215, esc:5216, dmore:5218, duelSpect:5221, viewerNeeded:5227, ponFaceUrl:5239, ponDie:5253, fxRoll:5257, fxNavH:5259, fxMine:5268, incLock:5270, fxGate:5271, quickOn:5277, wxShort:5279, fxEvent:5280, fxGuard:5281, fxAkainu:5282, fxAbyssFound:5283, SPLV:5284, abfFx:5285, AKVID:5301, akFx:5302, KWVID:5324, kwFx:5325, wxSrc:5369, WX3ON_:5372, wx3Can:5373, wx3Ship:5374, wx3Amb:5377, wx3Geo:5378, wx3Was:5379, wx3Go:5380, aquaFx:5382, aquaFx0:5385, admUnlock:5413, admMusicStart:5421, admMusicStop:5432, akTheme:5438, akScene:5460, ponFx:5484, ponGotFx:5497, grFx:5498, eventFx:5517, gojoSnd:5535, fxCard:5538, cardInfo:5540, cardFace:5547, cardFx:5560, fxBd:5590, fxAnchor:5596, botActing:5614, botSkipGo:5615, botSkipSync:5623, padSkip:5630, flushFx:5639, diceFx:5657, splitDice:5696

### сколько человек сейчас в игре (Firebase presence) (с 5699)
DEVT:5702, ccGuess:5705, ccGet:5710, modelGet:5722, devInfo:5748, presBadge:5752, presPaint:5753, presSet:5754, presInit:5760, render:5777, render0:5783, lenUi:5834, goalHtml:5836, advHtml:5848, nowHtml:5865, turnPill:5896, isMob:5905, mobHead:5906, topHtml:5917, actLbl:5940, sideHtml:5941, abilHtml:5982, handHtml:5988, curtainHtml:6016, winHtml:6020, pendingHtml:6025, prepHtml:6042

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6069)
dsMode:6070, dsWanted:6072, dzSig:6073, dzRoll:6074, dsCompactHtml:6093, dzNext:6121, dzAuto:6132, dzMode:6139, dsMount:6148, mav:6162, resultHtml:6163, rulesSecs:6218, rulesRender:6222, rulesOpen:6230, rulesClose:6236, helpHtml:6251, musShort:6271, musLabel:6272, musicWant:6275, musicSync:6276, isStandalone:6302, verStamp:6304, refreshRow:6305, gameRefresh:6310, installRow:6338, setSave:6349, applyTheme:6350, fwBind:6355, ecoOn:6379, ecoApply:6380, achLoad:6394, ST0:6395, achCheck:6396, statLine:6407, statsHtml:6422, replayHtml:6430, setHtml:6445

### Зал славы (Firebase hall/) (с 6465)
hallSave:6466

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6473)
logLocalGet:6475, logLocalPut:6476, devInfo:6477, logRec:6487, logSave:6495, logCsv:6501, logGate:6508, logLoad:6518, hallHtml:6539, hallLoad:6540, sha256hex:6557, admClose:6572, admOpen:6573, galInfo:6616, galPhotos:6618, galHtml:6619, galOpen:6628, galClose:6641, galStep:6642, qoOpen:6653, qoClose:6658

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6659)
raceSeed:6660, raceBest:6661, swimBest:6662

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6663)
lsg:6666, msSeg:6667, msetupHtml:6668, msHtml:6674, msBind:6682, miniHtml:6688, miniBind:6699, swimTop:6700, raceTop:6708, raceOpen:6717, raceClose:6723

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6724)
rlName:6726, rlCode:6727, rlRef:6728, rlRender:6729, rlErr:6730, rlInit:6731, rlPlayers:6738, liveHtml:6739, liveBind:6761, rlCreate:6776, rlJoin:6786, rlEnter:6800, rlStart:6816, rlOpenGame:6823, rlSend:6841, rlLeave:6846, duelStats:6855, duelWins:6856, miniShip:6859, shipLine:6860, shipPickHtml:6861, shipPickBind:6863, duelHtml:6864, duelBind:6869, duelOpen:6870, duelDone:6876, mduelStats:6883, mduelWins:6884, MDF:6886, mdPick:6887, mduelHtml:6888, mduelBind:6899, mduelPlay:6900, swimSave:6912, raceSave:6919, newsSeen:6939, newsPopSeen:6940, newsMark:6941, newsItem:6942, newsBannerHtml:6943, newsBannerInit:6947, newsHtml:6950, newsPopHtml:6951, notifyTurn:6982, hintHtml:6995, hintMark:7009, endAsk:7014, endAskClose:7021, bind:7022, nodePos:7084, mapBase:7089, mapVert:7100, vertify:7101, smokerSees:7116, tvWide:7124, tvInvOpen:7125, tvInvClose:7134, dkBgSrc:7151, FORT:7152, asp3On:7162, dkOn:7163, dkFocus:7164, dkSea:7170, dkBig:7171, dkImg:7172, dkArt:7174, dkWeather:7186, dkNeigh:7187, dkLabel:7188, dkAv:7194, dkWait:7196, dkOv:7197, dkShake:7199, dkFlash:7200, dkBanner:7201, dkSpot:7203, dkPlay:7266, dkEvents:7277, aspRoar:7296, dkRender:7302, dkHintOk:7474, dkHintHide:7475, dkPreload:7477, dkWv:7482, dkFx:7500, dkZoomTo:7519, dkZoomApply:7524, dkSailLaftel:7544, deckLoader:7582, SLN:7597, dkSailPath:7598, dkSailGo:7606, dkSail:7614, dkReveal:7650, navBfs:7659, navFor:7662, NAV2:7669, navW:7670, navNb:7672, navThreat:7677, navRoutes:7690, navPlan:7710, navPlan0:7716, navDanger:7727, navRisk:7733, navName:7734, navQuick:7735, navOpen:7755, mapCourse:7789, navClose:7803, renderMap:7813, worldPreviewHtml:7906, seaInfo:7927, pickSteps:7928, autoSea:7932, seaTaken:7933, seaPick:7940, pickBar:7944, pickNudge:7948, heroHtml:7953, gdFind:7957, gdSteps:7958, gdClose:7982, gdDraw:7983, startGuide:8008, gdAsk:8014, secHash:8045, secretOk:8046, secretAsk:8047, charBtn:8054, chBtn:8057, chSnap:8061, chFlip:8062, chSndReset:8073, chVid:8074, chInfo:8109, modalKey:8111, setModalKeep:8112, renderSetup:8113, safeId:8218, genCode:8219, hashState:8220, encMove:8225, decMove:8226, doMove:8227, botTurnLock:8238, submit:8243, pushMove:8252, onMoves:8261, drain:8265, netRebuild:8286, startOnline:8296, streamTop:8307, streamSide:8315, tvScene:8322, tvDecks:8345, renderStream:8364, netWatch:8385, streamLeave:8404, netErr:8409, loadScript:8414, fbLoad:8415, fbDb:8420, localUid:8433, netInit:8434, netJoin:8445, reactShow:8475, reactSend:8480, reactSub:8486, setSeat:8505, netRollOrder:8509, netStart:8515, netLeave:8523, netBanner:8529, renderLobby:8534, bNeed:8618, bPirateNames:8619, bWithRng:8620, bOppSide:8621, bSimWin:8634, bCardCost:8645, bPasCost:8646, bPrep:8647, bPrepCtx:8692, bPrepFor:8718, bNb:8723, bMap:8728, bStepToward:8749, bTypeNodes:8756, bUnknown:8757, bHolders:8758, bAvgWin:8760, bPvpWin:8766, bL:8773, bGuardReady:8774, bFreePons:8778, bFlagSpot:8780, bAllFreePons:8786, bGoal:8788, bVal:8843, bPend:8848, bFromNode:8923, bTurnSimple:8931, bTurn:8958, bGal:9095, botMove:9101, botSchedule:9115

### V143: обучающая партия — с нуля до победы за пару ходов (с 9139)
tutIntro:9145, startTutorial:9153, tutSetup:9162, tutGuard:9171, tutTarget:9180, tutRestrict:9209, tutCoach:9214, tutFinale:9240, tutOffer:9248

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9257)
backStep:9258, saveWrite:9425, saveClear:9426, saveBegin:9427, saveMove:9428, resumeInfo:9430, resumeCardHtml:9436, resumeLocal:9443, resumeNet:9444, exitGame:9445, saveRestore:9456

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/aspidbody.js` (41 стр.) 
- `assets/boomfx.js` (90 стр.) 
- `assets/cine.js` (30 стр.) on:6, tick:13
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (138 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:124, start:132
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (138 стр.) pennant:40, init:49, load:59, points:76, frame:80, dkPhys:94, mirror:104, drawMirror:110, draw:114, loop:130
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/duelrocks.js` (116 стр.) noiseTex:10, rockGeo:19, plankGeo:27, sailGeo:28, buildRock:31, buildWreck:35, mat:55, start:82, step:100
- `assets/env3d.js` (12 стр.) 
- `assets/neon.js` (66 стр.) patch:30
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (300 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:228, labels:229, gameFrame:234, toGame:236, padGame:237, poll:249, pr:256, edge:267, relax:291, padToast:294
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/racesea.js` (95 стр.) on:4, noise:46, ripple:47, foamT:50, cells:51, vn:52, make:57, sh:59, fbSize:66, step:70, heavy:85, spring:86, float:87
- `assets/rex3d.js` (99 стр.) rays:25, light:26, init:31, load:40, draw:66, loop:91
- `assets/rexlook.js` (20 стр.) 
- `assets/sea3d.js` (44 стр.) rippleTex:38
- `assets/shipbattle.html` (655 стр.) pn:202, updLZ:204, lvOf:205, baseArt:208, stat:209, pS:210, mkBoss:211, nx:217, fxm:218, seaUp:219, lowfx:220, say:222, later:223, setHp:224, dots:225, drawSel:226, layout:238, applyAll:239, dmgOf:246, fl:248, fx:252, dbSvg:258, poly:259, dbInit:269, dbPlace:273, dbLayout:276, dbBreak:278, dbBeam:283, beam:284, mz:290, shake:291, hitFlash:292, flick:293, anim:294, hb:297, tick:298, aim:309, fire:311, defend:319, showEnd:324
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (63 стр.) css:8, close:17, open:19
- `assets/sky.js` (74 стр.) on:15, noiseTex:51, hazeU:54, sh:59, set:63
- `assets/speedfx.js` (63 стр.) cl:17, part:18, sh:47, go:59
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/wx3d.js` (107 стр.) css:23, shipOf:24, warm:30, audio:42, roar:47, mix:50, run:55, play:68, deck:74, ghost:81, melt:82, ambStop:88, amb:89, wake:103, sail:104, drop:105
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (114 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1040 стр.) sh:316, sh:353, rng:381, mkObs:388, mineBoom:396, end:403, fb:404, addO:412, genTo:413, genTrack:444, mkShip:447, liveShips:449, liveNet:458, liveRecv:463, liveSend:471, pk:472, liveFx:475, liveShip:476, liveBoard:477, liveBegin:484, reset:487, proj:504, sy:505, lvlTxt:508, toggleLvl:509, dlTxt:512, toggleDl:513, kap:514, crvUpd:515, crvOff:516, sx:517, sc:518, wheelPt:521, wend:525, SSM:532, TURNK:533, dirNow:534, mkEl:535, fire:536, pkCtx:539, pkTone:540, pkNoise:542, pick:545, shellR:560, shellH:562, plopStep:564, shoot:565, useLaser:567, updLZ:568, bossHit:569
- `assets/race/endless.html` (958 стр.) sh:315, sh:352, rng:378, mkObs:385, mineBoom:393, end:400, fb:401, addO:409, genTo:410, genTrack:441, mkShip:444, reset:445, proj:460, sy:461, lvlTxt:464, toggleLvl:465, kap:466, crvUpd:467, crvOff:468, sx:469, sc:470, wheelPt:473, wend:477, SSM:484, TURNK:485, dirNow:486, mkEl:487, fire:488, pkCtx:492, pkTone:493, pkNoise:495, pick:498, shellR:513, shellH:515, plopStep:517, shoot:518, useLaser:520, updLZ:521, bossRam:522, bossHit:523, laser:526, lzInit:532, prep:539, lzOk:549, lzDraw:550, bvInit:561, bvDraw:565, beam:566, boom:576, txt:577
