# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118, 2119, 2120, 2121, 2122, 2123, 2124, 2125, 2126, 2170, 2173, 5581, 6292 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2054:`</style>` · 2057:`<script src="assets/ships.js?v` · 2058:`<script src="assets/duel-scene` · 2059:`<script src="assets/deck/sea.j` · 2060:`<script>` · 8643:`</script>`

## Разделы и функции верхнего уровня (имя:строка)

### (начало) (с 1)

### Soft dark theme: выпуклые панели, градиенты, мягкие тени (с 244)

### блоки и микроблоки (с 304)

### V67: заставка при входе (с 393)

### V44: графит + золото, интерфейс в стиле gaming-app (с 766)

### V45: окно дуэли — ровная сетка (с 859)

### V46: выбор персонажа и моря — шаги (с 875)

### V47: счётчик «в игре сейчас» (с 896)

### V48: зал славы (с 904)

### V49: Кинг — огненная стена (с 916)

### V51: босс Адская гончая (с 921)

### стартовый экран (лобби) (с 926)

### режим трансляции (ТВ): карта и журнал (с 1000)

### дуэль: аккуратная вёрстка (N28) (с 1082)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1682)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1809)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1868)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 1962)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2006)
isQ:2070, oppImg:2096, dk3dCv:2099, dkShipArt:2100, av:2127, activeC:2163, islOf:2172, seedv:2211, rnd:2212, d:2213, shuffle:2214, card:2216, link:2219, rebuildAdj:2220, mulb:2232, segX:2233, segDist:2234, genWorld:2236, setWorld:2310, worldFor:2314, worldDist:2315, baseGraph:2323, seaOf:2324, P:2327, SFX:2354, coinSnd:2477, coinWatch:2478, fxSnd:2479, logSnd:2480, logGroups:2508, logOpen:2515, toastTick:2528, toastClose:2536, toastSync:2537, toastPush:2538, logBanner:2574, logTn:2576, log:2577, lgViewer:2579, lgv:2580, logP:2581, pname:2582, typeOf:2583, isCombat:2584, baseStat:2587, shipAb:2589, stats:2590, newGame:2591, pay:2654, recycleAtk:2655, drawDeck:2656, drawFor:2663, cfull:2674, cname:2682, cdesc:2690, ask:2691, optsOf:2698, deadAt:2699, walled:2700, nbrsOf:2701, revealed:2709, drawToken:2710, guardPlace:2724, guardSpawn:2738, guardOpen:2744, guardDueNow:2745, guardNext:2748, guardMove:2752, nodeNum:2762, locName:2763, flagCount:2764, playersAt:2765, gA:2771, gLimit:2772, guardFree:2774, guardOk:2775, mgMount:2778, mgFinish:2790, mgDraw:2797, keyVid:2841, guardTake:2860, guardP:2874, guardTrial:2876, gtOpen:2889, guardMind:2898, qlAvail:2906, qlStart:2907, qlGo:2911, qlWin:2916, kidDuel:2920, arrive:2932, tokenFx:2952, resolveFog:2968, hasTre:2975, jailEntry:2976, discardCard:2991, discardTre:2996, discardTre2:3006, TKN:3008, incomeRoll:3012, beginTurn:3035, galRoll:3066, eggOk:3068, penRoll:3069, dolRoll:3071, catRoll:3073, startTurnMain:3074, endTurn:3075, adm:3094, plocOf:3096, akPath:3097, hardJail:3103, akainuDuels:3110, lavaRain:3120, kizaruBlind:3154, fujiMarks:3170, admRetreat:3183, admDefeat:3188, akainuPhase:3200, spawnMonster:3241, monsterReward:3249, startMonsterFight:3259, outAt:3281, outOf:3282, ponStored:3283, ponN:3284, outDrop:3285, outStorm:3286, outGate:3320, endRound:3330, isDock:3374, bdgK:3375, shipOf:3376, shipSteps:3377, shipName:3378, shipSync:3379, shipNew:3380, fleetOf:3381, shipOwned:3382, shipCount:3384, shipTaken:3385, shipShop:3386, giveLaser:3387, shipInfo:3388, shipLine0:3392, dockOpen:3393, dockBuy:3404, dockSwap:3412, dockUp:3420, ndKey:3434, ndWhy:3436, ndCan:3448, navalChallenge:3449, navalFightBot:3460, navalFight:3468, navalDone:3475, finShip:3492, imuFight:3508, busterFights:3523, busterFight:3528, shipMount:3546, ndStart:3566, ndStop:3587, moveZunToSea:3602, setZun:3607, modeOf:3618, ownersKey:3620, searchStep:3621, doSearchEasy:3638, doSearchRoll:3654, rogerGold:3679, checkLaftelArrival:3686, win:3692, giveTask:3694, taskDone:3699, checkTasks:3714, giveCards:3726, statRoom:3730, mileGive:3731, mileStep:3735, treLeft:3739, giveRearm:3740, applyOpt:3745, taskReward:3752, evT:3757, evSlot:3758, cancelTask:3759, taskEvent:3763, marchCheck:3778, completeTask:3782, prepKey:3793, validPrep:3794, randomPrep:3804, sideFromPrep:3814, runDuel:3821, applyDuelCards:3879, duelChoice:3893, manualOk:3899, duelProbe:3900, duelDry:3901, mdClose:3902, mdKey:3904, manualDuel:3905, reqPrep:4003, startPvp:4006, afterPvp:4033, smokerArrest:4080, vaultCount:4091, smokerDeliver:4092, gadmFight:4100, huntPrice:4123, huntV:4127, huntIntro:4128, huntOf:4138, huntLoc:4139, huntPath:4140, huntPhase:4145, huntFight:4169, huntResolve:4178, pactOn:4195, dealText:4196, dealOk:4200, dealAsk:4202, bDeal:4213, dealSend:4221, dealCan:4222, dealOpen:4228, retreat:4245, startNpcFight:4265, uniqueFight:4327, kingWill:4343, useTre:4352, bfsNear:4407, ownFlagNum:4412, actions:4414, act:4616, after:4623, $:4634, esc:4635, dmore:4637, duelSpect:4640, viewerNeeded:4646, ponFaceUrl:4658, ponDie:4672, fxRoll:4676, fxNavH:4678, fxMine:4687, incLock:4689, fxGate:4690, fxEvent:4696, fxGuard:4697, fxAkainu:4698, fxAbyssFound:4699, abfFx:4700, AKVID:4716, akFx:4717, kwFx:4740, wxSrc:4784, aquaFx:4786, admUnlock:4812, admMusicStart:4820, admMusicStop:4831, akTheme:4837, akScene:4859, ponFx:4883, ponGotFx:4896, grFx:4897, eventFx:4916, gojoSnd:4934, fxCard:4937, cardInfo:4939, cardFace:4946, cardFx:4959, fxBd:4989, fxAnchor:4995, botActing:5013, botSkipGo:5014, botSkipSync:5022, flushFx:5028, diceFx:5046, splitDice:5085

### сколько человек сейчас в игре (Firebase presence) (с 5088)
DEVT:5091, ccGuess:5094, ccGet:5099, modelGet:5111, devInfo:5137, presBadge:5141, presPaint:5142, presSet:5143, presInit:5149, render:5165, goalHtml:5216, advHtml:5228, nowHtml:5245, turnPill:5276, isMob:5285, mobHead:5286, topHtml:5297, actLbl:5320, sideHtml:5321, handHtml:5357, curtainHtml:5383, winHtml:5387, pendingHtml:5391, prepHtml:5408

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5435)
dsMode:5436, dsWanted:5438, dzSig:5439, dzRoll:5440, dsCompactHtml:5459, dzNext:5487, dzAuto:5498, dzMode:5505, dsMount:5514, mav:5528, resultHtml:5529, rulesSecs:5583, rulesRender:5587, rulesOpen:5595, rulesClose:5601, helpHtml:5616, musShort:5636, musLabel:5637, musicWant:5640, musicSync:5641, isStandalone:5667, verStamp:5669, refreshRow:5670, gameRefresh:5675, installRow:5703, setSave:5714, applyTheme:5715, fwBind:5720, ecoOn:5744, ecoApply:5745, achLoad:5759, ST0:5760, achCheck:5761, statLine:5772, statsHtml:5787, replayHtml:5795, setHtml:5810

### Зал славы (Firebase hall/) (с 5828)
hallSave:5829

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5836)
logLocalGet:5838, logLocalPut:5839, devInfo:5840, logRec:5850, logSave:5858, logCsv:5864, logGate:5871, logLoad:5881, hallHtml:5902, hallLoad:5903, sha256hex:5920, admClose:5935, admOpen:5936, galInfo:5979, galPhotos:5981, galHtml:5982, galOpen:5991, galClose:6004, galStep:6005, qoOpen:6016, qoClose:6021

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6022)
raceSeed:6023, raceBest:6024, swimBest:6025

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6026)
lsg:6029, msSeg:6030, msetupHtml:6031, msHtml:6037, msBind:6044, miniHtml:6050, miniBind:6061, swimTop:6062, raceTop:6070, raceOpen:6079, raceClose:6085

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6086)
rlName:6088, rlCode:6089, rlRef:6090, rlRender:6091, rlErr:6092, rlInit:6093, rlPlayers:6100, liveHtml:6101, liveBind:6123, rlCreate:6138, rlJoin:6148, rlEnter:6162, rlStart:6178, rlOpenGame:6185, rlSend:6203, rlLeave:6208, duelStats:6217, duelWins:6218, miniShip:6221, shipLine:6222, shipPickHtml:6223, shipPickBind:6225, duelHtml:6226, duelBind:6231, duelOpen:6232, duelDone:6238, mduelStats:6245, mduelWins:6246, mduelHtml:6248, mduelBind:6254, mduelPlay:6255, swimSave:6267, raceSave:6274, newsSeen:6294, newsPopSeen:6295, newsMark:6296, newsItem:6297, newsHtml:6298, newsPopHtml:6299, notifyTurn:6327, hintHtml:6340, hintMark:6354, endAsk:6359, endAskClose:6366, bind:6367, nodePos:6429, mapBase:6434, mapVert:6445, vertify:6446, smokerSees:6461, dkBgSrc:6466, asp3On:6474, dkOn:6475, dkFocus:6476, dkSea:6482, dkImg:6483, dkArt:6485, dkWeather:6494, dkNeigh:6495, dkLabel:6496, dkAv:6502, dkWait:6504, dkOv:6505, dkShake:6507, dkFlash:6508, dkBanner:6509, dkSpot:6511, dkPlay:6574, dkEvents:6584, dkRender:6602, dkHintOk:6756, dkHintHide:6757, dkPreload:6759, dkWv:6764, dkFx:6778, dkZoomTo:6797, dkZoomApply:6802, dkSailLaftel:6822, deckLoader:6860, dkSail:6873, dkReveal:6908, navBfs:6917, navFor:6919, navPlan:6925, navDanger:6936, navRisk:6942, navName:6943, navQuick:6944, navOpen:6958, mapCourse:6989, navClose:7003, renderMap:7013, worldPreviewHtml:7106, seaInfo:7127, pickSteps:7128, autoSea:7132, seaTaken:7133, seaPick:7140, pickBar:7144, pickNudge:7148, heroHtml:7153, gdFind:7157, gdSteps:7158, gdClose:7182, gdDraw:7183, startGuide:7208, gdAsk:7214, secHash:7245, secretOk:7246, secretAsk:7247, charBtn:7254, chBtn:7257, chSnap:7261, chFlip:7262, chSndReset:7273, chVid:7274, chInfo:7309, modalKey:7311, setModalKeep:7312, renderSetup:7313, safeId:7413, genCode:7414, hashState:7415, encMove:7420, decMove:7421, doMove:7422, botTurnLock:7433, submit:7438, pushMove:7446, onMoves:7455, drain:7459, netRebuild:7480, startOnline:7490, streamTop:7501, streamSide:7509, tvScene:7516, tvDecks:7539, renderStream:7558, netWatch:7579, streamLeave:7598, netErr:7603, loadScript:7608, fbLoad:7609, fbDb:7614, localUid:7627, netInit:7628, netJoin:7639, reactShow:7669, reactSend:7674, reactSub:7680, setSeat:7699, netRollOrder:7703, netStart:7709, netLeave:7717, netBanner:7723, renderLobby:7728, bNeed:7809, bPirateNames:7810, bWithRng:7811, bOppSide:7812, bSimWin:7825, bCardCost:7836, bPasCost:7837, bPrep:7838, bPrepCtx:7883, bPrepFor:7909, bNb:7914, bMap:7919, bStepToward:7940, bTypeNodes:7947, bUnknown:7948, bHolders:7949, bAvgWin:7951, bPvpWin:7957, bL:7964, bGuardReady:7965, bFreePons:7969, bFlagSpot:7971, bAllFreePons:7977, bGoal:7979, bVal:8033, bPend:8038, bFromNode:8113, bTurnSimple:8121, bTurn:8148, bGal:8284, botMove:8290, botSchedule:8304

### V143: обучающая партия — с нуля до победы за пару ходов (с 8325)
tutIntro:8331, startTutorial:8339, tutTarget:8354, tutRestrict:8366, tutCoach:8371, tutFinale:8391, tutOffer:8399

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8408)
backStep:8409, saveWrite:8576, saveClear:8577, saveBegin:8578, saveMove:8579, resumeInfo:8581, resumeCardHtml:8587, resumeLocal:8594, resumeNet:8595, exitGame:8596, saveRestore:8607

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (107 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:99
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (220 стр.) scrollAnc:20, vis:29, cands:44, ocBuild:50, ocTick:60, ocOff:67, islandImg:68, show:73, move:85, ok:113, skip:121, back:127, kbOk:163, labels:164, gameFrame:169, toGame:171, padGame:172, poll:181, pr:188, edge:198, relax:211, padToast:214
- `assets/party.html` (156 стр.) drawSlots:48, addSlot:53, startMatch:60, send:77, finish:92, poll:124, pr:129, edge:130
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (603 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:202, fxm:203, seaUp:204, lowfx:205, say:207, later:208, setHp:209, dots:210, drawSel:211, layout:223, applyAll:224, dmgOf:231, fl:233, fx:235, dbSvg:241, poly:242, dbInit:252, dbPlace:256, dbLayout:259, dbBreak:261, dbBeam:266, beam:267, mz:273, shake:274, hitFlash:275, flick:276, anim:277, hb:280, tick:281, aim:292, fire:294, defend:302, showEnd:307
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (945 стр.) sh:303, sh:339, rng:365, mkObs:372, mineBoom:380, end:387, fb:388, addO:396, genTo:397, genTrack:428, mkShip:431, liveShips:433, liveNet:442, liveRecv:447, liveSend:455, pk:456, liveFx:459, liveShip:460, liveBoard:461, liveBegin:468, reset:471, proj:488, sy:489, lvlTxt:492, toggleLvl:493, dlTxt:496, toggleDl:497, kap:498, crvUpd:499, crvOff:500, sx:501, sc:502, wheelPt:505, wend:509, dirNow:516, mkEl:517, fire:518, pkCtx:521, pkTone:522, pkNoise:524, pick:527, shoot:539, useLaser:541, updLZ:542, bossHit:543, laser:546, lzInit:553, prep:560, lzOk:570, lzDraw:571
- `assets/race/endless.html` (870 стр.) sh:303, sh:339, rng:363, mkObs:370, mineBoom:378, end:385, fb:386, addO:394, genTo:395, genTrack:426, mkShip:429, reset:430, proj:445, sy:446, lvlTxt:449, toggleLvl:450, kap:451, crvUpd:452, crvOff:453, sx:454, sc:455, wheelPt:458, wend:462, dirNow:469, mkEl:470, fire:471, pkCtx:475, pkTone:476, pkNoise:478, pick:481, shoot:493, useLaser:495, updLZ:496, bossHit:497, laser:500, lzInit:506, prep:513, lzOk:523, lzDraw:524, bvInit:535, bvDraw:539, beam:540, boom:549, txt:550, say:551, hurt:552, step:557, spray:626, sprayStep:628, drawEdges:629
