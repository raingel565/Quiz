# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2259, 2262, 6042, 6754 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9152:`</script>`

## Разделы и функции верхнего уровня (имя:строка)

### (начало) (с 1)

### Soft dark theme: выпуклые панели, градиенты, мягкие тени (с 248)

### блоки и микроблоки (с 308)

### V67: заставка при входе (с 397)

### V44: графит + золото, интерфейс в стиле gaming-app (с 771)

### V45: окно дуэли — ровная сетка (с 864)

### V46: выбор персонажа и моря — шаги (с 880)

### V47: счётчик «в игре сейчас» (с 901)

### V48: зал славы (с 909)

### V49: Кинг — огненная стена (с 922)

### V51: босс Адская гончая (с 927)

### стартовый экран (лобби) (с 932)

### режим трансляции (ТВ): карта и журнал (с 1006)

### дуэль: аккуратная вёрстка (N28) (с 1088)

### галерея временно скрыта (13.12). Вернуть: ?gal=1 или localStorage.gal=1 (с 1120)

### дуэль: компактный вид (N353, 12.12). Откат: ?dsold=1 или localStorage.dsold=1 (с 1122)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1751)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1878)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1937)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2031)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2075)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2123)
isQ:2155, oppImg:2181, dk3dCv:2184, dkShipArt:2185, av:2212, activeC:2252, islOf:2261, SW_ON:2282, swOn:2283, swSeas:2284, swDraw:2285, swInit:2292, swCur:2293, swOfP:2294, apModOf:2295, swShow:2296, seedv:2321, rnd:2322, d:2323, shuffle:2324, card:2326, link:2329, rebuildAdj:2330, mulb:2342, segX:2343, segDist:2344, genWorld:2346, setWorld:2420, worldFor:2424, worldDist:2425, baseGraph:2433, seaOf:2434, P:2437, SFX:2464, coinSnd:2587, coinWatch:2588, fxSnd:2589, logSnd:2590, logGroups:2618, logOpen:2625, toastTick:2638, toastClose:2646, toastSync:2647, toastPush:2648, logBanner:2684, logTn:2686, log:2687, lgViewer:2689, lgv:2690, logP:2691, pname:2692, typeOf:2693, isCombat:2694, baseStat:2697, shipBaseAp:2699, shipAb:2700, stats:2701, newGame:2703, pay:2772, recycleAtk:2773, drawDeck:2774, drawFor:2781, cfull:2792, cname:2800, cdesc:2808, ask:2809, optsOf:2816, deadAt:2817, iceOn:2818, iceEdge:2819, walled:2820, nbrsOf:2821, revealed:2829, drawToken:2830, guardPlace:2844, GINT:2858, guardSpawn:2859, guardOpen:2865, guardDueNow:2866, guardNext:2869, guardMove:2874, ponRestore:2884, guardRelocate:2888, nodeNum:2904, locName:2905, flagCount:2906, playersAt:2907, gA:2913, gLimit:2914, guardFree:2916, guardOk:2917, mgMount:2920, mgFinish:2932, mgDraw:2939, keyVid:2983, guardTake:3002, guardP:3016, dispWin:3020, dispLost:3021, simDispute:3022, guardTrial:3037, gtOpen:3050, guardMind:3059, qlAvail:3067, qlStart:3068, qlGo:3072, qlWin:3077, kidDuel:3081, arrive:3093, tokenFx:3114, resolveFog:3130, hasTre:3137, jailEntry:3138, discardCard:3153, discardTre:3158, discardTre2:3168, TKN:3170, incomeRoll:3174, beginTurn:3197, galRoll:3229, eggOk:3231, penRoll:3232, dolRoll:3234, catRoll:3236, startTurnMain:3237, CC_OFF:3241, ccHuman:3243, ccOn:3244, ccSnap:3245, ccLoad:3246, ccSwitch:3247, ccNext:3252, ccRoundStart:3262, ccIdle:3266, ccPump:3267, ccYield:3273, SIM_T:3279, simPaused:3281, simLeft:3282, simFmt:3283, simKey:3284, simPill:3285, simTick:3286, tlLoad:3302, tlRec:3303, tlRow:3308, endTurn:3313, ridersAll:3337, RD:3338, adm:3339, plocOf:3341, akPath:3342, hardJail:3348, akainuDuels:3355, riderSeas:3366, lavaRain:3367, kizaruBlind:3403, fujiMarks:3422, admRetreat:3438, admDefeat:3443, akainuPhase:3459, akainuPhaseOne:3481, spawnMonster:3522, monsterReward:3530, startMonsterFight:3540, outAt:3562, outOf:3563, ponStored:3564, ponN:3565, outDrop:3566, outStorm:3567, outGate:3601, endRound:3611, shipRange:3660, mvOk:3661, mvPay:3662, isDock:3664, bdgK:3665, shipOf:3666, shipSteps:3667, shipName:3668, shipSync:3669, shipNew:3670, fleetOf:3671, shipOwned:3672, shipCount:3674, shipTaken:3675, shipShop:3676, giveLaser:3677, shipInfo:3678, shipLine0:3682, dockOpen:3683, dockBuy:3694, dockSwap:3702, dockUp:3710, ndKey:3724, ndWhy:3726, ndCan:3738, navalChallenge:3739, navalFightBot:3750, navalFight:3758, navalDone:3765, finShip:3782, imuFight:3798, teamSide:3814, teamApply:3819, teamPreps:3824, imuCoop:3825, imuTeam:3826, tkOk:3849, passItems:3850, passMenu:3856, passCards:3867, busterFights:3877, swReveal:3884, swForecast:3922, busterFight:3930, shipMount:3948, ndStart:3968, ndStop:3989, moveZunToSea:4004, setZun:4009, modeOf:4020, ownersKey:4022, searchStep:4023, doSearchEasy:4041, doSearchRoll:4057, rogerGold:4082, checkLaftelArrival:4089, coopLose:4095, win:4096, giveTask:4098, taskDone:4103, checkTasks:4118, giveCards:4130, statRoom:4134, mileGive:4135, mileStep:4139, treLeft:4143, giveRearm:4144, applyOpt:4149, taskReward:4156, evT:4161, evSlot:4162, cancelTask:4163, taskEvent:4167, marchCheck:4182, completeTask:4186, prepKey:4197, validPrep:4198, randomPrep:4208, sideFromPrep:4218, runDuel:4225, applyDuelCards:4283, duelChoice:4297, manualOk:4303, duelProbe:4304, duelDry:4305, mdClose:4306, mdKey:4308, manualDuel:4309, reqPrep:4407, startPvp:4410, afterPvp:4437, smokerArrest:4484, vaultCount:4495, smokerDeliver:4496, gadmFight:4504, huntPrice:4527, huntV:4531, huntIntro:4532, huntOf:4542, huntLoc:4543, huntPath:4544, huntPhase:4549, huntFight:4573, huntResolve:4582, pactOn:4599, dealText:4600, dealOk:4604, dealAsk:4606, bDeal:4617, dealSend:4625, dealCan:4626, dealOpen:4632, retreat:4649, riderTeamFight:4669, startNpcFight:4684, uniqueFight:4747, kingWill:4763, useTre:4772, bfsNear:4831, ownFlagNum:4836, actions:4838, act:5048, after:5055, $:5066, esc:5067, dmore:5069, duelSpect:5072, viewerNeeded:5078, ponFaceUrl:5090, ponDie:5104, fxRoll:5108, fxNavH:5110, fxMine:5119, incLock:5121, fxGate:5122, fxEvent:5128, fxGuard:5129, fxAkainu:5130, fxAbyssFound:5131, SPLV:5132, abfFx:5133, AKVID:5149, akFx:5150, KWVID:5172, kwFx:5173, wxSrc:5217, aquaFx:5219, admUnlock:5245, admMusicStart:5253, admMusicStop:5264, akTheme:5270, akScene:5292, ponFx:5316, ponGotFx:5329, grFx:5330, eventFx:5349, gojoSnd:5367, fxCard:5370, cardInfo:5372, cardFace:5379, cardFx:5392, fxBd:5422, fxAnchor:5428, botActing:5446, botSkipGo:5447, botSkipSync:5455, padSkip:5462, flushFx:5471, diceFx:5489, splitDice:5528

### сколько человек сейчас в игре (Firebase presence) (с 5531)
DEVT:5534, ccGuess:5537, ccGet:5542, modelGet:5554, devInfo:5580, presBadge:5584, presPaint:5585, presSet:5586, presInit:5592, render:5609, render0:5615, goalHtml:5666, advHtml:5678, nowHtml:5695, turnPill:5726, isMob:5735, mobHead:5736, topHtml:5747, actLbl:5770, sideHtml:5771, abilHtml:5811, handHtml:5817, curtainHtml:5843, winHtml:5847, pendingHtml:5852, prepHtml:5869

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5896)
dsMode:5897, dsWanted:5899, dzSig:5900, dzRoll:5901, dsCompactHtml:5920, dzNext:5948, dzAuto:5959, dzMode:5966, dsMount:5975, mav:5989, resultHtml:5990, rulesSecs:6044, rulesRender:6048, rulesOpen:6056, rulesClose:6062, helpHtml:6077, musShort:6097, musLabel:6098, musicWant:6101, musicSync:6102, isStandalone:6128, verStamp:6130, refreshRow:6131, gameRefresh:6136, installRow:6164, setSave:6175, applyTheme:6176, fwBind:6181, ecoOn:6205, ecoApply:6206, achLoad:6220, ST0:6221, achCheck:6222, statLine:6233, statsHtml:6248, replayHtml:6256, setHtml:6271

### Зал славы (Firebase hall/) (с 6289)
hallSave:6290

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6297)
logLocalGet:6299, logLocalPut:6300, devInfo:6301, logRec:6311, logSave:6319, logCsv:6325, logGate:6332, logLoad:6342, hallHtml:6363, hallLoad:6364, sha256hex:6381, admClose:6396, admOpen:6397, galInfo:6440, galPhotos:6442, galHtml:6443, galOpen:6452, galClose:6465, galStep:6466, qoOpen:6477, qoClose:6482

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6483)
raceSeed:6484, raceBest:6485, swimBest:6486

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6487)
lsg:6490, msSeg:6491, msetupHtml:6492, msHtml:6498, msBind:6506, miniHtml:6512, miniBind:6523, swimTop:6524, raceTop:6532, raceOpen:6541, raceClose:6547

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6548)
rlName:6550, rlCode:6551, rlRef:6552, rlRender:6553, rlErr:6554, rlInit:6555, rlPlayers:6562, liveHtml:6563, liveBind:6585, rlCreate:6600, rlJoin:6610, rlEnter:6624, rlStart:6640, rlOpenGame:6647, rlSend:6665, rlLeave:6670, duelStats:6679, duelWins:6680, miniShip:6683, shipLine:6684, shipPickHtml:6685, shipPickBind:6687, duelHtml:6688, duelBind:6693, duelOpen:6694, duelDone:6700, mduelStats:6707, mduelWins:6708, mduelHtml:6710, mduelBind:6716, mduelPlay:6717, swimSave:6729, raceSave:6736, newsSeen:6756, newsPopSeen:6757, newsMark:6758, newsItem:6759, newsBannerHtml:6760, newsBannerInit:6764, newsHtml:6767, newsPopHtml:6768, notifyTurn:6797, hintHtml:6810, hintMark:6824, endAsk:6829, endAskClose:6836, bind:6837, nodePos:6899, mapBase:6904, mapVert:6915, vertify:6916, smokerSees:6931, dkBgSrc:6951, asp3On:6959, dkOn:6960, dkFocus:6961, dkSea:6967, dkImg:6968, dkArt:6970, dkWeather:6981, dkNeigh:6982, dkLabel:6983, dkAv:6989, dkWait:6991, dkOv:6992, dkShake:6994, dkFlash:6995, dkBanner:6996, dkSpot:6998, dkPlay:7061, dkEvents:7071, aspRoar:7090, dkRender:7096, dkHintOk:7251, dkHintHide:7252, dkPreload:7254, dkWv:7259, dkFx:7274, dkZoomTo:7293, dkZoomApply:7298, dkSailLaftel:7318, deckLoader:7356, dkSail:7369, dkReveal:7404, navBfs:7413, navFor:7415, navPlan:7421, navDanger:7432, navRisk:7438, navName:7439, navQuick:7440, navOpen:7460, mapCourse:7491, navClose:7505, renderMap:7515, worldPreviewHtml:7608, seaInfo:7629, pickSteps:7630, autoSea:7634, seaTaken:7635, seaPick:7642, pickBar:7646, pickNudge:7650, heroHtml:7655, gdFind:7659, gdSteps:7660, gdClose:7684, gdDraw:7685, startGuide:7710, gdAsk:7716, secHash:7747, secretOk:7748, secretAsk:7749, charBtn:7756, chBtn:7759, chSnap:7763, chFlip:7764, chSndReset:7775, chVid:7776, chInfo:7811, modalKey:7813, setModalKeep:7814, renderSetup:7815, safeId:7918, genCode:7919, hashState:7920, encMove:7925, decMove:7926, doMove:7927, botTurnLock:7938, submit:7943, pushMove:7952, onMoves:7961, drain:7965, netRebuild:7986, startOnline:7996, streamTop:8007, streamSide:8015, tvScene:8022, tvDecks:8045, renderStream:8064, netWatch:8085, streamLeave:8104, netErr:8109, loadScript:8114, fbLoad:8115, fbDb:8120, localUid:8133, netInit:8134, netJoin:8145, reactShow:8175, reactSend:8180, reactSub:8186, setSeat:8205, netRollOrder:8209, netStart:8215, netLeave:8223, netBanner:8229, renderLobby:8234, bNeed:8316, bPirateNames:8317, bWithRng:8318, bOppSide:8319, bSimWin:8332, bCardCost:8343, bPasCost:8344, bPrep:8345, bPrepCtx:8390, bPrepFor:8416, bNb:8421, bMap:8426, bStepToward:8447, bTypeNodes:8454, bUnknown:8455, bHolders:8456, bAvgWin:8458, bPvpWin:8464, bL:8471, bGuardReady:8472, bFreePons:8476, bFlagSpot:8478, bAllFreePons:8484, bGoal:8486, bVal:8540, bPend:8545, bFromNode:8620, bTurnSimple:8628, bTurn:8655, bGal:8791, botMove:8797, botSchedule:8811

### V143: обучающая партия — с нуля до победы за пару ходов (с 8834)
tutIntro:8840, startTutorial:8848, tutTarget:8863, tutRestrict:8875, tutCoach:8880, tutFinale:8900, tutOffer:8908

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8917)
backStep:8918, saveWrite:9085, saveClear:9086, saveBegin:9087, saveMove:9088, resumeInfo:9090, resumeCardHtml:9096, resumeLocal:9103, resumeNet:9104, exitGame:9105, saveRestore:9116

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (130 стр.) U:8, setU:9, mk:86, take:87, build:90, arrange:116, start:124
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (108 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:100
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (257 стр.) scrollAnc:20, vis:29, cands:44, ocBuild:50, ocTick:60, ocOff:67, islandImg:68, show:73, move:85, sig:117, find:123, ok:129, skip:143, back:149, kbOk:186, labels:187, gameFrame:192, toGame:194, padGame:195, poll:207, pr:214, edge:225, relax:248, padToast:251
- `assets/padnav.js` (33 стр.) vis:7, btns:8, mark:10, exitGame:13
- `assets/party.html` (192 стр.) shipIdx:52, drawShips:54, shipMove:60, shipOk:63, showShips:64, drawSlots:67, addSlot:72, startMatch:79, send:96, finish:111, poll:153, pr:158, edge:159
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (613 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:207, fxm:208, seaUp:209, lowfx:210, say:212, later:213, setHp:214, dots:215, drawSel:216, layout:228, applyAll:229, dmgOf:236, fl:238, fx:240, dbSvg:246, poly:247, dbInit:257, dbPlace:261, dbLayout:264, dbBreak:266, dbBeam:271, beam:272, mz:278, shake:279, hitFlash:280, flick:281, anim:282, hb:285, tick:286, aim:297, fire:299, defend:307, showEnd:312
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (62 стр.) css:7, close:16, open:18
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/vkb.js` (79 стр.) esc:28, put:29, type:33, back:34, close:35, rows:42, onKey:49, open:56
- `assets/race/index.html` (959 стр.) sh:307, sh:343, rng:369, mkObs:376, mineBoom:384, end:391, fb:392, addO:400, genTo:401, genTrack:432, mkShip:435, liveShips:437, liveNet:446, liveRecv:451, liveSend:459, pk:460, liveFx:463, liveShip:464, liveBoard:465, liveBegin:472, reset:475, proj:492, sy:493, lvlTxt:496, toggleLvl:497, dlTxt:500, toggleDl:501, kap:502, crvUpd:503, crvOff:504, sx:505, sc:506, wheelPt:509, wend:513, SSM:520, TURNK:521, dirNow:522, mkEl:523, fire:524, pkCtx:527, pkTone:528, pkNoise:530, pick:533, shoot:545, useLaser:547, updLZ:548, bossHit:549, laser:552, lzInit:559, prep:566
- `assets/race/endless.html` (885 стр.) sh:307, sh:343, rng:367, mkObs:374, mineBoom:382, end:389, fb:390, addO:398, genTo:399, genTrack:430, mkShip:433, reset:434, proj:449, sy:450, lvlTxt:453, toggleLvl:454, kap:455, crvUpd:456, crvOff:457, sx:458, sc:459, wheelPt:462, wend:466, SSM:473, TURNK:474, dirNow:475, mkEl:476, fire:477, pkCtx:481, pkTone:482, pkNoise:484, pick:487, shoot:499, useLaser:501, updLZ:502, bossRam:503, bossHit:504, laser:507, lzInit:513, prep:520, lzOk:530, lzDraw:531, bvInit:542, bvDraw:546, beam:547, boom:556, txt:557, say:558, hurt:559, step:564
