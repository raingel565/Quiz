# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2255, 2256, 2257, 2258, 2306, 2309, 6135, 6849 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2183:`</style>` · 2186:`<script src="assets/ships.js?v` · 2187:`<script src="assets/cine.js?v=` · 2188:`<script src="assets/duel-scene` · 2189:`<script src="assets/deck/sea.j` · 2190:`<script>` · 9315:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1796)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1923)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1982)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2076)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2120)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2168)
isQ:2201, oppImg:2227, dk3dCv:2231, dkShipArt:2232, av:2259, activeC:2299, islOf:2308, SW_ON:2329, swOn:2330, swSeas:2331, swDraw:2332, swInit:2339, swCur:2340, swOfP:2341, apModOf:2342, swShow:2343, seedv:2368, rnd:2369, d:2370, shuffle:2371, card:2373, link:2376, rebuildAdj:2377, mulb:2389, segX:2390, segDist:2391, genWorld:2393, setWorld:2467, worldFor:2471, worldDist:2472, baseGraph:2480, seaOf:2481, P:2484, SFX:2511, coinSnd:2634, coinWatch:2635, fxSnd:2636, logSnd:2637, logGroups:2665, logOpen:2672, toastTick:2685, toastClose:2693, toastSync:2694, toastPush:2695, logBanner:2731, logTn:2733, log:2734, lgViewer:2736, lgv:2737, logP:2738, pname:2739, typeOf:2740, isCombat:2741, baseStat:2744, shipBaseAp:2746, shipAb:2747, stats:2748, newGame:2750, pay:2820, recycleAtk:2821, drawDeck:2822, drawFor:2829, cfull:2840, cname:2848, cdesc:2856, ask:2857, optsOf:2864, deadAt:2865, iceOn:2866, iceEdge:2867, walled:2868, nbrsOf:2869, revealed:2877, drawToken:2878, guardPlace:2892, GINT:2906, guardSpawn:2907, guardOpen:2913, guardDueNow:2914, guardNext:2917, guardMove:2922, ponRestore:2932, guardRelocate:2936, nodeNum:2952, locName:2953, flagCount:2954, playersAt:2955, gA:2961, gLimit:2962, guardFree:2964, guardOk:2965, mgMount:2968, mgFinish:2980, mgDraw:2987, keyVid:3031, guardTake:3050, guardP:3066, dispWin:3070, dispLost:3071, simDispute:3072, guardTrial:3087, gtOpen:3102, guardMind:3111, qlAvail:3119, qlStart:3120, qlGo:3124, qlWin:3129, kidDuel:3133, arrive:3145, tokenFx:3166, resolveFog:3182, hasTre:3189, jailEntry:3190, discardCard:3205, discardTre:3210, discardTre2:3220, TKN:3222, incomeRoll:3226, beginTurn:3249, galRoll:3281, eggOk:3283, penRoll:3284, dolRoll:3286, catRoll:3288, startTurnMain:3289, CC_OFF:3293, ccHuman:3295, ccOn:3296, ccSnap:3297, ccLoad:3298, ccSwitch:3299, ccNext:3304, ccRoundStart:3314, ccIdle:3318, ccPump:3319, ccYield:3325, SIM_T:3331, simPaused:3333, simLeft:3334, simFmt:3335, simKey:3336, simPill:3337, simTick:3338, tlLoad:3354, tlRec:3355, tlRow:3360, endTurn:3365, ridersAll:3389, RD:3390, adm:3391, plocOf:3393, akPath:3394, hardJail:3400, akainuDuels:3407, riderSeas:3418, lavaRain:3419, kizaruBlind:3455, fujiMarks:3474, admRetreat:3490, admDefeat:3495, akainuPhase:3511, akainuPhaseOne:3533, spawnMonster:3574, monsterReward:3582, startMonsterFight:3592, outG:3614, outAt:3615, outOf:3616, ponStored:3617, ponN:3618, outDrop:3619, outStorm:3620, outGate:3654, endRound:3664, shipRange:3713, mvOk:3714, mvPay:3715, isDock:3717, bdgK:3718, shipOf:3719, shipSteps:3720, shipName:3721, shipSync:3722, PREVSHIP:3724, shipNew:3725, fleetOf:3726, shipOwned:3727, shipCount:3729, shipTaken:3730, shipShop:3731, giveLaser:3732, shipInfo:3733, shipLine0:3737, dockOpen:3738, dockBuy:3749, dockSwap:3757, dockUp:3765, ndKey:3779, ndWhy:3781, ndCan:3793, navalChallenge:3794, navalFightBot:3805, navalFight:3813, navalDone:3820, finShip:3837, imuFight:3853, teamSide:3869, teamApply:3874, teamPreps:3879, imuCoop:3880, imuTeam:3881, tkOk:3904, passItems:3905, passMenu:3911, passCards:3922, busterFights:3932, swReveal:3939, swForecast:3977, busterFight:3985, shipMount:4003, ndStart:4023, ndStop:4044, moveZunToSea:4059, setZun:4064, lenKeys:4078, lenOf:4079, vtOf:4080, lenCfg:4081, modeOf:4083, ownersKey:4085, searchStep:4086, doSearchEasy:4105, doSearchRoll:4121, doSearchRoll1:4127, rogerGold:4151, checkLaftelArrival:4158, coopLose:4164, win:4165, giveTask:4167, taskDone:4172, checkTasks:4187, giveCards:4199, statRoom:4203, mileGive:4204, mileStep:4208, treLeft:4212, giveRearm:4213, applyOpt:4218, taskReward:4225, evT:4230, evSlot:4231, cancelTask:4232, taskEvent:4236, marchCheck:4251, completeTask:4255, prepKey:4266, validPrep:4267, randomPrep:4277, sideFromPrep:4287, runDuel:4294, applyDuelCards:4352, duelChoice:4366, manualOk:4372, duelProbe:4373, duelDry:4374, mdClose:4375, mdKey:4377, manualDuel:4378, reqPrep:4476, startPvp:4479, afterPvp:4506, smokerArrest:4553, vaultCount:4564, smokerDeliver:4565, gadmFight:4573, huntPrice:4596, huntV:4600, huntIntro:4601, huntOf:4611, huntLoc:4612, huntPath:4613, huntPhase:4618, huntFight:4642, huntResolve:4651, pactOn:4668, dealText:4669, dealOk:4673, dealAsk:4675, bDeal:4686, dealSend:4694, dealCan:4695, dealOpen:4701, retreat:4718, riderTeamFight:4738, startNpcFight:4753, uniqueFight:4816, kingWill:4832, useTre:4841, bfsNear:4900, ownFlagNum:4905, actions:4907, act:5117, after:5124, $:5135, esc:5136, dmore:5138, duelSpect:5141, viewerNeeded:5147, ponFaceUrl:5159, ponDie:5173, fxRoll:5177, fxNavH:5179, fxMine:5188, incLock:5190, fxGate:5191, quickOn:5197, wxShort:5199, fxEvent:5200, fxGuard:5201, fxAkainu:5202, fxAbyssFound:5203, SPLV:5204, abfFx:5205, AKVID:5221, akFx:5222, KWVID:5244, kwFx:5245, wxSrc:5289, WX3ON_:5292, wx3Can:5293, wx3Ship:5294, wx3Amb:5297, wx3Geo:5298, wx3Was:5299, wx3Go:5300, aquaFx:5302, aquaFx0:5305, admUnlock:5333, admMusicStart:5341, admMusicStop:5352, akTheme:5358, akScene:5380, ponFx:5404, ponGotFx:5417, grFx:5418, eventFx:5437, gojoSnd:5455, fxCard:5458, cardInfo:5460, cardFace:5467, cardFx:5480, fxBd:5510, fxAnchor:5516, botActing:5534, botSkipGo:5535, botSkipSync:5543, padSkip:5550, flushFx:5559, diceFx:5577, splitDice:5616

### сколько человек сейчас в игре (Firebase presence) (с 5619)
DEVT:5622, ccGuess:5625, ccGet:5630, modelGet:5642, devInfo:5668, presBadge:5672, presPaint:5673, presSet:5674, presInit:5680, render:5697, render0:5703, lenUi:5754, goalHtml:5756, advHtml:5768, nowHtml:5785, turnPill:5816, isMob:5825, mobHead:5826, topHtml:5837, actLbl:5860, sideHtml:5861, abilHtml:5902, handHtml:5908, curtainHtml:5936, winHtml:5940, pendingHtml:5945, prepHtml:5962

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5989)
dsMode:5990, dsWanted:5992, dzSig:5993, dzRoll:5994, dsCompactHtml:6013, dzNext:6041, dzAuto:6052, dzMode:6059, dsMount:6068, mav:6082, resultHtml:6083, rulesSecs:6137, rulesRender:6141, rulesOpen:6149, rulesClose:6155, helpHtml:6170, musShort:6190, musLabel:6191, musicWant:6194, musicSync:6195, isStandalone:6221, verStamp:6223, refreshRow:6224, gameRefresh:6229, installRow:6257, setSave:6268, applyTheme:6269, fwBind:6274, ecoOn:6298, ecoApply:6299, achLoad:6313, ST0:6314, achCheck:6315, statLine:6326, statsHtml:6341, replayHtml:6349, setHtml:6364

### Зал славы (Firebase hall/) (с 6384)
hallSave:6385

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6392)
logLocalGet:6394, logLocalPut:6395, devInfo:6396, logRec:6406, logSave:6414, logCsv:6420, logGate:6427, logLoad:6437, hallHtml:6458, hallLoad:6459, sha256hex:6476, admClose:6491, admOpen:6492, galInfo:6535, galPhotos:6537, galHtml:6538, galOpen:6547, galClose:6560, galStep:6561, qoOpen:6572, qoClose:6577

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6578)
raceSeed:6579, raceBest:6580, swimBest:6581

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6582)
lsg:6585, msSeg:6586, msetupHtml:6587, msHtml:6593, msBind:6601, miniHtml:6607, miniBind:6618, swimTop:6619, raceTop:6627, raceOpen:6636, raceClose:6642

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6643)
rlName:6645, rlCode:6646, rlRef:6647, rlRender:6648, rlErr:6649, rlInit:6650, rlPlayers:6657, liveHtml:6658, liveBind:6680, rlCreate:6695, rlJoin:6705, rlEnter:6719, rlStart:6735, rlOpenGame:6742, rlSend:6760, rlLeave:6765, duelStats:6774, duelWins:6775, miniShip:6778, shipLine:6779, shipPickHtml:6780, shipPickBind:6782, duelHtml:6783, duelBind:6788, duelOpen:6789, duelDone:6795, mduelStats:6802, mduelWins:6803, mduelHtml:6805, mduelBind:6811, mduelPlay:6812, swimSave:6824, raceSave:6831, newsSeen:6851, newsPopSeen:6852, newsMark:6853, newsItem:6854, newsBannerHtml:6855, newsBannerInit:6859, newsHtml:6862, newsPopHtml:6863, notifyTurn:6894, hintHtml:6907, hintMark:6921, endAsk:6926, endAskClose:6933, bind:6934, nodePos:6996, mapBase:7001, mapVert:7012, vertify:7013, smokerSees:7028, tvWide:7036, tvInvOpen:7037, tvInvClose:7046, dkBgSrc:7063, FORT:7064, asp3On:7074, dkOn:7075, dkFocus:7076, dkSea:7082, dkBig:7083, dkImg:7084, dkArt:7086, dkWeather:7098, dkNeigh:7099, dkLabel:7100, dkAv:7106, dkWait:7108, dkOv:7109, dkShake:7111, dkFlash:7112, dkBanner:7113, dkSpot:7115, dkPlay:7178, dkEvents:7188, aspRoar:7207, dkRender:7213, dkHintOk:7381, dkHintHide:7382, dkPreload:7384, dkWv:7389, dkFx:7407, dkZoomTo:7426, dkZoomApply:7431, dkSailLaftel:7451, deckLoader:7489, SLN:7504, dkSailPath:7505, dkSailGo:7513, dkSail:7521, dkReveal:7557, navBfs:7566, navFor:7568, navPlan:7574, navDanger:7585, navRisk:7591, navName:7592, navQuick:7593, navOpen:7613, mapCourse:7644, navClose:7658, renderMap:7668, worldPreviewHtml:7761, seaInfo:7782, pickSteps:7783, autoSea:7787, seaTaken:7788, seaPick:7795, pickBar:7799, pickNudge:7803, heroHtml:7808, gdFind:7812, gdSteps:7813, gdClose:7837, gdDraw:7838, startGuide:7863, gdAsk:7869, secHash:7900, secretOk:7901, secretAsk:7902, charBtn:7909, chBtn:7912, chSnap:7916, chFlip:7917, chSndReset:7928, chVid:7929, chInfo:7964, modalKey:7966, setModalKeep:7967, renderSetup:7968, safeId:8073, genCode:8074, hashState:8075, encMove:8080, decMove:8081, doMove:8082, botTurnLock:8093, submit:8098, pushMove:8107, onMoves:8116, drain:8120, netRebuild:8141, startOnline:8151, streamTop:8162, streamSide:8170, tvScene:8177, tvDecks:8200, renderStream:8219, netWatch:8240, streamLeave:8259, netErr:8264, loadScript:8269, fbLoad:8270, fbDb:8275, localUid:8288, netInit:8289, netJoin:8300, reactShow:8330, reactSend:8335, reactSub:8341, setSeat:8360, netRollOrder:8364, netStart:8370, netLeave:8378, netBanner:8384, renderLobby:8389, bNeed:8473, bPirateNames:8474, bWithRng:8475, bOppSide:8476, bSimWin:8489, bCardCost:8500, bPasCost:8501, bPrep:8502, bPrepCtx:8547, bPrepFor:8573, bNb:8578, bMap:8583, bStepToward:8604, bTypeNodes:8611, bUnknown:8612, bHolders:8613, bAvgWin:8615, bPvpWin:8621, bL:8628, bGuardReady:8629, bFreePons:8633, bFlagSpot:8635, bAllFreePons:8641, bGoal:8643, bVal:8697, bPend:8702, bFromNode:8777, bTurnSimple:8785, bTurn:8812, bGal:8948, botMove:8954, botSchedule:8968

### V143: обучающая партия — с нуля до победы за пару ходов (с 8992)
tutIntro:8998, startTutorial:9006, tutTarget:9021, tutRestrict:9033, tutCoach:9038, tutFinale:9058, tutOffer:9066

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9075)
backStep:9076, saveWrite:9243, saveClear:9244, saveBegin:9245, saveMove:9246, resumeInfo:9248, resumeCardHtml:9254, resumeLocal:9261, resumeNet:9262, exitGame:9263, saveRestore:9274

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
