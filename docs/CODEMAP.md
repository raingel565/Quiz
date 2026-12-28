# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2255, 2256, 2257, 2305, 2308, 6131, 6845 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2182:`</style>` · 2185:`<script src="assets/ships.js?v` · 2186:`<script src="assets/cine.js?v=` · 2187:`<script src="assets/duel-scene` · 2188:`<script src="assets/deck/sea.j` · 2189:`<script>` · 9303:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1795)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1922)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1981)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2075)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2119)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2167)
isQ:2200, oppImg:2226, dk3dCv:2230, dkShipArt:2231, av:2258, activeC:2298, islOf:2307, SW_ON:2328, swOn:2329, swSeas:2330, swDraw:2331, swInit:2338, swCur:2339, swOfP:2340, apModOf:2341, swShow:2342, seedv:2367, rnd:2368, d:2369, shuffle:2370, card:2372, link:2375, rebuildAdj:2376, mulb:2388, segX:2389, segDist:2390, genWorld:2392, setWorld:2466, worldFor:2470, worldDist:2471, baseGraph:2479, seaOf:2480, P:2483, SFX:2510, coinSnd:2633, coinWatch:2634, fxSnd:2635, logSnd:2636, logGroups:2664, logOpen:2671, toastTick:2684, toastClose:2692, toastSync:2693, toastPush:2694, logBanner:2730, logTn:2732, log:2733, lgViewer:2735, lgv:2736, logP:2737, pname:2738, typeOf:2739, isCombat:2740, baseStat:2743, shipBaseAp:2745, shipAb:2746, stats:2747, newGame:2749, pay:2819, recycleAtk:2820, drawDeck:2821, drawFor:2828, cfull:2839, cname:2847, cdesc:2855, ask:2856, optsOf:2863, deadAt:2864, iceOn:2865, iceEdge:2866, walled:2867, nbrsOf:2868, revealed:2876, drawToken:2877, guardPlace:2891, GINT:2905, guardSpawn:2906, guardOpen:2912, guardDueNow:2913, guardNext:2916, guardMove:2921, ponRestore:2931, guardRelocate:2935, nodeNum:2951, locName:2952, flagCount:2953, playersAt:2954, gA:2960, gLimit:2961, guardFree:2963, guardOk:2964, mgMount:2967, mgFinish:2979, mgDraw:2986, keyVid:3030, guardTake:3049, guardP:3065, dispWin:3069, dispLost:3070, simDispute:3071, guardTrial:3086, gtOpen:3101, guardMind:3110, qlAvail:3118, qlStart:3119, qlGo:3123, qlWin:3128, kidDuel:3132, arrive:3144, tokenFx:3165, resolveFog:3181, hasTre:3188, jailEntry:3189, discardCard:3204, discardTre:3209, discardTre2:3219, TKN:3221, incomeRoll:3225, beginTurn:3248, galRoll:3280, eggOk:3282, penRoll:3283, dolRoll:3285, catRoll:3287, startTurnMain:3288, CC_OFF:3292, ccHuman:3294, ccOn:3295, ccSnap:3296, ccLoad:3297, ccSwitch:3298, ccNext:3303, ccRoundStart:3313, ccIdle:3317, ccPump:3318, ccYield:3324, SIM_T:3330, simPaused:3332, simLeft:3333, simFmt:3334, simKey:3335, simPill:3336, simTick:3337, tlLoad:3353, tlRec:3354, tlRow:3359, endTurn:3364, ridersAll:3388, RD:3389, adm:3390, plocOf:3392, akPath:3393, hardJail:3399, akainuDuels:3406, riderSeas:3417, lavaRain:3418, kizaruBlind:3454, fujiMarks:3473, admRetreat:3489, admDefeat:3494, akainuPhase:3510, akainuPhaseOne:3532, spawnMonster:3573, monsterReward:3581, startMonsterFight:3591, outG:3613, outAt:3614, outOf:3615, ponStored:3616, ponN:3617, outDrop:3618, outStorm:3619, outGate:3653, endRound:3663, shipRange:3712, mvOk:3713, mvPay:3714, isDock:3716, bdgK:3717, shipOf:3718, shipSteps:3719, shipName:3720, shipSync:3721, PREVSHIP:3723, shipNew:3724, fleetOf:3725, shipOwned:3726, shipCount:3728, shipTaken:3729, shipShop:3730, giveLaser:3731, shipInfo:3732, shipLine0:3736, dockOpen:3737, dockBuy:3748, dockSwap:3756, dockUp:3764, ndKey:3778, ndWhy:3780, ndCan:3792, navalChallenge:3793, navalFightBot:3804, navalFight:3812, navalDone:3819, finShip:3836, imuFight:3852, teamSide:3868, teamApply:3873, teamPreps:3878, imuCoop:3879, imuTeam:3880, tkOk:3903, passItems:3904, passMenu:3910, passCards:3921, busterFights:3931, swReveal:3938, swForecast:3976, busterFight:3984, shipMount:4002, ndStart:4022, ndStop:4043, moveZunToSea:4058, setZun:4063, lenKeys:4077, lenOf:4078, vtOf:4079, lenCfg:4080, modeOf:4082, ownersKey:4084, searchStep:4085, doSearchEasy:4104, doSearchRoll:4120, doSearchRoll1:4126, rogerGold:4150, checkLaftelArrival:4157, coopLose:4163, win:4164, giveTask:4166, taskDone:4171, checkTasks:4186, giveCards:4198, statRoom:4202, mileGive:4203, mileStep:4207, treLeft:4211, giveRearm:4212, applyOpt:4217, taskReward:4224, evT:4229, evSlot:4230, cancelTask:4231, taskEvent:4235, marchCheck:4250, completeTask:4254, prepKey:4265, validPrep:4266, randomPrep:4276, sideFromPrep:4286, runDuel:4293, applyDuelCards:4351, duelChoice:4365, manualOk:4371, duelProbe:4372, duelDry:4373, mdClose:4374, mdKey:4376, manualDuel:4377, reqPrep:4475, startPvp:4478, afterPvp:4505, smokerArrest:4552, vaultCount:4563, smokerDeliver:4564, gadmFight:4572, huntPrice:4595, huntV:4599, huntIntro:4600, huntOf:4610, huntLoc:4611, huntPath:4612, huntPhase:4617, huntFight:4641, huntResolve:4650, pactOn:4667, dealText:4668, dealOk:4672, dealAsk:4674, bDeal:4685, dealSend:4693, dealCan:4694, dealOpen:4700, retreat:4717, riderTeamFight:4737, startNpcFight:4752, uniqueFight:4815, kingWill:4831, useTre:4840, bfsNear:4899, ownFlagNum:4904, actions:4906, act:5116, after:5123, $:5134, esc:5135, dmore:5137, duelSpect:5140, viewerNeeded:5146, ponFaceUrl:5158, ponDie:5172, fxRoll:5176, fxNavH:5178, fxMine:5187, incLock:5189, fxGate:5190, quickOn:5196, wxShort:5198, fxEvent:5199, fxGuard:5200, fxAkainu:5201, fxAbyssFound:5202, SPLV:5203, abfFx:5204, AKVID:5220, akFx:5221, KWVID:5243, kwFx:5244, wxSrc:5288, WX3ON_:5291, wx3Can:5292, wx3Ship:5293, wx3Amb:5296, wx3Geo:5297, wx3Was:5298, wx3Go:5299, aquaFx:5301, admUnlock:5329, admMusicStart:5337, admMusicStop:5348, akTheme:5354, akScene:5376, ponFx:5400, ponGotFx:5413, grFx:5414, eventFx:5433, gojoSnd:5451, fxCard:5454, cardInfo:5456, cardFace:5463, cardFx:5476, fxBd:5506, fxAnchor:5512, botActing:5530, botSkipGo:5531, botSkipSync:5539, padSkip:5546, flushFx:5555, diceFx:5573, splitDice:5612

### сколько человек сейчас в игре (Firebase presence) (с 5615)
DEVT:5618, ccGuess:5621, ccGet:5626, modelGet:5638, devInfo:5664, presBadge:5668, presPaint:5669, presSet:5670, presInit:5676, render:5693, render0:5699, lenUi:5750, goalHtml:5752, advHtml:5764, nowHtml:5781, turnPill:5812, isMob:5821, mobHead:5822, topHtml:5833, actLbl:5856, sideHtml:5857, abilHtml:5898, handHtml:5904, curtainHtml:5932, winHtml:5936, pendingHtml:5941, prepHtml:5958

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5985)
dsMode:5986, dsWanted:5988, dzSig:5989, dzRoll:5990, dsCompactHtml:6009, dzNext:6037, dzAuto:6048, dzMode:6055, dsMount:6064, mav:6078, resultHtml:6079, rulesSecs:6133, rulesRender:6137, rulesOpen:6145, rulesClose:6151, helpHtml:6166, musShort:6186, musLabel:6187, musicWant:6190, musicSync:6191, isStandalone:6217, verStamp:6219, refreshRow:6220, gameRefresh:6225, installRow:6253, setSave:6264, applyTheme:6265, fwBind:6270, ecoOn:6294, ecoApply:6295, achLoad:6309, ST0:6310, achCheck:6311, statLine:6322, statsHtml:6337, replayHtml:6345, setHtml:6360

### Зал славы (Firebase hall/) (с 6380)
hallSave:6381

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6388)
logLocalGet:6390, logLocalPut:6391, devInfo:6392, logRec:6402, logSave:6410, logCsv:6416, logGate:6423, logLoad:6433, hallHtml:6454, hallLoad:6455, sha256hex:6472, admClose:6487, admOpen:6488, galInfo:6531, galPhotos:6533, galHtml:6534, galOpen:6543, galClose:6556, galStep:6557, qoOpen:6568, qoClose:6573

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6574)
raceSeed:6575, raceBest:6576, swimBest:6577

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6578)
lsg:6581, msSeg:6582, msetupHtml:6583, msHtml:6589, msBind:6597, miniHtml:6603, miniBind:6614, swimTop:6615, raceTop:6623, raceOpen:6632, raceClose:6638

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6639)
rlName:6641, rlCode:6642, rlRef:6643, rlRender:6644, rlErr:6645, rlInit:6646, rlPlayers:6653, liveHtml:6654, liveBind:6676, rlCreate:6691, rlJoin:6701, rlEnter:6715, rlStart:6731, rlOpenGame:6738, rlSend:6756, rlLeave:6761, duelStats:6770, duelWins:6771, miniShip:6774, shipLine:6775, shipPickHtml:6776, shipPickBind:6778, duelHtml:6779, duelBind:6784, duelOpen:6785, duelDone:6791, mduelStats:6798, mduelWins:6799, mduelHtml:6801, mduelBind:6807, mduelPlay:6808, swimSave:6820, raceSave:6827, newsSeen:6847, newsPopSeen:6848, newsMark:6849, newsItem:6850, newsBannerHtml:6851, newsBannerInit:6855, newsHtml:6858, newsPopHtml:6859, notifyTurn:6890, hintHtml:6903, hintMark:6917, endAsk:6922, endAskClose:6929, bind:6930, nodePos:6992, mapBase:6997, mapVert:7008, vertify:7009, smokerSees:7024, tvWide:7032, tvInvOpen:7033, tvInvClose:7042, dkBgSrc:7059, FORT:7060, asp3On:7068, dkOn:7069, dkFocus:7070, dkSea:7076, dkBig:7077, dkImg:7078, dkArt:7080, dkWeather:7092, dkNeigh:7093, dkLabel:7094, dkAv:7100, dkWait:7102, dkOv:7103, dkShake:7105, dkFlash:7106, dkBanner:7107, dkSpot:7109, dkPlay:7172, dkEvents:7182, aspRoar:7201, dkRender:7207, dkHintOk:7369, dkHintHide:7370, dkPreload:7372, dkWv:7377, dkFx:7395, dkZoomTo:7414, dkZoomApply:7419, dkSailLaftel:7439, deckLoader:7477, SLN:7492, dkSailPath:7493, dkSailGo:7501, dkSail:7509, dkReveal:7545, navBfs:7554, navFor:7556, navPlan:7562, navDanger:7573, navRisk:7579, navName:7580, navQuick:7581, navOpen:7601, mapCourse:7632, navClose:7646, renderMap:7656, worldPreviewHtml:7749, seaInfo:7770, pickSteps:7771, autoSea:7775, seaTaken:7776, seaPick:7783, pickBar:7787, pickNudge:7791, heroHtml:7796, gdFind:7800, gdSteps:7801, gdClose:7825, gdDraw:7826, startGuide:7851, gdAsk:7857, secHash:7888, secretOk:7889, secretAsk:7890, charBtn:7897, chBtn:7900, chSnap:7904, chFlip:7905, chSndReset:7916, chVid:7917, chInfo:7952, modalKey:7954, setModalKeep:7955, renderSetup:7956, safeId:8061, genCode:8062, hashState:8063, encMove:8068, decMove:8069, doMove:8070, botTurnLock:8081, submit:8086, pushMove:8095, onMoves:8104, drain:8108, netRebuild:8129, startOnline:8139, streamTop:8150, streamSide:8158, tvScene:8165, tvDecks:8188, renderStream:8207, netWatch:8228, streamLeave:8247, netErr:8252, loadScript:8257, fbLoad:8258, fbDb:8263, localUid:8276, netInit:8277, netJoin:8288, reactShow:8318, reactSend:8323, reactSub:8329, setSeat:8348, netRollOrder:8352, netStart:8358, netLeave:8366, netBanner:8372, renderLobby:8377, bNeed:8461, bPirateNames:8462, bWithRng:8463, bOppSide:8464, bSimWin:8477, bCardCost:8488, bPasCost:8489, bPrep:8490, bPrepCtx:8535, bPrepFor:8561, bNb:8566, bMap:8571, bStepToward:8592, bTypeNodes:8599, bUnknown:8600, bHolders:8601, bAvgWin:8603, bPvpWin:8609, bL:8616, bGuardReady:8617, bFreePons:8621, bFlagSpot:8623, bAllFreePons:8629, bGoal:8631, bVal:8685, bPend:8690, bFromNode:8765, bTurnSimple:8773, bTurn:8800, bGal:8936, botMove:8942, botSchedule:8956

### V143: обучающая партия — с нуля до победы за пару ходов (с 8980)
tutIntro:8986, startTutorial:8994, tutTarget:9009, tutRestrict:9021, tutCoach:9026, tutFinale:9046, tutOffer:9054

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9063)
backStep:9064, saveWrite:9231, saveClear:9232, saveBegin:9233, saveMove:9234, resumeInfo:9236, resumeCardHtml:9242, resumeLocal:9249, resumeNet:9250, exitGame:9251, saveRestore:9262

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
- `assets/wx3d.js` (96 стр.) css:21, shipOf:22, warm:28, audio:40, mix:44, run:49, play:62, deck:68, ambStop:78, amb:79, wake:92, sail:93, drop:94
- `assets/wxaqua.js` (159 стр.) 
- `assets/wxmore.js` (93 стр.) 
- `assets/wxtarai.js` (84 стр.) 
- `assets/race/index.html` (1000 стр.) sh:313, sh:350, rng:377, mkObs:384, mineBoom:392, end:399, fb:400, addO:408, genTo:409, genTrack:440, mkShip:443, liveShips:445, liveNet:454, liveRecv:459, liveSend:467, pk:468, liveFx:471, liveShip:472, liveBoard:473, liveBegin:480, reset:483, proj:500, sy:501, lvlTxt:504, toggleLvl:505, dlTxt:508, toggleDl:509, kap:510, crvUpd:511, crvOff:512, sx:513, sc:514, wheelPt:517, wend:521, SSM:528, TURNK:529, dirNow:530, mkEl:531, fire:532, pkCtx:535, pkTone:536, pkNoise:538, pick:541, shoot:553, useLaser:555, updLZ:556, bossHit:557, laser:560, lzInit:567, prep:574
- `assets/race/endless.html` (926 стр.) sh:313, sh:350, rng:375, mkObs:382, mineBoom:390, end:397, fb:398, addO:406, genTo:407, genTrack:438, mkShip:441, reset:442, proj:457, sy:458, lvlTxt:461, toggleLvl:462, kap:463, crvUpd:464, crvOff:465, sx:466, sc:467, wheelPt:470, wend:474, SSM:481, TURNK:482, dirNow:483, mkEl:484, fire:485, pkCtx:489, pkTone:490, pkNoise:492, pick:495, shoot:507, useLaser:509, updLZ:510, bossRam:511, bossHit:512, laser:515, lzInit:521, prep:528, lzOk:538, lzDraw:539, bvInit:550, bvDraw:554, beam:555, boom:565, txt:566, say:567, hurt:568, step:573
