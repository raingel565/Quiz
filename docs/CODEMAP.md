# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5646, 6357 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8724:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, walled:2717, nbrsOf:2718, revealed:2726, drawToken:2727, guardPlace:2741, guardSpawn:2755, guardOpen:2761, guardDueNow:2762, guardNext:2765, guardMove:2769, nodeNum:2779, locName:2780, flagCount:2781, playersAt:2782, gA:2788, gLimit:2789, guardFree:2791, guardOk:2792, mgMount:2795, mgFinish:2807, mgDraw:2814, keyVid:2858, guardTake:2877, guardP:2891, guardTrial:2893, gtOpen:2906, guardMind:2915, qlAvail:2923, qlStart:2924, qlGo:2928, qlWin:2933, kidDuel:2937, arrive:2949, tokenFx:2970, resolveFog:2986, hasTre:2993, jailEntry:2994, discardCard:3009, discardTre:3014, discardTre2:3024, TKN:3026, incomeRoll:3030, beginTurn:3053, galRoll:3084, eggOk:3086, penRoll:3087, dolRoll:3089, catRoll:3091, startTurnMain:3092, endTurn:3093, ridersAll:3114, RD:3115, adm:3116, plocOf:3118, akPath:3119, hardJail:3125, akainuDuels:3132, lavaRain:3142, kizaruBlind:3176, fujiMarks:3192, admRetreat:3205, admDefeat:3210, akainuPhase:3226, akainuPhaseOne:3246, spawnMonster:3287, monsterReward:3295, startMonsterFight:3305, outAt:3327, outOf:3328, ponStored:3329, ponN:3330, outDrop:3331, outStorm:3332, outGate:3366, endRound:3376, isDock:3424, bdgK:3425, shipOf:3426, shipSteps:3427, shipName:3428, shipSync:3429, shipNew:3430, fleetOf:3431, shipOwned:3432, shipCount:3434, shipTaken:3435, shipShop:3436, giveLaser:3437, shipInfo:3438, shipLine0:3442, dockOpen:3443, dockBuy:3454, dockSwap:3462, dockUp:3470, ndKey:3484, ndWhy:3486, ndCan:3498, navalChallenge:3499, navalFightBot:3510, navalFight:3518, navalDone:3525, finShip:3542, imuFight:3558, busterFights:3573, busterFight:3578, shipMount:3596, ndStart:3616, ndStop:3637, moveZunToSea:3652, setZun:3657, modeOf:3668, ownersKey:3670, searchStep:3671, doSearchEasy:3689, doSearchRoll:3705, rogerGold:3730, checkLaftelArrival:3737, coopLose:3743, win:3744, giveTask:3746, taskDone:3751, checkTasks:3766, giveCards:3778, statRoom:3782, mileGive:3783, mileStep:3787, treLeft:3791, giveRearm:3792, applyOpt:3797, taskReward:3804, evT:3809, evSlot:3810, cancelTask:3811, taskEvent:3815, marchCheck:3830, completeTask:3834, prepKey:3845, validPrep:3846, randomPrep:3856, sideFromPrep:3866, runDuel:3873, applyDuelCards:3931, duelChoice:3945, manualOk:3951, duelProbe:3952, duelDry:3953, mdClose:3954, mdKey:3956, manualDuel:3957, reqPrep:4055, startPvp:4058, afterPvp:4085, smokerArrest:4132, vaultCount:4143, smokerDeliver:4144, gadmFight:4152, huntPrice:4175, huntV:4179, huntIntro:4180, huntOf:4190, huntLoc:4191, huntPath:4192, huntPhase:4197, huntFight:4221, huntResolve:4230, pactOn:4247, dealText:4248, dealOk:4252, dealAsk:4254, bDeal:4265, dealSend:4273, dealCan:4274, dealOpen:4280, retreat:4297, startNpcFight:4317, uniqueFight:4379, kingWill:4395, useTre:4404, bfsNear:4459, ownFlagNum:4464, actions:4466, act:4668, after:4675, $:4686, esc:4687, dmore:4689, duelSpect:4692, viewerNeeded:4698, ponFaceUrl:4710, ponDie:4724, fxRoll:4728, fxNavH:4730, fxMine:4739, incLock:4741, fxGate:4742, fxEvent:4748, fxGuard:4749, fxAkainu:4750, fxAbyssFound:4751, SPLV:4752, abfFx:4753, AKVID:4769, akFx:4770, KWVID:4792, kwFx:4793, wxSrc:4837, aquaFx:4839, admUnlock:4865, admMusicStart:4873, admMusicStop:4884, akTheme:4890, akScene:4912, ponFx:4936, ponGotFx:4949, grFx:4950, eventFx:4969, gojoSnd:4987, fxCard:4990, cardInfo:4992, cardFace:4999, cardFx:5012, fxBd:5042, fxAnchor:5048, botActing:5066, botSkipGo:5067, botSkipSync:5075, padSkip:5082, flushFx:5091, diceFx:5109, splitDice:5148

### сколько человек сейчас в игре (Firebase presence) (с 5151)
DEVT:5154, ccGuess:5157, ccGet:5162, modelGet:5174, devInfo:5200, presBadge:5204, presPaint:5205, presSet:5206, presInit:5212, render:5228, goalHtml:5279, advHtml:5291, nowHtml:5308, turnPill:5339, isMob:5348, mobHead:5349, topHtml:5360, actLbl:5383, sideHtml:5384, handHtml:5421, curtainHtml:5447, winHtml:5451, pendingHtml:5456, prepHtml:5473

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5500)
dsMode:5501, dsWanted:5503, dzSig:5504, dzRoll:5505, dsCompactHtml:5524, dzNext:5552, dzAuto:5563, dzMode:5570, dsMount:5579, mav:5593, resultHtml:5594, rulesSecs:5648, rulesRender:5652, rulesOpen:5660, rulesClose:5666, helpHtml:5681, musShort:5701, musLabel:5702, musicWant:5705, musicSync:5706, isStandalone:5732, verStamp:5734, refreshRow:5735, gameRefresh:5740, installRow:5768, setSave:5779, applyTheme:5780, fwBind:5785, ecoOn:5809, ecoApply:5810, achLoad:5824, ST0:5825, achCheck:5826, statLine:5837, statsHtml:5852, replayHtml:5860, setHtml:5875

### Зал славы (Firebase hall/) (с 5893)
hallSave:5894

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5901)
logLocalGet:5903, logLocalPut:5904, devInfo:5905, logRec:5915, logSave:5923, logCsv:5929, logGate:5936, logLoad:5946, hallHtml:5967, hallLoad:5968, sha256hex:5985, admClose:6000, admOpen:6001, galInfo:6044, galPhotos:6046, galHtml:6047, galOpen:6056, galClose:6069, galStep:6070, qoOpen:6081, qoClose:6086

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6087)
raceSeed:6088, raceBest:6089, swimBest:6090

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6091)
lsg:6094, msSeg:6095, msetupHtml:6096, msHtml:6102, msBind:6109, miniHtml:6115, miniBind:6126, swimTop:6127, raceTop:6135, raceOpen:6144, raceClose:6150

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6151)
rlName:6153, rlCode:6154, rlRef:6155, rlRender:6156, rlErr:6157, rlInit:6158, rlPlayers:6165, liveHtml:6166, liveBind:6188, rlCreate:6203, rlJoin:6213, rlEnter:6227, rlStart:6243, rlOpenGame:6250, rlSend:6268, rlLeave:6273, duelStats:6282, duelWins:6283, miniShip:6286, shipLine:6287, shipPickHtml:6288, shipPickBind:6290, duelHtml:6291, duelBind:6296, duelOpen:6297, duelDone:6303, mduelStats:6310, mduelWins:6311, mduelHtml:6313, mduelBind:6319, mduelPlay:6320, swimSave:6332, raceSave:6339, newsSeen:6359, newsPopSeen:6360, newsMark:6361, newsItem:6362, newsHtml:6363, newsPopHtml:6364, notifyTurn:6392, hintHtml:6405, hintMark:6419, endAsk:6424, endAskClose:6431, bind:6432, nodePos:6494, mapBase:6499, mapVert:6510, vertify:6511, smokerSees:6526, dkBgSrc:6546, asp3On:6554, dkOn:6555, dkFocus:6556, dkSea:6562, dkImg:6563, dkArt:6565, dkWeather:6574, dkNeigh:6575, dkLabel:6576, dkAv:6582, dkWait:6584, dkOv:6585, dkShake:6587, dkFlash:6588, dkBanner:6589, dkSpot:6591, dkPlay:6654, dkEvents:6664, dkRender:6682, dkHintOk:6836, dkHintHide:6837, dkPreload:6839, dkWv:6844, dkFx:6858, dkZoomTo:6877, dkZoomApply:6882, dkSailLaftel:6902, deckLoader:6940, dkSail:6953, dkReveal:6988, navBfs:6997, navFor:6999, navPlan:7005, navDanger:7016, navRisk:7022, navName:7023, navQuick:7024, navOpen:7038, mapCourse:7069, navClose:7083, renderMap:7093, worldPreviewHtml:7186, seaInfo:7207, pickSteps:7208, autoSea:7212, seaTaken:7213, seaPick:7220, pickBar:7224, pickNudge:7228, heroHtml:7233, gdFind:7237, gdSteps:7238, gdClose:7262, gdDraw:7263, startGuide:7288, gdAsk:7294, secHash:7325, secretOk:7326, secretAsk:7327, charBtn:7334, chBtn:7337, chSnap:7341, chFlip:7342, chSndReset:7353, chVid:7354, chInfo:7389, modalKey:7391, setModalKeep:7392, renderSetup:7393, safeId:7494, genCode:7495, hashState:7496, encMove:7501, decMove:7502, doMove:7503, botTurnLock:7514, submit:7519, pushMove:7527, onMoves:7536, drain:7540, netRebuild:7561, startOnline:7571, streamTop:7582, streamSide:7590, tvScene:7597, tvDecks:7620, renderStream:7639, netWatch:7660, streamLeave:7679, netErr:7684, loadScript:7689, fbLoad:7690, fbDb:7695, localUid:7708, netInit:7709, netJoin:7720, reactShow:7750, reactSend:7755, reactSub:7761, setSeat:7780, netRollOrder:7784, netStart:7790, netLeave:7798, netBanner:7804, renderLobby:7809, bNeed:7890, bPirateNames:7891, bWithRng:7892, bOppSide:7893, bSimWin:7906, bCardCost:7917, bPasCost:7918, bPrep:7919, bPrepCtx:7964, bPrepFor:7990, bNb:7995, bMap:8000, bStepToward:8021, bTypeNodes:8028, bUnknown:8029, bHolders:8030, bAvgWin:8032, bPvpWin:8038, bL:8045, bGuardReady:8046, bFreePons:8050, bFlagSpot:8052, bAllFreePons:8058, bGoal:8060, bVal:8114, bPend:8119, bFromNode:8194, bTurnSimple:8202, bTurn:8229, bGal:8365, botMove:8371, botSchedule:8385

### V143: обучающая партия — с нуля до победы за пару ходов (с 8406)
tutIntro:8412, startTutorial:8420, tutTarget:8435, tutRestrict:8447, tutCoach:8452, tutFinale:8472, tutOffer:8480

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8489)
backStep:8490, saveWrite:8657, saveClear:8658, saveBegin:8659, saveMove:8660, resumeInfo:8662, resumeCardHtml:8668, resumeLocal:8675, resumeNet:8676, exitGame:8677, saveRestore:8688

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
