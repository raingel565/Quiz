# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2253, 2254, 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2321, 2324, 6156, 6870 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2198:`</style>` · 2201:`<script src="assets/ships.js?v` · 2202:`<script src="assets/cine.js?v=` · 2203:`<script src="assets/duel-scene` · 2204:`<script src="assets/deck/sea.j` · 2205:`<script>` · 9425:`</script>`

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
isQ:2216, oppImg:2242, dk3dCv:2246, dkShipArt:2247, av:2274, activeC:2314, islOf:2323, SW_ON:2344, swOn:2345, swSeas:2346, swDraw:2347, swInit:2354, swCur:2355, swOfP:2356, apModOf:2357, swShow:2358, seedv:2383, rnd:2384, d:2385, shuffle:2386, card:2388, link:2391, rebuildAdj:2392, mulb:2404, segX:2405, segDist:2406, genWorld:2408, setWorld:2482, worldFor:2486, worldDist:2487, baseGraph:2495, seaOf:2496, P:2499, SFX:2526, coinSnd:2649, coinWatch:2650, fxSnd:2651, logSnd:2652, logGroups:2680, logOpen:2687, toastTick:2700, toastClose:2708, toastSync:2709, toastPush:2710, logBanner:2746, logTn:2748, log:2749, lgViewer:2751, lgv:2752, logP:2753, pname:2754, typeOf:2755, isCombat:2756, baseStat:2759, shipBaseAp:2761, shipAb:2762, stats:2763, newGame:2765, pay:2838, recycleAtk:2839, drawDeck:2840, drawFor:2847, cfull:2858, cname:2866, cdesc:2874, ask:2875, optsOf:2882, deadAt:2883, iceOn:2884, iceEdge:2885, walled:2886, nbrsOf:2887, revealed:2895, drawToken:2896, guardPlace:2910, GINT:2924, guardSpawn:2925, guardOpen:2932, guardDueNow:2933, guardNext:2936, guardMove:2941, ponRestore:2951, guardRelocate:2955, nodeNum:2971, locName:2972, flagCount:2973, playersAt:2974, gA:2980, gLimit:2981, guardFree:2983, guardOk:2984, mgMount:2987, mgFinish:2999, mgDraw:3006, keyVid:3050, guardTake:3069, guardP:3085, dispWin:3089, dispLost:3090, simDispute:3091, guardTrial:3106, gtOpen:3121, guardMind:3130, qlAvail:3138, qlStart:3139, qlGo:3143, qlWin:3148, kidDuel:3152, arrive:3164, tokenFx:3185, resolveFog:3201, hasTre:3208, jailEntry:3209, discardCard:3224, discardTre:3229, discardTre2:3239, TKN:3241, incomeRoll:3245, beginTurn:3270, galRoll:3302, eggOk:3304, penRoll:3305, dolRoll:3307, catRoll:3309, startTurnMain:3310, CC_OFF:3314, ccHuman:3316, ccOn:3317, ccSnap:3318, ccLoad:3319, ccSwitch:3320, ccNext:3325, ccRoundStart:3335, ccIdle:3339, ccPump:3340, ccYield:3346, SIM_T:3352, simPaused:3354, simLeft:3355, simFmt:3356, simKey:3357, simPill:3358, simTick:3359, tlLoad:3375, tlRec:3376, tlRow:3381, endTurn:3386, ridersAll:3410, RD:3411, adm:3412, plocOf:3414, akPath:3415, hardJail:3421, akainuDuels:3428, riderSeas:3439, lavaRain:3440, kizaruBlind:3476, fujiMarks:3495, admRetreat:3511, admDefeat:3516, akainuPhase:3532, akainuPhaseOne:3554, spawnMonster:3595, monsterReward:3603, startMonsterFight:3613, outG:3635, outAt:3636, outOf:3637, ponStored:3638, ponN:3639, outDrop:3640, outStorm:3641, outGate:3675, endRound:3685, shipRange:3734, mvOk:3735, mvPay:3736, isDock:3738, bdgK:3739, shipOf:3740, shipSteps:3741, shipName:3742, shipSync:3743, PREVSHIP:3745, shipNew:3746, fleetOf:3747, shipOwned:3748, shipCount:3750, shipTaken:3751, shipShop:3752, giveLaser:3753, shipInfo:3754, shipLine0:3758, dockOpen:3759, dockBuy:3770, dockSwap:3778, dockUp:3786, ndKey:3800, ndWhy:3802, ndCan:3814, navalChallenge:3815, navalFightBot:3826, navalFight:3834, navalDone:3841, finShip:3858, imuFight:3874, teamSide:3890, teamApply:3895, teamPreps:3900, imuCoop:3901, imuTeam:3902, tkOk:3925, passItems:3926, passMenu:3932, passCards:3943, busterFights:3953, swReveal:3960, swForecast:3998, busterFight:4006, shipMount:4024, ndStart:4044, ndStop:4065, moveZunToSea:4080, setZun:4085, lenKeys:4099, lenOf:4100, vtOf:4101, lenCfg:4102, modeOf:4104, ownersKey:4106, searchStep:4107, doSearchEasy:4126, doSearchRoll:4142, doSearchRoll1:4148, rogerGold:4172, checkLaftelArrival:4179, coopLose:4185, win:4186, giveTask:4188, taskDone:4193, checkTasks:4208, giveCards:4220, statRoom:4224, mileGive:4225, mileStep:4229, treLeft:4233, giveRearm:4234, applyOpt:4239, taskReward:4246, evT:4251, evSlot:4252, cancelTask:4253, taskEvent:4257, marchCheck:4272, completeTask:4276, prepKey:4287, validPrep:4288, randomPrep:4298, sideFromPrep:4308, runDuel:4315, applyDuelCards:4373, duelChoice:4387, manualOk:4393, duelProbe:4394, duelDry:4395, mdClose:4396, mdKey:4398, manualDuel:4399, reqPrep:4497, startPvp:4500, afterPvp:4527, smokerArrest:4574, vaultCount:4585, smokerDeliver:4586, gadmFight:4594, huntPrice:4617, huntV:4621, huntIntro:4622, huntOf:4632, huntLoc:4633, huntPath:4634, huntPhase:4639, huntFight:4663, huntResolve:4672, pactOn:4689, dealText:4690, dealOk:4694, dealAsk:4696, bDeal:4707, dealSend:4715, dealCan:4716, dealOpen:4722, retreat:4739, riderTeamFight:4759, startNpcFight:4774, uniqueFight:4837, kingWill:4853, useTre:4862, bfsNear:4921, ownFlagNum:4926, actions:4928, act:5138, after:5145, $:5156, esc:5157, dmore:5159, duelSpect:5162, viewerNeeded:5168, ponFaceUrl:5180, ponDie:5194, fxRoll:5198, fxNavH:5200, fxMine:5209, incLock:5211, fxGate:5212, quickOn:5218, wxShort:5220, fxEvent:5221, fxGuard:5222, fxAkainu:5223, fxAbyssFound:5224, SPLV:5225, abfFx:5226, AKVID:5242, akFx:5243, KWVID:5265, kwFx:5266, wxSrc:5310, WX3ON_:5313, wx3Can:5314, wx3Ship:5315, wx3Amb:5318, wx3Geo:5319, wx3Was:5320, wx3Go:5321, aquaFx:5323, aquaFx0:5326, admUnlock:5354, admMusicStart:5362, admMusicStop:5373, akTheme:5379, akScene:5401, ponFx:5425, ponGotFx:5438, grFx:5439, eventFx:5458, gojoSnd:5476, fxCard:5479, cardInfo:5481, cardFace:5488, cardFx:5501, fxBd:5531, fxAnchor:5537, botActing:5555, botSkipGo:5556, botSkipSync:5564, padSkip:5571, flushFx:5580, diceFx:5598, splitDice:5637

### сколько человек сейчас в игре (Firebase presence) (с 5640)
DEVT:5643, ccGuess:5646, ccGet:5651, modelGet:5663, devInfo:5689, presBadge:5693, presPaint:5694, presSet:5695, presInit:5701, render:5718, render0:5724, lenUi:5775, goalHtml:5777, advHtml:5789, nowHtml:5806, turnPill:5837, isMob:5846, mobHead:5847, topHtml:5858, actLbl:5881, sideHtml:5882, abilHtml:5923, handHtml:5929, curtainHtml:5957, winHtml:5961, pendingHtml:5966, prepHtml:5983

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6010)
dsMode:6011, dsWanted:6013, dzSig:6014, dzRoll:6015, dsCompactHtml:6034, dzNext:6062, dzAuto:6073, dzMode:6080, dsMount:6089, mav:6103, resultHtml:6104, rulesSecs:6158, rulesRender:6162, rulesOpen:6170, rulesClose:6176, helpHtml:6191, musShort:6211, musLabel:6212, musicWant:6215, musicSync:6216, isStandalone:6242, verStamp:6244, refreshRow:6245, gameRefresh:6250, installRow:6278, setSave:6289, applyTheme:6290, fwBind:6295, ecoOn:6319, ecoApply:6320, achLoad:6334, ST0:6335, achCheck:6336, statLine:6347, statsHtml:6362, replayHtml:6370, setHtml:6385

### Зал славы (Firebase hall/) (с 6405)
hallSave:6406

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6413)
logLocalGet:6415, logLocalPut:6416, devInfo:6417, logRec:6427, logSave:6435, logCsv:6441, logGate:6448, logLoad:6458, hallHtml:6479, hallLoad:6480, sha256hex:6497, admClose:6512, admOpen:6513, galInfo:6556, galPhotos:6558, galHtml:6559, galOpen:6568, galClose:6581, galStep:6582, qoOpen:6593, qoClose:6598

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6599)
raceSeed:6600, raceBest:6601, swimBest:6602

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6603)
lsg:6606, msSeg:6607, msetupHtml:6608, msHtml:6614, msBind:6622, miniHtml:6628, miniBind:6639, swimTop:6640, raceTop:6648, raceOpen:6657, raceClose:6663

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6664)
rlName:6666, rlCode:6667, rlRef:6668, rlRender:6669, rlErr:6670, rlInit:6671, rlPlayers:6678, liveHtml:6679, liveBind:6701, rlCreate:6716, rlJoin:6726, rlEnter:6740, rlStart:6756, rlOpenGame:6763, rlSend:6781, rlLeave:6786, duelStats:6795, duelWins:6796, miniShip:6799, shipLine:6800, shipPickHtml:6801, shipPickBind:6803, duelHtml:6804, duelBind:6809, duelOpen:6810, duelDone:6816, mduelStats:6823, mduelWins:6824, mduelHtml:6826, mduelBind:6832, mduelPlay:6833, swimSave:6845, raceSave:6852, newsSeen:6872, newsPopSeen:6873, newsMark:6874, newsItem:6875, newsBannerHtml:6876, newsBannerInit:6880, newsHtml:6883, newsPopHtml:6884, notifyTurn:6915, hintHtml:6928, hintMark:6942, endAsk:6947, endAskClose:6954, bind:6955, nodePos:7017, mapBase:7022, mapVert:7033, vertify:7034, smokerSees:7049, tvWide:7057, tvInvOpen:7058, tvInvClose:7067, dkBgSrc:7084, FORT:7085, asp3On:7095, dkOn:7096, dkFocus:7097, dkSea:7103, dkBig:7104, dkImg:7105, dkArt:7107, dkWeather:7119, dkNeigh:7120, dkLabel:7121, dkAv:7127, dkWait:7129, dkOv:7130, dkShake:7132, dkFlash:7133, dkBanner:7134, dkSpot:7136, dkPlay:7199, dkEvents:7210, aspRoar:7229, dkRender:7235, dkHintOk:7404, dkHintHide:7405, dkPreload:7407, dkWv:7412, dkFx:7430, dkZoomTo:7449, dkZoomApply:7454, dkSailLaftel:7474, deckLoader:7512, SLN:7527, dkSailPath:7528, dkSailGo:7536, dkSail:7544, dkReveal:7580, navBfs:7589, navFor:7592, NAV2:7599, navW:7600, navNb:7602, navThreat:7607, navRoutes:7620, navPlan:7640, navPlan0:7646, navDanger:7657, navRisk:7663, navName:7664, navQuick:7665, navOpen:7685, mapCourse:7719, navClose:7733, renderMap:7743, worldPreviewHtml:7836, seaInfo:7857, pickSteps:7858, autoSea:7862, seaTaken:7863, seaPick:7870, pickBar:7874, pickNudge:7878, heroHtml:7883, gdFind:7887, gdSteps:7888, gdClose:7912, gdDraw:7913, startGuide:7938, gdAsk:7944, secHash:7975, secretOk:7976, secretAsk:7977, charBtn:7984, chBtn:7987, chSnap:7991, chFlip:7992, chSndReset:8003, chVid:8004, chInfo:8039, modalKey:8041, setModalKeep:8042, renderSetup:8043, safeId:8148, genCode:8149, hashState:8150, encMove:8155, decMove:8156, doMove:8157, botTurnLock:8168, submit:8173, pushMove:8182, onMoves:8191, drain:8195, netRebuild:8216, startOnline:8226, streamTop:8237, streamSide:8245, tvScene:8252, tvDecks:8275, renderStream:8294, netWatch:8315, streamLeave:8334, netErr:8339, loadScript:8344, fbLoad:8345, fbDb:8350, localUid:8363, netInit:8364, netJoin:8375, reactShow:8405, reactSend:8410, reactSub:8416, setSeat:8435, netRollOrder:8439, netStart:8445, netLeave:8453, netBanner:8459, renderLobby:8464, bNeed:8548, bPirateNames:8549, bWithRng:8550, bOppSide:8551, bSimWin:8564, bCardCost:8575, bPasCost:8576, bPrep:8577, bPrepCtx:8622, bPrepFor:8648, bNb:8653, bMap:8658, bStepToward:8679, bTypeNodes:8686, bUnknown:8687, bHolders:8688, bAvgWin:8690, bPvpWin:8696, bL:8703, bGuardReady:8704, bFreePons:8708, bFlagSpot:8710, bAllFreePons:8716, bGoal:8718, bVal:8772, bPend:8777, bFromNode:8852, bTurnSimple:8860, bTurn:8887, bGal:9023, botMove:9029, botSchedule:9043

### V143: обучающая партия — с нуля до победы за пару ходов (с 9067)
tutIntro:9073, startTutorial:9081, tutSetup:9090, tutGuard:9099, tutTarget:9108, tutRestrict:9137, tutCoach:9142, tutFinale:9168, tutOffer:9176

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9185)
backStep:9186, saveWrite:9353, saveClear:9354, saveBegin:9355, saveMove:9356, resumeInfo:9358, resumeCardHtml:9364, resumeLocal:9371, resumeNet:9372, exitGame:9373, saveRestore:9384

## Прочие файлы

- `assets/aspid3d.js` (61 стр.) init:10, load:20, draw:40, loop:53
- `assets/boomfx.js` (90 стр.) 
- `assets/cine.js` (30 стр.) on:6, tick:13
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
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
- `assets/race/index.html` (1033 стр.) sh:316, sh:353, rng:380, mkObs:387, mineBoom:395, end:402, fb:403, addO:411, genTo:412, genTrack:443, mkShip:446, liveShips:448, liveNet:457, liveRecv:462, liveSend:470, pk:471, liveFx:474, liveShip:475, liveBoard:476, liveBegin:483, reset:486, proj:503, sy:504, lvlTxt:507, toggleLvl:508, dlTxt:511, toggleDl:512, kap:513, crvUpd:514, crvOff:515, sx:516, sc:517, wheelPt:520, wend:524, SSM:531, TURNK:532, dirNow:533, mkEl:534, fire:535, pkCtx:538, pkTone:539, pkNoise:541, pick:544, shellR:559, shellH:561, plopStep:563, shoot:564, useLaser:566, updLZ:567, bossHit:568
- `assets/race/endless.html` (951 стр.) sh:315, sh:352, rng:377, mkObs:384, mineBoom:392, end:399, fb:400, addO:408, genTo:409, genTrack:440, mkShip:443, reset:444, proj:459, sy:460, lvlTxt:463, toggleLvl:464, kap:465, crvUpd:466, crvOff:467, sx:468, sc:469, wheelPt:472, wend:476, SSM:483, TURNK:484, dirNow:485, mkEl:486, fire:487, pkCtx:491, pkTone:492, pkNoise:494, pick:497, shellR:512, shellH:514, plopStep:516, shoot:517, useLaser:519, updLZ:520, bossRam:521, bossHit:522, laser:525, lzInit:531, prep:538, lzOk:548, lzDraw:549, bvInit:560, bvDraw:564, beam:565, boom:575, txt:576
