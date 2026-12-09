# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5724, 6435 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8804:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2772, ponRestore:2782, guardRelocate:2786, nodeNum:2802, locName:2803, flagCount:2804, playersAt:2805, gA:2811, gLimit:2812, guardFree:2814, guardOk:2815, mgMount:2818, mgFinish:2830, mgDraw:2837, keyVid:2881, guardTake:2900, guardP:2914, guardTrial:2916, gtOpen:2929, guardMind:2938, qlAvail:2946, qlStart:2947, qlGo:2951, qlWin:2956, kidDuel:2960, arrive:2972, tokenFx:2993, resolveFog:3009, hasTre:3016, jailEntry:3017, discardCard:3032, discardTre:3037, discardTre2:3047, TKN:3049, incomeRoll:3053, beginTurn:3076, galRoll:3107, eggOk:3109, penRoll:3110, dolRoll:3112, catRoll:3114, startTurnMain:3115, endTurn:3116, ridersAll:3137, RD:3138, adm:3139, plocOf:3141, akPath:3142, hardJail:3148, akainuDuels:3155, riderSeas:3165, lavaRain:3166, kizaruBlind:3202, fujiMarks:3221, admRetreat:3237, admDefeat:3242, akainuPhase:3258, akainuPhaseOne:3280, spawnMonster:3321, monsterReward:3329, startMonsterFight:3339, outAt:3361, outOf:3362, ponStored:3363, ponN:3364, outDrop:3365, outStorm:3366, outGate:3400, endRound:3410, isDock:3458, bdgK:3459, shipOf:3460, shipSteps:3461, shipName:3462, shipSync:3463, shipNew:3464, fleetOf:3465, shipOwned:3466, shipCount:3468, shipTaken:3469, shipShop:3470, giveLaser:3471, shipInfo:3472, shipLine0:3476, dockOpen:3477, dockBuy:3488, dockSwap:3496, dockUp:3504, ndKey:3518, ndWhy:3520, ndCan:3532, navalChallenge:3533, navalFightBot:3544, navalFight:3552, navalDone:3559, finShip:3576, imuFight:3592, imuCoop:3607, imuTeam:3608, passCards:3637, busterFights:3647, busterFight:3652, shipMount:3670, ndStart:3690, ndStop:3711, moveZunToSea:3726, setZun:3731, modeOf:3742, ownersKey:3744, searchStep:3745, doSearchEasy:3763, doSearchRoll:3779, rogerGold:3804, checkLaftelArrival:3811, coopLose:3817, win:3818, giveTask:3820, taskDone:3825, checkTasks:3840, giveCards:3852, statRoom:3856, mileGive:3857, mileStep:3861, treLeft:3865, giveRearm:3866, applyOpt:3871, taskReward:3878, evT:3883, evSlot:3884, cancelTask:3885, taskEvent:3889, marchCheck:3904, completeTask:3908, prepKey:3919, validPrep:3920, randomPrep:3930, sideFromPrep:3940, runDuel:3947, applyDuelCards:4005, duelChoice:4019, manualOk:4025, duelProbe:4026, duelDry:4027, mdClose:4028, mdKey:4030, manualDuel:4031, reqPrep:4129, startPvp:4132, afterPvp:4159, smokerArrest:4206, vaultCount:4217, smokerDeliver:4218, gadmFight:4226, huntPrice:4249, huntV:4253, huntIntro:4254, huntOf:4264, huntLoc:4265, huntPath:4266, huntPhase:4271, huntFight:4295, huntResolve:4304, pactOn:4321, dealText:4322, dealOk:4326, dealAsk:4328, bDeal:4339, dealSend:4347, dealCan:4348, dealOpen:4354, retreat:4371, startNpcFight:4391, uniqueFight:4453, kingWill:4469, useTre:4478, bfsNear:4533, ownFlagNum:4538, actions:4540, act:4746, after:4753, $:4764, esc:4765, dmore:4767, duelSpect:4770, viewerNeeded:4776, ponFaceUrl:4788, ponDie:4802, fxRoll:4806, fxNavH:4808, fxMine:4817, incLock:4819, fxGate:4820, fxEvent:4826, fxGuard:4827, fxAkainu:4828, fxAbyssFound:4829, SPLV:4830, abfFx:4831, AKVID:4847, akFx:4848, KWVID:4870, kwFx:4871, wxSrc:4915, aquaFx:4917, admUnlock:4943, admMusicStart:4951, admMusicStop:4962, akTheme:4968, akScene:4990, ponFx:5014, ponGotFx:5027, grFx:5028, eventFx:5047, gojoSnd:5065, fxCard:5068, cardInfo:5070, cardFace:5077, cardFx:5090, fxBd:5120, fxAnchor:5126, botActing:5144, botSkipGo:5145, botSkipSync:5153, padSkip:5160, flushFx:5169, diceFx:5187, splitDice:5226

### сколько человек сейчас в игре (Firebase presence) (с 5229)
DEVT:5232, ccGuess:5235, ccGet:5240, modelGet:5252, devInfo:5278, presBadge:5282, presPaint:5283, presSet:5284, presInit:5290, render:5306, goalHtml:5357, advHtml:5369, nowHtml:5386, turnPill:5417, isMob:5426, mobHead:5427, topHtml:5438, actLbl:5461, sideHtml:5462, handHtml:5499, curtainHtml:5525, winHtml:5529, pendingHtml:5534, prepHtml:5551

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5578)
dsMode:5579, dsWanted:5581, dzSig:5582, dzRoll:5583, dsCompactHtml:5602, dzNext:5630, dzAuto:5641, dzMode:5648, dsMount:5657, mav:5671, resultHtml:5672, rulesSecs:5726, rulesRender:5730, rulesOpen:5738, rulesClose:5744, helpHtml:5759, musShort:5779, musLabel:5780, musicWant:5783, musicSync:5784, isStandalone:5810, verStamp:5812, refreshRow:5813, gameRefresh:5818, installRow:5846, setSave:5857, applyTheme:5858, fwBind:5863, ecoOn:5887, ecoApply:5888, achLoad:5902, ST0:5903, achCheck:5904, statLine:5915, statsHtml:5930, replayHtml:5938, setHtml:5953

### Зал славы (Firebase hall/) (с 5971)
hallSave:5972

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5979)
logLocalGet:5981, logLocalPut:5982, devInfo:5983, logRec:5993, logSave:6001, logCsv:6007, logGate:6014, logLoad:6024, hallHtml:6045, hallLoad:6046, sha256hex:6063, admClose:6078, admOpen:6079, galInfo:6122, galPhotos:6124, galHtml:6125, galOpen:6134, galClose:6147, galStep:6148, qoOpen:6159, qoClose:6164

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6165)
raceSeed:6166, raceBest:6167, swimBest:6168

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6169)
lsg:6172, msSeg:6173, msetupHtml:6174, msHtml:6180, msBind:6187, miniHtml:6193, miniBind:6204, swimTop:6205, raceTop:6213, raceOpen:6222, raceClose:6228

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6229)
rlName:6231, rlCode:6232, rlRef:6233, rlRender:6234, rlErr:6235, rlInit:6236, rlPlayers:6243, liveHtml:6244, liveBind:6266, rlCreate:6281, rlJoin:6291, rlEnter:6305, rlStart:6321, rlOpenGame:6328, rlSend:6346, rlLeave:6351, duelStats:6360, duelWins:6361, miniShip:6364, shipLine:6365, shipPickHtml:6366, shipPickBind:6368, duelHtml:6369, duelBind:6374, duelOpen:6375, duelDone:6381, mduelStats:6388, mduelWins:6389, mduelHtml:6391, mduelBind:6397, mduelPlay:6398, swimSave:6410, raceSave:6417, newsSeen:6437, newsPopSeen:6438, newsMark:6439, newsItem:6440, newsHtml:6441, newsPopHtml:6442, notifyTurn:6470, hintHtml:6483, hintMark:6497, endAsk:6502, endAskClose:6509, bind:6510, nodePos:6572, mapBase:6577, mapVert:6588, vertify:6589, smokerSees:6604, dkBgSrc:6624, asp3On:6632, dkOn:6633, dkFocus:6634, dkSea:6640, dkImg:6641, dkArt:6643, dkWeather:6654, dkNeigh:6655, dkLabel:6656, dkAv:6662, dkWait:6664, dkOv:6665, dkShake:6667, dkFlash:6668, dkBanner:6669, dkSpot:6671, dkPlay:6734, dkEvents:6744, dkRender:6762, dkHintOk:6916, dkHintHide:6917, dkPreload:6919, dkWv:6924, dkFx:6938, dkZoomTo:6957, dkZoomApply:6962, dkSailLaftel:6982, deckLoader:7020, dkSail:7033, dkReveal:7068, navBfs:7077, navFor:7079, navPlan:7085, navDanger:7096, navRisk:7102, navName:7103, navQuick:7104, navOpen:7118, mapCourse:7149, navClose:7163, renderMap:7173, worldPreviewHtml:7266, seaInfo:7287, pickSteps:7288, autoSea:7292, seaTaken:7293, seaPick:7300, pickBar:7304, pickNudge:7308, heroHtml:7313, gdFind:7317, gdSteps:7318, gdClose:7342, gdDraw:7343, startGuide:7368, gdAsk:7374, secHash:7405, secretOk:7406, secretAsk:7407, charBtn:7414, chBtn:7417, chSnap:7421, chFlip:7422, chSndReset:7433, chVid:7434, chInfo:7469, modalKey:7471, setModalKeep:7472, renderSetup:7473, safeId:7574, genCode:7575, hashState:7576, encMove:7581, decMove:7582, doMove:7583, botTurnLock:7594, submit:7599, pushMove:7607, onMoves:7616, drain:7620, netRebuild:7641, startOnline:7651, streamTop:7662, streamSide:7670, tvScene:7677, tvDecks:7700, renderStream:7719, netWatch:7740, streamLeave:7759, netErr:7764, loadScript:7769, fbLoad:7770, fbDb:7775, localUid:7788, netInit:7789, netJoin:7800, reactShow:7830, reactSend:7835, reactSub:7841, setSeat:7860, netRollOrder:7864, netStart:7870, netLeave:7878, netBanner:7884, renderLobby:7889, bNeed:7970, bPirateNames:7971, bWithRng:7972, bOppSide:7973, bSimWin:7986, bCardCost:7997, bPasCost:7998, bPrep:7999, bPrepCtx:8044, bPrepFor:8070, bNb:8075, bMap:8080, bStepToward:8101, bTypeNodes:8108, bUnknown:8109, bHolders:8110, bAvgWin:8112, bPvpWin:8118, bL:8125, bGuardReady:8126, bFreePons:8130, bFlagSpot:8132, bAllFreePons:8138, bGoal:8140, bVal:8194, bPend:8199, bFromNode:8274, bTurnSimple:8282, bTurn:8309, bGal:8445, botMove:8451, botSchedule:8465

### V143: обучающая партия — с нуля до победы за пару ходов (с 8486)
tutIntro:8492, startTutorial:8500, tutTarget:8515, tutRestrict:8527, tutCoach:8532, tutFinale:8552, tutOffer:8560

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8569)
backStep:8570, saveWrite:8737, saveClear:8738, saveBegin:8739, saveMove:8740, resumeInfo:8742, resumeCardHtml:8748, resumeLocal:8755, resumeNet:8756, exitGame:8757, saveRestore:8768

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
