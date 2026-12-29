# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2253, 2254, 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2321, 2324, 6192, 6906 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2198:`</style>` · 2201:`<script src="assets/ships.js?v` · 2202:`<script src="assets/cine.js?v=` · 2203:`<script src="assets/duel-scene` · 2204:`<script src="assets/deck/sea.j` · 2205:`<script>` · 9466:`</script>`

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
isQ:2216, oppImg:2242, dk3dCv:2246, dkShipArt:2247, av:2274, activeC:2314, islOf:2323, SW_ON:2344, swOn:2345, swSeas:2346, swDraw:2347, swInit:2354, swCur:2355, swOfP:2356, apModOf:2357, swShow:2358, seedv:2383, rnd:2384, d:2385, shuffle:2386, card:2388, link:2391, rebuildAdj:2392, mulb:2404, segX:2405, segDist:2406, genWorld:2408, setWorld:2482, worldFor:2486, worldDist:2487, baseGraph:2495, seaOf:2496, P:2499, DUEL2:2504, d2pad:2506, duelBase:2507, SFX:2531, coinSnd:2654, coinWatch:2655, fxSnd:2656, logSnd:2657, logGroups:2685, logOpen:2692, toastTick:2705, toastClose:2713, toastSync:2714, toastPush:2715, logBanner:2751, logTn:2753, log:2754, lgViewer:2756, lgv:2757, logP:2758, pname:2759, typeOf:2760, isCombat:2761, baseStat:2764, shipBaseAp:2766, shipAb:2767, stats:2768, newGame:2770, pay:2843, recycleAtk:2844, drawDeck:2845, drawFor:2852, cfull:2863, cname:2871, cdesc:2879, ask:2880, optsOf:2887, deadAt:2888, iceOn:2889, iceEdge:2890, walled:2891, nbrsOf:2892, revealed:2900, drawToken:2901, guardPick:2915, guardPlace:2924, guardPut:2925, GINT:2931, guardSpawn:2932, visionCan:2942, visionRound:2943, visionWhere:2944, visionUse:2945, visionShow:2952, visionSpawn:2958, guardOpen:2966, guardDueNow:2967, guardNext:2970, guardMove:2975, ponRestore:2985, guardRelocate:2989, nodeNum:3005, locName:3006, flagCount:3007, playersAt:3008, gA:3014, gLimit:3015, guardFree:3017, guardOk:3018, mgMount:3021, mgFinish:3033, mgDraw:3040, keyVid:3084, guardTake:3103, guardP:3119, dispWin:3123, dispLost:3124, simDispute:3125, guardTrial:3140, gtOpen:3155, guardMind:3164, qlAvail:3172, qlStart:3173, qlGo:3177, qlWin:3182, kidDuel:3186, arrive:3198, tokenFx:3219, resolveFog:3235, hasTre:3242, jailEntry:3243, discardCard:3258, discardTre:3263, discardTre2:3273, TKN:3275, incomeRoll:3279, beginTurn:3304, galRoll:3336, eggOk:3338, penRoll:3339, dolRoll:3341, catRoll:3343, startTurnMain:3344, CC_OFF:3348, ccHuman:3350, ccOn:3351, ccSnap:3352, ccLoad:3353, ccSwitch:3354, ccNext:3359, ccRoundStart:3369, ccIdle:3373, ccPump:3374, ccYield:3380, SIM_T:3386, simPaused:3388, simLeft:3389, simFmt:3390, simKey:3391, simPill:3392, simTick:3393, tlLoad:3409, tlRec:3410, tlRow:3415, endTurn:3420, ridersAll:3444, RD:3445, adm:3446, plocOf:3448, akPath:3449, hardJail:3455, akainuDuels:3462, riderSeas:3473, lavaRain:3474, kizaruBlind:3510, fujiMarks:3529, admRetreat:3545, admDefeat:3550, akainuPhase:3566, akainuPhaseOne:3588, spawnMonster:3629, monsterReward:3637, startMonsterFight:3647, outG:3669, outAt:3670, outOf:3671, ponStored:3672, ponN:3673, outDrop:3674, outStorm:3675, outGate:3709, endRound:3719, shipRange:3768, mvOk:3769, mvPay:3770, isDock:3772, bdgK:3773, shipOf:3774, shipSteps:3775, shipName:3776, shipSync:3777, PREVSHIP:3779, shipNew:3780, fleetOf:3781, shipOwned:3782, shipCount:3784, shipTaken:3785, shipShop:3786, giveLaser:3787, shipInfo:3788, shipLine0:3792, dockOpen:3793, dockBuy:3804, dockSwap:3812, dockUp:3820, ndKey:3834, ndWhy:3836, ndCan:3848, navalChallenge:3849, navalFightBot:3860, navalFight:3868, navalDone:3875, finShip:3892, imuFight:3908, teamSide:3924, teamApply:3929, teamPreps:3934, imuCoop:3935, imuTeam:3936, tkOk:3959, passItems:3960, passMenu:3966, passCards:3977, busterFights:3987, swReveal:3994, swForecast:4032, busterFight:4040, shipMount:4058, ndStart:4078, ndStop:4099, moveZunToSea:4115, setZun:4120, lenKeys:4134, lenOf:4135, vtOf:4136, lenCfg:4137, modeOf:4139, ownersKey:4141, searchStep:4142, doSearchEasy:4161, doSearchRoll:4177, doSearchRoll1:4183, rogerGold:4207, checkLaftelArrival:4214, coopLose:4220, win:4221, giveTask:4223, taskDone:4228, checkTasks:4243, giveCards:4255, statRoom:4259, mileGive:4260, mileStep:4264, treLeft:4268, giveRearm:4269, applyOpt:4274, taskReward:4281, evT:4286, evSlot:4287, cancelTask:4288, taskEvent:4292, marchCheck:4307, completeTask:4311, prepKey:4322, validPrep:4323, randomPrep:4333, sideFromPrep:4343, runDuel:4350, applyDuelCards:4408, duelChoice:4422, manualOk:4428, duelProbe:4429, duelDry:4430, mdClose:4431, mdKey:4433, manualDuel:4434, reqPrep:4532, startPvp:4535, afterPvp:4562, smokerArrest:4609, vaultCount:4620, smokerDeliver:4621, gadmFight:4629, huntPrice:4652, huntV:4656, huntIntro:4657, huntOf:4667, huntLoc:4668, huntPath:4669, huntPhase:4674, huntFight:4698, huntResolve:4707, pactOn:4724, dealText:4725, dealOk:4729, dealAsk:4731, bDeal:4742, dealSend:4750, dealCan:4751, dealOpen:4757, retreat:4774, riderTeamFight:4794, startNpcFight:4809, uniqueFight:4872, kingWill:4888, useTre:4897, bfsNear:4956, ownFlagNum:4961, actions:4963, act:5174, after:5181, $:5192, esc:5193, dmore:5195, duelSpect:5198, viewerNeeded:5204, ponFaceUrl:5216, ponDie:5230, fxRoll:5234, fxNavH:5236, fxMine:5245, incLock:5247, fxGate:5248, quickOn:5254, wxShort:5256, fxEvent:5257, fxGuard:5258, fxAkainu:5259, fxAbyssFound:5260, SPLV:5261, abfFx:5262, AKVID:5278, akFx:5279, KWVID:5301, kwFx:5302, wxSrc:5346, WX3ON_:5349, wx3Can:5350, wx3Ship:5351, wx3Amb:5354, wx3Geo:5355, wx3Was:5356, wx3Go:5357, aquaFx:5359, aquaFx0:5362, admUnlock:5390, admMusicStart:5398, admMusicStop:5409, akTheme:5415, akScene:5437, ponFx:5461, ponGotFx:5474, grFx:5475, eventFx:5494, gojoSnd:5512, fxCard:5515, cardInfo:5517, cardFace:5524, cardFx:5537, fxBd:5567, fxAnchor:5573, botActing:5591, botSkipGo:5592, botSkipSync:5600, padSkip:5607, flushFx:5616, diceFx:5634, splitDice:5673

### сколько человек сейчас в игре (Firebase presence) (с 5676)
DEVT:5679, ccGuess:5682, ccGet:5687, modelGet:5699, devInfo:5725, presBadge:5729, presPaint:5730, presSet:5731, presInit:5737, render:5754, render0:5760, lenUi:5811, goalHtml:5813, advHtml:5825, nowHtml:5842, turnPill:5873, isMob:5882, mobHead:5883, topHtml:5894, actLbl:5917, sideHtml:5918, abilHtml:5959, handHtml:5965, curtainHtml:5993, winHtml:5997, pendingHtml:6002, prepHtml:6019

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6046)
dsMode:6047, dsWanted:6049, dzSig:6050, dzRoll:6051, dsCompactHtml:6070, dzNext:6098, dzAuto:6109, dzMode:6116, dsMount:6125, mav:6139, resultHtml:6140, rulesSecs:6194, rulesRender:6198, rulesOpen:6206, rulesClose:6212, helpHtml:6227, musShort:6247, musLabel:6248, musicWant:6251, musicSync:6252, isStandalone:6278, verStamp:6280, refreshRow:6281, gameRefresh:6286, installRow:6314, setSave:6325, applyTheme:6326, fwBind:6331, ecoOn:6355, ecoApply:6356, achLoad:6370, ST0:6371, achCheck:6372, statLine:6383, statsHtml:6398, replayHtml:6406, setHtml:6421

### Зал славы (Firebase hall/) (с 6441)
hallSave:6442

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6449)
logLocalGet:6451, logLocalPut:6452, devInfo:6453, logRec:6463, logSave:6471, logCsv:6477, logGate:6484, logLoad:6494, hallHtml:6515, hallLoad:6516, sha256hex:6533, admClose:6548, admOpen:6549, galInfo:6592, galPhotos:6594, galHtml:6595, galOpen:6604, galClose:6617, galStep:6618, qoOpen:6629, qoClose:6634

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6635)
raceSeed:6636, raceBest:6637, swimBest:6638

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6639)
lsg:6642, msSeg:6643, msetupHtml:6644, msHtml:6650, msBind:6658, miniHtml:6664, miniBind:6675, swimTop:6676, raceTop:6684, raceOpen:6693, raceClose:6699

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6700)
rlName:6702, rlCode:6703, rlRef:6704, rlRender:6705, rlErr:6706, rlInit:6707, rlPlayers:6714, liveHtml:6715, liveBind:6737, rlCreate:6752, rlJoin:6762, rlEnter:6776, rlStart:6792, rlOpenGame:6799, rlSend:6817, rlLeave:6822, duelStats:6831, duelWins:6832, miniShip:6835, shipLine:6836, shipPickHtml:6837, shipPickBind:6839, duelHtml:6840, duelBind:6845, duelOpen:6846, duelDone:6852, mduelStats:6859, mduelWins:6860, mduelHtml:6862, mduelBind:6868, mduelPlay:6869, swimSave:6881, raceSave:6888, newsSeen:6908, newsPopSeen:6909, newsMark:6910, newsItem:6911, newsBannerHtml:6912, newsBannerInit:6916, newsHtml:6919, newsPopHtml:6920, notifyTurn:6951, hintHtml:6964, hintMark:6978, endAsk:6983, endAskClose:6990, bind:6991, nodePos:7053, mapBase:7058, mapVert:7069, vertify:7070, smokerSees:7085, tvWide:7093, tvInvOpen:7094, tvInvClose:7103, dkBgSrc:7120, FORT:7121, asp3On:7131, dkOn:7132, dkFocus:7133, dkSea:7139, dkBig:7140, dkImg:7141, dkArt:7143, dkWeather:7155, dkNeigh:7156, dkLabel:7157, dkAv:7163, dkWait:7165, dkOv:7166, dkShake:7168, dkFlash:7169, dkBanner:7170, dkSpot:7172, dkPlay:7235, dkEvents:7246, aspRoar:7265, dkRender:7271, dkHintOk:7443, dkHintHide:7444, dkPreload:7446, dkWv:7451, dkFx:7469, dkZoomTo:7488, dkZoomApply:7493, dkSailLaftel:7513, deckLoader:7551, SLN:7566, dkSailPath:7567, dkSailGo:7575, dkSail:7583, dkReveal:7619, navBfs:7628, navFor:7631, NAV2:7638, navW:7639, navNb:7641, navThreat:7646, navRoutes:7659, navPlan:7679, navPlan0:7685, navDanger:7696, navRisk:7702, navName:7703, navQuick:7704, navOpen:7724, mapCourse:7758, navClose:7772, renderMap:7782, worldPreviewHtml:7875, seaInfo:7896, pickSteps:7897, autoSea:7901, seaTaken:7902, seaPick:7909, pickBar:7913, pickNudge:7917, heroHtml:7922, gdFind:7926, gdSteps:7927, gdClose:7951, gdDraw:7952, startGuide:7977, gdAsk:7983, secHash:8014, secretOk:8015, secretAsk:8016, charBtn:8023, chBtn:8026, chSnap:8030, chFlip:8031, chSndReset:8042, chVid:8043, chInfo:8078, modalKey:8080, setModalKeep:8081, renderSetup:8082, safeId:8187, genCode:8188, hashState:8189, encMove:8194, decMove:8195, doMove:8196, botTurnLock:8207, submit:8212, pushMove:8221, onMoves:8230, drain:8234, netRebuild:8255, startOnline:8265, streamTop:8276, streamSide:8284, tvScene:8291, tvDecks:8314, renderStream:8333, netWatch:8354, streamLeave:8373, netErr:8378, loadScript:8383, fbLoad:8384, fbDb:8389, localUid:8402, netInit:8403, netJoin:8414, reactShow:8444, reactSend:8449, reactSub:8455, setSeat:8474, netRollOrder:8478, netStart:8484, netLeave:8492, netBanner:8498, renderLobby:8503, bNeed:8587, bPirateNames:8588, bWithRng:8589, bOppSide:8590, bSimWin:8603, bCardCost:8614, bPasCost:8615, bPrep:8616, bPrepCtx:8661, bPrepFor:8687, bNb:8692, bMap:8697, bStepToward:8718, bTypeNodes:8725, bUnknown:8726, bHolders:8727, bAvgWin:8729, bPvpWin:8735, bL:8742, bGuardReady:8743, bFreePons:8747, bFlagSpot:8749, bAllFreePons:8755, bGoal:8757, bVal:8812, bPend:8817, bFromNode:8892, bTurnSimple:8900, bTurn:8927, bGal:9064, botMove:9070, botSchedule:9084

### V143: обучающая партия — с нуля до победы за пару ходов (с 9108)
tutIntro:9114, startTutorial:9122, tutSetup:9131, tutGuard:9140, tutTarget:9149, tutRestrict:9178, tutCoach:9183, tutFinale:9209, tutOffer:9217

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9226)
backStep:9227, saveWrite:9394, saveClear:9395, saveBegin:9396, saveMove:9397, resumeInfo:9399, resumeCardHtml:9405, resumeLocal:9412, resumeNet:9413, exitGame:9414, saveRestore:9425

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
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
- `assets/pad.js` (299 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:227, labels:228, gameFrame:233, toGame:235, padGame:236, poll:248, pr:255, edge:266, relax:290, padToast:293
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
- `assets/wx3d.js` (101 стр.) css:21, shipOf:22, warm:28, audio:40, mix:44, run:49, play:62, deck:68, ghost:75, melt:76, ambStop:82, amb:83, wake:97, sail:98, drop:99
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (93 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1040 стр.) sh:316, sh:353, rng:381, mkObs:388, mineBoom:396, end:403, fb:404, addO:412, genTo:413, genTrack:444, mkShip:447, liveShips:449, liveNet:458, liveRecv:463, liveSend:471, pk:472, liveFx:475, liveShip:476, liveBoard:477, liveBegin:484, reset:487, proj:504, sy:505, lvlTxt:508, toggleLvl:509, dlTxt:512, toggleDl:513, kap:514, crvUpd:515, crvOff:516, sx:517, sc:518, wheelPt:521, wend:525, SSM:532, TURNK:533, dirNow:534, mkEl:535, fire:536, pkCtx:539, pkTone:540, pkNoise:542, pick:545, shellR:560, shellH:562, plopStep:564, shoot:565, useLaser:567, updLZ:568, bossHit:569
- `assets/race/endless.html` (958 стр.) sh:315, sh:352, rng:378, mkObs:385, mineBoom:393, end:400, fb:401, addO:409, genTo:410, genTrack:441, mkShip:444, reset:445, proj:460, sy:461, lvlTxt:464, toggleLvl:465, kap:466, crvUpd:467, crvOff:468, sx:469, sc:470, wheelPt:473, wend:477, SSM:484, TURNK:485, dirNow:486, mkEl:487, fire:488, pkCtx:492, pkTone:493, pkNoise:495, pick:498, shellR:513, shellH:515, plopStep:517, shoot:518, useLaser:520, updLZ:521, bossRam:522, bossHit:523, laser:526, lzInit:532, prep:539, lzOk:549, lzDraw:550, bvInit:561, bvDraw:565, beam:566, boom:576, txt:577
