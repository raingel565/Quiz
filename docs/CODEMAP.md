# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2274, 2275, 2276, 2324, 2327, 6223, 6944 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2200:`</style>` · 2203:`<script src="assets/ships.js?v` · 2204:`<script src="assets/cine.js?v=` · 2205:`<script src="assets/duel-scene` · 2206:`<script src="assets/duel3d/hos` · 2207:`<script src="assets/deck/sea.j` · 2208:`<script>` · 9514:`</script>`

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
isQ:2219, oppImg:2245, dk3dCv:2249, dkShipArt:2250, av:2277, activeC:2317, islOf:2326, SW_ON:2347, swOn:2348, swSeas:2349, swDraw:2350, swInit:2357, swCur:2358, swOfP:2359, apModOf:2360, swShow:2361, seedv:2386, rnd:2387, d:2388, shuffle:2389, card:2391, link:2394, rebuildAdj:2395, mulb:2407, segX:2408, segDist:2409, genWorld:2411, setWorld:2485, worldFor:2489, worldDist:2490, baseGraph:2498, seaOf:2499, P:2502, DUEL2:2507, d2pad:2509, duelBase:2510, SFX:2534, coinSnd:2657, coinWatch:2658, fxSnd:2659, logSnd:2660, logGroups:2688, logOpen:2695, toastTick:2708, toastClose:2716, toastSync:2717, toastPush:2718, logBanner:2754, logTn:2756, log:2757, lgViewer:2759, lgv:2760, logP:2761, pname:2762, typeOf:2763, isCombat:2764, baseStat:2767, shipBaseAp:2769, shipAb:2770, stats:2771, newGame:2773, pay:2846, recycleAtk:2847, drawDeck:2848, drawFor:2855, cfull:2866, cname:2874, cdesc:2882, ask:2883, optsOf:2890, deadAt:2891, iceOn:2892, iceEdge:2893, walled:2894, nbrsOf:2895, revealed:2903, drawToken:2904, guardPick:2918, guardPlace:2927, guardPut:2928, GINT:2934, guardSpawn:2935, visionCan:2945, visionRound:2946, visionWhere:2947, visionUse:2948, visionShow:2955, visionSpawn:2961, guardOpen:2969, guardDueNow:2970, guardNext:2973, guardMove:2978, ponRestore:2988, guardRelocate:2992, nodeNum:3008, locName:3009, flagCount:3010, playersAt:3011, gA:3017, gLimit:3018, guardFree:3020, guardOk:3021, mgMount:3024, mgFinish:3036, mgDraw:3043, keyVid:3087, guardTake:3106, guardP:3122, dispWin:3126, dispLost:3127, simDispute:3128, guardTrial:3143, gtOpen:3158, guardMind:3167, qlAvail:3175, qlStart:3176, qlGo:3180, qlWin:3185, kidDuel:3189, arrive:3201, tokenFx:3222, resolveFog:3238, hasTre:3245, jailEntry:3246, discardCard:3261, discardTre:3266, discardTre2:3276, TKN:3278, incomeRoll:3282, beginTurn:3307, galRoll:3339, eggOk:3341, penRoll:3342, dolRoll:3344, catRoll:3346, startTurnMain:3347, CC_OFF:3351, ccHuman:3353, ccOn:3354, ccSnap:3355, ccLoad:3356, ccSwitch:3357, ccNext:3362, ccRoundStart:3372, ccIdle:3376, ccPump:3377, ccYield:3383, SIM_T:3389, simPaused:3391, simLeft:3392, simFmt:3393, simKey:3394, simPill:3395, simTick:3396, tlLoad:3412, tlRec:3413, tlRow:3418, endTurn:3423, ridersAll:3447, RD:3448, adm:3449, plocOf:3451, akPath:3452, hardJail:3458, akainuDuels:3465, riderSeas:3476, lavaRain:3477, kizaruBlind:3513, fujiMarks:3532, admRetreat:3548, admDefeat:3553, akainuPhase:3569, akainuPhaseOne:3591, spawnMonster:3632, monsterReward:3640, startMonsterFight:3650, outG:3672, outAt:3673, outOf:3674, ponStored:3675, ponN:3676, outDrop:3677, outStorm:3678, outGate:3712, endRound:3722, shipRange:3771, mvOk:3772, mvPay:3773, isDock:3775, bdgK:3776, shipOf:3777, shipSteps:3778, shipName:3779, shipSync:3780, PREVSHIP:3782, shipNew:3783, fleetOf:3784, shipOwned:3785, shipCount:3787, shipTaken:3788, shipShop:3789, giveLaser:3790, shipInfo:3791, shipLine0:3795, dockOpen:3796, dockBuy:3807, dockSwap:3815, dockUp:3823, ndKey:3837, ndWhy:3839, ndCan:3851, navalChallenge:3852, navalFightBot:3863, navalFight:3871, navalDone:3878, finShip:3895, imuFight:3911, teamSide:3927, teamApply:3932, teamPreps:3937, imuCoop:3938, imuTeam:3939, tkOk:3962, passItems:3963, passMenu:3969, passCards:3980, busterFights:3990, swReveal:3997, swForecast:4035, busterFight:4043, shipMount:4061, ndStart:4081, ndStop:4102, moveZunToSea:4118, setZun:4123, lenKeys:4137, lenOf:4138, vtOf:4139, lenCfg:4140, modeOf:4142, ownersKey:4144, searchStep:4145, doSearchEasy:4164, doSearchRoll:4180, doSearchRoll1:4186, rogerGold:4210, checkLaftelArrival:4217, coopLose:4223, win:4224, giveTask:4226, taskDone:4231, checkTasks:4246, giveCards:4258, statRoom:4262, mileGive:4263, mileStep:4267, treLeft:4271, giveRearm:4272, applyOpt:4277, taskReward:4284, evT:4289, evSlot:4290, cancelTask:4291, taskEvent:4295, marchCheck:4310, completeTask:4314, prepKey:4325, validPrep:4326, randomPrep:4336, sideFromPrep:4346, runDuel:4353, applyDuelCards:4412, duelChoice:4426, manualOk:4432, duelProbe:4433, duelDry:4434, mdClose:4435, d3on:4438, DSC:4439, d3Rounds:4440, fight3d:4449, mdKey:4456, manualDuel:4457, reqPrep:4556, startPvp:4559, afterPvp:4586, smokerArrest:4633, vaultCount:4644, smokerDeliver:4645, gadmFight:4653, huntPrice:4676, huntV:4680, huntIntro:4681, huntOf:4691, huntLoc:4692, huntPath:4693, huntPhase:4698, huntFight:4722, huntResolve:4731, pactOn:4748, dealText:4749, dealOk:4753, dealAsk:4755, bDeal:4766, dealSend:4774, dealCan:4775, dealOpen:4781, retreat:4798, riderTeamFight:4818, startNpcFight:4833, uniqueFight:4896, kingWill:4912, useTre:4921, bfsNear:4980, ownFlagNum:4985, actions:4987, act:5198, after:5205, $:5216, esc:5217, dmore:5219, duelSpect:5222, viewerNeeded:5228, ponFaceUrl:5240, ponDie:5254, fxRoll:5258, fxNavH:5260, fxMine:5269, incLock:5271, fxGate:5272, quickOn:5278, wxShort:5280, fxEvent:5281, fxGuard:5282, fxAkainu:5283, fxAbyssFound:5284, SPLV:5285, abfFx:5286, AKVID:5302, akFx:5303, KWVID:5325, kwFx:5326, wxSrc:5370, WX3ON_:5373, wx3Can:5374, wx3Ship:5375, wx3Amb:5378, aspGOn:5379, wx3Den:5380, SHOAL:5382, wx3Isl:5383, wx3Geo:5385, wx3Was:5386, wx3Go:5387, aquaFx:5389, aquaFx0:5392, admUnlock:5420, admMusicStart:5428, admMusicStop:5439, akTheme:5445, akScene:5467, ponFx:5491, ponGotFx:5504, grFx:5505, eventFx:5524, gojoSnd:5542, fxCard:5545, cardInfo:5547, cardFace:5554, cardFx:5567, fxBd:5597, fxAnchor:5603, botActing:5621, botSkipGo:5622, botSkipSync:5630, padSkip:5637, flushFx:5646, diceFx:5664, splitDice:5703

### сколько человек сейчас в игре (Firebase presence) (с 5706)
DEVT:5709, ccGuess:5712, ccGet:5717, modelGet:5729, devInfo:5755, presBadge:5759, presPaint:5760, presSet:5761, presInit:5767, render:5784, render0:5790, lenUi:5841, goalHtml:5843, advHtml:5855, nowHtml:5872, turnPill:5903, isMob:5912, mobHead:5913, topHtml:5924, actLbl:5947, sideHtml:5948, abilHtml:5989, handHtml:5995, curtainHtml:6023, winHtml:6027, pendingHtml:6032, prepHtml:6049

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6076)
dsMode:6077, dsWanted:6079, dzSig:6080, dzRoll:6081, dsCompactHtml:6100, dzNext:6128, dzAuto:6139, dzMode:6146, dsMount:6155, mav:6169, resultHtml:6170, rulesSecs:6225, rulesRender:6229, rulesOpen:6237, rulesClose:6243, helpHtml:6258, musShort:6278, musLabel:6279, musicWant:6282, musicSync:6283, isStandalone:6309, verStamp:6311, refreshRow:6312, gameRefresh:6317, installRow:6345, setSave:6356, applyTheme:6357, fwBind:6362, ecoOn:6386, ecoApply:6387, achLoad:6401, ST0:6402, achCheck:6403, statLine:6414, statsHtml:6429, replayHtml:6437, setHtml:6452

### Зал славы (Firebase hall/) (с 6472)
hallSave:6473

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6480)
logLocalGet:6482, logLocalPut:6483, devInfo:6484, logRec:6494, logSave:6502, logCsv:6508, logGate:6515, logLoad:6525, hallHtml:6546, hallLoad:6547, sha256hex:6564, admClose:6579, admOpen:6580, galInfo:6623, galPhotos:6625, galHtml:6626, galOpen:6635, galClose:6648, galStep:6649, qoOpen:6660, qoClose:6665

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6666)
raceSeed:6667, raceBest:6668, swimBest:6669

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6670)
lsg:6673, msSeg:6674, msetupHtml:6675, msHtml:6681, msBind:6689, miniHtml:6695, miniBind:6706, swimTop:6707, raceTop:6715, raceOpen:6724, raceClose:6730

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6731)
rlName:6733, rlCode:6734, rlRef:6735, rlRender:6736, rlErr:6737, rlInit:6738, rlPlayers:6745, liveHtml:6746, liveBind:6768, rlCreate:6783, rlJoin:6793, rlEnter:6807, rlStart:6823, rlOpenGame:6830, rlSend:6848, rlLeave:6853, duelStats:6862, duelWins:6863, miniShip:6866, shipLine:6867, shipPickHtml:6868, shipPickBind:6870, duelHtml:6871, duelBind:6876, duelOpen:6877, duelDone:6883, mduelStats:6890, mduelWins:6891, MDF:6893, mdPick:6894, mduelHtml:6895, mduelBind:6906, mduelPlay:6907, swimSave:6919, raceSave:6926, newsSeen:6946, newsPopSeen:6947, newsMark:6948, newsItem:6949, newsBannerHtml:6950, newsBannerInit:6954, newsHtml:6957, newsPopHtml:6958, notifyTurn:6989, hintHtml:7002, hintMark:7016, endAsk:7021, endAskClose:7028, bind:7029, nodePos:7091, mapBase:7096, mapVert:7107, vertify:7108, smokerSees:7123, tvWide:7131, tvInvOpen:7132, tvInvClose:7141, dkBgSrc:7158, FORT:7159, asp3On:7169, dkOn:7170, dkFocus:7171, dkSea:7177, dkBig:7178, dkImg:7179, dkArt:7181, dkWeather:7193, dkNeigh:7194, dkLabel:7195, dkAv:7201, dkWait:7203, dkOv:7204, dkShake:7206, dkFlash:7207, dkBanner:7208, dkSpot:7210, dkPlay:7273, dkEvents:7284, aspRoar:7303, dkRender:7309, dkHintOk:7485, dkHintHide:7486, dkPreload:7488, dkWv:7493, dkFx:7511, dkZoomTo:7530, dkZoomApply:7535, dkSailLaftel:7555, deckLoader:7593, SLN:7608, dkSailPath:7609, dkSailGo:7617, dkSail:7625, dkReveal:7661, navBfs:7670, navFor:7673, NAV2:7680, navW:7681, navNb:7683, navThreat:7688, navRoutes:7701, navPlan:7721, navPlan0:7727, navDanger:7738, navRisk:7744, navName:7745, navQuick:7746, navOpen:7766, mapCourse:7800, navClose:7814, renderMap:7824, worldPreviewHtml:7917, seaInfo:7938, pickSteps:7939, autoSea:7943, seaTaken:7944, seaPick:7951, pickBar:7955, pickNudge:7959, heroHtml:7964, gdFind:7968, gdSteps:7969, gdClose:7993, gdDraw:7994, startGuide:8019, gdAsk:8025, secHash:8056, secretOk:8057, secretAsk:8058, charBtn:8065, chBtn:8068, chSnap:8072, chFlip:8073, chSndReset:8084, chVid:8085, chInfo:8120, modalKey:8122, setModalKeep:8123, renderSetup:8124, safeId:8229, genCode:8230, hashState:8231, encMove:8236, decMove:8237, doMove:8238, botTurnLock:8249, submit:8254, pushMove:8263, onMoves:8272, drain:8276, netRebuild:8297, startOnline:8307, streamTop:8318, streamSide:8326, tvScene:8333, tvDecks:8356, renderStream:8375, netWatch:8396, streamLeave:8415, netErr:8420, loadScript:8425, fbLoad:8426, fbDb:8431, localUid:8444, netInit:8445, netJoin:8456, reactShow:8486, reactSend:8491, reactSub:8497, setSeat:8516, netRollOrder:8520, netStart:8526, netLeave:8534, netBanner:8540, renderLobby:8545, bNeed:8629, bPirateNames:8630, bWithRng:8631, bOppSide:8632, bSimWin:8645, bCardCost:8656, bPasCost:8657, bPrep:8658, bPrepCtx:8703, bPrepFor:8729, bNb:8734, bMap:8739, bStepToward:8760, bTypeNodes:8767, bUnknown:8768, bHolders:8769, bAvgWin:8771, bPvpWin:8777, bL:8784, bGuardReady:8785, bFreePons:8789, bFlagSpot:8791, bAllFreePons:8797, bGoal:8799, bVal:8854, bPend:8859, bFromNode:8934, bTurnSimple:8942, bTurn:8969, bGal:9106, botMove:9112, botSchedule:9126

### V143: обучающая партия — с нуля до победы за пару ходов (с 9150)
tutGateOn:9158, tutGate:9159, tutIntro:9160, startTutorial:9170, tutSetup:9179, tutGuard:9188, tutTarget:9197, tutRestrict:9226, tutCoach:9231, tutFinale:9257, tutOffer:9265

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9274)
backStep:9275, saveWrite:9442, saveClear:9443, saveBegin:9444, saveMove:9445, resumeInfo:9447, resumeCardHtml:9453, resumeLocal:9460, resumeNet:9461, exitGame:9462, saveRestore:9473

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
