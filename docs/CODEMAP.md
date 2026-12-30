# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2274, 2275, 2276, 2324, 2327, 6226, 6948 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2200:`</style>` · 2203:`<script src="assets/ships.js?v` · 2204:`<script src="assets/cine.js?v=` · 2205:`<script src="assets/duel-scene` · 2206:`<script src="assets/duel3d/hos` · 2207:`<script src="assets/deck/sea.j` · 2208:`<script>` · 9628:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1812)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1939)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1998)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2092)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2136)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2184)
isQ:2219, oppImg:2245, dk3dCv:2249, dkShipArt:2250, av:2277, activeC:2317, islOf:2326, SW_ON:2347, swOn:2348, swSeas:2349, swDraw:2350, swInit:2357, swCur:2358, swOfP:2359, apModOf:2360, swShow:2361, seedv:2386, rnd:2387, d:2388, shuffle:2389, card:2391, link:2394, rebuildAdj:2395, mulb:2407, segX:2408, segDist:2409, genWorld:2411, setWorld:2485, sailAdj:2491, worldFor:2492, worldDist:2493, baseGraph:2501, seaOf:2502, P:2505, DUEL2:2510, d2pad:2512, duelBase:2513, SFX:2537, coinSnd:2660, coinWatch:2661, fxSnd:2662, logSnd:2663, logGroups:2691, logOpen:2698, toastTick:2711, toastClose:2719, toastSync:2720, toastPush:2721, logBanner:2757, logTn:2759, log:2760, lgViewer:2762, lgv:2763, logP:2764, pname:2765, typeOf:2766, isCombat:2767, baseStat:2770, shipBaseAp:2772, shipAb:2773, stats:2774, newGame:2776, pay:2849, recycleAtk:2850, drawDeck:2851, drawFor:2858, cfull:2869, cname:2877, cdesc:2885, ask:2886, optsOf:2893, deadAt:2894, iceOn:2895, iceEdge:2896, walled:2897, nbrsOf:2898, revealed:2906, drawToken:2907, guardPick:2921, guardPlace:2930, guardPut:2931, GINT:2937, guardSpawn:2938, visionCan:2948, visionRound:2949, visionWhere:2950, visionUse:2951, visionShow:2958, visionSpawn:2964, guardOpen:2972, guardDueNow:2973, guardNext:2976, guardMove:2981, ponRestore:2991, guardRelocate:2995, nodeNum:3011, locName:3012, flagCount:3013, playersAt:3014, gA:3020, gLimit:3021, guardFree:3023, guardOk:3024, mgMount:3027, mgFinish:3039, mgDraw:3046, keyVid:3090, guardTake:3109, guardP:3125, dispWin:3129, dispLost:3130, simDispute:3131, guardTrial:3146, gtOpen:3161, guardMind:3170, qlAvail:3178, qlStart:3179, qlGo:3183, qlWin:3188, kidDuel:3192, arrive:3204, tokenFx:3225, resolveFog:3241, hasTre:3248, jailEntry:3249, discardCard:3264, discardTre:3269, discardTre2:3279, TKN:3281, incomeRoll:3285, beginTurn:3310, galRoll:3342, eggOk:3344, penRoll:3345, dolRoll:3347, catRoll:3349, startTurnMain:3350, CC_OFF:3354, ccHuman:3356, ccOn:3357, ccSnap:3358, ccLoad:3359, ccSwitch:3360, ccNext:3365, ccRoundStart:3375, ccIdle:3379, ccPump:3380, ccYield:3386, SIM_T:3392, simPaused:3394, simLeft:3395, simFmt:3396, simKey:3397, simPill:3398, simTick:3399, tlLoad:3415, tlRec:3416, tlRow:3421, endTurn:3426, ridersAll:3450, RD:3451, adm:3452, plocOf:3454, akPath:3455, hardJail:3461, akainuDuels:3468, riderSeas:3479, lavaRain:3480, kizaruBlind:3516, fujiMarks:3535, admRetreat:3551, admDefeat:3556, akainuPhase:3572, akainuPhaseOne:3594, spawnMonster:3635, monsterReward:3643, startMonsterFight:3653, outG:3675, outAt:3676, outOf:3677, ponStored:3678, ponN:3679, outDrop:3680, outStorm:3681, outGate:3715, endRound:3725, shipRange:3774, mvOk:3775, mvPay:3776, isDock:3778, bdgK:3779, shipOf:3780, shipSteps:3781, shipName:3782, shipSync:3783, PREVSHIP:3785, shipNew:3786, fleetOf:3787, shipOwned:3788, shipCount:3790, shipTaken:3791, shipShop:3792, giveLaser:3793, shipInfo:3794, shipLine0:3798, dockOpen:3799, dockBuy:3810, dockSwap:3818, dockUp:3826, ndKey:3840, ndWhy:3842, ndCan:3854, navalChallenge:3855, navalFightBot:3866, navalFight:3874, navalDone:3881, finShip:3898, imuFight:3914, teamSide:3930, teamApply:3935, teamPreps:3940, imuCoop:3941, imuTeam:3942, tkOk:3965, passItems:3966, passMenu:3972, passCards:3983, busterFights:3993, swReveal:4000, swForecast:4038, busterFight:4046, shipMount:4064, ndStart:4084, ndStop:4105, moveZunToSea:4121, setZun:4126, lenKeys:4140, lenOf:4141, vtOf:4142, lenCfg:4143, modeOf:4145, ownersKey:4147, searchStep:4148, doSearchEasy:4167, doSearchRoll:4183, doSearchRoll1:4189, rogerGold:4213, checkLaftelArrival:4220, coopLose:4226, win:4227, giveTask:4229, taskDone:4234, checkTasks:4249, giveCards:4261, statRoom:4265, mileGive:4266, mileStep:4270, treLeft:4274, giveRearm:4275, applyOpt:4280, taskReward:4287, evT:4292, evSlot:4293, cancelTask:4294, taskEvent:4298, marchCheck:4313, completeTask:4317, prepKey:4328, validPrep:4329, randomPrep:4339, sideFromPrep:4349, runDuel:4356, applyDuelCards:4415, duelChoice:4429, manualOk:4435, duelProbe:4436, duelDry:4437, mdClose:4438, d3on:4441, DSC:4442, d3Rounds:4443, fight3d:4452, mdKey:4459, manualDuel:4460, reqPrep:4559, startPvp:4562, afterPvp:4589, smokerArrest:4636, vaultCount:4647, smokerDeliver:4648, gadmFight:4656, huntPrice:4679, huntV:4683, huntIntro:4684, huntOf:4694, huntLoc:4695, huntPath:4696, huntPhase:4701, huntFight:4725, huntResolve:4734, pactOn:4751, dealText:4752, dealOk:4756, dealAsk:4758, bDeal:4769, dealSend:4777, dealCan:4778, dealOpen:4784, retreat:4801, riderTeamFight:4821, startNpcFight:4836, uniqueFight:4899, kingWill:4915, useTre:4924, bfsNear:4983, ownFlagNum:4988, actions:4990, act:5201, after:5208, $:5219, esc:5220, dmore:5222, duelSpect:5225, viewerNeeded:5231, ponFaceUrl:5243, ponDie:5257, fxRoll:5261, fxNavH:5263, fxMine:5272, incLock:5274, fxGate:5275, quickOn:5281, wxShort:5283, fxEvent:5284, fxGuard:5285, fxAkainu:5286, fxAbyssFound:5287, SPLV:5288, abfFx:5289, AKVID:5305, akFx:5306, KWVID:5328, kwFx:5329, wxSrc:5373, WX3ON_:5376, wx3Can:5377, wx3Ship:5378, wx3Amb:5381, aspGOn:5382, wx3Den:5383, SHOAL:5385, wx3Isl:5386, wx3Geo:5388, wx3Was:5389, wx3Go:5390, aquaFx:5392, aquaFx0:5395, admUnlock:5423, admMusicStart:5431, admMusicStop:5442, akTheme:5448, akScene:5470, ponFx:5494, ponGotFx:5507, grFx:5508, eventFx:5527, gojoSnd:5545, fxCard:5548, cardInfo:5550, cardFace:5557, cardFx:5570, fxBd:5600, fxAnchor:5606, botActing:5624, botSkipGo:5625, botSkipSync:5633, padSkip:5640, flushFx:5649, diceFx:5667, splitDice:5706

### сколько человек сейчас в игре (Firebase presence) (с 5709)
DEVT:5712, ccGuess:5715, ccGet:5720, modelGet:5732, devInfo:5758, presBadge:5762, presPaint:5763, presSet:5764, presInit:5770, render:5787, render0:5793, lenUi:5844, goalHtml:5846, advHtml:5858, nowHtml:5875, turnPill:5906, isMob:5915, mobHead:5916, topHtml:5927, actLbl:5950, sideHtml:5951, abilHtml:5992, handHtml:5998, curtainHtml:6026, winHtml:6030, pendingHtml:6035, prepHtml:6052

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6079)
dsMode:6080, dsWanted:6082, dzSig:6083, dzRoll:6084, dsCompactHtml:6103, dzNext:6131, dzAuto:6142, dzMode:6149, dsMount:6158, mav:6172, resultHtml:6173, rulesSecs:6228, rulesRender:6232, rulesOpen:6240, rulesClose:6246, helpHtml:6261, musShort:6281, musLabel:6282, musicWant:6285, musicSync:6286, isStandalone:6312, verStamp:6314, refreshRow:6315, gameRefresh:6320, installRow:6348, setSave:6359, applyTheme:6360, fwBind:6365, ecoOn:6389, ecoApply:6390, achLoad:6404, ST0:6405, achCheck:6406, statLine:6417, statsHtml:6432, replayHtml:6440, setHtml:6455

### Зал славы (Firebase hall/) (с 6476)
hallSave:6477

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6484)
logLocalGet:6486, logLocalPut:6487, devInfo:6488, logRec:6498, logSave:6506, logCsv:6512, logGate:6519, logLoad:6529, hallHtml:6550, hallLoad:6551, sha256hex:6568, admClose:6583, admOpen:6584, galInfo:6627, galPhotos:6629, galHtml:6630, galOpen:6639, galClose:6652, galStep:6653, qoOpen:6664, qoClose:6669

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6670)
raceSeed:6671, raceBest:6672, swimBest:6673

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6674)
lsg:6677, msSeg:6678, msetupHtml:6679, msHtml:6685, msBind:6693, miniHtml:6699, miniBind:6710, swimTop:6711, raceTop:6719, raceOpen:6728, raceClose:6734

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6735)
rlName:6737, rlCode:6738, rlRef:6739, rlRender:6740, rlErr:6741, rlInit:6742, rlPlayers:6749, liveHtml:6750, liveBind:6772, rlCreate:6787, rlJoin:6797, rlEnter:6811, rlStart:6827, rlOpenGame:6834, rlSend:6852, rlLeave:6857, duelStats:6866, duelWins:6867, miniShip:6870, shipLine:6871, shipPickHtml:6872, shipPickBind:6874, duelHtml:6875, duelBind:6880, duelOpen:6881, duelDone:6887, mduelStats:6894, mduelWins:6895, MDF:6897, mdPick:6898, mduelHtml:6899, mduelBind:6910, mduelPlay:6911, swimSave:6923, raceSave:6930, newsSeen:6950, newsPopSeen:6951, newsMark:6952, newsItem:6953, newsBannerHtml:6954, newsBannerInit:6958, newsHtml:6961, newsPopHtml:6962, notifyTurn:6994, hintHtml:7007, hintMark:7021, endAsk:7026, endAskClose:7033, bind:7034, nodePos:7096, mapBase:7101, mapVert:7112, vertify:7113, smokerSees:7128, rdApply:7138, tvWide:7206, tvInvOpen:7207, tvInvClose:7216, dkBgSrc:7233, FORT:7234, asp3On:7244, dkOn:7245, dkFocus:7246, dkSea:7252, dkBig:7253, dkImg:7254, dkArt:7256, dkWeather:7268, dkNeigh:7269, dkLabel:7270, dkAv:7276, dkWait:7278, dkOv:7279, dkShake:7281, dkFlash:7282, dkBanner:7283, dkSpot:7285, dkPlay:7348, dkEvents:7359, aspRoar:7378, OS_ON:7386, osShipKey:7389, osState:7390, osBusy:7401, osLand:7407, osRender:7411, dkRender:7419, dkHintOk:7596, dkHintHide:7597, dkPreload:7599, dkWv:7604, dkFx:7622, dkZoomTo:7641, dkZoomApply:7646, dkSailLaftel:7666, deckLoader:7704, SLN:7719, dkSailPath:7720, dkSailGo:7728, dkSail:7736, dkReveal:7772, navBfs:7781, navFor:7784, NAV2:7791, navW:7792, navNb:7794, navThreat:7799, navRoutes:7812, navPlan:7832, navPlan0:7838, navDanger:7849, navRisk:7855, navName:7856, navQuick:7857, navOpen:7877, mapCourse:7911, navClose:7925, renderMap:7935, worldPreviewHtml:8028, seaInfo:8049, pickSteps:8050, autoSea:8054, seaTaken:8055, seaPick:8062, pickBar:8066, pickNudge:8070, heroHtml:8075, gdFind:8079, gdSteps:8080, gdClose:8104, gdDraw:8105, startGuide:8130, gdAsk:8136, secHash:8167, secretOk:8168, secretAsk:8169, charBtn:8176, chBtn:8179, chSnap:8183, chFlip:8184, chSndReset:8195, chVid:8196, chInfo:8231, modalKey:8233, setModalKeep:8234, renderSetup:8235, safeId:8343, genCode:8344, hashState:8345, encMove:8350, decMove:8351, doMove:8352, botTurnLock:8363, submit:8368, pushMove:8377, onMoves:8386, drain:8390, netRebuild:8411, startOnline:8421, streamTop:8432, streamSide:8440, tvScene:8447, tvDecks:8470, renderStream:8489, netWatch:8510, streamLeave:8529, netErr:8534, loadScript:8539, fbLoad:8540, fbDb:8545, localUid:8558, netInit:8559, netJoin:8570, reactShow:8600, reactSend:8605, reactSub:8611, setSeat:8630, netRollOrder:8634, netStart:8640, netLeave:8648, netBanner:8654, renderLobby:8659, bNeed:8743, bPirateNames:8744, bWithRng:8745, bOppSide:8746, bSimWin:8759, bCardCost:8770, bPasCost:8771, bPrep:8772, bPrepCtx:8817, bPrepFor:8843, bNb:8848, bMap:8853, bStepToward:8874, bTypeNodes:8881, bUnknown:8882, bHolders:8883, bAvgWin:8885, bPvpWin:8891, bL:8898, bGuardReady:8899, bFreePons:8903, bFlagSpot:8905, bAllFreePons:8911, bGoal:8913, bVal:8968, bPend:8973, bFromNode:9048, bTurnSimple:9056, bTurn:9083, bGal:9220, botMove:9226, botSchedule:9240

### V143: обучающая партия — с нуля до победы за пару ходов (с 9264)
tutGateOn:9272, tutGate:9273, tutIntro:9274, startTutorial:9284, tutSetup:9293, tutGuard:9302, tutTarget:9311, tutRestrict:9340, tutCoach:9345, tutFinale:9371, tutOffer:9379

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9388)
backStep:9389, saveWrite:9556, saveClear:9557, saveBegin:9558, saveMove:9559, resumeInfo:9561, resumeCardHtml:9567, resumeLocal:9574, resumeNet:9575, exitGame:9576, saveRestore:9587

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/aspidbody.js` (71 стр.) 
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
- `assets/rex3d.js` (109 стр.) rays:26, light:27, init:32, load:41, loadBody:66, draw:75, loop:101
- `assets/rexbody.js` (61 стр.) 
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
- `assets/wx3d.js` (133 стр.) css:24, shipOf:25, warm:31, audio:43, roar:48, mix:51, run:56, play:69, deck:75, ghost:82, melt:83, ambStop:89, amb:90, front:107, water:121, wake:129, sail:130, drop:131
- `assets/wxaqua.js` (166 стр.) 
- `assets/wxmore.js` (132 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1040 стр.) sh:316, sh:353, rng:381, mkObs:388, mineBoom:396, end:403, fb:404, addO:412, genTo:413, genTrack:444, mkShip:447, liveShips:449, liveNet:458, liveRecv:463, liveSend:471, pk:472, liveFx:475, liveShip:476, liveBoard:477, liveBegin:484, reset:487, proj:504, sy:505, lvlTxt:508, toggleLvl:509, dlTxt:512, toggleDl:513, kap:514, crvUpd:515, crvOff:516, sx:517, sc:518, wheelPt:521, wend:525, SSM:532, TURNK:533, dirNow:534, mkEl:535, fire:536, pkCtx:539, pkTone:540, pkNoise:542, pick:545, shellR:560, shellH:562, plopStep:564, shoot:565, useLaser:567, updLZ:568, bossHit:569
- `assets/race/endless.html` (958 стр.) sh:315, sh:352, rng:378, mkObs:385, mineBoom:393, end:400, fb:401, addO:409, genTo:410, genTrack:441, mkShip:444, reset:445, proj:460, sy:461, lvlTxt:464, toggleLvl:465, kap:466, crvUpd:467, crvOff:468, sx:469, sc:470, wheelPt:473, wend:477, SSM:484, TURNK:485, dirNow:486, mkEl:487, fire:488, pkCtx:492, pkTone:493, pkNoise:495, pick:498, shellR:513, shellH:515, plopStep:517, shoot:518, useLaser:520, updLZ:521, bossRam:522, bossHit:523, laser:526, lzInit:532, prep:539, lzOk:549, lzDraw:550, bvInit:561, bvDraw:565, beam:566, boom:576, txt:577
