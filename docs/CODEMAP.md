# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2274, 2275, 2276, 2324, 2327, 6219, 6940 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2200:`</style>` · 2203:`<script src="assets/ships.js?v` · 2204:`<script src="assets/cine.js?v=` · 2205:`<script src="assets/duel-scene` · 2206:`<script src="assets/duel3d/hos` · 2207:`<script src="assets/deck/sea.j` · 2208:`<script>` · 9510:`</script>`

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
isQ:2219, oppImg:2245, dk3dCv:2249, dkShipArt:2250, av:2277, activeC:2317, islOf:2326, SW_ON:2347, swOn:2348, swSeas:2349, swDraw:2350, swInit:2357, swCur:2358, swOfP:2359, apModOf:2360, swShow:2361, seedv:2386, rnd:2387, d:2388, shuffle:2389, card:2391, link:2394, rebuildAdj:2395, mulb:2407, segX:2408, segDist:2409, genWorld:2411, setWorld:2485, worldFor:2489, worldDist:2490, baseGraph:2498, seaOf:2499, P:2502, DUEL2:2507, d2pad:2509, duelBase:2510, SFX:2534, coinSnd:2657, coinWatch:2658, fxSnd:2659, logSnd:2660, logGroups:2688, logOpen:2695, toastTick:2708, toastClose:2716, toastSync:2717, toastPush:2718, logBanner:2754, logTn:2756, log:2757, lgViewer:2759, lgv:2760, logP:2761, pname:2762, typeOf:2763, isCombat:2764, baseStat:2767, shipBaseAp:2769, shipAb:2770, stats:2771, newGame:2773, pay:2846, recycleAtk:2847, drawDeck:2848, drawFor:2855, cfull:2866, cname:2874, cdesc:2882, ask:2883, optsOf:2890, deadAt:2891, iceOn:2892, iceEdge:2893, walled:2894, nbrsOf:2895, revealed:2903, drawToken:2904, guardPick:2918, guardPlace:2927, guardPut:2928, GINT:2934, guardSpawn:2935, visionCan:2945, visionRound:2946, visionWhere:2947, visionUse:2948, visionShow:2955, visionSpawn:2961, guardOpen:2969, guardDueNow:2970, guardNext:2973, guardMove:2978, ponRestore:2988, guardRelocate:2992, nodeNum:3008, locName:3009, flagCount:3010, playersAt:3011, gA:3017, gLimit:3018, guardFree:3020, guardOk:3021, mgMount:3024, mgFinish:3036, mgDraw:3043, keyVid:3087, guardTake:3106, guardP:3122, dispWin:3126, dispLost:3127, simDispute:3128, guardTrial:3143, gtOpen:3158, guardMind:3167, qlAvail:3175, qlStart:3176, qlGo:3180, qlWin:3185, kidDuel:3189, arrive:3201, tokenFx:3222, resolveFog:3238, hasTre:3245, jailEntry:3246, discardCard:3261, discardTre:3266, discardTre2:3276, TKN:3278, incomeRoll:3282, beginTurn:3307, galRoll:3339, eggOk:3341, penRoll:3342, dolRoll:3344, catRoll:3346, startTurnMain:3347, CC_OFF:3351, ccHuman:3353, ccOn:3354, ccSnap:3355, ccLoad:3356, ccSwitch:3357, ccNext:3362, ccRoundStart:3372, ccIdle:3376, ccPump:3377, ccYield:3383, SIM_T:3389, simPaused:3391, simLeft:3392, simFmt:3393, simKey:3394, simPill:3395, simTick:3396, tlLoad:3412, tlRec:3413, tlRow:3418, endTurn:3423, ridersAll:3447, RD:3448, adm:3449, plocOf:3451, akPath:3452, hardJail:3458, akainuDuels:3465, riderSeas:3476, lavaRain:3477, kizaruBlind:3513, fujiMarks:3532, admRetreat:3548, admDefeat:3553, akainuPhase:3569, akainuPhaseOne:3591, spawnMonster:3632, monsterReward:3640, startMonsterFight:3650, outG:3672, outAt:3673, outOf:3674, ponStored:3675, ponN:3676, outDrop:3677, outStorm:3678, outGate:3712, endRound:3722, shipRange:3771, mvOk:3772, mvPay:3773, isDock:3775, bdgK:3776, shipOf:3777, shipSteps:3778, shipName:3779, shipSync:3780, PREVSHIP:3782, shipNew:3783, fleetOf:3784, shipOwned:3785, shipCount:3787, shipTaken:3788, shipShop:3789, giveLaser:3790, shipInfo:3791, shipLine0:3795, dockOpen:3796, dockBuy:3807, dockSwap:3815, dockUp:3823, ndKey:3837, ndWhy:3839, ndCan:3851, navalChallenge:3852, navalFightBot:3863, navalFight:3871, navalDone:3878, finShip:3895, imuFight:3911, teamSide:3927, teamApply:3932, teamPreps:3937, imuCoop:3938, imuTeam:3939, tkOk:3962, passItems:3963, passMenu:3969, passCards:3980, busterFights:3990, swReveal:3997, swForecast:4035, busterFight:4043, shipMount:4061, ndStart:4081, ndStop:4102, moveZunToSea:4118, setZun:4123, lenKeys:4137, lenOf:4138, vtOf:4139, lenCfg:4140, modeOf:4142, ownersKey:4144, searchStep:4145, doSearchEasy:4164, doSearchRoll:4180, doSearchRoll1:4186, rogerGold:4210, checkLaftelArrival:4217, coopLose:4223, win:4224, giveTask:4226, taskDone:4231, checkTasks:4246, giveCards:4258, statRoom:4262, mileGive:4263, mileStep:4267, treLeft:4271, giveRearm:4272, applyOpt:4277, taskReward:4284, evT:4289, evSlot:4290, cancelTask:4291, taskEvent:4295, marchCheck:4310, completeTask:4314, prepKey:4325, validPrep:4326, randomPrep:4336, sideFromPrep:4346, runDuel:4353, applyDuelCards:4412, duelChoice:4426, manualOk:4432, duelProbe:4433, duelDry:4434, mdClose:4435, d3on:4438, DSC:4439, d3Rounds:4440, fight3d:4449, mdKey:4456, manualDuel:4457, reqPrep:4556, startPvp:4559, afterPvp:4586, smokerArrest:4633, vaultCount:4644, smokerDeliver:4645, gadmFight:4653, huntPrice:4676, huntV:4680, huntIntro:4681, huntOf:4691, huntLoc:4692, huntPath:4693, huntPhase:4698, huntFight:4722, huntResolve:4731, pactOn:4748, dealText:4749, dealOk:4753, dealAsk:4755, bDeal:4766, dealSend:4774, dealCan:4775, dealOpen:4781, retreat:4798, riderTeamFight:4818, startNpcFight:4833, uniqueFight:4896, kingWill:4912, useTre:4921, bfsNear:4980, ownFlagNum:4985, actions:4987, act:5198, after:5205, $:5216, esc:5217, dmore:5219, duelSpect:5222, viewerNeeded:5228, ponFaceUrl:5240, ponDie:5254, fxRoll:5258, fxNavH:5260, fxMine:5269, incLock:5271, fxGate:5272, quickOn:5278, wxShort:5280, fxEvent:5281, fxGuard:5282, fxAkainu:5283, fxAbyssFound:5284, SPLV:5285, abfFx:5286, AKVID:5302, akFx:5303, KWVID:5325, kwFx:5326, wxSrc:5370, WX3ON_:5373, wx3Can:5374, wx3Ship:5375, wx3Amb:5378, aspGOn:5379, wx3Den:5380, wx3Geo:5381, wx3Was:5382, wx3Go:5383, aquaFx:5385, aquaFx0:5388, admUnlock:5416, admMusicStart:5424, admMusicStop:5435, akTheme:5441, akScene:5463, ponFx:5487, ponGotFx:5500, grFx:5501, eventFx:5520, gojoSnd:5538, fxCard:5541, cardInfo:5543, cardFace:5550, cardFx:5563, fxBd:5593, fxAnchor:5599, botActing:5617, botSkipGo:5618, botSkipSync:5626, padSkip:5633, flushFx:5642, diceFx:5660, splitDice:5699

### сколько человек сейчас в игре (Firebase presence) (с 5702)
DEVT:5705, ccGuess:5708, ccGet:5713, modelGet:5725, devInfo:5751, presBadge:5755, presPaint:5756, presSet:5757, presInit:5763, render:5780, render0:5786, lenUi:5837, goalHtml:5839, advHtml:5851, nowHtml:5868, turnPill:5899, isMob:5908, mobHead:5909, topHtml:5920, actLbl:5943, sideHtml:5944, abilHtml:5985, handHtml:5991, curtainHtml:6019, winHtml:6023, pendingHtml:6028, prepHtml:6045

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6072)
dsMode:6073, dsWanted:6075, dzSig:6076, dzRoll:6077, dsCompactHtml:6096, dzNext:6124, dzAuto:6135, dzMode:6142, dsMount:6151, mav:6165, resultHtml:6166, rulesSecs:6221, rulesRender:6225, rulesOpen:6233, rulesClose:6239, helpHtml:6254, musShort:6274, musLabel:6275, musicWant:6278, musicSync:6279, isStandalone:6305, verStamp:6307, refreshRow:6308, gameRefresh:6313, installRow:6341, setSave:6352, applyTheme:6353, fwBind:6358, ecoOn:6382, ecoApply:6383, achLoad:6397, ST0:6398, achCheck:6399, statLine:6410, statsHtml:6425, replayHtml:6433, setHtml:6448

### Зал славы (Firebase hall/) (с 6468)
hallSave:6469

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6476)
logLocalGet:6478, logLocalPut:6479, devInfo:6480, logRec:6490, logSave:6498, logCsv:6504, logGate:6511, logLoad:6521, hallHtml:6542, hallLoad:6543, sha256hex:6560, admClose:6575, admOpen:6576, galInfo:6619, galPhotos:6621, galHtml:6622, galOpen:6631, galClose:6644, galStep:6645, qoOpen:6656, qoClose:6661

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6662)
raceSeed:6663, raceBest:6664, swimBest:6665

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6666)
lsg:6669, msSeg:6670, msetupHtml:6671, msHtml:6677, msBind:6685, miniHtml:6691, miniBind:6702, swimTop:6703, raceTop:6711, raceOpen:6720, raceClose:6726

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6727)
rlName:6729, rlCode:6730, rlRef:6731, rlRender:6732, rlErr:6733, rlInit:6734, rlPlayers:6741, liveHtml:6742, liveBind:6764, rlCreate:6779, rlJoin:6789, rlEnter:6803, rlStart:6819, rlOpenGame:6826, rlSend:6844, rlLeave:6849, duelStats:6858, duelWins:6859, miniShip:6862, shipLine:6863, shipPickHtml:6864, shipPickBind:6866, duelHtml:6867, duelBind:6872, duelOpen:6873, duelDone:6879, mduelStats:6886, mduelWins:6887, MDF:6889, mdPick:6890, mduelHtml:6891, mduelBind:6902, mduelPlay:6903, swimSave:6915, raceSave:6922, newsSeen:6942, newsPopSeen:6943, newsMark:6944, newsItem:6945, newsBannerHtml:6946, newsBannerInit:6950, newsHtml:6953, newsPopHtml:6954, notifyTurn:6985, hintHtml:6998, hintMark:7012, endAsk:7017, endAskClose:7024, bind:7025, nodePos:7087, mapBase:7092, mapVert:7103, vertify:7104, smokerSees:7119, tvWide:7127, tvInvOpen:7128, tvInvClose:7137, dkBgSrc:7154, FORT:7155, asp3On:7165, dkOn:7166, dkFocus:7167, dkSea:7173, dkBig:7174, dkImg:7175, dkArt:7177, dkWeather:7189, dkNeigh:7190, dkLabel:7191, dkAv:7197, dkWait:7199, dkOv:7200, dkShake:7202, dkFlash:7203, dkBanner:7204, dkSpot:7206, dkPlay:7269, dkEvents:7280, aspRoar:7299, dkRender:7305, dkHintOk:7481, dkHintHide:7482, dkPreload:7484, dkWv:7489, dkFx:7507, dkZoomTo:7526, dkZoomApply:7531, dkSailLaftel:7551, deckLoader:7589, SLN:7604, dkSailPath:7605, dkSailGo:7613, dkSail:7621, dkReveal:7657, navBfs:7666, navFor:7669, NAV2:7676, navW:7677, navNb:7679, navThreat:7684, navRoutes:7697, navPlan:7717, navPlan0:7723, navDanger:7734, navRisk:7740, navName:7741, navQuick:7742, navOpen:7762, mapCourse:7796, navClose:7810, renderMap:7820, worldPreviewHtml:7913, seaInfo:7934, pickSteps:7935, autoSea:7939, seaTaken:7940, seaPick:7947, pickBar:7951, pickNudge:7955, heroHtml:7960, gdFind:7964, gdSteps:7965, gdClose:7989, gdDraw:7990, startGuide:8015, gdAsk:8021, secHash:8052, secretOk:8053, secretAsk:8054, charBtn:8061, chBtn:8064, chSnap:8068, chFlip:8069, chSndReset:8080, chVid:8081, chInfo:8116, modalKey:8118, setModalKeep:8119, renderSetup:8120, safeId:8225, genCode:8226, hashState:8227, encMove:8232, decMove:8233, doMove:8234, botTurnLock:8245, submit:8250, pushMove:8259, onMoves:8268, drain:8272, netRebuild:8293, startOnline:8303, streamTop:8314, streamSide:8322, tvScene:8329, tvDecks:8352, renderStream:8371, netWatch:8392, streamLeave:8411, netErr:8416, loadScript:8421, fbLoad:8422, fbDb:8427, localUid:8440, netInit:8441, netJoin:8452, reactShow:8482, reactSend:8487, reactSub:8493, setSeat:8512, netRollOrder:8516, netStart:8522, netLeave:8530, netBanner:8536, renderLobby:8541, bNeed:8625, bPirateNames:8626, bWithRng:8627, bOppSide:8628, bSimWin:8641, bCardCost:8652, bPasCost:8653, bPrep:8654, bPrepCtx:8699, bPrepFor:8725, bNb:8730, bMap:8735, bStepToward:8756, bTypeNodes:8763, bUnknown:8764, bHolders:8765, bAvgWin:8767, bPvpWin:8773, bL:8780, bGuardReady:8781, bFreePons:8785, bFlagSpot:8787, bAllFreePons:8793, bGoal:8795, bVal:8850, bPend:8855, bFromNode:8930, bTurnSimple:8938, bTurn:8965, bGal:9102, botMove:9108, botSchedule:9122

### V143: обучающая партия — с нуля до победы за пару ходов (с 9146)
tutGateOn:9154, tutGate:9155, tutIntro:9156, startTutorial:9166, tutSetup:9175, tutGuard:9184, tutTarget:9193, tutRestrict:9222, tutCoach:9227, tutFinale:9253, tutOffer:9261

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9270)
backStep:9271, saveWrite:9438, saveClear:9439, saveBegin:9440, saveMove:9441, resumeInfo:9443, resumeCardHtml:9449, resumeLocal:9456, resumeNet:9457, exitGame:9458, saveRestore:9469

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/aspidbody.js` (55 стр.) 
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
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (130 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1040 стр.) sh:316, sh:353, rng:381, mkObs:388, mineBoom:396, end:403, fb:404, addO:412, genTo:413, genTrack:444, mkShip:447, liveShips:449, liveNet:458, liveRecv:463, liveSend:471, pk:472, liveFx:475, liveShip:476, liveBoard:477, liveBegin:484, reset:487, proj:504, sy:505, lvlTxt:508, toggleLvl:509, dlTxt:512, toggleDl:513, kap:514, crvUpd:515, crvOff:516, sx:517, sc:518, wheelPt:521, wend:525, SSM:532, TURNK:533, dirNow:534, mkEl:535, fire:536, pkCtx:539, pkTone:540, pkNoise:542, pick:545, shellR:560, shellH:562, plopStep:564, shoot:565, useLaser:567, updLZ:568, bossHit:569
- `assets/race/endless.html` (958 стр.) sh:315, sh:352, rng:378, mkObs:385, mineBoom:393, end:400, fb:401, addO:409, genTo:410, genTrack:441, mkShip:444, reset:445, proj:460, sy:461, lvlTxt:464, toggleLvl:465, kap:466, crvUpd:467, crvOff:468, sx:469, sc:470, wheelPt:473, wend:477, SSM:484, TURNK:485, dirNow:486, mkEl:487, fire:488, pkCtx:492, pkTone:493, pkNoise:495, pick:498, shellR:513, shellH:515, plopStep:517, shoot:518, useLaser:520, updLZ:521, bossRam:522, bossHit:523, laser:526, lzInit:532, prep:539, lzOk:549, lzDraw:550, bvInit:561, bvDraw:565, beam:566, boom:576, txt:577
