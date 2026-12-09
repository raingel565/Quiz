# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5649, 6360 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8729:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1698)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1825)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1884)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 1978)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2022)
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2771, nodeNum:2781, locName:2782, flagCount:2783, playersAt:2784, gA:2790, gLimit:2791, guardFree:2793, guardOk:2794, mgMount:2797, mgFinish:2809, mgDraw:2816, keyVid:2860, guardTake:2879, guardP:2893, guardTrial:2895, gtOpen:2908, guardMind:2917, qlAvail:2925, qlStart:2926, qlGo:2930, qlWin:2935, kidDuel:2939, arrive:2951, tokenFx:2972, resolveFog:2988, hasTre:2995, jailEntry:2996, discardCard:3011, discardTre:3016, discardTre2:3026, TKN:3028, incomeRoll:3032, beginTurn:3055, galRoll:3086, eggOk:3088, penRoll:3089, dolRoll:3091, catRoll:3093, startTurnMain:3094, endTurn:3095, ridersAll:3116, RD:3117, adm:3118, plocOf:3120, akPath:3121, hardJail:3127, akainuDuels:3134, lavaRain:3144, kizaruBlind:3178, fujiMarks:3194, admRetreat:3207, admDefeat:3212, akainuPhase:3228, akainuPhaseOne:3249, spawnMonster:3290, monsterReward:3298, startMonsterFight:3308, outAt:3330, outOf:3331, ponStored:3332, ponN:3333, outDrop:3334, outStorm:3335, outGate:3369, endRound:3379, isDock:3427, bdgK:3428, shipOf:3429, shipSteps:3430, shipName:3431, shipSync:3432, shipNew:3433, fleetOf:3434, shipOwned:3435, shipCount:3437, shipTaken:3438, shipShop:3439, giveLaser:3440, shipInfo:3441, shipLine0:3445, dockOpen:3446, dockBuy:3457, dockSwap:3465, dockUp:3473, ndKey:3487, ndWhy:3489, ndCan:3501, navalChallenge:3502, navalFightBot:3513, navalFight:3521, navalDone:3528, finShip:3545, imuFight:3561, busterFights:3576, busterFight:3581, shipMount:3599, ndStart:3619, ndStop:3640, moveZunToSea:3655, setZun:3660, modeOf:3671, ownersKey:3673, searchStep:3674, doSearchEasy:3692, doSearchRoll:3708, rogerGold:3733, checkLaftelArrival:3740, coopLose:3746, win:3747, giveTask:3749, taskDone:3754, checkTasks:3769, giveCards:3781, statRoom:3785, mileGive:3786, mileStep:3790, treLeft:3794, giveRearm:3795, applyOpt:3800, taskReward:3807, evT:3812, evSlot:3813, cancelTask:3814, taskEvent:3818, marchCheck:3833, completeTask:3837, prepKey:3848, validPrep:3849, randomPrep:3859, sideFromPrep:3869, runDuel:3876, applyDuelCards:3934, duelChoice:3948, manualOk:3954, duelProbe:3955, duelDry:3956, mdClose:3957, mdKey:3959, manualDuel:3960, reqPrep:4058, startPvp:4061, afterPvp:4088, smokerArrest:4135, vaultCount:4146, smokerDeliver:4147, gadmFight:4155, huntPrice:4178, huntV:4182, huntIntro:4183, huntOf:4193, huntLoc:4194, huntPath:4195, huntPhase:4200, huntFight:4224, huntResolve:4233, pactOn:4250, dealText:4251, dealOk:4255, dealAsk:4257, bDeal:4268, dealSend:4276, dealCan:4277, dealOpen:4283, retreat:4300, startNpcFight:4320, uniqueFight:4382, kingWill:4398, useTre:4407, bfsNear:4462, ownFlagNum:4467, actions:4469, act:4671, after:4678, $:4689, esc:4690, dmore:4692, duelSpect:4695, viewerNeeded:4701, ponFaceUrl:4713, ponDie:4727, fxRoll:4731, fxNavH:4733, fxMine:4742, incLock:4744, fxGate:4745, fxEvent:4751, fxGuard:4752, fxAkainu:4753, fxAbyssFound:4754, SPLV:4755, abfFx:4756, AKVID:4772, akFx:4773, KWVID:4795, kwFx:4796, wxSrc:4840, aquaFx:4842, admUnlock:4868, admMusicStart:4876, admMusicStop:4887, akTheme:4893, akScene:4915, ponFx:4939, ponGotFx:4952, grFx:4953, eventFx:4972, gojoSnd:4990, fxCard:4993, cardInfo:4995, cardFace:5002, cardFx:5015, fxBd:5045, fxAnchor:5051, botActing:5069, botSkipGo:5070, botSkipSync:5078, padSkip:5085, flushFx:5094, diceFx:5112, splitDice:5151

### сколько человек сейчас в игре (Firebase presence) (с 5154)
DEVT:5157, ccGuess:5160, ccGet:5165, modelGet:5177, devInfo:5203, presBadge:5207, presPaint:5208, presSet:5209, presInit:5215, render:5231, goalHtml:5282, advHtml:5294, nowHtml:5311, turnPill:5342, isMob:5351, mobHead:5352, topHtml:5363, actLbl:5386, sideHtml:5387, handHtml:5424, curtainHtml:5450, winHtml:5454, pendingHtml:5459, prepHtml:5476

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5503)
dsMode:5504, dsWanted:5506, dzSig:5507, dzRoll:5508, dsCompactHtml:5527, dzNext:5555, dzAuto:5566, dzMode:5573, dsMount:5582, mav:5596, resultHtml:5597, rulesSecs:5651, rulesRender:5655, rulesOpen:5663, rulesClose:5669, helpHtml:5684, musShort:5704, musLabel:5705, musicWant:5708, musicSync:5709, isStandalone:5735, verStamp:5737, refreshRow:5738, gameRefresh:5743, installRow:5771, setSave:5782, applyTheme:5783, fwBind:5788, ecoOn:5812, ecoApply:5813, achLoad:5827, ST0:5828, achCheck:5829, statLine:5840, statsHtml:5855, replayHtml:5863, setHtml:5878

### Зал славы (Firebase hall/) (с 5896)
hallSave:5897

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5904)
logLocalGet:5906, logLocalPut:5907, devInfo:5908, logRec:5918, logSave:5926, logCsv:5932, logGate:5939, logLoad:5949, hallHtml:5970, hallLoad:5971, sha256hex:5988, admClose:6003, admOpen:6004, galInfo:6047, galPhotos:6049, galHtml:6050, galOpen:6059, galClose:6072, galStep:6073, qoOpen:6084, qoClose:6089

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6090)
raceSeed:6091, raceBest:6092, swimBest:6093

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6094)
lsg:6097, msSeg:6098, msetupHtml:6099, msHtml:6105, msBind:6112, miniHtml:6118, miniBind:6129, swimTop:6130, raceTop:6138, raceOpen:6147, raceClose:6153

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6154)
rlName:6156, rlCode:6157, rlRef:6158, rlRender:6159, rlErr:6160, rlInit:6161, rlPlayers:6168, liveHtml:6169, liveBind:6191, rlCreate:6206, rlJoin:6216, rlEnter:6230, rlStart:6246, rlOpenGame:6253, rlSend:6271, rlLeave:6276, duelStats:6285, duelWins:6286, miniShip:6289, shipLine:6290, shipPickHtml:6291, shipPickBind:6293, duelHtml:6294, duelBind:6299, duelOpen:6300, duelDone:6306, mduelStats:6313, mduelWins:6314, mduelHtml:6316, mduelBind:6322, mduelPlay:6323, swimSave:6335, raceSave:6342, newsSeen:6362, newsPopSeen:6363, newsMark:6364, newsItem:6365, newsHtml:6366, newsPopHtml:6367, notifyTurn:6395, hintHtml:6408, hintMark:6422, endAsk:6427, endAskClose:6434, bind:6435, nodePos:6497, mapBase:6502, mapVert:6513, vertify:6514, smokerSees:6529, dkBgSrc:6549, asp3On:6557, dkOn:6558, dkFocus:6559, dkSea:6565, dkImg:6566, dkArt:6568, dkWeather:6579, dkNeigh:6580, dkLabel:6581, dkAv:6587, dkWait:6589, dkOv:6590, dkShake:6592, dkFlash:6593, dkBanner:6594, dkSpot:6596, dkPlay:6659, dkEvents:6669, dkRender:6687, dkHintOk:6841, dkHintHide:6842, dkPreload:6844, dkWv:6849, dkFx:6863, dkZoomTo:6882, dkZoomApply:6887, dkSailLaftel:6907, deckLoader:6945, dkSail:6958, dkReveal:6993, navBfs:7002, navFor:7004, navPlan:7010, navDanger:7021, navRisk:7027, navName:7028, navQuick:7029, navOpen:7043, mapCourse:7074, navClose:7088, renderMap:7098, worldPreviewHtml:7191, seaInfo:7212, pickSteps:7213, autoSea:7217, seaTaken:7218, seaPick:7225, pickBar:7229, pickNudge:7233, heroHtml:7238, gdFind:7242, gdSteps:7243, gdClose:7267, gdDraw:7268, startGuide:7293, gdAsk:7299, secHash:7330, secretOk:7331, secretAsk:7332, charBtn:7339, chBtn:7342, chSnap:7346, chFlip:7347, chSndReset:7358, chVid:7359, chInfo:7394, modalKey:7396, setModalKeep:7397, renderSetup:7398, safeId:7499, genCode:7500, hashState:7501, encMove:7506, decMove:7507, doMove:7508, botTurnLock:7519, submit:7524, pushMove:7532, onMoves:7541, drain:7545, netRebuild:7566, startOnline:7576, streamTop:7587, streamSide:7595, tvScene:7602, tvDecks:7625, renderStream:7644, netWatch:7665, streamLeave:7684, netErr:7689, loadScript:7694, fbLoad:7695, fbDb:7700, localUid:7713, netInit:7714, netJoin:7725, reactShow:7755, reactSend:7760, reactSub:7766, setSeat:7785, netRollOrder:7789, netStart:7795, netLeave:7803, netBanner:7809, renderLobby:7814, bNeed:7895, bPirateNames:7896, bWithRng:7897, bOppSide:7898, bSimWin:7911, bCardCost:7922, bPasCost:7923, bPrep:7924, bPrepCtx:7969, bPrepFor:7995, bNb:8000, bMap:8005, bStepToward:8026, bTypeNodes:8033, bUnknown:8034, bHolders:8035, bAvgWin:8037, bPvpWin:8043, bL:8050, bGuardReady:8051, bFreePons:8055, bFlagSpot:8057, bAllFreePons:8063, bGoal:8065, bVal:8119, bPend:8124, bFromNode:8199, bTurnSimple:8207, bTurn:8234, bGal:8370, botMove:8376, botSchedule:8390

### V143: обучающая партия — с нуля до победы за пару ходов (с 8411)
tutIntro:8417, startTutorial:8425, tutTarget:8440, tutRestrict:8452, tutCoach:8457, tutFinale:8477, tutOffer:8485

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8494)
backStep:8495, saveWrite:8662, saveClear:8663, saveBegin:8664, saveMove:8665, resumeInfo:8667, resumeCardHtml:8673, resumeLocal:8680, resumeNet:8681, exitGame:8682, saveRestore:8693

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (107 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:99
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (239 стр.) scrollAnc:20, vis:29, cands:44, ocBuild:50, ocTick:60, ocOff:67, islandImg:68, show:73, move:85, ok:116, skip:125, back:131, kbOk:168, labels:169, gameFrame:174, toGame:176, padGame:177, poll:189, pr:196, edge:207, relax:230, padToast:233
- `assets/padnav.js` (33 стр.) vis:7, btns:8, mark:10, exitGame:13
- `assets/party.html` (192 стр.) shipIdx:52, drawShips:54, shipMove:60, shipOk:63, showShips:64, drawSlots:67, addSlot:72, startMatch:79, send:96, finish:111, poll:153, pr:158, edge:159
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (603 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:202, fxm:203, seaUp:204, lowfx:205, say:207, later:208, setHp:209, dots:210, drawSel:211, layout:223, applyAll:224, dmgOf:231, fl:233, fx:235, dbSvg:241, poly:242, dbInit:252, dbPlace:256, dbLayout:259, dbBreak:261, dbBeam:266, beam:267, mz:273, shake:274, hitFlash:275, flick:276, anim:277, hb:280, tick:281, aim:292, fire:294, defend:302, showEnd:307
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (950 стр.) sh:304, sh:340, rng:366, mkObs:373, mineBoom:381, end:388, fb:389, addO:397, genTo:398, genTrack:429, mkShip:432, liveShips:434, liveNet:443, liveRecv:448, liveSend:456, pk:457, liveFx:460, liveShip:461, liveBoard:462, liveBegin:469, reset:472, proj:489, sy:490, lvlTxt:493, toggleLvl:494, dlTxt:497, toggleDl:498, kap:499, crvUpd:500, crvOff:501, sx:502, sc:503, wheelPt:506, wend:510, SSM:517, TURNK:518, dirNow:519, mkEl:520, fire:521, pkCtx:524, pkTone:525, pkNoise:527, pick:530, shoot:542, useLaser:544, updLZ:545, bossHit:546, laser:549, lzInit:556, prep:563
- `assets/race/endless.html` (875 стр.) sh:304, sh:340, rng:364, mkObs:371, mineBoom:379, end:386, fb:387, addO:395, genTo:396, genTrack:427, mkShip:430, reset:431, proj:446, sy:447, lvlTxt:450, toggleLvl:451, kap:452, crvUpd:453, crvOff:454, sx:455, sc:456, wheelPt:459, wend:463, SSM:470, TURNK:471, dirNow:472, mkEl:473, fire:474, pkCtx:478, pkTone:479, pkNoise:481, pick:484, shoot:496, useLaser:498, updLZ:499, bossHit:500, laser:503, lzInit:509, prep:516, lzOk:526, lzDraw:527, bvInit:538, bvDraw:542, beam:543, boom:552, txt:553, say:554, hurt:555, step:560, spray:629
