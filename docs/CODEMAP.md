# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2234, 2235, 2236, 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2302, 2305, 6115, 6829 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2180:`</style>` · 2183:`<script src="assets/ships.js?v` · 2184:`<script src="assets/cine.js?v=` · 2185:`<script src="assets/duel-scene` · 2186:`<script src="assets/deck/sea.j` · 2187:`<script>` · 9280:`</script>`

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
isQ:2198, oppImg:2224, dk3dCv:2227, dkShipArt:2228, av:2255, activeC:2295, islOf:2304, SW_ON:2325, swOn:2326, swSeas:2327, swDraw:2328, swInit:2335, swCur:2336, swOfP:2337, apModOf:2338, swShow:2339, seedv:2364, rnd:2365, d:2366, shuffle:2367, card:2369, link:2372, rebuildAdj:2373, mulb:2385, segX:2386, segDist:2387, genWorld:2389, setWorld:2463, worldFor:2467, worldDist:2468, baseGraph:2476, seaOf:2477, P:2480, SFX:2507, coinSnd:2630, coinWatch:2631, fxSnd:2632, logSnd:2633, logGroups:2661, logOpen:2668, toastTick:2681, toastClose:2689, toastSync:2690, toastPush:2691, logBanner:2727, logTn:2729, log:2730, lgViewer:2732, lgv:2733, logP:2734, pname:2735, typeOf:2736, isCombat:2737, baseStat:2740, shipBaseAp:2742, shipAb:2743, stats:2744, newGame:2746, pay:2816, recycleAtk:2817, drawDeck:2818, drawFor:2825, cfull:2836, cname:2844, cdesc:2852, ask:2853, optsOf:2860, deadAt:2861, iceOn:2862, iceEdge:2863, walled:2864, nbrsOf:2865, revealed:2873, drawToken:2874, guardPlace:2888, GINT:2902, guardSpawn:2903, guardOpen:2909, guardDueNow:2910, guardNext:2913, guardMove:2918, ponRestore:2928, guardRelocate:2932, nodeNum:2948, locName:2949, flagCount:2950, playersAt:2951, gA:2957, gLimit:2958, guardFree:2960, guardOk:2961, mgMount:2964, mgFinish:2976, mgDraw:2983, keyVid:3027, guardTake:3046, guardP:3062, dispWin:3066, dispLost:3067, simDispute:3068, guardTrial:3083, gtOpen:3098, guardMind:3107, qlAvail:3115, qlStart:3116, qlGo:3120, qlWin:3125, kidDuel:3129, arrive:3141, tokenFx:3162, resolveFog:3178, hasTre:3185, jailEntry:3186, discardCard:3201, discardTre:3206, discardTre2:3216, TKN:3218, incomeRoll:3222, beginTurn:3245, galRoll:3277, eggOk:3279, penRoll:3280, dolRoll:3282, catRoll:3284, startTurnMain:3285, CC_OFF:3289, ccHuman:3291, ccOn:3292, ccSnap:3293, ccLoad:3294, ccSwitch:3295, ccNext:3300, ccRoundStart:3310, ccIdle:3314, ccPump:3315, ccYield:3321, SIM_T:3327, simPaused:3329, simLeft:3330, simFmt:3331, simKey:3332, simPill:3333, simTick:3334, tlLoad:3350, tlRec:3351, tlRow:3356, endTurn:3361, ridersAll:3385, RD:3386, adm:3387, plocOf:3389, akPath:3390, hardJail:3396, akainuDuels:3403, riderSeas:3414, lavaRain:3415, kizaruBlind:3451, fujiMarks:3470, admRetreat:3486, admDefeat:3491, akainuPhase:3507, akainuPhaseOne:3529, spawnMonster:3570, monsterReward:3578, startMonsterFight:3588, outG:3610, outAt:3611, outOf:3612, ponStored:3613, ponN:3614, outDrop:3615, outStorm:3616, outGate:3650, endRound:3660, shipRange:3709, mvOk:3710, mvPay:3711, isDock:3713, bdgK:3714, shipOf:3715, shipSteps:3716, shipName:3717, shipSync:3718, PREVSHIP:3720, shipNew:3721, fleetOf:3722, shipOwned:3723, shipCount:3725, shipTaken:3726, shipShop:3727, giveLaser:3728, shipInfo:3729, shipLine0:3733, dockOpen:3734, dockBuy:3745, dockSwap:3753, dockUp:3761, ndKey:3775, ndWhy:3777, ndCan:3789, navalChallenge:3790, navalFightBot:3801, navalFight:3809, navalDone:3816, finShip:3833, imuFight:3849, teamSide:3865, teamApply:3870, teamPreps:3875, imuCoop:3876, imuTeam:3877, tkOk:3900, passItems:3901, passMenu:3907, passCards:3918, busterFights:3928, swReveal:3935, swForecast:3973, busterFight:3981, shipMount:3999, ndStart:4019, ndStop:4040, moveZunToSea:4055, setZun:4060, lenKeys:4074, lenOf:4075, vtOf:4076, lenCfg:4077, modeOf:4079, ownersKey:4081, searchStep:4082, doSearchEasy:4101, doSearchRoll:4117, doSearchRoll1:4123, rogerGold:4147, checkLaftelArrival:4154, coopLose:4160, win:4161, giveTask:4163, taskDone:4168, checkTasks:4183, giveCards:4195, statRoom:4199, mileGive:4200, mileStep:4204, treLeft:4208, giveRearm:4209, applyOpt:4214, taskReward:4221, evT:4226, evSlot:4227, cancelTask:4228, taskEvent:4232, marchCheck:4247, completeTask:4251, prepKey:4262, validPrep:4263, randomPrep:4273, sideFromPrep:4283, runDuel:4290, applyDuelCards:4348, duelChoice:4362, manualOk:4368, duelProbe:4369, duelDry:4370, mdClose:4371, mdKey:4373, manualDuel:4374, reqPrep:4472, startPvp:4475, afterPvp:4502, smokerArrest:4549, vaultCount:4560, smokerDeliver:4561, gadmFight:4569, huntPrice:4592, huntV:4596, huntIntro:4597, huntOf:4607, huntLoc:4608, huntPath:4609, huntPhase:4614, huntFight:4638, huntResolve:4647, pactOn:4664, dealText:4665, dealOk:4669, dealAsk:4671, bDeal:4682, dealSend:4690, dealCan:4691, dealOpen:4697, retreat:4714, riderTeamFight:4734, startNpcFight:4749, uniqueFight:4812, kingWill:4828, useTre:4837, bfsNear:4896, ownFlagNum:4901, actions:4903, act:5113, after:5120, $:5131, esc:5132, dmore:5134, duelSpect:5137, viewerNeeded:5143, ponFaceUrl:5155, ponDie:5169, fxRoll:5173, fxNavH:5175, fxMine:5184, incLock:5186, fxGate:5187, quickOn:5193, wxShort:5195, fxEvent:5196, fxGuard:5197, fxAkainu:5198, fxAbyssFound:5199, SPLV:5200, abfFx:5201, AKVID:5217, akFx:5218, KWVID:5240, kwFx:5241, wxSrc:5285, aquaFx:5287, admUnlock:5313, admMusicStart:5321, admMusicStop:5332, akTheme:5338, akScene:5360, ponFx:5384, ponGotFx:5397, grFx:5398, eventFx:5417, gojoSnd:5435, fxCard:5438, cardInfo:5440, cardFace:5447, cardFx:5460, fxBd:5490, fxAnchor:5496, botActing:5514, botSkipGo:5515, botSkipSync:5523, padSkip:5530, flushFx:5539, diceFx:5557, splitDice:5596

### сколько человек сейчас в игре (Firebase presence) (с 5599)
DEVT:5602, ccGuess:5605, ccGet:5610, modelGet:5622, devInfo:5648, presBadge:5652, presPaint:5653, presSet:5654, presInit:5660, render:5677, render0:5683, lenUi:5734, goalHtml:5736, advHtml:5748, nowHtml:5765, turnPill:5796, isMob:5805, mobHead:5806, topHtml:5817, actLbl:5840, sideHtml:5841, abilHtml:5882, handHtml:5888, curtainHtml:5916, winHtml:5920, pendingHtml:5925, prepHtml:5942

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5969)
dsMode:5970, dsWanted:5972, dzSig:5973, dzRoll:5974, dsCompactHtml:5993, dzNext:6021, dzAuto:6032, dzMode:6039, dsMount:6048, mav:6062, resultHtml:6063, rulesSecs:6117, rulesRender:6121, rulesOpen:6129, rulesClose:6135, helpHtml:6150, musShort:6170, musLabel:6171, musicWant:6174, musicSync:6175, isStandalone:6201, verStamp:6203, refreshRow:6204, gameRefresh:6209, installRow:6237, setSave:6248, applyTheme:6249, fwBind:6254, ecoOn:6278, ecoApply:6279, achLoad:6293, ST0:6294, achCheck:6295, statLine:6306, statsHtml:6321, replayHtml:6329, setHtml:6344

### Зал славы (Firebase hall/) (с 6364)
hallSave:6365

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6372)
logLocalGet:6374, logLocalPut:6375, devInfo:6376, logRec:6386, logSave:6394, logCsv:6400, logGate:6407, logLoad:6417, hallHtml:6438, hallLoad:6439, sha256hex:6456, admClose:6471, admOpen:6472, galInfo:6515, galPhotos:6517, galHtml:6518, galOpen:6527, galClose:6540, galStep:6541, qoOpen:6552, qoClose:6557

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6558)
raceSeed:6559, raceBest:6560, swimBest:6561

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6562)
lsg:6565, msSeg:6566, msetupHtml:6567, msHtml:6573, msBind:6581, miniHtml:6587, miniBind:6598, swimTop:6599, raceTop:6607, raceOpen:6616, raceClose:6622

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6623)
rlName:6625, rlCode:6626, rlRef:6627, rlRender:6628, rlErr:6629, rlInit:6630, rlPlayers:6637, liveHtml:6638, liveBind:6660, rlCreate:6675, rlJoin:6685, rlEnter:6699, rlStart:6715, rlOpenGame:6722, rlSend:6740, rlLeave:6745, duelStats:6754, duelWins:6755, miniShip:6758, shipLine:6759, shipPickHtml:6760, shipPickBind:6762, duelHtml:6763, duelBind:6768, duelOpen:6769, duelDone:6775, mduelStats:6782, mduelWins:6783, mduelHtml:6785, mduelBind:6791, mduelPlay:6792, swimSave:6804, raceSave:6811, newsSeen:6831, newsPopSeen:6832, newsMark:6833, newsItem:6834, newsBannerHtml:6835, newsBannerInit:6839, newsHtml:6842, newsPopHtml:6843, notifyTurn:6874, hintHtml:6887, hintMark:6901, endAsk:6906, endAskClose:6913, bind:6914, nodePos:6976, mapBase:6981, mapVert:6992, vertify:6993, smokerSees:7008, tvWide:7016, tvInvOpen:7017, tvInvClose:7026, dkBgSrc:7043, FORT:7044, asp3On:7052, dkOn:7053, dkFocus:7054, dkSea:7060, dkBig:7061, dkImg:7062, dkArt:7064, dkWeather:7076, dkNeigh:7077, dkLabel:7078, dkAv:7084, dkWait:7086, dkOv:7087, dkShake:7089, dkFlash:7090, dkBanner:7091, dkSpot:7093, dkPlay:7156, dkEvents:7166, aspRoar:7185, dkRender:7191, dkHintOk:7348, dkHintHide:7349, dkPreload:7351, dkWv:7356, dkFx:7372, dkZoomTo:7391, dkZoomApply:7396, dkSailLaftel:7416, deckLoader:7454, SLN:7469, dkSailPath:7470, dkSailGo:7478, dkSail:7486, dkReveal:7522, navBfs:7531, navFor:7533, navPlan:7539, navDanger:7550, navRisk:7556, navName:7557, navQuick:7558, navOpen:7578, mapCourse:7609, navClose:7623, renderMap:7633, worldPreviewHtml:7726, seaInfo:7747, pickSteps:7748, autoSea:7752, seaTaken:7753, seaPick:7760, pickBar:7764, pickNudge:7768, heroHtml:7773, gdFind:7777, gdSteps:7778, gdClose:7802, gdDraw:7803, startGuide:7828, gdAsk:7834, secHash:7865, secretOk:7866, secretAsk:7867, charBtn:7874, chBtn:7877, chSnap:7881, chFlip:7882, chSndReset:7893, chVid:7894, chInfo:7929, modalKey:7931, setModalKeep:7932, renderSetup:7933, safeId:8038, genCode:8039, hashState:8040, encMove:8045, decMove:8046, doMove:8047, botTurnLock:8058, submit:8063, pushMove:8072, onMoves:8081, drain:8085, netRebuild:8106, startOnline:8116, streamTop:8127, streamSide:8135, tvScene:8142, tvDecks:8165, renderStream:8184, netWatch:8205, streamLeave:8224, netErr:8229, loadScript:8234, fbLoad:8235, fbDb:8240, localUid:8253, netInit:8254, netJoin:8265, reactShow:8295, reactSend:8300, reactSub:8306, setSeat:8325, netRollOrder:8329, netStart:8335, netLeave:8343, netBanner:8349, renderLobby:8354, bNeed:8438, bPirateNames:8439, bWithRng:8440, bOppSide:8441, bSimWin:8454, bCardCost:8465, bPasCost:8466, bPrep:8467, bPrepCtx:8512, bPrepFor:8538, bNb:8543, bMap:8548, bStepToward:8569, bTypeNodes:8576, bUnknown:8577, bHolders:8578, bAvgWin:8580, bPvpWin:8586, bL:8593, bGuardReady:8594, bFreePons:8598, bFlagSpot:8600, bAllFreePons:8606, bGoal:8608, bVal:8662, bPend:8667, bFromNode:8742, bTurnSimple:8750, bTurn:8777, bGal:8913, botMove:8919, botSchedule:8933

### V143: обучающая партия — с нуля до победы за пару ходов (с 8957)
tutIntro:8963, startTutorial:8971, tutTarget:8986, tutRestrict:8998, tutCoach:9003, tutFinale:9023, tutOffer:9031

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9040)
backStep:9041, saveWrite:9208, saveClear:9209, saveBegin:9210, saveMove:9211, resumeInfo:9213, resumeCardHtml:9219, resumeLocal:9226, resumeNet:9227, exitGame:9228, saveRestore:9239

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/boomfx.js` (88 стр.) 
- `assets/cine.js` (30 стр.) on:6, tick:13
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (123 стр.) init:37, load:47, points:63, frame:67, dkPhys:81, mirror:90, drawMirror:96, draw:100, loop:115
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/duelrocks.js` (116 стр.) noiseTex:10, rockGeo:19, plankGeo:27, sailGeo:28, buildRock:31, buildWreck:35, mat:55, start:82, step:100
- `assets/env3d.js` (12 стр.) 
- `assets/neon.js` (62 стр.) patch:28
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (299 стр.) scrollAnc:20, vis:29, mnuOpen:47, cands:48, ocBuild:57, ocTick:67, ocOff:74, islandImg:75, zoneOf:84, zOn:85, zIn:86, zFirst:87, zEnter:88, zHint:89, zCycle:90, show:92, move:104, sig:156, find:162, ok:168, skip:182, back:188, kbOk:227, labels:228, gameFrame:233, toGame:235, padGame:236, poll:248, pr:255, edge:266, relax:290, padToast:293
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/rex3d.js` (74 стр.) init:11, load:21, draw:46, loop:66
- `assets/shipbattle.html` (655 стр.) pn:202, updLZ:204, lvOf:205, baseArt:208, stat:209, pS:210, mkBoss:211, nx:217, fxm:218, seaUp:219, lowfx:220, say:222, later:223, setHp:224, dots:225, drawSel:226, layout:238, applyAll:239, dmgOf:246, fl:248, fx:252, dbSvg:258, poly:259, dbInit:269, dbPlace:273, dbLayout:276, dbBreak:278, dbBeam:283, beam:284, mz:290, shake:291, hitFlash:292, flick:293, anim:294, hb:297, tick:298, aim:309, fire:311, defend:319, showEnd:324
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (63 стр.) css:8, close:17, open:19
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/race/index.html` (995 стр.) sh:311, sh:347, rng:373, mkObs:380, mineBoom:388, end:395, fb:396, addO:404, genTo:405, genTrack:436, mkShip:439, liveShips:441, liveNet:450, liveRecv:455, liveSend:463, pk:464, liveFx:467, liveShip:468, liveBoard:469, liveBegin:476, reset:479, proj:496, sy:497, lvlTxt:500, toggleLvl:501, dlTxt:504, toggleDl:505, kap:506, crvUpd:507, crvOff:508, sx:509, sc:510, wheelPt:513, wend:517, SSM:524, TURNK:525, dirNow:526, mkEl:527, fire:528, pkCtx:531, pkTone:532, pkNoise:534, pick:537, shoot:549, useLaser:551, updLZ:552, bossHit:553, laser:556, lzInit:563, prep:570
- `assets/race/endless.html` (921 стр.) sh:311, sh:347, rng:371, mkObs:378, mineBoom:386, end:393, fb:394, addO:402, genTo:403, genTrack:434, mkShip:437, reset:438, proj:453, sy:454, lvlTxt:457, toggleLvl:458, kap:459, crvUpd:460, crvOff:461, sx:462, sc:463, wheelPt:466, wend:470, SSM:477, TURNK:478, dirNow:479, mkEl:480, fire:481, pkCtx:485, pkTone:486, pkNoise:488, pick:491, shoot:503, useLaser:505, updLZ:506, bossRam:507, bossHit:508, laser:511, lzInit:517, prep:524, lzOk:534, lzDraw:535, bvInit:546, bvDraw:550, beam:551, boom:561, txt:562, say:563, hurt:564, step:569
