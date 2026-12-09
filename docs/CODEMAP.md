# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5683, 6394 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8763:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2772, ponRestore:2782, guardRelocate:2786, nodeNum:2802, locName:2803, flagCount:2804, playersAt:2805, gA:2811, gLimit:2812, guardFree:2814, guardOk:2815, mgMount:2818, mgFinish:2830, mgDraw:2837, keyVid:2881, guardTake:2900, guardP:2914, guardTrial:2916, gtOpen:2929, guardMind:2938, qlAvail:2946, qlStart:2947, qlGo:2951, qlWin:2956, kidDuel:2960, arrive:2972, tokenFx:2993, resolveFog:3009, hasTre:3016, jailEntry:3017, discardCard:3032, discardTre:3037, discardTre2:3047, TKN:3049, incomeRoll:3053, beginTurn:3076, galRoll:3107, eggOk:3109, penRoll:3110, dolRoll:3112, catRoll:3114, startTurnMain:3115, endTurn:3116, ridersAll:3137, RD:3138, adm:3139, plocOf:3141, akPath:3142, hardJail:3148, akainuDuels:3155, riderSeas:3165, lavaRain:3166, kizaruBlind:3202, fujiMarks:3221, admRetreat:3237, admDefeat:3242, akainuPhase:3258, akainuPhaseOne:3280, spawnMonster:3321, monsterReward:3329, startMonsterFight:3339, outAt:3361, outOf:3362, ponStored:3363, ponN:3364, outDrop:3365, outStorm:3366, outGate:3400, endRound:3410, isDock:3458, bdgK:3459, shipOf:3460, shipSteps:3461, shipName:3462, shipSync:3463, shipNew:3464, fleetOf:3465, shipOwned:3466, shipCount:3468, shipTaken:3469, shipShop:3470, giveLaser:3471, shipInfo:3472, shipLine0:3476, dockOpen:3477, dockBuy:3488, dockSwap:3496, dockUp:3504, ndKey:3518, ndWhy:3520, ndCan:3532, navalChallenge:3533, navalFightBot:3544, navalFight:3552, navalDone:3559, finShip:3576, imuAllies:3592, imuFight:3593, busterFights:3610, busterFight:3615, shipMount:3633, ndStart:3653, ndStop:3674, moveZunToSea:3689, setZun:3694, modeOf:3705, ownersKey:3707, searchStep:3708, doSearchEasy:3726, doSearchRoll:3742, rogerGold:3767, checkLaftelArrival:3774, coopLose:3780, win:3781, giveTask:3783, taskDone:3788, checkTasks:3803, giveCards:3815, statRoom:3819, mileGive:3820, mileStep:3824, treLeft:3828, giveRearm:3829, applyOpt:3834, taskReward:3841, evT:3846, evSlot:3847, cancelTask:3848, taskEvent:3852, marchCheck:3867, completeTask:3871, prepKey:3882, validPrep:3883, randomPrep:3893, sideFromPrep:3903, runDuel:3910, applyDuelCards:3968, duelChoice:3982, manualOk:3988, duelProbe:3989, duelDry:3990, mdClose:3991, mdKey:3993, manualDuel:3994, reqPrep:4092, startPvp:4095, afterPvp:4122, smokerArrest:4169, vaultCount:4180, smokerDeliver:4181, gadmFight:4189, huntPrice:4212, huntV:4216, huntIntro:4217, huntOf:4227, huntLoc:4228, huntPath:4229, huntPhase:4234, huntFight:4258, huntResolve:4267, pactOn:4284, dealText:4285, dealOk:4289, dealAsk:4291, bDeal:4302, dealSend:4310, dealCan:4311, dealOpen:4317, retreat:4334, startNpcFight:4354, uniqueFight:4416, kingWill:4432, useTre:4441, bfsNear:4496, ownFlagNum:4501, actions:4503, act:4705, after:4712, $:4723, esc:4724, dmore:4726, duelSpect:4729, viewerNeeded:4735, ponFaceUrl:4747, ponDie:4761, fxRoll:4765, fxNavH:4767, fxMine:4776, incLock:4778, fxGate:4779, fxEvent:4785, fxGuard:4786, fxAkainu:4787, fxAbyssFound:4788, SPLV:4789, abfFx:4790, AKVID:4806, akFx:4807, KWVID:4829, kwFx:4830, wxSrc:4874, aquaFx:4876, admUnlock:4902, admMusicStart:4910, admMusicStop:4921, akTheme:4927, akScene:4949, ponFx:4973, ponGotFx:4986, grFx:4987, eventFx:5006, gojoSnd:5024, fxCard:5027, cardInfo:5029, cardFace:5036, cardFx:5049, fxBd:5079, fxAnchor:5085, botActing:5103, botSkipGo:5104, botSkipSync:5112, padSkip:5119, flushFx:5128, diceFx:5146, splitDice:5185

### сколько человек сейчас в игре (Firebase presence) (с 5188)
DEVT:5191, ccGuess:5194, ccGet:5199, modelGet:5211, devInfo:5237, presBadge:5241, presPaint:5242, presSet:5243, presInit:5249, render:5265, goalHtml:5316, advHtml:5328, nowHtml:5345, turnPill:5376, isMob:5385, mobHead:5386, topHtml:5397, actLbl:5420, sideHtml:5421, handHtml:5458, curtainHtml:5484, winHtml:5488, pendingHtml:5493, prepHtml:5510

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5537)
dsMode:5538, dsWanted:5540, dzSig:5541, dzRoll:5542, dsCompactHtml:5561, dzNext:5589, dzAuto:5600, dzMode:5607, dsMount:5616, mav:5630, resultHtml:5631, rulesSecs:5685, rulesRender:5689, rulesOpen:5697, rulesClose:5703, helpHtml:5718, musShort:5738, musLabel:5739, musicWant:5742, musicSync:5743, isStandalone:5769, verStamp:5771, refreshRow:5772, gameRefresh:5777, installRow:5805, setSave:5816, applyTheme:5817, fwBind:5822, ecoOn:5846, ecoApply:5847, achLoad:5861, ST0:5862, achCheck:5863, statLine:5874, statsHtml:5889, replayHtml:5897, setHtml:5912

### Зал славы (Firebase hall/) (с 5930)
hallSave:5931

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5938)
logLocalGet:5940, logLocalPut:5941, devInfo:5942, logRec:5952, logSave:5960, logCsv:5966, logGate:5973, logLoad:5983, hallHtml:6004, hallLoad:6005, sha256hex:6022, admClose:6037, admOpen:6038, galInfo:6081, galPhotos:6083, galHtml:6084, galOpen:6093, galClose:6106, galStep:6107, qoOpen:6118, qoClose:6123

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6124)
raceSeed:6125, raceBest:6126, swimBest:6127

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6128)
lsg:6131, msSeg:6132, msetupHtml:6133, msHtml:6139, msBind:6146, miniHtml:6152, miniBind:6163, swimTop:6164, raceTop:6172, raceOpen:6181, raceClose:6187

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6188)
rlName:6190, rlCode:6191, rlRef:6192, rlRender:6193, rlErr:6194, rlInit:6195, rlPlayers:6202, liveHtml:6203, liveBind:6225, rlCreate:6240, rlJoin:6250, rlEnter:6264, rlStart:6280, rlOpenGame:6287, rlSend:6305, rlLeave:6310, duelStats:6319, duelWins:6320, miniShip:6323, shipLine:6324, shipPickHtml:6325, shipPickBind:6327, duelHtml:6328, duelBind:6333, duelOpen:6334, duelDone:6340, mduelStats:6347, mduelWins:6348, mduelHtml:6350, mduelBind:6356, mduelPlay:6357, swimSave:6369, raceSave:6376, newsSeen:6396, newsPopSeen:6397, newsMark:6398, newsItem:6399, newsHtml:6400, newsPopHtml:6401, notifyTurn:6429, hintHtml:6442, hintMark:6456, endAsk:6461, endAskClose:6468, bind:6469, nodePos:6531, mapBase:6536, mapVert:6547, vertify:6548, smokerSees:6563, dkBgSrc:6583, asp3On:6591, dkOn:6592, dkFocus:6593, dkSea:6599, dkImg:6600, dkArt:6602, dkWeather:6613, dkNeigh:6614, dkLabel:6615, dkAv:6621, dkWait:6623, dkOv:6624, dkShake:6626, dkFlash:6627, dkBanner:6628, dkSpot:6630, dkPlay:6693, dkEvents:6703, dkRender:6721, dkHintOk:6875, dkHintHide:6876, dkPreload:6878, dkWv:6883, dkFx:6897, dkZoomTo:6916, dkZoomApply:6921, dkSailLaftel:6941, deckLoader:6979, dkSail:6992, dkReveal:7027, navBfs:7036, navFor:7038, navPlan:7044, navDanger:7055, navRisk:7061, navName:7062, navQuick:7063, navOpen:7077, mapCourse:7108, navClose:7122, renderMap:7132, worldPreviewHtml:7225, seaInfo:7246, pickSteps:7247, autoSea:7251, seaTaken:7252, seaPick:7259, pickBar:7263, pickNudge:7267, heroHtml:7272, gdFind:7276, gdSteps:7277, gdClose:7301, gdDraw:7302, startGuide:7327, gdAsk:7333, secHash:7364, secretOk:7365, secretAsk:7366, charBtn:7373, chBtn:7376, chSnap:7380, chFlip:7381, chSndReset:7392, chVid:7393, chInfo:7428, modalKey:7430, setModalKeep:7431, renderSetup:7432, safeId:7533, genCode:7534, hashState:7535, encMove:7540, decMove:7541, doMove:7542, botTurnLock:7553, submit:7558, pushMove:7566, onMoves:7575, drain:7579, netRebuild:7600, startOnline:7610, streamTop:7621, streamSide:7629, tvScene:7636, tvDecks:7659, renderStream:7678, netWatch:7699, streamLeave:7718, netErr:7723, loadScript:7728, fbLoad:7729, fbDb:7734, localUid:7747, netInit:7748, netJoin:7759, reactShow:7789, reactSend:7794, reactSub:7800, setSeat:7819, netRollOrder:7823, netStart:7829, netLeave:7837, netBanner:7843, renderLobby:7848, bNeed:7929, bPirateNames:7930, bWithRng:7931, bOppSide:7932, bSimWin:7945, bCardCost:7956, bPasCost:7957, bPrep:7958, bPrepCtx:8003, bPrepFor:8029, bNb:8034, bMap:8039, bStepToward:8060, bTypeNodes:8067, bUnknown:8068, bHolders:8069, bAvgWin:8071, bPvpWin:8077, bL:8084, bGuardReady:8085, bFreePons:8089, bFlagSpot:8091, bAllFreePons:8097, bGoal:8099, bVal:8153, bPend:8158, bFromNode:8233, bTurnSimple:8241, bTurn:8268, bGal:8404, botMove:8410, botSchedule:8424

### V143: обучающая партия — с нуля до победы за пару ходов (с 8445)
tutIntro:8451, startTutorial:8459, tutTarget:8474, tutRestrict:8486, tutCoach:8491, tutFinale:8511, tutOffer:8519

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8528)
backStep:8529, saveWrite:8696, saveClear:8697, saveBegin:8698, saveMove:8699, resumeInfo:8701, resumeCardHtml:8707, resumeLocal:8714, resumeNet:8715, exitGame:8716, saveRestore:8727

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
