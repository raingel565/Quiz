# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2253, 2254, 2255, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268, 2269, 2270, 2271, 2272, 2273, 2321, 2324, 6186, 6900 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2198:`</style>` · 2201:`<script src="assets/ships.js?v` · 2202:`<script src="assets/cine.js?v=` · 2203:`<script src="assets/duel-scene` · 2204:`<script src="assets/deck/sea.j` · 2205:`<script>` · 9460:`</script>`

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
isQ:2216, oppImg:2242, dk3dCv:2246, dkShipArt:2247, av:2274, activeC:2314, islOf:2323, SW_ON:2344, swOn:2345, swSeas:2346, swDraw:2347, swInit:2354, swCur:2355, swOfP:2356, apModOf:2357, swShow:2358, seedv:2383, rnd:2384, d:2385, shuffle:2386, card:2388, link:2391, rebuildAdj:2392, mulb:2404, segX:2405, segDist:2406, genWorld:2408, setWorld:2482, worldFor:2486, worldDist:2487, baseGraph:2495, seaOf:2496, P:2499, SFX:2526, coinSnd:2649, coinWatch:2650, fxSnd:2651, logSnd:2652, logGroups:2680, logOpen:2687, toastTick:2700, toastClose:2708, toastSync:2709, toastPush:2710, logBanner:2746, logTn:2748, log:2749, lgViewer:2751, lgv:2752, logP:2753, pname:2754, typeOf:2755, isCombat:2756, baseStat:2759, shipBaseAp:2761, shipAb:2762, stats:2763, newGame:2765, pay:2838, recycleAtk:2839, drawDeck:2840, drawFor:2847, cfull:2858, cname:2866, cdesc:2874, ask:2875, optsOf:2882, deadAt:2883, iceOn:2884, iceEdge:2885, walled:2886, nbrsOf:2887, revealed:2895, drawToken:2896, guardPick:2910, guardPlace:2919, guardPut:2920, GINT:2926, guardSpawn:2927, visionCan:2937, visionRound:2938, visionWhere:2939, visionUse:2940, visionShow:2947, visionSpawn:2953, guardOpen:2961, guardDueNow:2962, guardNext:2965, guardMove:2970, ponRestore:2980, guardRelocate:2984, nodeNum:3000, locName:3001, flagCount:3002, playersAt:3003, gA:3009, gLimit:3010, guardFree:3012, guardOk:3013, mgMount:3016, mgFinish:3028, mgDraw:3035, keyVid:3079, guardTake:3098, guardP:3114, dispWin:3118, dispLost:3119, simDispute:3120, guardTrial:3135, gtOpen:3150, guardMind:3159, qlAvail:3167, qlStart:3168, qlGo:3172, qlWin:3177, kidDuel:3181, arrive:3193, tokenFx:3214, resolveFog:3230, hasTre:3237, jailEntry:3238, discardCard:3253, discardTre:3258, discardTre2:3268, TKN:3270, incomeRoll:3274, beginTurn:3299, galRoll:3331, eggOk:3333, penRoll:3334, dolRoll:3336, catRoll:3338, startTurnMain:3339, CC_OFF:3343, ccHuman:3345, ccOn:3346, ccSnap:3347, ccLoad:3348, ccSwitch:3349, ccNext:3354, ccRoundStart:3364, ccIdle:3368, ccPump:3369, ccYield:3375, SIM_T:3381, simPaused:3383, simLeft:3384, simFmt:3385, simKey:3386, simPill:3387, simTick:3388, tlLoad:3404, tlRec:3405, tlRow:3410, endTurn:3415, ridersAll:3439, RD:3440, adm:3441, plocOf:3443, akPath:3444, hardJail:3450, akainuDuels:3457, riderSeas:3468, lavaRain:3469, kizaruBlind:3505, fujiMarks:3524, admRetreat:3540, admDefeat:3545, akainuPhase:3561, akainuPhaseOne:3583, spawnMonster:3624, monsterReward:3632, startMonsterFight:3642, outG:3664, outAt:3665, outOf:3666, ponStored:3667, ponN:3668, outDrop:3669, outStorm:3670, outGate:3704, endRound:3714, shipRange:3763, mvOk:3764, mvPay:3765, isDock:3767, bdgK:3768, shipOf:3769, shipSteps:3770, shipName:3771, shipSync:3772, PREVSHIP:3774, shipNew:3775, fleetOf:3776, shipOwned:3777, shipCount:3779, shipTaken:3780, shipShop:3781, giveLaser:3782, shipInfo:3783, shipLine0:3787, dockOpen:3788, dockBuy:3799, dockSwap:3807, dockUp:3815, ndKey:3829, ndWhy:3831, ndCan:3843, navalChallenge:3844, navalFightBot:3855, navalFight:3863, navalDone:3870, finShip:3887, imuFight:3903, teamSide:3919, teamApply:3924, teamPreps:3929, imuCoop:3930, imuTeam:3931, tkOk:3954, passItems:3955, passMenu:3961, passCards:3972, busterFights:3982, swReveal:3989, swForecast:4027, busterFight:4035, shipMount:4053, ndStart:4073, ndStop:4094, moveZunToSea:4109, setZun:4114, lenKeys:4128, lenOf:4129, vtOf:4130, lenCfg:4131, modeOf:4133, ownersKey:4135, searchStep:4136, doSearchEasy:4155, doSearchRoll:4171, doSearchRoll1:4177, rogerGold:4201, checkLaftelArrival:4208, coopLose:4214, win:4215, giveTask:4217, taskDone:4222, checkTasks:4237, giveCards:4249, statRoom:4253, mileGive:4254, mileStep:4258, treLeft:4262, giveRearm:4263, applyOpt:4268, taskReward:4275, evT:4280, evSlot:4281, cancelTask:4282, taskEvent:4286, marchCheck:4301, completeTask:4305, prepKey:4316, validPrep:4317, randomPrep:4327, sideFromPrep:4337, runDuel:4344, applyDuelCards:4402, duelChoice:4416, manualOk:4422, duelProbe:4423, duelDry:4424, mdClose:4425, mdKey:4427, manualDuel:4428, reqPrep:4526, startPvp:4529, afterPvp:4556, smokerArrest:4603, vaultCount:4614, smokerDeliver:4615, gadmFight:4623, huntPrice:4646, huntV:4650, huntIntro:4651, huntOf:4661, huntLoc:4662, huntPath:4663, huntPhase:4668, huntFight:4692, huntResolve:4701, pactOn:4718, dealText:4719, dealOk:4723, dealAsk:4725, bDeal:4736, dealSend:4744, dealCan:4745, dealOpen:4751, retreat:4768, riderTeamFight:4788, startNpcFight:4803, uniqueFight:4866, kingWill:4882, useTre:4891, bfsNear:4950, ownFlagNum:4955, actions:4957, act:5168, after:5175, $:5186, esc:5187, dmore:5189, duelSpect:5192, viewerNeeded:5198, ponFaceUrl:5210, ponDie:5224, fxRoll:5228, fxNavH:5230, fxMine:5239, incLock:5241, fxGate:5242, quickOn:5248, wxShort:5250, fxEvent:5251, fxGuard:5252, fxAkainu:5253, fxAbyssFound:5254, SPLV:5255, abfFx:5256, AKVID:5272, akFx:5273, KWVID:5295, kwFx:5296, wxSrc:5340, WX3ON_:5343, wx3Can:5344, wx3Ship:5345, wx3Amb:5348, wx3Geo:5349, wx3Was:5350, wx3Go:5351, aquaFx:5353, aquaFx0:5356, admUnlock:5384, admMusicStart:5392, admMusicStop:5403, akTheme:5409, akScene:5431, ponFx:5455, ponGotFx:5468, grFx:5469, eventFx:5488, gojoSnd:5506, fxCard:5509, cardInfo:5511, cardFace:5518, cardFx:5531, fxBd:5561, fxAnchor:5567, botActing:5585, botSkipGo:5586, botSkipSync:5594, padSkip:5601, flushFx:5610, diceFx:5628, splitDice:5667

### сколько человек сейчас в игре (Firebase presence) (с 5670)
DEVT:5673, ccGuess:5676, ccGet:5681, modelGet:5693, devInfo:5719, presBadge:5723, presPaint:5724, presSet:5725, presInit:5731, render:5748, render0:5754, lenUi:5805, goalHtml:5807, advHtml:5819, nowHtml:5836, turnPill:5867, isMob:5876, mobHead:5877, topHtml:5888, actLbl:5911, sideHtml:5912, abilHtml:5953, handHtml:5959, curtainHtml:5987, winHtml:5991, pendingHtml:5996, prepHtml:6013

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 6040)
dsMode:6041, dsWanted:6043, dzSig:6044, dzRoll:6045, dsCompactHtml:6064, dzNext:6092, dzAuto:6103, dzMode:6110, dsMount:6119, mav:6133, resultHtml:6134, rulesSecs:6188, rulesRender:6192, rulesOpen:6200, rulesClose:6206, helpHtml:6221, musShort:6241, musLabel:6242, musicWant:6245, musicSync:6246, isStandalone:6272, verStamp:6274, refreshRow:6275, gameRefresh:6280, installRow:6308, setSave:6319, applyTheme:6320, fwBind:6325, ecoOn:6349, ecoApply:6350, achLoad:6364, ST0:6365, achCheck:6366, statLine:6377, statsHtml:6392, replayHtml:6400, setHtml:6415

### Зал славы (Firebase hall/) (с 6435)
hallSave:6436

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6443)
logLocalGet:6445, logLocalPut:6446, devInfo:6447, logRec:6457, logSave:6465, logCsv:6471, logGate:6478, logLoad:6488, hallHtml:6509, hallLoad:6510, sha256hex:6527, admClose:6542, admOpen:6543, galInfo:6586, galPhotos:6588, galHtml:6589, galOpen:6598, galClose:6611, galStep:6612, qoOpen:6623, qoClose:6628

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6629)
raceSeed:6630, raceBest:6631, swimBest:6632

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6633)
lsg:6636, msSeg:6637, msetupHtml:6638, msHtml:6644, msBind:6652, miniHtml:6658, miniBind:6669, swimTop:6670, raceTop:6678, raceOpen:6687, raceClose:6693

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6694)
rlName:6696, rlCode:6697, rlRef:6698, rlRender:6699, rlErr:6700, rlInit:6701, rlPlayers:6708, liveHtml:6709, liveBind:6731, rlCreate:6746, rlJoin:6756, rlEnter:6770, rlStart:6786, rlOpenGame:6793, rlSend:6811, rlLeave:6816, duelStats:6825, duelWins:6826, miniShip:6829, shipLine:6830, shipPickHtml:6831, shipPickBind:6833, duelHtml:6834, duelBind:6839, duelOpen:6840, duelDone:6846, mduelStats:6853, mduelWins:6854, mduelHtml:6856, mduelBind:6862, mduelPlay:6863, swimSave:6875, raceSave:6882, newsSeen:6902, newsPopSeen:6903, newsMark:6904, newsItem:6905, newsBannerHtml:6906, newsBannerInit:6910, newsHtml:6913, newsPopHtml:6914, notifyTurn:6945, hintHtml:6958, hintMark:6972, endAsk:6977, endAskClose:6984, bind:6985, nodePos:7047, mapBase:7052, mapVert:7063, vertify:7064, smokerSees:7079, tvWide:7087, tvInvOpen:7088, tvInvClose:7097, dkBgSrc:7114, FORT:7115, asp3On:7125, dkOn:7126, dkFocus:7127, dkSea:7133, dkBig:7134, dkImg:7135, dkArt:7137, dkWeather:7149, dkNeigh:7150, dkLabel:7151, dkAv:7157, dkWait:7159, dkOv:7160, dkShake:7162, dkFlash:7163, dkBanner:7164, dkSpot:7166, dkPlay:7229, dkEvents:7240, aspRoar:7259, dkRender:7265, dkHintOk:7437, dkHintHide:7438, dkPreload:7440, dkWv:7445, dkFx:7463, dkZoomTo:7482, dkZoomApply:7487, dkSailLaftel:7507, deckLoader:7545, SLN:7560, dkSailPath:7561, dkSailGo:7569, dkSail:7577, dkReveal:7613, navBfs:7622, navFor:7625, NAV2:7632, navW:7633, navNb:7635, navThreat:7640, navRoutes:7653, navPlan:7673, navPlan0:7679, navDanger:7690, navRisk:7696, navName:7697, navQuick:7698, navOpen:7718, mapCourse:7752, navClose:7766, renderMap:7776, worldPreviewHtml:7869, seaInfo:7890, pickSteps:7891, autoSea:7895, seaTaken:7896, seaPick:7903, pickBar:7907, pickNudge:7911, heroHtml:7916, gdFind:7920, gdSteps:7921, gdClose:7945, gdDraw:7946, startGuide:7971, gdAsk:7977, secHash:8008, secretOk:8009, secretAsk:8010, charBtn:8017, chBtn:8020, chSnap:8024, chFlip:8025, chSndReset:8036, chVid:8037, chInfo:8072, modalKey:8074, setModalKeep:8075, renderSetup:8076, safeId:8181, genCode:8182, hashState:8183, encMove:8188, decMove:8189, doMove:8190, botTurnLock:8201, submit:8206, pushMove:8215, onMoves:8224, drain:8228, netRebuild:8249, startOnline:8259, streamTop:8270, streamSide:8278, tvScene:8285, tvDecks:8308, renderStream:8327, netWatch:8348, streamLeave:8367, netErr:8372, loadScript:8377, fbLoad:8378, fbDb:8383, localUid:8396, netInit:8397, netJoin:8408, reactShow:8438, reactSend:8443, reactSub:8449, setSeat:8468, netRollOrder:8472, netStart:8478, netLeave:8486, netBanner:8492, renderLobby:8497, bNeed:8581, bPirateNames:8582, bWithRng:8583, bOppSide:8584, bSimWin:8597, bCardCost:8608, bPasCost:8609, bPrep:8610, bPrepCtx:8655, bPrepFor:8681, bNb:8686, bMap:8691, bStepToward:8712, bTypeNodes:8719, bUnknown:8720, bHolders:8721, bAvgWin:8723, bPvpWin:8729, bL:8736, bGuardReady:8737, bFreePons:8741, bFlagSpot:8743, bAllFreePons:8749, bGoal:8751, bVal:8806, bPend:8811, bFromNode:8886, bTurnSimple:8894, bTurn:8921, bGal:9058, botMove:9064, botSchedule:9078

### V143: обучающая партия — с нуля до победы за пару ходов (с 9102)
tutIntro:9108, startTutorial:9116, tutSetup:9125, tutGuard:9134, tutTarget:9143, tutRestrict:9172, tutCoach:9177, tutFinale:9203, tutOffer:9211

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 9220)
backStep:9221, saveWrite:9388, saveClear:9389, saveBegin:9390, saveMove:9391, resumeInfo:9393, resumeCardHtml:9399, resumeLocal:9406, resumeNet:9407, exitGame:9408, saveRestore:9419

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
