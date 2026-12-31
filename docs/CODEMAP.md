# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2270, 2271, 2272, 2273, 2274, 2275, 2276, 2277, 2278, 2279, 2280, 2281, 2282, 2283, 2284, 2285, 2286, 2287, 2288, 2289, 2290, 2338, 2341, 6257, 6979 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2214:`</style>` · 2217:`<script src="assets/ships.js?v` · 2218:`<script src="assets/cine.js?v=` · 2219:`<script src="assets/duel-scene` · 2220:`<script src="assets/duel3d/hos` · 2221:`<script src="assets/deck/sea.j` · 2222:`<script>` · 9661:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1826)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1953)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 2012)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2106)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2150)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2198)
isQ:2233, oppImg:2259, dk3dCv:2263, dkShipArt:2264, av:2291, activeC:2331, islOf:2340, SW_ON:2361, swOn:2362, swSeas:2363, swDraw:2364, swInit:2371, swCur:2372, swOfP:2373, apModOf:2374, swShow:2375, seedv:2400, rnd:2401, d:2402, shuffle:2403, card:2405, link:2408, rebuildAdj:2409, mulb:2421, segX:2422, segDist:2423, genWorld:2425, setWorld:2499, sailAdj:2505, worldFor:2506, worldDist:2507, baseGraph:2515, seaOf:2516, P:2519, DUEL2:2524, d2pad:2526, duelBase:2527, SFX:2551, coinSnd:2674, coinWatch:2675, fxSnd:2676, logSnd:2677, logGroups:2705, logOpen:2712, toastTick:2725, toastClose:2733, toastSync:2734, toastPush:2735, logBanner:2771, logTn:2773, log:2774, lgViewer:2776, lgv:2777, logP:2778, pname:2779, typeOf:2780, isCombat:2781, baseStat:2784, shipBaseAp:2786, shipAb:2787, stats:2788, newGame:2790, pay:2863, recycleAtk:2864, drawDeck:2865, drawFor:2872, cfull:2883, cname:2891, cdesc:2899, ask:2900, optsOf:2907, deadAt:2908, iceOn:2909, iceEdge:2910, walled:2911, nbrsOf:2912, revealed:2920, drawToken:2921, guardPick:2935, guardPlace:2944, guardPut:2945, GINT:2951, guardSpawn:2952, visionCan:2962, visionRound:2963, visionWhere:2964, visionUse:2965, visionShow:2972, visionSpawn:2978, guardOpen:2986, guardDueNow:2987, guardNext:2990, guardMove:2995, ponRestore:3005, guardRelocate:3009, nodeNum:3025, locName:3026, flagCount:3027, playersAt:3028, gA:3034, gLimit:3035, guardFree:3037, guardOk:3038, mgMount:3041, mgFinish:3053, mgDraw:3060, keyVid:3104, guardTake:3123, guardP:3139, dispWin:3143, dispLost:3144, simDispute:3145, guardTrial:3160, gtOpen:3175, guardMind:3184, qlAvail:3192, qlStart:3193, qlGo:3197, qlWin:3202, kidDuel:3206, arrive:3218, tokenFx:3239, resolveFog:3255, hasTre:3262, jailEntry:3263, discardCard:3278, discardTre:3283, discardTre2:3293, TKN:3295, incomeRoll:3299, beginTurn:3324, galRoll:3356, eggOk:3358, penRoll:3359, dolRoll:3361, catRoll:3363, startTurnMain:3364, CC_OFF:3368, ccHuman:3370, ccOn:3371, ccSnap:3372, ccLoad:3373, ccSwitch:3374, ccNext:3379, ccRoundStart:3389, ccIdle:3393, ccPump:3394, ccYield:3400, SIM_T:3406, simPaused:3408, simLeft:3409, simFmt:3410, simKey:3411, simPill:3412, simTick:3413, tlLoad:3429, tlRec:3430, tlRow:3435, endTurn:3440, ridersAll:3464, RD:3465, adm:3466, plocOf:3468, akPath:3469, hardJail:3475, akainuDuels:3482, riderSeas:3493, lavaRain:3494, kizaruBlind:3530, fujiMarks:3549, admRetreat:3565, admDefeat:3570, akainuPhase:3586, akainuPhaseOne:3608, spawnMonster:3649, monsterReward:3657, startMonsterFight:3667, outG:3689, outAt:3690, outOf:3691, ponStored:3692, ponN:3693, outDrop:3694, outStorm:3695, outGate:3729, endRound:3739, shipRange:3788, mvOk:3789, mvPay:3790, isDock:3792, bdgK:3793, shipOf:3794, shipSteps:3795, shipName:3796, shipSync:3797, PREVSHIP:3799, shipNew:3800, fleetOf:3801, shipOwned:3802, shipCount:3804, shipTaken:3805, shipShop:3806, giveLaser:3807, shipInfo:3808, shipLine0:3812, dockOpen:3813, dockBuy:3824, dockSwap:3832, dockUp:3840, ndKey:3854, ndWhy:3856, ndCan:3868, navalChallenge:3869, navalFightBot:3880, navalFight:3888, navalDone:3895, finShip:3912, imuFight:3928, teamSide:3944, teamApply:3949, teamPreps:3954, imuCoop:3955, imuTeam:3956, tkOk:3979, passItems:3980, passMenu:3986, passCards:3997, busterFights:4007, swReveal:4014, swForecast:4052, busterFight:4060, shipMount:4078, ndStart:4098, ndStop:4119, moveZunToSea:4135, setZun:4140, lenKeys:4154, lenOf:4155, vtOf:4156, lenCfg:4157, modeOf:4159, ownersKey:4161, searchStep:4162, doSearchEasy:4181, doSearchRoll:4197, doSearchRoll1:4203, rogerGold:4227, checkLaftelArrival:4234, coopLose:4240, win:4241, giveTask:4243, taskDone:4248, checkTasks:4263, giveCards:4275, statRoom:4279, mileGive:4280, mileStep:4284, treLeft:4288, giveRearm:4289, applyOpt:4294, taskReward:4301, evT:4306, evSlot:4307, cancelTask:4308, taskEvent:4312, marchCheck:4327, completeTask:4331, prepKey:4342, validPrep:4343, randomPrep:4353, sideFromPrep:4363, runDuel:4370, applyDuelCards:4429, duelChoice:4443, manualOk:4449, duelProbe:4450, duelDry:4451, mdClose:4452, d3on:4455, DSC:4456, d3Rounds:4457, fight3d:4466, mdKey:4473, manualDuel:4474, reqPrep:4573, startPvp:4576, afterPvp:4603, smokerArrest:4650, vaultCount:4661, smokerDeliver:4662, gadmFight:4670, huntPrice:4693, huntV:4697, huntIntro:4698, huntOf:4708, huntLoc:4709, huntPath:4710, huntPhase:4715, huntFight:4739, huntResolve:4748, pactOn:4765, dealText:4766, dealOk:4770, dealAsk:4772, bDeal:4783, dealSend:4791, dealCan:4792, dealOpen:4798, retreat:4815, riderTeamFight:4835, startNpcFight:4850, uniqueFight:4913, kingWill:4929, useTre:4938, bfsNear:4997, ownFlagNum:5002, actions:5004, act:5215, after:5222, $:5233, esc:5234, dmore:5236, duelSpect:5239, viewerNeeded:5245, ponFaceUrl:5257, ponDie:5271, fxRoll:5275, fxNavH:5277, fxMine:5286, incLock:5288, fxGate:5289, quickOn:5295, wxShort:5297, fxEvent:5298, fxGuard:5299, fxAkainu:5300, fxAbyssFound:5301, SPLV:5302, abfFx:5303, AKVID:5319, akFx:5320, KWVID:5342, kwFx:5343, wxSrc:5387, WX3ON_:5390, wx3Can:5391, wx3Ship:5392, wx3Amb:5395, aspGOn:5396, wx3Den:5397, SHOAL:5399, wx3Isl:5400, wx3Geo:5402, wx3Was:5403, wx3Go:5404, aquaFx:5406, aquaFx0:5409, admUnlock:5437, admMusicStart:5445, admMusicStop:5456, akTheme:5462, akScene:5484, ponFx:5508, ponGotFx:5521, grFx:5522, eventFx:5541, gojoSnd:5559, fxCard:5562, cardInfo:5564, cardFace:5571, cardFx:5584, fxBd:5614, fxAnchor:5620, botActing:5638, botSkipGo:5639, botSkipSync:5647, padSkip:5654, flushFx:5663, diceFx:5681, splitDice:5720

### сколько человек сейчас в игре (Firebase presence) (с 5723)
DEVT:5726, ccGuess:5729, ccGet:5734, modelGet:5746, devInfo:5772, presBadge:5776, presPaint:5777, presSet:5778, presInit:5784, render:5801, render0:5807, lenUi:5858, goalHtml:5860, advHtml:5872, nowHtml:5889, turnPill:5920, isMob:5929, mobHead:5930, topHtml:5941, actLbl:5964, sideHtml:5965, abilHtml:6006, handHtml:6012, curtainHtml:6040, winHtml:6044, pendingHtml:6049, prepHtml:6066

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6093)
dsMode:6094, dsWanted:6096, dzSig:6097, dzRoll:6098, dsQuickHtml:6119, dsCompactHtml:6133, dzNext:6161, dzAuto:6172, dzMode:6179, dsMount:6188, mav:6202, resultHtml:6203, rulesSecs:6259, rulesRender:6263, rulesOpen:6271, rulesClose:6277, helpHtml:6292, musShort:6312, musLabel:6313, musicWant:6316, musicSync:6317, isStandalone:6343, verStamp:6345, refreshRow:6346, gameRefresh:6351, installRow:6379, setSave:6390, applyTheme:6391, fwBind:6396, ecoOn:6420, ecoApply:6421, achLoad:6435, ST0:6436, achCheck:6437, statLine:6448, statsHtml:6463, replayHtml:6471, setHtml:6486

### Зал славы (Firebase hall/) (с 6507)
hallSave:6508

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6515)
logLocalGet:6517, logLocalPut:6518, devInfo:6519, logRec:6529, logSave:6537, logCsv:6543, logGate:6550, logLoad:6560, hallHtml:6581, hallLoad:6582, sha256hex:6599, admClose:6614, admOpen:6615, galInfo:6658, galPhotos:6660, galHtml:6661, galOpen:6670, galClose:6683, galStep:6684, qoOpen:6695, qoClose:6700

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6701)
raceSeed:6702, raceBest:6703, swimBest:6704

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6705)
lsg:6708, msSeg:6709, msetupHtml:6710, msHtml:6716, msBind:6724, miniHtml:6730, miniBind:6741, swimTop:6742, raceTop:6750, raceOpen:6759, raceClose:6765

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6766)
rlName:6768, rlCode:6769, rlRef:6770, rlRender:6771, rlErr:6772, rlInit:6773, rlPlayers:6780, liveHtml:6781, liveBind:6803, rlCreate:6818, rlJoin:6828, rlEnter:6842, rlStart:6858, rlOpenGame:6865, rlSend:6883, rlLeave:6888, duelStats:6897, duelWins:6898, miniShip:6901, shipLine:6902, shipPickHtml:6903, shipPickBind:6905, duelHtml:6906, duelBind:6911, duelOpen:6912, duelDone:6918, mduelStats:6925, mduelWins:6926, MDF:6928, mdPick:6929, mduelHtml:6930, mduelBind:6941, mduelPlay:6942, swimSave:6954, raceSave:6961, newsSeen:6981, newsPopSeen:6982, newsMark:6983, newsItem:6984, newsBannerHtml:6985, newsBannerInit:6989, newsHtml:6992, newsPopHtml:6993, notifyTurn:7025, hintHtml:7038, hintMark:7052, endAsk:7057, endAskClose:7064, bind:7065, nodePos:7128, mapBase:7133, mapVert:7144, vertify:7145, smokerSees:7160, rdApply:7170, tvWide:7238, tvInvOpen:7239, tvInvClose:7248, dkBgSrc:7265, FORT:7266, asp3On:7276, dkOn:7277, dkFocus:7278, dkSea:7284, dkBig:7285, dkImg:7286, dkArt:7288, dkWeather:7300, dkNeigh:7301, dkLabel:7302, dkAv:7308, dkWait:7310, dkOv:7311, dkShake:7313, dkFlash:7314, dkBanner:7315, dkSpot:7317, dkPlay:7380, dkEvents:7391, aspRoar:7410, OS_ON:7418, osShipKey:7421, osState:7422, osBusy:7433, osLand:7439, osRender:7443, dkRender:7451, dkHintOk:7628, dkHintHide:7629, dkPreload:7631, dkWv:7636, dkFx:7654, dkZoomTo:7673, dkZoomApply:7678, dkSailLaftel:7698, deckLoader:7736, SLN:7751, dkSailPath:7752, dkSailGo:7760, dkSail:7768, dkReveal:7804, navBfs:7813, navFor:7816, NAV2:7823, navW:7824, navNb:7826, navThreat:7831, navRoutes:7844, navPlan:7864, navPlan0:7870, navDanger:7881, navRisk:7887, navName:7888, navQuick:7889, navOpen:7909, mapCourse:7943, navClose:7957, renderMap:7967, worldPreviewHtml:8060, seaInfo:8081, pickSteps:8082, autoSea:8086, seaTaken:8087, seaPick:8094, pickBar:8098, pickNudge:8102, heroHtml:8107, gdFind:8111, gdSteps:8112, gdClose:8136, gdDraw:8137, startGuide:8162, gdAsk:8168, secHash:8199, secretOk:8200, secretAsk:8201, charBtn:8208, chBtn:8211, chSnap:8215, chFlip:8216, chSndReset:8227, chVid:8228, chInfo:8263, modalKey:8265, setModalKeep:8266, renderSetup:8267, safeId:8375, genCode:8376, hashState:8377, encMove:8382, decMove:8383, doMove:8384, botTurnLock:8395, submit:8400, pushMove:8409, onMoves:8418, drain:8422, netRebuild:8443, startOnline:8453, streamTop:8464, streamSide:8472, tvScene:8479, tvDecks:8502, renderStream:8521, netWatch:8542, streamLeave:8561, netErr:8566, loadScript:8571, fbLoad:8572, fbDb:8577, localUid:8590, netInit:8591, netJoin:8602, reactShow:8632, reactSend:8637, reactSub:8643, setSeat:8662, netRollOrder:8666, netStart:8672, netLeave:8680, netBanner:8686, renderLobby:8691, bNeed:8775, bPirateNames:8776, bWithRng:8777, bOppSide:8778, bSimWin:8791, bCardCost:8802, bPasCost:8803, bPrep:8804, bPrepCtx:8849, bPrepFor:8875, bNb:8880, bMap:8885, bStepToward:8906, bTypeNodes:8913, bUnknown:8914, bHolders:8915, bAvgWin:8917, bPvpWin:8923, bL:8930, bGuardReady:8931, bFreePons:8935, bFlagSpot:8937, bAllFreePons:8943, bGoal:8945, bVal:9000, bPend:9005, bFromNode:9080, bTurnSimple:9088, bTurn:9115, bGal:9252, botMove:9258, botSchedule:9272

### V143: обучающая партия — с нуля до победы за пару ходов (с 9297)
tutGateOn:9305, tutGate:9306, tutIntro:9307, startTutorial:9317, tutSetup:9326, tutGuard:9335, tutTarget:9344, tutRestrict:9373, tutCoach:9378, tutFinale:9404, tutOffer:9412

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9421)
backStep:9422, saveWrite:9589, saveClear:9590, saveBegin:9591, saveMove:9592, resumeInfo:9594, resumeCardHtml:9600, resumeLocal:9607, resumeNet:9608, exitGame:9609, saveRestore:9620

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
