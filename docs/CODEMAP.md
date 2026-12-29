# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2274, 2275, 2323, 2326, 6218, 6939 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2199:`</style>` · 2202:`<script src="assets/ships.js?v` · 2203:`<script src="assets/cine.js?v=` · 2204:`<script src="assets/duel-scene` · 2205:`<script src="assets/duel3d/hos` · 2206:`<script src="assets/deck/sea.j` · 2207:`<script>` · 9503:`</script>`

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
isQ:2218, oppImg:2244, dk3dCv:2248, dkShipArt:2249, av:2276, activeC:2316, islOf:2325, SW_ON:2346, swOn:2347, swSeas:2348, swDraw:2349, swInit:2356, swCur:2357, swOfP:2358, apModOf:2359, swShow:2360, seedv:2385, rnd:2386, d:2387, shuffle:2388, card:2390, link:2393, rebuildAdj:2394, mulb:2406, segX:2407, segDist:2408, genWorld:2410, setWorld:2484, worldFor:2488, worldDist:2489, baseGraph:2497, seaOf:2498, P:2501, DUEL2:2506, d2pad:2508, duelBase:2509, SFX:2533, coinSnd:2656, coinWatch:2657, fxSnd:2658, logSnd:2659, logGroups:2687, logOpen:2694, toastTick:2707, toastClose:2715, toastSync:2716, toastPush:2717, logBanner:2753, logTn:2755, log:2756, lgViewer:2758, lgv:2759, logP:2760, pname:2761, typeOf:2762, isCombat:2763, baseStat:2766, shipBaseAp:2768, shipAb:2769, stats:2770, newGame:2772, pay:2845, recycleAtk:2846, drawDeck:2847, drawFor:2854, cfull:2865, cname:2873, cdesc:2881, ask:2882, optsOf:2889, deadAt:2890, iceOn:2891, iceEdge:2892, walled:2893, nbrsOf:2894, revealed:2902, drawToken:2903, guardPick:2917, guardPlace:2926, guardPut:2927, GINT:2933, guardSpawn:2934, visionCan:2944, visionRound:2945, visionWhere:2946, visionUse:2947, visionShow:2954, visionSpawn:2960, guardOpen:2968, guardDueNow:2969, guardNext:2972, guardMove:2977, ponRestore:2987, guardRelocate:2991, nodeNum:3007, locName:3008, flagCount:3009, playersAt:3010, gA:3016, gLimit:3017, guardFree:3019, guardOk:3020, mgMount:3023, mgFinish:3035, mgDraw:3042, keyVid:3086, guardTake:3105, guardP:3121, dispWin:3125, dispLost:3126, simDispute:3127, guardTrial:3142, gtOpen:3157, guardMind:3166, qlAvail:3174, qlStart:3175, qlGo:3179, qlWin:3184, kidDuel:3188, arrive:3200, tokenFx:3221, resolveFog:3237, hasTre:3244, jailEntry:3245, discardCard:3260, discardTre:3265, discardTre2:3275, TKN:3277, incomeRoll:3281, beginTurn:3306, galRoll:3338, eggOk:3340, penRoll:3341, dolRoll:3343, catRoll:3345, startTurnMain:3346, CC_OFF:3350, ccHuman:3352, ccOn:3353, ccSnap:3354, ccLoad:3355, ccSwitch:3356, ccNext:3361, ccRoundStart:3371, ccIdle:3375, ccPump:3376, ccYield:3382, SIM_T:3388, simPaused:3390, simLeft:3391, simFmt:3392, simKey:3393, simPill:3394, simTick:3395, tlLoad:3411, tlRec:3412, tlRow:3417, endTurn:3422, ridersAll:3446, RD:3447, adm:3448, plocOf:3450, akPath:3451, hardJail:3457, akainuDuels:3464, riderSeas:3475, lavaRain:3476, kizaruBlind:3512, fujiMarks:3531, admRetreat:3547, admDefeat:3552, akainuPhase:3568, akainuPhaseOne:3590, spawnMonster:3631, monsterReward:3639, startMonsterFight:3649, outG:3671, outAt:3672, outOf:3673, ponStored:3674, ponN:3675, outDrop:3676, outStorm:3677, outGate:3711, endRound:3721, shipRange:3770, mvOk:3771, mvPay:3772, isDock:3774, bdgK:3775, shipOf:3776, shipSteps:3777, shipName:3778, shipSync:3779, PREVSHIP:3781, shipNew:3782, fleetOf:3783, shipOwned:3784, shipCount:3786, shipTaken:3787, shipShop:3788, giveLaser:3789, shipInfo:3790, shipLine0:3794, dockOpen:3795, dockBuy:3806, dockSwap:3814, dockUp:3822, ndKey:3836, ndWhy:3838, ndCan:3850, navalChallenge:3851, navalFightBot:3862, navalFight:3870, navalDone:3877, finShip:3894, imuFight:3910, teamSide:3926, teamApply:3931, teamPreps:3936, imuCoop:3937, imuTeam:3938, tkOk:3961, passItems:3962, passMenu:3968, passCards:3979, busterFights:3989, swReveal:3996, swForecast:4034, busterFight:4042, shipMount:4060, ndStart:4080, ndStop:4101, moveZunToSea:4117, setZun:4122, lenKeys:4136, lenOf:4137, vtOf:4138, lenCfg:4139, modeOf:4141, ownersKey:4143, searchStep:4144, doSearchEasy:4163, doSearchRoll:4179, doSearchRoll1:4185, rogerGold:4209, checkLaftelArrival:4216, coopLose:4222, win:4223, giveTask:4225, taskDone:4230, checkTasks:4245, giveCards:4257, statRoom:4261, mileGive:4262, mileStep:4266, treLeft:4270, giveRearm:4271, applyOpt:4276, taskReward:4283, evT:4288, evSlot:4289, cancelTask:4290, taskEvent:4294, marchCheck:4309, completeTask:4313, prepKey:4324, validPrep:4325, randomPrep:4335, sideFromPrep:4345, runDuel:4352, applyDuelCards:4411, duelChoice:4425, manualOk:4431, duelProbe:4432, duelDry:4433, mdClose:4434, d3on:4437, DSC:4438, d3Rounds:4439, fight3d:4448, mdKey:4455, manualDuel:4456, reqPrep:4555, startPvp:4558, afterPvp:4585, smokerArrest:4632, vaultCount:4643, smokerDeliver:4644, gadmFight:4652, huntPrice:4675, huntV:4679, huntIntro:4680, huntOf:4690, huntLoc:4691, huntPath:4692, huntPhase:4697, huntFight:4721, huntResolve:4730, pactOn:4747, dealText:4748, dealOk:4752, dealAsk:4754, bDeal:4765, dealSend:4773, dealCan:4774, dealOpen:4780, retreat:4797, riderTeamFight:4817, startNpcFight:4832, uniqueFight:4895, kingWill:4911, useTre:4920, bfsNear:4979, ownFlagNum:4984, actions:4986, act:5197, after:5204, $:5215, esc:5216, dmore:5218, duelSpect:5221, viewerNeeded:5227, ponFaceUrl:5239, ponDie:5253, fxRoll:5257, fxNavH:5259, fxMine:5268, incLock:5270, fxGate:5271, quickOn:5277, wxShort:5279, fxEvent:5280, fxGuard:5281, fxAkainu:5282, fxAbyssFound:5283, SPLV:5284, abfFx:5285, AKVID:5301, akFx:5302, KWVID:5324, kwFx:5325, wxSrc:5369, WX3ON_:5372, wx3Can:5373, wx3Ship:5374, wx3Amb:5377, aspGOn:5378, wx3Den:5379, wx3Geo:5380, wx3Was:5381, wx3Go:5382, aquaFx:5384, aquaFx0:5387, admUnlock:5415, admMusicStart:5423, admMusicStop:5434, akTheme:5440, akScene:5462, ponFx:5486, ponGotFx:5499, grFx:5500, eventFx:5519, gojoSnd:5537, fxCard:5540, cardInfo:5542, cardFace:5549, cardFx:5562, fxBd:5592, fxAnchor:5598, botActing:5616, botSkipGo:5617, botSkipSync:5625, padSkip:5632, flushFx:5641, diceFx:5659, splitDice:5698

### сколько человек сейчас в игре (Firebase presence) (с 5701)
DEVT:5704, ccGuess:5707, ccGet:5712, modelGet:5724, devInfo:5750, presBadge:5754, presPaint:5755, presSet:5756, presInit:5762, render:5779, render0:5785, lenUi:5836, goalHtml:5838, advHtml:5850, nowHtml:5867, turnPill:5898, isMob:5907, mobHead:5908, topHtml:5919, actLbl:5942, sideHtml:5943, abilHtml:5984, handHtml:5990, curtainHtml:6018, winHtml:6022, pendingHtml:6027, prepHtml:6044

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6071)
dsMode:6072, dsWanted:6074, dzSig:6075, dzRoll:6076, dsCompactHtml:6095, dzNext:6123, dzAuto:6134, dzMode:6141, dsMount:6150, mav:6164, resultHtml:6165, rulesSecs:6220, rulesRender:6224, rulesOpen:6232, rulesClose:6238, helpHtml:6253, musShort:6273, musLabel:6274, musicWant:6277, musicSync:6278, isStandalone:6304, verStamp:6306, refreshRow:6307, gameRefresh:6312, installRow:6340, setSave:6351, applyTheme:6352, fwBind:6357, ecoOn:6381, ecoApply:6382, achLoad:6396, ST0:6397, achCheck:6398, statLine:6409, statsHtml:6424, replayHtml:6432, setHtml:6447

### Зал славы (Firebase hall/) (с 6467)
hallSave:6468

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6475)
logLocalGet:6477, logLocalPut:6478, devInfo:6479, logRec:6489, logSave:6497, logCsv:6503, logGate:6510, logLoad:6520, hallHtml:6541, hallLoad:6542, sha256hex:6559, admClose:6574, admOpen:6575, galInfo:6618, galPhotos:6620, galHtml:6621, galOpen:6630, galClose:6643, galStep:6644, qoOpen:6655, qoClose:6660

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6661)
raceSeed:6662, raceBest:6663, swimBest:6664

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6665)
lsg:6668, msSeg:6669, msetupHtml:6670, msHtml:6676, msBind:6684, miniHtml:6690, miniBind:6701, swimTop:6702, raceTop:6710, raceOpen:6719, raceClose:6725

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6726)
rlName:6728, rlCode:6729, rlRef:6730, rlRender:6731, rlErr:6732, rlInit:6733, rlPlayers:6740, liveHtml:6741, liveBind:6763, rlCreate:6778, rlJoin:6788, rlEnter:6802, rlStart:6818, rlOpenGame:6825, rlSend:6843, rlLeave:6848, duelStats:6857, duelWins:6858, miniShip:6861, shipLine:6862, shipPickHtml:6863, shipPickBind:6865, duelHtml:6866, duelBind:6871, duelOpen:6872, duelDone:6878, mduelStats:6885, mduelWins:6886, MDF:6888, mdPick:6889, mduelHtml:6890, mduelBind:6901, mduelPlay:6902, swimSave:6914, raceSave:6921, newsSeen:6941, newsPopSeen:6942, newsMark:6943, newsItem:6944, newsBannerHtml:6945, newsBannerInit:6949, newsHtml:6952, newsPopHtml:6953, notifyTurn:6984, hintHtml:6997, hintMark:7011, endAsk:7016, endAskClose:7023, bind:7024, nodePos:7086, mapBase:7091, mapVert:7102, vertify:7103, smokerSees:7118, tvWide:7126, tvInvOpen:7127, tvInvClose:7136, dkBgSrc:7153, FORT:7154, asp3On:7164, dkOn:7165, dkFocus:7166, dkSea:7172, dkBig:7173, dkImg:7174, dkArt:7176, dkWeather:7188, dkNeigh:7189, dkLabel:7190, dkAv:7196, dkWait:7198, dkOv:7199, dkShake:7201, dkFlash:7202, dkBanner:7203, dkSpot:7205, dkPlay:7268, dkEvents:7279, aspRoar:7298, dkRender:7304, dkHintOk:7480, dkHintHide:7481, dkPreload:7483, dkWv:7488, dkFx:7506, dkZoomTo:7525, dkZoomApply:7530, dkSailLaftel:7550, deckLoader:7588, SLN:7603, dkSailPath:7604, dkSailGo:7612, dkSail:7620, dkReveal:7656, navBfs:7665, navFor:7668, NAV2:7675, navW:7676, navNb:7678, navThreat:7683, navRoutes:7696, navPlan:7716, navPlan0:7722, navDanger:7733, navRisk:7739, navName:7740, navQuick:7741, navOpen:7761, mapCourse:7795, navClose:7809, renderMap:7819, worldPreviewHtml:7912, seaInfo:7933, pickSteps:7934, autoSea:7938, seaTaken:7939, seaPick:7946, pickBar:7950, pickNudge:7954, heroHtml:7959, gdFind:7963, gdSteps:7964, gdClose:7988, gdDraw:7989, startGuide:8014, gdAsk:8020, secHash:8051, secretOk:8052, secretAsk:8053, charBtn:8060, chBtn:8063, chSnap:8067, chFlip:8068, chSndReset:8079, chVid:8080, chInfo:8115, modalKey:8117, setModalKeep:8118, renderSetup:8119, safeId:8224, genCode:8225, hashState:8226, encMove:8231, decMove:8232, doMove:8233, botTurnLock:8244, submit:8249, pushMove:8258, onMoves:8267, drain:8271, netRebuild:8292, startOnline:8302, streamTop:8313, streamSide:8321, tvScene:8328, tvDecks:8351, renderStream:8370, netWatch:8391, streamLeave:8410, netErr:8415, loadScript:8420, fbLoad:8421, fbDb:8426, localUid:8439, netInit:8440, netJoin:8451, reactShow:8481, reactSend:8486, reactSub:8492, setSeat:8511, netRollOrder:8515, netStart:8521, netLeave:8529, netBanner:8535, renderLobby:8540, bNeed:8624, bPirateNames:8625, bWithRng:8626, bOppSide:8627, bSimWin:8640, bCardCost:8651, bPasCost:8652, bPrep:8653, bPrepCtx:8698, bPrepFor:8724, bNb:8729, bMap:8734, bStepToward:8755, bTypeNodes:8762, bUnknown:8763, bHolders:8764, bAvgWin:8766, bPvpWin:8772, bL:8779, bGuardReady:8780, bFreePons:8784, bFlagSpot:8786, bAllFreePons:8792, bGoal:8794, bVal:8849, bPend:8854, bFromNode:8929, bTurnSimple:8937, bTurn:8964, bGal:9101, botMove:9107, botSchedule:9121

### V143: обучающая партия — с нуля до победы за пару ходов (с 9145)
tutIntro:9151, startTutorial:9159, tutSetup:9168, tutGuard:9177, tutTarget:9186, tutRestrict:9215, tutCoach:9220, tutFinale:9246, tutOffer:9254

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9263)
backStep:9264, saveWrite:9431, saveClear:9432, saveBegin:9433, saveMove:9434, resumeInfo:9436, resumeCardHtml:9442, resumeLocal:9449, resumeNet:9450, exitGame:9451, saveRestore:9462

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/aspidbody.js` (53 стр.) 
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
