# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2233, 2234, 2235, 2236, 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2301, 2304, 6110, 6822 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2180:`</style>` · 2183:`<script src="assets/ships.js?v` · 2184:`<script src="assets/duel-scene` · 2185:`<script src="assets/deck/sea.j` · 2186:`<script>` · 9244:`</script>`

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
isQ:2197, oppImg:2223, dk3dCv:2226, dkShipArt:2227, av:2254, activeC:2294, islOf:2303, SW_ON:2324, swOn:2325, swSeas:2326, swDraw:2327, swInit:2334, swCur:2335, swOfP:2336, apModOf:2337, swShow:2338, seedv:2363, rnd:2364, d:2365, shuffle:2366, card:2368, link:2371, rebuildAdj:2372, mulb:2384, segX:2385, segDist:2386, genWorld:2388, setWorld:2462, worldFor:2466, worldDist:2467, baseGraph:2475, seaOf:2476, P:2479, SFX:2506, coinSnd:2629, coinWatch:2630, fxSnd:2631, logSnd:2632, logGroups:2660, logOpen:2667, toastTick:2680, toastClose:2688, toastSync:2689, toastPush:2690, logBanner:2726, logTn:2728, log:2729, lgViewer:2731, lgv:2732, logP:2733, pname:2734, typeOf:2735, isCombat:2736, baseStat:2739, shipBaseAp:2741, shipAb:2742, stats:2743, newGame:2745, pay:2815, recycleAtk:2816, drawDeck:2817, drawFor:2824, cfull:2835, cname:2843, cdesc:2851, ask:2852, optsOf:2859, deadAt:2860, iceOn:2861, iceEdge:2862, walled:2863, nbrsOf:2864, revealed:2872, drawToken:2873, guardPlace:2887, GINT:2901, guardSpawn:2902, guardOpen:2908, guardDueNow:2909, guardNext:2912, guardMove:2917, ponRestore:2927, guardRelocate:2931, nodeNum:2947, locName:2948, flagCount:2949, playersAt:2950, gA:2956, gLimit:2957, guardFree:2959, guardOk:2960, mgMount:2963, mgFinish:2975, mgDraw:2982, keyVid:3026, guardTake:3045, guardP:3061, dispWin:3065, dispLost:3066, simDispute:3067, guardTrial:3082, gtOpen:3097, guardMind:3106, qlAvail:3114, qlStart:3115, qlGo:3119, qlWin:3124, kidDuel:3128, arrive:3140, tokenFx:3161, resolveFog:3177, hasTre:3184, jailEntry:3185, discardCard:3200, discardTre:3205, discardTre2:3215, TKN:3217, incomeRoll:3221, beginTurn:3244, galRoll:3276, eggOk:3278, penRoll:3279, dolRoll:3281, catRoll:3283, startTurnMain:3284, CC_OFF:3288, ccHuman:3290, ccOn:3291, ccSnap:3292, ccLoad:3293, ccSwitch:3294, ccNext:3299, ccRoundStart:3309, ccIdle:3313, ccPump:3314, ccYield:3320, SIM_T:3326, simPaused:3328, simLeft:3329, simFmt:3330, simKey:3331, simPill:3332, simTick:3333, tlLoad:3349, tlRec:3350, tlRow:3355, endTurn:3360, ridersAll:3384, RD:3385, adm:3386, plocOf:3388, akPath:3389, hardJail:3395, akainuDuels:3402, riderSeas:3413, lavaRain:3414, kizaruBlind:3450, fujiMarks:3469, admRetreat:3485, admDefeat:3490, akainuPhase:3506, akainuPhaseOne:3528, spawnMonster:3569, monsterReward:3577, startMonsterFight:3587, outAt:3609, outOf:3610, ponStored:3611, ponN:3612, outDrop:3613, outStorm:3614, outGate:3648, endRound:3658, shipRange:3707, mvOk:3708, mvPay:3709, isDock:3711, bdgK:3712, shipOf:3713, shipSteps:3714, shipName:3715, shipSync:3716, PREVSHIP:3718, shipNew:3719, fleetOf:3720, shipOwned:3721, shipCount:3723, shipTaken:3724, shipShop:3725, giveLaser:3726, shipInfo:3727, shipLine0:3731, dockOpen:3732, dockBuy:3743, dockSwap:3751, dockUp:3759, ndKey:3773, ndWhy:3775, ndCan:3787, navalChallenge:3788, navalFightBot:3799, navalFight:3807, navalDone:3814, finShip:3831, imuFight:3847, teamSide:3863, teamApply:3868, teamPreps:3873, imuCoop:3874, imuTeam:3875, tkOk:3898, passItems:3899, passMenu:3905, passCards:3916, busterFights:3926, swReveal:3933, swForecast:3971, busterFight:3979, shipMount:3997, ndStart:4017, ndStop:4038, moveZunToSea:4053, setZun:4058, lenKeys:4072, lenOf:4073, vtOf:4074, lenCfg:4075, modeOf:4077, ownersKey:4079, searchStep:4080, doSearchEasy:4099, doSearchRoll:4115, doSearchRoll1:4121, rogerGold:4145, checkLaftelArrival:4152, coopLose:4158, win:4159, giveTask:4161, taskDone:4166, checkTasks:4181, giveCards:4193, statRoom:4197, mileGive:4198, mileStep:4202, treLeft:4206, giveRearm:4207, applyOpt:4212, taskReward:4219, evT:4224, evSlot:4225, cancelTask:4226, taskEvent:4230, marchCheck:4245, completeTask:4249, prepKey:4260, validPrep:4261, randomPrep:4271, sideFromPrep:4281, runDuel:4288, applyDuelCards:4346, duelChoice:4360, manualOk:4366, duelProbe:4367, duelDry:4368, mdClose:4369, mdKey:4371, manualDuel:4372, reqPrep:4470, startPvp:4473, afterPvp:4500, smokerArrest:4547, vaultCount:4558, smokerDeliver:4559, gadmFight:4567, huntPrice:4590, huntV:4594, huntIntro:4595, huntOf:4605, huntLoc:4606, huntPath:4607, huntPhase:4612, huntFight:4636, huntResolve:4645, pactOn:4662, dealText:4663, dealOk:4667, dealAsk:4669, bDeal:4680, dealSend:4688, dealCan:4689, dealOpen:4695, retreat:4712, riderTeamFight:4732, startNpcFight:4747, uniqueFight:4810, kingWill:4826, useTre:4835, bfsNear:4894, ownFlagNum:4899, actions:4901, act:5111, after:5118, $:5129, esc:5130, dmore:5132, duelSpect:5135, viewerNeeded:5141, ponFaceUrl:5153, ponDie:5167, fxRoll:5171, fxNavH:5173, fxMine:5182, incLock:5184, fxGate:5185, fxEvent:5191, fxGuard:5192, fxAkainu:5193, fxAbyssFound:5194, SPLV:5195, abfFx:5196, AKVID:5212, akFx:5213, KWVID:5235, kwFx:5236, wxSrc:5280, aquaFx:5282, admUnlock:5308, admMusicStart:5316, admMusicStop:5327, akTheme:5333, akScene:5355, ponFx:5379, ponGotFx:5392, grFx:5393, eventFx:5412, gojoSnd:5430, fxCard:5433, cardInfo:5435, cardFace:5442, cardFx:5455, fxBd:5485, fxAnchor:5491, botActing:5509, botSkipGo:5510, botSkipSync:5518, padSkip:5525, flushFx:5534, diceFx:5552, splitDice:5591

### сколько человек сейчас в игре (Firebase presence) (с 5594)
DEVT:5597, ccGuess:5600, ccGet:5605, modelGet:5617, devInfo:5643, presBadge:5647, presPaint:5648, presSet:5649, presInit:5655, render:5672, render0:5678, lenUi:5729, goalHtml:5731, advHtml:5743, nowHtml:5760, turnPill:5791, isMob:5800, mobHead:5801, topHtml:5812, actLbl:5835, sideHtml:5836, abilHtml:5877, handHtml:5883, curtainHtml:5911, winHtml:5915, pendingHtml:5920, prepHtml:5937

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5964)
dsMode:5965, dsWanted:5967, dzSig:5968, dzRoll:5969, dsCompactHtml:5988, dzNext:6016, dzAuto:6027, dzMode:6034, dsMount:6043, mav:6057, resultHtml:6058, rulesSecs:6112, rulesRender:6116, rulesOpen:6124, rulesClose:6130, helpHtml:6145, musShort:6165, musLabel:6166, musicWant:6169, musicSync:6170, isStandalone:6196, verStamp:6198, refreshRow:6199, gameRefresh:6204, installRow:6232, setSave:6243, applyTheme:6244, fwBind:6249, ecoOn:6273, ecoApply:6274, achLoad:6288, ST0:6289, achCheck:6290, statLine:6301, statsHtml:6316, replayHtml:6324, setHtml:6339

### Зал славы (Firebase hall/) (с 6357)
hallSave:6358

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6365)
logLocalGet:6367, logLocalPut:6368, devInfo:6369, logRec:6379, logSave:6387, logCsv:6393, logGate:6400, logLoad:6410, hallHtml:6431, hallLoad:6432, sha256hex:6449, admClose:6464, admOpen:6465, galInfo:6508, galPhotos:6510, galHtml:6511, galOpen:6520, galClose:6533, galStep:6534, qoOpen:6545, qoClose:6550

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6551)
raceSeed:6552, raceBest:6553, swimBest:6554

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6555)
lsg:6558, msSeg:6559, msetupHtml:6560, msHtml:6566, msBind:6574, miniHtml:6580, miniBind:6591, swimTop:6592, raceTop:6600, raceOpen:6609, raceClose:6615

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6616)
rlName:6618, rlCode:6619, rlRef:6620, rlRender:6621, rlErr:6622, rlInit:6623, rlPlayers:6630, liveHtml:6631, liveBind:6653, rlCreate:6668, rlJoin:6678, rlEnter:6692, rlStart:6708, rlOpenGame:6715, rlSend:6733, rlLeave:6738, duelStats:6747, duelWins:6748, miniShip:6751, shipLine:6752, shipPickHtml:6753, shipPickBind:6755, duelHtml:6756, duelBind:6761, duelOpen:6762, duelDone:6768, mduelStats:6775, mduelWins:6776, mduelHtml:6778, mduelBind:6784, mduelPlay:6785, swimSave:6797, raceSave:6804, newsSeen:6824, newsPopSeen:6825, newsMark:6826, newsItem:6827, newsBannerHtml:6828, newsBannerInit:6832, newsHtml:6835, newsPopHtml:6836, notifyTurn:6865, hintHtml:6878, hintMark:6892, endAsk:6897, endAskClose:6904, bind:6905, nodePos:6967, mapBase:6972, mapVert:6983, vertify:6984, smokerSees:6999, tvWide:7007, tvInvOpen:7008, tvInvClose:7017, dkBgSrc:7034, asp3On:7042, dkOn:7043, dkFocus:7044, dkSea:7050, dkImg:7051, dkArt:7053, dkWeather:7064, dkNeigh:7065, dkLabel:7066, dkAv:7072, dkWait:7074, dkOv:7075, dkShake:7077, dkFlash:7078, dkBanner:7079, dkSpot:7081, dkPlay:7144, dkEvents:7154, aspRoar:7173, dkRender:7179, dkHintOk:7334, dkHintHide:7335, dkPreload:7337, dkWv:7342, dkFx:7357, dkZoomTo:7376, dkZoomApply:7381, dkSailLaftel:7401, deckLoader:7439, dkSail:7452, dkReveal:7487, navBfs:7496, navFor:7498, navPlan:7504, navDanger:7515, navRisk:7521, navName:7522, navQuick:7523, navOpen:7543, mapCourse:7574, navClose:7588, renderMap:7598, worldPreviewHtml:7691, seaInfo:7712, pickSteps:7713, autoSea:7717, seaTaken:7718, seaPick:7725, pickBar:7729, pickNudge:7733, heroHtml:7738, gdFind:7742, gdSteps:7743, gdClose:7767, gdDraw:7768, startGuide:7793, gdAsk:7799, secHash:7830, secretOk:7831, secretAsk:7832, charBtn:7839, chBtn:7842, chSnap:7846, chFlip:7847, chSndReset:7858, chVid:7859, chInfo:7894, modalKey:7896, setModalKeep:7897, renderSetup:7898, safeId:8003, genCode:8004, hashState:8005, encMove:8010, decMove:8011, doMove:8012, botTurnLock:8023, submit:8028, pushMove:8037, onMoves:8046, drain:8050, netRebuild:8071, startOnline:8081, streamTop:8092, streamSide:8100, tvScene:8107, tvDecks:8130, renderStream:8149, netWatch:8170, streamLeave:8189, netErr:8194, loadScript:8199, fbLoad:8200, fbDb:8205, localUid:8218, netInit:8219, netJoin:8230, reactShow:8260, reactSend:8265, reactSub:8271, setSeat:8290, netRollOrder:8294, netStart:8300, netLeave:8308, netBanner:8314, renderLobby:8319, bNeed:8403, bPirateNames:8404, bWithRng:8405, bOppSide:8406, bSimWin:8419, bCardCost:8430, bPasCost:8431, bPrep:8432, bPrepCtx:8477, bPrepFor:8503, bNb:8508, bMap:8513, bStepToward:8534, bTypeNodes:8541, bUnknown:8542, bHolders:8543, bAvgWin:8545, bPvpWin:8551, bL:8558, bGuardReady:8559, bFreePons:8563, bFlagSpot:8565, bAllFreePons:8571, bGoal:8573, bVal:8627, bPend:8632, bFromNode:8707, bTurnSimple:8715, bTurn:8742, bGal:8878, botMove:8884, botSchedule:8898

### V143: обучающая партия — с нуля до победы за пару ходов (с 8921)
tutIntro:8927, startTutorial:8935, tutTarget:8950, tutRestrict:8962, tutCoach:8967, tutFinale:8987, tutOffer:8995

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9004)
backStep:9005, saveWrite:9172, saveClear:9173, saveBegin:9174, saveMove:9175, resumeInfo:9177, resumeCardHtml:9183, resumeLocal:9190, resumeNet:9191, exitGame:9192, saveRestore:9203

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (109 стр.) init:35, load:45, points:61, frame:65, dkPhys:79, draw:86, loop:101
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (299 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:227, labels:228, gameFrame:233, toGame:235, padGame:236, poll:248, pr:255, edge:266, relax:290, padToast:293
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (641 стр.) pn:196, updLZ:198, lvOf:199, baseArt:202, stat:203, pS:204, mkBoss:205, nx:211, fxm:212, seaUp:213, lowfx:214, say:216, later:217, setHp:218, dots:219, drawSel:220, layout:232, applyAll:233, dmgOf:240, fl:242, fx:244, dbSvg:250, poly:251, dbInit:261, dbPlace:265, dbLayout:268, dbBreak:270, dbBeam:275, beam:276, mz:282, shake:283, hitFlash:284, flick:285, anim:286, hb:289, tick:290, aim:301, fire:303, defend:311, showEnd:316
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (62 стр.) css:7, close:16, open:18
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/race/index.html` (991 стр.) sh:311, sh:347, rng:373, mkObs:380, mineBoom:388, end:395, fb:396, addO:404, genTo:405, genTrack:436, mkShip:439, liveShips:441, liveNet:450, liveRecv:455, liveSend:463, pk:464, liveFx:467, liveShip:468, liveBoard:469, liveBegin:476, reset:479, proj:496, sy:497, lvlTxt:500, toggleLvl:501, dlTxt:504, toggleDl:505, kap:506, crvUpd:507, crvOff:508, sx:509, sc:510, wheelPt:513, wend:517, SSM:524, TURNK:525, dirNow:526, mkEl:527, fire:528, pkCtx:531, pkTone:532, pkNoise:534, pick:537, shoot:549, useLaser:551, updLZ:552, bossHit:553, laser:556, lzInit:563, prep:570
- `assets/race/endless.html` (917 стр.) sh:311, sh:347, rng:371, mkObs:378, mineBoom:386, end:393, fb:394, addO:402, genTo:403, genTrack:434, mkShip:437, reset:438, proj:453, sy:454, lvlTxt:457, toggleLvl:458, kap:459, crvUpd:460, crvOff:461, sx:462, sc:463, wheelPt:466, wend:470, SSM:477, TURNK:478, dirNow:479, mkEl:480, fire:481, pkCtx:485, pkTone:486, pkNoise:488, pick:491, shoot:503, useLaser:505, updLZ:506, bossRam:507, bossHit:508, laser:511, lzInit:517, prep:524, lzOk:534, lzDraw:535, bvInit:546, bvDraw:550, beam:551, boom:560, txt:561, say:562, hurt:563, step:568
