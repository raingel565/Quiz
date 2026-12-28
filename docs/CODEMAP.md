# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2235, 2236, 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2255, 2303, 2306, 6125, 6839 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2180:`</style>` · 2183:`<script src="assets/ships.js?v` · 2184:`<script src="assets/cine.js?v=` · 2185:`<script src="assets/duel-scene` · 2186:`<script src="assets/deck/sea.j` · 2187:`<script>` · 9292:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1793)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1920)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1979)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2073)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2117)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2165)
isQ:2198, oppImg:2224, dk3dCv:2228, dkShipArt:2229, av:2256, activeC:2296, islOf:2305, SW_ON:2326, swOn:2327, swSeas:2328, swDraw:2329, swInit:2336, swCur:2337, swOfP:2338, apModOf:2339, swShow:2340, seedv:2365, rnd:2366, d:2367, shuffle:2368, card:2370, link:2373, rebuildAdj:2374, mulb:2386, segX:2387, segDist:2388, genWorld:2390, setWorld:2464, worldFor:2468, worldDist:2469, baseGraph:2477, seaOf:2478, P:2481, SFX:2508, coinSnd:2631, coinWatch:2632, fxSnd:2633, logSnd:2634, logGroups:2662, logOpen:2669, toastTick:2682, toastClose:2690, toastSync:2691, toastPush:2692, logBanner:2728, logTn:2730, log:2731, lgViewer:2733, lgv:2734, logP:2735, pname:2736, typeOf:2737, isCombat:2738, baseStat:2741, shipBaseAp:2743, shipAb:2744, stats:2745, newGame:2747, pay:2817, recycleAtk:2818, drawDeck:2819, drawFor:2826, cfull:2837, cname:2845, cdesc:2853, ask:2854, optsOf:2861, deadAt:2862, iceOn:2863, iceEdge:2864, walled:2865, nbrsOf:2866, revealed:2874, drawToken:2875, guardPlace:2889, GINT:2903, guardSpawn:2904, guardOpen:2910, guardDueNow:2911, guardNext:2914, guardMove:2919, ponRestore:2929, guardRelocate:2933, nodeNum:2949, locName:2950, flagCount:2951, playersAt:2952, gA:2958, gLimit:2959, guardFree:2961, guardOk:2962, mgMount:2965, mgFinish:2977, mgDraw:2984, keyVid:3028, guardTake:3047, guardP:3063, dispWin:3067, dispLost:3068, simDispute:3069, guardTrial:3084, gtOpen:3099, guardMind:3108, qlAvail:3116, qlStart:3117, qlGo:3121, qlWin:3126, kidDuel:3130, arrive:3142, tokenFx:3163, resolveFog:3179, hasTre:3186, jailEntry:3187, discardCard:3202, discardTre:3207, discardTre2:3217, TKN:3219, incomeRoll:3223, beginTurn:3246, galRoll:3278, eggOk:3280, penRoll:3281, dolRoll:3283, catRoll:3285, startTurnMain:3286, CC_OFF:3290, ccHuman:3292, ccOn:3293, ccSnap:3294, ccLoad:3295, ccSwitch:3296, ccNext:3301, ccRoundStart:3311, ccIdle:3315, ccPump:3316, ccYield:3322, SIM_T:3328, simPaused:3330, simLeft:3331, simFmt:3332, simKey:3333, simPill:3334, simTick:3335, tlLoad:3351, tlRec:3352, tlRow:3357, endTurn:3362, ridersAll:3386, RD:3387, adm:3388, plocOf:3390, akPath:3391, hardJail:3397, akainuDuels:3404, riderSeas:3415, lavaRain:3416, kizaruBlind:3452, fujiMarks:3471, admRetreat:3487, admDefeat:3492, akainuPhase:3508, akainuPhaseOne:3530, spawnMonster:3571, monsterReward:3579, startMonsterFight:3589, outG:3611, outAt:3612, outOf:3613, ponStored:3614, ponN:3615, outDrop:3616, outStorm:3617, outGate:3651, endRound:3661, shipRange:3710, mvOk:3711, mvPay:3712, isDock:3714, bdgK:3715, shipOf:3716, shipSteps:3717, shipName:3718, shipSync:3719, PREVSHIP:3721, shipNew:3722, fleetOf:3723, shipOwned:3724, shipCount:3726, shipTaken:3727, shipShop:3728, giveLaser:3729, shipInfo:3730, shipLine0:3734, dockOpen:3735, dockBuy:3746, dockSwap:3754, dockUp:3762, ndKey:3776, ndWhy:3778, ndCan:3790, navalChallenge:3791, navalFightBot:3802, navalFight:3810, navalDone:3817, finShip:3834, imuFight:3850, teamSide:3866, teamApply:3871, teamPreps:3876, imuCoop:3877, imuTeam:3878, tkOk:3901, passItems:3902, passMenu:3908, passCards:3919, busterFights:3929, swReveal:3936, swForecast:3974, busterFight:3982, shipMount:4000, ndStart:4020, ndStop:4041, moveZunToSea:4056, setZun:4061, lenKeys:4075, lenOf:4076, vtOf:4077, lenCfg:4078, modeOf:4080, ownersKey:4082, searchStep:4083, doSearchEasy:4102, doSearchRoll:4118, doSearchRoll1:4124, rogerGold:4148, checkLaftelArrival:4155, coopLose:4161, win:4162, giveTask:4164, taskDone:4169, checkTasks:4184, giveCards:4196, statRoom:4200, mileGive:4201, mileStep:4205, treLeft:4209, giveRearm:4210, applyOpt:4215, taskReward:4222, evT:4227, evSlot:4228, cancelTask:4229, taskEvent:4233, marchCheck:4248, completeTask:4252, prepKey:4263, validPrep:4264, randomPrep:4274, sideFromPrep:4284, runDuel:4291, applyDuelCards:4349, duelChoice:4363, manualOk:4369, duelProbe:4370, duelDry:4371, mdClose:4372, mdKey:4374, manualDuel:4375, reqPrep:4473, startPvp:4476, afterPvp:4503, smokerArrest:4550, vaultCount:4561, smokerDeliver:4562, gadmFight:4570, huntPrice:4593, huntV:4597, huntIntro:4598, huntOf:4608, huntLoc:4609, huntPath:4610, huntPhase:4615, huntFight:4639, huntResolve:4648, pactOn:4665, dealText:4666, dealOk:4670, dealAsk:4672, bDeal:4683, dealSend:4691, dealCan:4692, dealOpen:4698, retreat:4715, riderTeamFight:4735, startNpcFight:4750, uniqueFight:4813, kingWill:4829, useTre:4838, bfsNear:4897, ownFlagNum:4902, actions:4904, act:5114, after:5121, $:5132, esc:5133, dmore:5135, duelSpect:5138, viewerNeeded:5144, ponFaceUrl:5156, ponDie:5170, fxRoll:5174, fxNavH:5176, fxMine:5185, incLock:5187, fxGate:5188, quickOn:5194, wxShort:5196, fxEvent:5197, fxGuard:5198, fxAkainu:5199, fxAbyssFound:5200, SPLV:5201, abfFx:5202, AKVID:5218, akFx:5219, KWVID:5241, kwFx:5242, wxSrc:5286, WX3ON_:5289, wx3Can:5290, wx3Ship:5291, wx3Was:5292, wx3Go:5293, aquaFx:5295, admUnlock:5323, admMusicStart:5331, admMusicStop:5342, akTheme:5348, akScene:5370, ponFx:5394, ponGotFx:5407, grFx:5408, eventFx:5427, gojoSnd:5445, fxCard:5448, cardInfo:5450, cardFace:5457, cardFx:5470, fxBd:5500, fxAnchor:5506, botActing:5524, botSkipGo:5525, botSkipSync:5533, padSkip:5540, flushFx:5549, diceFx:5567, splitDice:5606

### сколько человек сейчас в игре (Firebase presence) (с 5609)
DEVT:5612, ccGuess:5615, ccGet:5620, modelGet:5632, devInfo:5658, presBadge:5662, presPaint:5663, presSet:5664, presInit:5670, render:5687, render0:5693, lenUi:5744, goalHtml:5746, advHtml:5758, nowHtml:5775, turnPill:5806, isMob:5815, mobHead:5816, topHtml:5827, actLbl:5850, sideHtml:5851, abilHtml:5892, handHtml:5898, curtainHtml:5926, winHtml:5930, pendingHtml:5935, prepHtml:5952

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5979)
dsMode:5980, dsWanted:5982, dzSig:5983, dzRoll:5984, dsCompactHtml:6003, dzNext:6031, dzAuto:6042, dzMode:6049, dsMount:6058, mav:6072, resultHtml:6073, rulesSecs:6127, rulesRender:6131, rulesOpen:6139, rulesClose:6145, helpHtml:6160, musShort:6180, musLabel:6181, musicWant:6184, musicSync:6185, isStandalone:6211, verStamp:6213, refreshRow:6214, gameRefresh:6219, installRow:6247, setSave:6258, applyTheme:6259, fwBind:6264, ecoOn:6288, ecoApply:6289, achLoad:6303, ST0:6304, achCheck:6305, statLine:6316, statsHtml:6331, replayHtml:6339, setHtml:6354

### Зал славы (Firebase hall/) (с 6374)
hallSave:6375

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6382)
logLocalGet:6384, logLocalPut:6385, devInfo:6386, logRec:6396, logSave:6404, logCsv:6410, logGate:6417, logLoad:6427, hallHtml:6448, hallLoad:6449, sha256hex:6466, admClose:6481, admOpen:6482, galInfo:6525, galPhotos:6527, galHtml:6528, galOpen:6537, galClose:6550, galStep:6551, qoOpen:6562, qoClose:6567

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6568)
raceSeed:6569, raceBest:6570, swimBest:6571

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6572)
lsg:6575, msSeg:6576, msetupHtml:6577, msHtml:6583, msBind:6591, miniHtml:6597, miniBind:6608, swimTop:6609, raceTop:6617, raceOpen:6626, raceClose:6632

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6633)
rlName:6635, rlCode:6636, rlRef:6637, rlRender:6638, rlErr:6639, rlInit:6640, rlPlayers:6647, liveHtml:6648, liveBind:6670, rlCreate:6685, rlJoin:6695, rlEnter:6709, rlStart:6725, rlOpenGame:6732, rlSend:6750, rlLeave:6755, duelStats:6764, duelWins:6765, miniShip:6768, shipLine:6769, shipPickHtml:6770, shipPickBind:6772, duelHtml:6773, duelBind:6778, duelOpen:6779, duelDone:6785, mduelStats:6792, mduelWins:6793, mduelHtml:6795, mduelBind:6801, mduelPlay:6802, swimSave:6814, raceSave:6821, newsSeen:6841, newsPopSeen:6842, newsMark:6843, newsItem:6844, newsBannerHtml:6845, newsBannerInit:6849, newsHtml:6852, newsPopHtml:6853, notifyTurn:6884, hintHtml:6897, hintMark:6911, endAsk:6916, endAskClose:6923, bind:6924, nodePos:6986, mapBase:6991, mapVert:7002, vertify:7003, smokerSees:7018, tvWide:7026, tvInvOpen:7027, tvInvClose:7036, dkBgSrc:7053, FORT:7054, asp3On:7062, dkOn:7063, dkFocus:7064, dkSea:7070, dkBig:7071, dkImg:7072, dkArt:7074, dkWeather:7086, dkNeigh:7087, dkLabel:7088, dkAv:7094, dkWait:7096, dkOv:7097, dkShake:7099, dkFlash:7100, dkBanner:7101, dkSpot:7103, dkPlay:7166, dkEvents:7176, aspRoar:7195, dkRender:7201, dkHintOk:7358, dkHintHide:7359, dkPreload:7361, dkWv:7366, dkFx:7384, dkZoomTo:7403, dkZoomApply:7408, dkSailLaftel:7428, deckLoader:7466, SLN:7481, dkSailPath:7482, dkSailGo:7490, dkSail:7498, dkReveal:7534, navBfs:7543, navFor:7545, navPlan:7551, navDanger:7562, navRisk:7568, navName:7569, navQuick:7570, navOpen:7590, mapCourse:7621, navClose:7635, renderMap:7645, worldPreviewHtml:7738, seaInfo:7759, pickSteps:7760, autoSea:7764, seaTaken:7765, seaPick:7772, pickBar:7776, pickNudge:7780, heroHtml:7785, gdFind:7789, gdSteps:7790, gdClose:7814, gdDraw:7815, startGuide:7840, gdAsk:7846, secHash:7877, secretOk:7878, secretAsk:7879, charBtn:7886, chBtn:7889, chSnap:7893, chFlip:7894, chSndReset:7905, chVid:7906, chInfo:7941, modalKey:7943, setModalKeep:7944, renderSetup:7945, safeId:8050, genCode:8051, hashState:8052, encMove:8057, decMove:8058, doMove:8059, botTurnLock:8070, submit:8075, pushMove:8084, onMoves:8093, drain:8097, netRebuild:8118, startOnline:8128, streamTop:8139, streamSide:8147, tvScene:8154, tvDecks:8177, renderStream:8196, netWatch:8217, streamLeave:8236, netErr:8241, loadScript:8246, fbLoad:8247, fbDb:8252, localUid:8265, netInit:8266, netJoin:8277, reactShow:8307, reactSend:8312, reactSub:8318, setSeat:8337, netRollOrder:8341, netStart:8347, netLeave:8355, netBanner:8361, renderLobby:8366, bNeed:8450, bPirateNames:8451, bWithRng:8452, bOppSide:8453, bSimWin:8466, bCardCost:8477, bPasCost:8478, bPrep:8479, bPrepCtx:8524, bPrepFor:8550, bNb:8555, bMap:8560, bStepToward:8581, bTypeNodes:8588, bUnknown:8589, bHolders:8590, bAvgWin:8592, bPvpWin:8598, bL:8605, bGuardReady:8606, bFreePons:8610, bFlagSpot:8612, bAllFreePons:8618, bGoal:8620, bVal:8674, bPend:8679, bFromNode:8754, bTurnSimple:8762, bTurn:8789, bGal:8925, botMove:8931, botSchedule:8945

### V143: обучающая партия — с нуля до победы за пару ходов (с 8969)
tutIntro:8975, startTutorial:8983, tutTarget:8998, tutRestrict:9010, tutCoach:9015, tutFinale:9035, tutOffer:9043

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9052)
backStep:9053, saveWrite:9220, saveClear:9221, saveBegin:9222, saveMove:9223, resumeInfo:9225, resumeCardHtml:9231, resumeLocal:9238, resumeNet:9239, exitGame:9240, saveRestore:9251

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/boomfx.js` (90 стр.) 
- `assets/cine.js` (30 стр.) on:6, tick:13
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (124 стр.) init:38, load:48, points:64, frame:68, dkPhys:82, mirror:91, drawMirror:97, draw:101, loop:116
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/duelrocks.js` (116 стр.) noiseTex:10, rockGeo:19, plankGeo:27, sailGeo:28, buildRock:31, buildWreck:35, mat:55, start:82, step:100
- `assets/env3d.js` (12 стр.) 
- `assets/neon.js` (66 стр.) patch:30
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (299 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:227, labels:228, gameFrame:233, toGame:235, padGame:236, poll:248, pr:255, edge:266, relax:290, padToast:293
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/rex3d.js` (74 стр.) init:11, load:21, draw:46, loop:66
- `assets/sea3d.js` (44 стр.) rippleTex:38
- `assets/shipbattle.html` (655 стр.) pn:202, updLZ:204, lvOf:205, baseArt:208, stat:209, pS:210, mkBoss:211, nx:217, fxm:218, seaUp:219, lowfx:220, say:222, later:223, setHp:224, dots:225, drawSel:226, layout:238, applyAll:239, dmgOf:246, fl:248, fx:252, dbSvg:258, poly:259, dbInit:269, dbPlace:273, dbLayout:276, dbBreak:278, dbBeam:283, beam:284, mz:290, shake:291, hitFlash:292, flick:293, anim:294, hb:297, tick:298, aim:309, fire:311, defend:319, showEnd:324
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (63 стр.) css:8, close:17, open:19
- `assets/sky.js` (74 стр.) on:15, noiseTex:51, hazeU:54, sh:59, set:63
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/wx3d.js` (74 стр.) css:20, shipOf:21, warm:27, audio:39, mix:43, run:48, play:61, deck:67, drop:72
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (93 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1000 стр.) sh:313, sh:350, rng:377, mkObs:384, mineBoom:392, end:399, fb:400, addO:408, genTo:409, genTrack:440, mkShip:443, liveShips:445, liveNet:454, liveRecv:459, liveSend:467, pk:468, liveFx:471, liveShip:472, liveBoard:473, liveBegin:480, reset:483, proj:500, sy:501, lvlTxt:504, toggleLvl:505, dlTxt:508, toggleDl:509, kap:510, crvUpd:511, crvOff:512, sx:513, sc:514, wheelPt:517, wend:521, SSM:528, TURNK:529, dirNow:530, mkEl:531, fire:532, pkCtx:535, pkTone:536, pkNoise:538, pick:541, shoot:553, useLaser:555, updLZ:556, bossHit:557, laser:560, lzInit:567, prep:574
- `assets/race/endless.html` (926 стр.) sh:313, sh:350, rng:375, mkObs:382, mineBoom:390, end:397, fb:398, addO:406, genTo:407, genTrack:438, mkShip:441, reset:442, proj:457, sy:458, lvlTxt:461, toggleLvl:462, kap:463, crvUpd:464, crvOff:465, sx:466, sc:467, wheelPt:470, wend:474, SSM:481, TURNK:482, dirNow:483, mkEl:484, fire:485, pkCtx:489, pkTone:490, pkNoise:492, pick:495, shoot:507, useLaser:509, updLZ:510, bossRam:511, bossHit:512, laser:515, lzInit:521, prep:528, lzOk:538, lzDraw:539, bvInit:550, bvDraw:554, beam:555, boom:565, txt:566, say:567, hurt:568, step:573
