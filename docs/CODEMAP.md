# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2230, 2231, 2232, 2233, 2234, 2235, 2236, 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246, 2247, 2248, 2249, 2250, 2298, 2301, 6093, 6805 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2177:`</style>` · 2180:`<script src="assets/ships.js?v` · 2181:`<script src="assets/duel-scene` · 2182:`<script src="assets/deck/sea.j` · 2183:`<script>` · 9223:`</script>`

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

### режим трансляции (ТВ): карта и журнал (с 1013)

### дуэль: аккуратная вёрстка (N28) (с 1095)

### галерея временно скрыта (13.12). Вернуть: ?gal=1 или localStorage.gal=1 (с 1127)

### дуэль: компактный вид (N353, 12.12). Откат: ?dsold=1 или localStorage.dsold=1 (с 1129)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1790)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1917)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1976)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2070)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2114)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2162)
isQ:2194, oppImg:2220, dk3dCv:2223, dkShipArt:2224, av:2251, activeC:2291, islOf:2300, SW_ON:2321, swOn:2322, swSeas:2323, swDraw:2324, swInit:2331, swCur:2332, swOfP:2333, apModOf:2334, swShow:2335, seedv:2360, rnd:2361, d:2362, shuffle:2363, card:2365, link:2368, rebuildAdj:2369, mulb:2381, segX:2382, segDist:2383, genWorld:2385, setWorld:2459, worldFor:2463, worldDist:2464, baseGraph:2472, seaOf:2473, P:2476, SFX:2503, coinSnd:2626, coinWatch:2627, fxSnd:2628, logSnd:2629, logGroups:2657, logOpen:2664, toastTick:2677, toastClose:2685, toastSync:2686, toastPush:2687, logBanner:2723, logTn:2725, log:2726, lgViewer:2728, lgv:2729, logP:2730, pname:2731, typeOf:2732, isCombat:2733, baseStat:2736, shipBaseAp:2738, shipAb:2739, stats:2740, newGame:2742, pay:2811, recycleAtk:2812, drawDeck:2813, drawFor:2820, cfull:2831, cname:2839, cdesc:2847, ask:2848, optsOf:2855, deadAt:2856, iceOn:2857, iceEdge:2858, walled:2859, nbrsOf:2860, revealed:2868, drawToken:2869, guardPlace:2883, GINT:2897, guardSpawn:2898, guardOpen:2904, guardDueNow:2905, guardNext:2908, guardMove:2913, ponRestore:2923, guardRelocate:2927, nodeNum:2943, locName:2944, flagCount:2945, playersAt:2946, gA:2952, gLimit:2953, guardFree:2955, guardOk:2956, mgMount:2959, mgFinish:2971, mgDraw:2978, keyVid:3022, guardTake:3041, guardP:3057, dispWin:3061, dispLost:3062, simDispute:3063, guardTrial:3078, gtOpen:3091, guardMind:3100, qlAvail:3108, qlStart:3109, qlGo:3113, qlWin:3118, kidDuel:3122, arrive:3134, tokenFx:3155, resolveFog:3171, hasTre:3178, jailEntry:3179, discardCard:3194, discardTre:3199, discardTre2:3209, TKN:3211, incomeRoll:3215, beginTurn:3238, galRoll:3270, eggOk:3272, penRoll:3273, dolRoll:3275, catRoll:3277, startTurnMain:3278, CC_OFF:3282, ccHuman:3284, ccOn:3285, ccSnap:3286, ccLoad:3287, ccSwitch:3288, ccNext:3293, ccRoundStart:3303, ccIdle:3307, ccPump:3308, ccYield:3314, SIM_T:3320, simPaused:3322, simLeft:3323, simFmt:3324, simKey:3325, simPill:3326, simTick:3327, tlLoad:3343, tlRec:3344, tlRow:3349, endTurn:3354, ridersAll:3378, RD:3379, adm:3380, plocOf:3382, akPath:3383, hardJail:3389, akainuDuels:3396, riderSeas:3407, lavaRain:3408, kizaruBlind:3444, fujiMarks:3463, admRetreat:3479, admDefeat:3484, akainuPhase:3500, akainuPhaseOne:3522, spawnMonster:3563, monsterReward:3571, startMonsterFight:3581, outAt:3603, outOf:3604, ponStored:3605, ponN:3606, outDrop:3607, outStorm:3608, outGate:3642, endRound:3652, shipRange:3701, mvOk:3702, mvPay:3703, isDock:3705, bdgK:3706, shipOf:3707, shipSteps:3708, shipName:3709, shipSync:3710, PREVSHIP:3712, shipNew:3713, fleetOf:3714, shipOwned:3715, shipCount:3717, shipTaken:3718, shipShop:3719, giveLaser:3720, shipInfo:3721, shipLine0:3725, dockOpen:3726, dockBuy:3737, dockSwap:3745, dockUp:3753, ndKey:3767, ndWhy:3769, ndCan:3781, navalChallenge:3782, navalFightBot:3793, navalFight:3801, navalDone:3808, finShip:3825, imuFight:3841, teamSide:3857, teamApply:3862, teamPreps:3867, imuCoop:3868, imuTeam:3869, tkOk:3892, passItems:3893, passMenu:3899, passCards:3910, busterFights:3920, swReveal:3927, swForecast:3965, busterFight:3973, shipMount:3991, ndStart:4011, ndStop:4032, moveZunToSea:4047, setZun:4052, modeOf:4063, ownersKey:4065, searchStep:4066, doSearchEasy:4084, doSearchRoll:4100, doSearchRoll1:4106, rogerGold:4130, checkLaftelArrival:4137, coopLose:4143, win:4144, giveTask:4146, taskDone:4151, checkTasks:4166, giveCards:4178, statRoom:4182, mileGive:4183, mileStep:4187, treLeft:4191, giveRearm:4192, applyOpt:4197, taskReward:4204, evT:4209, evSlot:4210, cancelTask:4211, taskEvent:4215, marchCheck:4230, completeTask:4234, prepKey:4245, validPrep:4246, randomPrep:4256, sideFromPrep:4266, runDuel:4273, applyDuelCards:4331, duelChoice:4345, manualOk:4351, duelProbe:4352, duelDry:4353, mdClose:4354, mdKey:4356, manualDuel:4357, reqPrep:4455, startPvp:4458, afterPvp:4485, smokerArrest:4532, vaultCount:4543, smokerDeliver:4544, gadmFight:4552, huntPrice:4575, huntV:4579, huntIntro:4580, huntOf:4590, huntLoc:4591, huntPath:4592, huntPhase:4597, huntFight:4621, huntResolve:4630, pactOn:4647, dealText:4648, dealOk:4652, dealAsk:4654, bDeal:4665, dealSend:4673, dealCan:4674, dealOpen:4680, retreat:4697, riderTeamFight:4717, startNpcFight:4732, uniqueFight:4795, kingWill:4811, useTre:4820, bfsNear:4879, ownFlagNum:4884, actions:4886, act:5096, after:5103, $:5114, esc:5115, dmore:5117, duelSpect:5120, viewerNeeded:5126, ponFaceUrl:5138, ponDie:5152, fxRoll:5156, fxNavH:5158, fxMine:5167, incLock:5169, fxGate:5170, fxEvent:5176, fxGuard:5177, fxAkainu:5178, fxAbyssFound:5179, SPLV:5180, abfFx:5181, AKVID:5197, akFx:5198, KWVID:5220, kwFx:5221, wxSrc:5265, aquaFx:5267, admUnlock:5293, admMusicStart:5301, admMusicStop:5312, akTheme:5318, akScene:5340, ponFx:5364, ponGotFx:5377, grFx:5378, eventFx:5397, gojoSnd:5415, fxCard:5418, cardInfo:5420, cardFace:5427, cardFx:5440, fxBd:5470, fxAnchor:5476, botActing:5494, botSkipGo:5495, botSkipSync:5503, padSkip:5510, flushFx:5519, diceFx:5537, splitDice:5576

### сколько человек сейчас в игре (Firebase presence) (с 5579)
DEVT:5582, ccGuess:5585, ccGet:5590, modelGet:5602, devInfo:5628, presBadge:5632, presPaint:5633, presSet:5634, presInit:5640, render:5657, render0:5663, goalHtml:5714, advHtml:5726, nowHtml:5743, turnPill:5774, isMob:5783, mobHead:5784, topHtml:5795, actLbl:5818, sideHtml:5819, abilHtml:5860, handHtml:5866, curtainHtml:5894, winHtml:5898, pendingHtml:5903, prepHtml:5920

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5947)
dsMode:5948, dsWanted:5950, dzSig:5951, dzRoll:5952, dsCompactHtml:5971, dzNext:5999, dzAuto:6010, dzMode:6017, dsMount:6026, mav:6040, resultHtml:6041, rulesSecs:6095, rulesRender:6099, rulesOpen:6107, rulesClose:6113, helpHtml:6128, musShort:6148, musLabel:6149, musicWant:6152, musicSync:6153, isStandalone:6179, verStamp:6181, refreshRow:6182, gameRefresh:6187, installRow:6215, setSave:6226, applyTheme:6227, fwBind:6232, ecoOn:6256, ecoApply:6257, achLoad:6271, ST0:6272, achCheck:6273, statLine:6284, statsHtml:6299, replayHtml:6307, setHtml:6322

### Зал славы (Firebase hall/) (с 6340)
hallSave:6341

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6348)
logLocalGet:6350, logLocalPut:6351, devInfo:6352, logRec:6362, logSave:6370, logCsv:6376, logGate:6383, logLoad:6393, hallHtml:6414, hallLoad:6415, sha256hex:6432, admClose:6447, admOpen:6448, galInfo:6491, galPhotos:6493, galHtml:6494, galOpen:6503, galClose:6516, galStep:6517, qoOpen:6528, qoClose:6533

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6534)
raceSeed:6535, raceBest:6536, swimBest:6537

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6538)
lsg:6541, msSeg:6542, msetupHtml:6543, msHtml:6549, msBind:6557, miniHtml:6563, miniBind:6574, swimTop:6575, raceTop:6583, raceOpen:6592, raceClose:6598

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6599)
rlName:6601, rlCode:6602, rlRef:6603, rlRender:6604, rlErr:6605, rlInit:6606, rlPlayers:6613, liveHtml:6614, liveBind:6636, rlCreate:6651, rlJoin:6661, rlEnter:6675, rlStart:6691, rlOpenGame:6698, rlSend:6716, rlLeave:6721, duelStats:6730, duelWins:6731, miniShip:6734, shipLine:6735, shipPickHtml:6736, shipPickBind:6738, duelHtml:6739, duelBind:6744, duelOpen:6745, duelDone:6751, mduelStats:6758, mduelWins:6759, mduelHtml:6761, mduelBind:6767, mduelPlay:6768, swimSave:6780, raceSave:6787, newsSeen:6807, newsPopSeen:6808, newsMark:6809, newsItem:6810, newsBannerHtml:6811, newsBannerInit:6815, newsHtml:6818, newsPopHtml:6819, notifyTurn:6848, hintHtml:6861, hintMark:6875, endAsk:6880, endAskClose:6887, bind:6888, nodePos:6950, mapBase:6955, mapVert:6966, vertify:6967, smokerSees:6982, tvWide:6990, tvInvOpen:6991, tvInvClose:7000, dkBgSrc:7017, asp3On:7025, dkOn:7026, dkFocus:7027, dkSea:7033, dkImg:7034, dkArt:7036, dkWeather:7047, dkNeigh:7048, dkLabel:7049, dkAv:7055, dkWait:7057, dkOv:7058, dkShake:7060, dkFlash:7061, dkBanner:7062, dkSpot:7064, dkPlay:7127, dkEvents:7137, aspRoar:7156, dkRender:7162, dkHintOk:7317, dkHintHide:7318, dkPreload:7320, dkWv:7325, dkFx:7340, dkZoomTo:7359, dkZoomApply:7364, dkSailLaftel:7384, deckLoader:7422, dkSail:7435, dkReveal:7470, navBfs:7479, navFor:7481, navPlan:7487, navDanger:7498, navRisk:7504, navName:7505, navQuick:7506, navOpen:7526, mapCourse:7557, navClose:7571, renderMap:7581, worldPreviewHtml:7674, seaInfo:7695, pickSteps:7696, autoSea:7700, seaTaken:7701, seaPick:7708, pickBar:7712, pickNudge:7716, heroHtml:7721, gdFind:7725, gdSteps:7726, gdClose:7750, gdDraw:7751, startGuide:7776, gdAsk:7782, secHash:7813, secretOk:7814, secretAsk:7815, charBtn:7822, chBtn:7825, chSnap:7829, chFlip:7830, chSndReset:7841, chVid:7842, chInfo:7877, modalKey:7879, setModalKeep:7880, renderSetup:7881, safeId:7984, genCode:7985, hashState:7986, encMove:7991, decMove:7992, doMove:7993, botTurnLock:8004, submit:8009, pushMove:8018, onMoves:8027, drain:8031, netRebuild:8052, startOnline:8062, streamTop:8073, streamSide:8081, tvScene:8088, tvDecks:8111, renderStream:8130, netWatch:8151, streamLeave:8170, netErr:8175, loadScript:8180, fbLoad:8181, fbDb:8186, localUid:8199, netInit:8200, netJoin:8211, reactShow:8241, reactSend:8246, reactSub:8252, setSeat:8271, netRollOrder:8275, netStart:8281, netLeave:8289, netBanner:8295, renderLobby:8300, bNeed:8382, bPirateNames:8383, bWithRng:8384, bOppSide:8385, bSimWin:8398, bCardCost:8409, bPasCost:8410, bPrep:8411, bPrepCtx:8456, bPrepFor:8482, bNb:8487, bMap:8492, bStepToward:8513, bTypeNodes:8520, bUnknown:8521, bHolders:8522, bAvgWin:8524, bPvpWin:8530, bL:8537, bGuardReady:8538, bFreePons:8542, bFlagSpot:8544, bAllFreePons:8550, bGoal:8552, bVal:8606, bPend:8611, bFromNode:8686, bTurnSimple:8694, bTurn:8721, bGal:8857, botMove:8863, botSchedule:8877

### V143: обучающая партия — с нуля до победы за пару ходов (с 8900)
tutIntro:8906, startTutorial:8914, tutTarget:8929, tutRestrict:8941, tutCoach:8946, tutFinale:8966, tutOffer:8974

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8983)
backStep:8984, saveWrite:9151, saveClear:9152, saveBegin:9153, saveMove:9154, resumeInfo:9156, resumeCardHtml:9162, resumeLocal:9169, resumeNet:9170, exitGame:9171, saveRestore:9182

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (136 стр.) U:8, setU:9, mk:89, take:90, build:93, arrange:122, start:130
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (109 стр.) init:35, load:45, points:61, frame:65, dkPhys:79, draw:86, loop:101
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/netcheck.html` (45 стр.) one:18, gl:27, eco:33
- `assets/pad.js` (292 стр.) scrollAnc:20, vis:29, cands:46, ocBuild:52, ocTick:62, ocOff:69, islandImg:70, zoneOf:79, zOn:80, zIn:81, zFirst:82, zEnter:83, zHint:84, zCycle:85, show:87, move:99, sig:150, find:156, ok:162, skip:176, back:182, kbOk:220, labels:221, gameFrame:226, toGame:228, padGame:229, poll:241, pr:248, edge:259, relax:283, padToast:286
- `assets/padnav.js` (34 стр.) vis:8, btns:9, mark:11, exitGame:14
- `assets/party.html` (236 стр.) shipIdx:55, drawShips:57, shipMove:64, shipOk:68, showShips:73, drawSlots:76, rmSlot:82, addSlot:84, wxKey:94, wxDraw:95, wxSet:96, startMatch:98, send:116, finish:131, homeUrl:147, pmSel:150, pmShow:151, pmDo:152, pmPoll:156, poll:190, pr:195, edge:196
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (613 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:207, fxm:208, seaUp:209, lowfx:210, say:212, later:213, setHp:214, dots:215, drawSel:216, layout:228, applyAll:229, dmgOf:236, fl:238, fx:240, dbSvg:246, poly:247, dbInit:257, dbPlace:261, dbLayout:264, dbBreak:266, dbBeam:271, beam:272, mz:278, shake:279, hitFlash:280, flick:281, anim:282, hb:285, tick:286, aim:297, fire:299, defend:307, showEnd:312
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (62 стр.) css:7, close:16, open:18
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (81 стр.) esc:28, put:29, type:33, back:34, close:35, rows:43, onKey:50, open:57
- `assets/race/index.html` (959 стр.) sh:307, sh:343, rng:369, mkObs:376, mineBoom:384, end:391, fb:392, addO:400, genTo:401, genTrack:432, mkShip:435, liveShips:437, liveNet:446, liveRecv:451, liveSend:459, pk:460, liveFx:463, liveShip:464, liveBoard:465, liveBegin:472, reset:475, proj:492, sy:493, lvlTxt:496, toggleLvl:497, dlTxt:500, toggleDl:501, kap:502, crvUpd:503, crvOff:504, sx:505, sc:506, wheelPt:509, wend:513, SSM:520, TURNK:521, dirNow:522, mkEl:523, fire:524, pkCtx:527, pkTone:528, pkNoise:530, pick:533, shoot:545, useLaser:547, updLZ:548, bossHit:549, laser:552, lzInit:559, prep:566
- `assets/race/endless.html` (885 стр.) sh:307, sh:343, rng:367, mkObs:374, mineBoom:382, end:389, fb:390, addO:398, genTo:399, genTrack:430, mkShip:433, reset:434, proj:449, sy:450, lvlTxt:453, toggleLvl:454, kap:455, crvUpd:456, crvOff:457, sx:458, sc:459, wheelPt:462, wend:466, SSM:473, TURNK:474, dirNow:475, mkEl:476, fire:477, pkCtx:481, pkTone:482, pkNoise:484, pick:487, shoot:499, useLaser:501, updLZ:502, bossRam:503, bossHit:504, laser:507, lzInit:513, prep:520, lzOk:530, lzDraw:531, bvInit:542, bvDraw:546, beam:547, boom:556, txt:557, say:558, hurt:559, step:564
