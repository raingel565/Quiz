# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118, 2119, 2120, 2121, 2164, 2167, 5542, 6229 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2054:`</style>` · 2057:`<script src="assets/ships.js?v` · 2058:`<script src="assets/duel-scene` · 2059:`<script src="assets/deck/sea.j` · 2060:`<script>` · 8579:`</script>`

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

### V49: Кинг — огненная стена (с 915)

### V51: босс Адская гончая (с 920)

### стартовый экран (лобби) (с 925)

### режим трансляции (ТВ): карта и журнал (с 999)

### дуэль: аккуратная вёрстка (N28) (с 1081)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1682)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1809)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1868)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 1962)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2006)
oppImg:2091, dk3dCv:2094, dkShipArt:2095, av:2122, activeC:2157, islOf:2166, seedv:2205, rnd:2206, d:2207, shuffle:2208, card:2210, link:2213, rebuildAdj:2214, mulb:2226, segX:2227, segDist:2228, genWorld:2230, setWorld:2288, worldFor:2292, worldDist:2293, baseGraph:2301, seaOf:2302, P:2305, SFX:2332, coinSnd:2455, coinWatch:2456, fxSnd:2457, logSnd:2458, logGroups:2486, logOpen:2493, toastTick:2506, toastClose:2514, toastSync:2515, toastPush:2516, logBanner:2552, logTn:2554, log:2555, lgViewer:2557, lgv:2558, logP:2559, pname:2560, typeOf:2561, isCombat:2562, baseStat:2565, shipAb:2567, stats:2568, newGame:2569, pay:2631, recycleAtk:2632, drawDeck:2633, drawFor:2640, cfull:2651, cname:2659, cdesc:2667, ask:2668, optsOf:2675, deadAt:2676, walled:2677, nbrsOf:2678, revealed:2686, drawToken:2687, guardPlace:2700, guardSpawn:2714, guardOpen:2720, guardDueNow:2721, guardNext:2724, guardMove:2728, nodeNum:2738, locName:2739, flagCount:2740, playersAt:2741, gA:2747, gLimit:2748, guardFree:2750, guardOk:2751, mgMount:2754, mgFinish:2766, mgDraw:2773, keyVid:2817, guardTake:2836, guardP:2850, guardTrial:2852, gtOpen:2865, guardMind:2874, qlAvail:2885, qlStart:2886, qlGo:2890, qlWin:2895, kidDuel:2899, arrive:2911, tokenFx:2931, resolveFog:2946, hasTre:2953, jailEntry:2954, discardCard:2969, discardTre:2974, discardTre2:2984, TKN:2986, incomeRoll:2990, beginTurn:3013, galRoll:3044, eggOk:3046, penRoll:3047, dolRoll:3049, catRoll:3051, startTurnMain:3052, endTurn:3053, adm:3072, plocOf:3074, akPath:3075, hardJail:3081, akainuDuels:3088, lavaRain:3098, kizaruBlind:3132, fujiMarks:3148, admRetreat:3161, admDefeat:3166, akainuPhase:3178, spawnMonster:3219, monsterReward:3227, startMonsterFight:3237, outAt:3259, outOf:3260, ponStored:3261, ponN:3262, outDrop:3263, outStorm:3264, outGate:3298, endRound:3308, isDock:3352, bdgK:3353, shipOf:3354, shipSteps:3355, shipName:3356, shipSync:3357, shipNew:3358, fleetOf:3359, shipOwned:3360, shipCount:3362, shipTaken:3363, shipShop:3364, giveLaser:3365, shipInfo:3366, shipLine0:3370, dockOpen:3371, dockBuy:3382, dockSwap:3390, dockUp:3398, ndKey:3412, ndWhy:3414, ndCan:3426, navalChallenge:3427, navalFightBot:3438, navalFight:3446, navalDone:3453, finShip:3470, imuFight:3486, busterFights:3501, busterFight:3506, shipMount:3524, ndStart:3544, ndStop:3565, moveZunToSea:3580, setZun:3585, modeOf:3596, ownersKey:3598, searchStep:3599, doSearchEasy:3616, doSearchRoll:3632, rogerGold:3657, checkLaftelArrival:3664, win:3670, giveTask:3672, taskDone:3677, checkTasks:3692, giveCards:3704, statRoom:3708, mileGive:3709, mileStep:3713, treLeft:3717, giveRearm:3718, applyOpt:3723, taskReward:3730, evT:3735, evSlot:3736, cancelTask:3737, taskEvent:3741, marchCheck:3756, completeTask:3760, prepKey:3771, validPrep:3772, randomPrep:3782, sideFromPrep:3792, runDuel:3799, applyDuelCards:3857, manualOk:3870, duelProbe:3871, duelDry:3872, mdClose:3873, mdKey:3875, manualDuel:3876, reqPrep:3974, startPvp:3977, afterPvp:4004, smokerArrest:4050, vaultCount:4061, smokerDeliver:4062, gadmFight:4070, huntPrice:4093, huntV:4097, huntIntro:4098, huntOf:4108, huntLoc:4109, huntPath:4110, huntPhase:4115, huntFight:4139, huntResolve:4148, pactOn:4165, dealText:4166, dealOk:4170, dealAsk:4172, bDeal:4183, dealSend:4191, dealCan:4192, dealOpen:4198, retreat:4215, startNpcFight:4235, uniqueFight:4297, kingWill:4313, useTre:4322, bfsNear:4377, ownFlagNum:4382, actions:4384, act:4584, after:4591, $:4602, esc:4603, dmore:4605, duelSpect:4608, viewerNeeded:4614, ponFaceUrl:4626, ponDie:4640, fxRoll:4644, fxNavH:4646, fxMine:4655, incLock:4657, fxGate:4658, fxEvent:4664, fxGuard:4665, fxAkainu:4666, fxAbyssFound:4667, abfFx:4668, AKVID:4684, akFx:4685, kwFx:4708, aquaFx:4752, admUnlock:4778, admMusicStart:4786, admMusicStop:4797, akTheme:4803, akScene:4825, ponFx:4849, ponGotFx:4862, grFx:4863, eventFx:4882, fxCard:4899, cardInfo:4901, cardFace:4908, cardFx:4921, fxBd:4950, fxAnchor:4956, botActing:4974, botSkipGo:4975, botSkipSync:4983, flushFx:4989, diceFx:5007, splitDice:5046

### сколько человек сейчас в игре (Firebase presence) (с 5049)
DEVT:5052, ccGuess:5055, ccGet:5060, modelGet:5072, devInfo:5098, presBadge:5102, presPaint:5103, presSet:5104, presInit:5110, render:5126, goalHtml:5177, advHtml:5189, nowHtml:5206, turnPill:5237, isMob:5246, mobHead:5247, topHtml:5258, actLbl:5281, sideHtml:5282, handHtml:5318, curtainHtml:5344, winHtml:5348, pendingHtml:5352, prepHtml:5369

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5396)
dsMode:5397, dsWanted:5399, dzSig:5400, dzRoll:5401, dsCompactHtml:5420, dzNext:5448, dzAuto:5459, dzMode:5466, dsMount:5475, mav:5489, resultHtml:5490, rulesSecs:5544, rulesRender:5548, rulesOpen:5556, rulesClose:5562, helpHtml:5577, musShort:5597, musLabel:5598, musicWant:5601, musicSync:5602, isStandalone:5628, verStamp:5630, refreshRow:5631, gameRefresh:5636, installRow:5664, setSave:5675, applyTheme:5676, fwBind:5681, ecoOn:5705, ecoApply:5706, achLoad:5720, ST0:5721, achCheck:5722, statLine:5733, statsHtml:5748, replayHtml:5756, setHtml:5771

### Зал славы (Firebase hall/) (с 5789)
hallSave:5790

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5797)
logLocalGet:5799, logLocalPut:5800, devInfo:5801, logRec:5811, logSave:5819, logCsv:5825, logGate:5832, logLoad:5842, hallHtml:5863, hallLoad:5864, sha256hex:5881, admClose:5896, admOpen:5897, galInfo:5940, galPhotos:5942, galHtml:5943, galOpen:5952, galClose:5965, galStep:5966, qoOpen:5977, qoClose:5982

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 5983)
raceSeed:5984, raceBest:5985, swimBest:5986, miniHtml:5987, miniBind:5998, swimTop:5999, raceTop:6007, raceOpen:6016, raceClose:6022

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6023)
rlName:6025, rlCode:6026, rlRef:6027, rlRender:6028, rlErr:6029, rlInit:6030, rlPlayers:6037, liveHtml:6038, liveBind:6060, rlCreate:6075, rlJoin:6085, rlEnter:6099, rlStart:6115, rlOpenGame:6122, rlSend:6140, rlLeave:6145, duelStats:6154, duelWins:6155, miniShip:6158, shipLine:6159, shipPickHtml:6160, shipPickBind:6162, duelHtml:6163, duelBind:6168, duelOpen:6169, duelDone:6175, mduelStats:6182, mduelWins:6183, mduelHtml:6185, mduelBind:6191, mduelPlay:6192, swimSave:6204, raceSave:6211, newsSeen:6231, newsPopSeen:6232, newsMark:6233, newsItem:6234, newsHtml:6235, newsPopHtml:6236, notifyTurn:6264, hintHtml:6277, hintMark:6291, endAsk:6296, endAskClose:6303, bind:6304, nodePos:6365, mapBase:6370, mapVert:6381, vertify:6382, smokerSees:6397, dkBgSrc:6402, asp3On:6410, dkOn:6411, dkFocus:6412, dkSea:6418, dkImg:6419, dkArt:6421, dkWeather:6429, dkNeigh:6430, dkLabel:6431, dkAv:6436, dkWait:6438, dkOv:6439, dkShake:6441, dkFlash:6442, dkBanner:6443, dkSpot:6445, dkPlay:6508, dkEvents:6518, dkRender:6536, dkHintOk:6691, dkHintHide:6692, dkPreload:6694, dkWv:6699, dkFx:6713, dkZoomTo:6732, dkZoomApply:6737, dkSailLaftel:6757, deckLoader:6795, dkSail:6808, dkReveal:6844, navBfs:6853, navFor:6855, navPlan:6861, navDanger:6872, navRisk:6878, navName:6879, navQuick:6880, navOpen:6894, mapCourse:6925, navClose:6939, renderMap:6949, worldPreviewHtml:7042, seaInfo:7063, pickSteps:7064, autoSea:7068, seaTaken:7069, seaPick:7076, pickBar:7080, pickNudge:7084, heroHtml:7089, gdFind:7093, gdSteps:7094, gdClose:7118, gdDraw:7119, startGuide:7144, gdAsk:7150, secHash:7181, secretOk:7182, secretAsk:7183, charBtn:7190, chBtn:7193, chSnap:7197, chFlip:7198, chSndReset:7209, chVid:7210, chInfo:7245, modalKey:7247, setModalKeep:7248, renderSetup:7249, safeId:7349, genCode:7350, hashState:7351, encMove:7356, decMove:7357, doMove:7358, botTurnLock:7369, submit:7374, pushMove:7382, onMoves:7391, drain:7395, netRebuild:7416, startOnline:7426, streamTop:7437, streamSide:7445, tvScene:7452, tvDecks:7475, renderStream:7494, netWatch:7515, streamLeave:7534, netErr:7539, loadScript:7544, fbLoad:7545, fbDb:7550, localUid:7563, netInit:7564, netJoin:7575, reactShow:7605, reactSend:7610, reactSub:7616, setSeat:7635, netRollOrder:7639, netStart:7645, netLeave:7653, netBanner:7659, renderLobby:7664, bNeed:7745, bPirateNames:7746, bWithRng:7747, bOppSide:7748, bSimWin:7761, bCardCost:7772, bPasCost:7773, bPrep:7774, bPrepCtx:7819, bPrepFor:7845, bNb:7850, bMap:7855, bStepToward:7876, bTypeNodes:7883, bUnknown:7884, bHolders:7885, bAvgWin:7887, bPvpWin:7893, bL:7900, bGuardReady:7901, bFreePons:7905, bFlagSpot:7907, bAllFreePons:7913, bGoal:7915, bVal:7969, bPend:7974, bFromNode:8049, bTurnSimple:8057, bTurn:8084, bGal:8220, botMove:8226, botSchedule:8240

### V143: обучающая партия — с нуля до победы за пару ходов (с 8261)
tutIntro:8267, startTutorial:8275, tutTarget:8290, tutRestrict:8302, tutCoach:8307, tutFinale:8327, tutOffer:8335

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8344)
backStep:8345, saveWrite:8512, saveClear:8513, saveBegin:8514, saveMove:8515, resumeInfo:8517, resumeCardHtml:8523, resumeLocal:8530, resumeNet:8531, exitGame:8532, saveRestore:8543

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (107 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:99
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (199 стр.) vis:19, cands:29, ocBuild:35, ocTick:45, ocOff:52, islandImg:53, show:58, move:69, ok:97, skip:105, back:111, kbOk:147, labels:148, gameFrame:153, toGame:155, padGame:156, poll:165, pr:172, edge:182
- `assets/party.html` (156 стр.) drawSlots:48, addSlot:53, startMatch:60, send:77, finish:92, poll:124, pr:129, edge:130
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (602 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:202, fxm:203, seaUp:204, lowfx:205, say:207, later:208, setHp:209, dots:210, drawSel:211, layout:223, applyAll:224, dmgOf:231, fl:233, fx:235, dbSvg:241, poly:242, dbInit:252, dbPlace:256, dbLayout:259, dbBreak:261, dbBeam:266, beam:267, mz:273, shake:274, hitFlash:275, flick:276, anim:277, hb:280, tick:281, aim:292, fire:294, defend:302, showEnd:307
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (941 стр.) sh:301, sh:337, gtPost:356, rng:363, mkObs:370, mineBoom:378, end:385, fb:386, addO:394, genTo:395, genTrack:426, mkShip:429, liveShips:431, liveNet:440, liveRecv:445, liveSend:453, pk:454, liveFx:457, liveShip:458, liveBoard:459, liveBegin:466, reset:469, proj:486, sy:487, lvlTxt:490, toggleLvl:491, dlTxt:494, toggleDl:495, kap:496, crvUpd:497, crvOff:498, sx:499, sc:500, wheelPt:503, wend:507, dirNow:514, mkEl:515, fire:516, pkCtx:519, pkTone:520, pkNoise:522, pick:525, shoot:537, useLaser:539, updLZ:540, bossHit:541, laser:544, lzInit:551, prep:558, lzOk:568
- `assets/race/endless.html` (868 стр.) sh:301, sh:337, gtPost:356, rng:361, mkObs:368, mineBoom:376, end:383, fb:384, addO:392, genTo:393, genTrack:424, mkShip:427, reset:428, proj:443, sy:444, lvlTxt:447, toggleLvl:448, kap:449, crvUpd:450, crvOff:451, sx:452, sc:453, wheelPt:456, wend:460, dirNow:467, mkEl:468, fire:469, pkCtx:473, pkTone:474, pkNoise:476, pick:479, shoot:491, useLaser:493, updLZ:494, bossHit:495, laser:498, lzInit:504, prep:511, lzOk:521, lzDraw:522, bvInit:533, bvDraw:537, beam:538, boom:547, txt:548, say:549, hurt:550, step:555, spray:624, sprayStep:626
