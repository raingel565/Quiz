# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2100, 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118, 2119, 2120, 2163, 2166, 5522, 6209 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2053:`</style>` · 2056:`<script src="assets/ships.js?v` · 2057:`<script src="assets/duel-scene` · 2058:`<script src="assets/deck/sea.j` · 2059:`<script>` · 8556:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1681)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1808)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1867)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 1961)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2005)
oppImg:2090, dk3dCv:2093, dkShipArt:2094, av:2121, activeC:2156, islOf:2165, seedv:2204, rnd:2205, d:2206, shuffle:2207, card:2209, link:2212, rebuildAdj:2213, mulb:2225, segX:2226, segDist:2227, genWorld:2229, setWorld:2287, worldFor:2291, worldDist:2292, baseGraph:2300, seaOf:2301, P:2304, SFX:2331, coinSnd:2454, coinWatch:2455, fxSnd:2456, logSnd:2457, logGroups:2485, logOpen:2492, toastTick:2505, toastClose:2513, toastSync:2514, toastPush:2515, logBanner:2551, logTn:2553, log:2554, lgViewer:2556, lgv:2557, logP:2558, pname:2559, typeOf:2560, isCombat:2561, baseStat:2564, shipAb:2566, stats:2567, newGame:2568, pay:2630, recycleAtk:2631, drawDeck:2632, drawFor:2639, cfull:2650, cname:2658, cdesc:2666, ask:2667, optsOf:2674, deadAt:2675, walled:2676, nbrsOf:2677, revealed:2685, drawToken:2686, guardPlace:2699, guardSpawn:2713, guardOpen:2719, guardDueNow:2720, guardNext:2723, guardMove:2727, nodeNum:2737, locName:2738, flagCount:2739, playersAt:2740, gA:2746, gLimit:2747, guardFree:2749, guardOk:2750, mgMount:2753, mgFinish:2765, mgDraw:2772, keyVid:2816, guardTake:2835, guardP:2849, guardTrial:2851, gtOpen:2864, guardMind:2873, kidDuel:2880, arrive:2892, tokenFx:2912, resolveFog:2927, hasTre:2934, jailEntry:2935, discardCard:2950, discardTre:2955, discardTre2:2965, TKN:2967, incomeRoll:2971, beginTurn:2994, galRoll:3025, eggOk:3027, penRoll:3028, dolRoll:3030, catRoll:3032, startTurnMain:3033, endTurn:3034, adm:3053, plocOf:3055, akPath:3056, hardJail:3062, akainuDuels:3069, lavaRain:3079, kizaruBlind:3113, fujiMarks:3129, admRetreat:3142, admDefeat:3147, akainuPhase:3159, spawnMonster:3200, monsterReward:3208, startMonsterFight:3218, outAt:3240, outOf:3241, ponStored:3242, ponN:3243, outDrop:3244, outStorm:3245, outGate:3279, endRound:3289, isDock:3333, bdgK:3334, shipOf:3335, shipSteps:3336, shipName:3337, shipSync:3338, shipNew:3339, fleetOf:3340, shipOwned:3341, shipCount:3343, shipTaken:3344, shipShop:3345, giveLaser:3346, shipInfo:3347, shipLine0:3351, dockOpen:3352, dockBuy:3363, dockSwap:3371, dockUp:3379, ndKey:3393, ndWhy:3395, ndCan:3407, navalChallenge:3408, navalFightBot:3419, navalFight:3427, navalDone:3434, finShip:3451, imuFight:3467, busterFights:3482, busterFight:3487, shipMount:3505, ndStart:3525, ndStop:3546, moveZunToSea:3561, setZun:3566, modeOf:3577, ownersKey:3579, searchStep:3580, doSearchEasy:3597, doSearchRoll:3613, rogerGold:3638, checkLaftelArrival:3645, win:3651, giveTask:3653, taskDone:3658, checkTasks:3673, giveCards:3685, statRoom:3689, mileGive:3690, mileStep:3694, treLeft:3698, giveRearm:3699, applyOpt:3704, taskReward:3711, evT:3716, evSlot:3717, cancelTask:3718, taskEvent:3722, marchCheck:3737, completeTask:3741, prepKey:3752, validPrep:3753, randomPrep:3763, sideFromPrep:3773, runDuel:3780, applyDuelCards:3838, manualOk:3851, duelProbe:3852, duelDry:3853, mdClose:3854, mdKey:3856, manualDuel:3857, reqPrep:3955, startPvp:3958, afterPvp:3985, smokerArrest:4031, vaultCount:4042, smokerDeliver:4043, gadmFight:4051, huntPrice:4074, huntV:4078, huntIntro:4079, huntOf:4089, huntLoc:4090, huntPath:4091, huntPhase:4096, huntFight:4120, huntResolve:4129, pactOn:4146, dealText:4147, dealOk:4151, dealAsk:4153, bDeal:4164, dealSend:4172, dealCan:4173, dealOpen:4179, retreat:4196, startNpcFight:4216, uniqueFight:4278, kingWill:4294, useTre:4303, bfsNear:4358, ownFlagNum:4363, actions:4365, act:4564, after:4571, $:4582, esc:4583, dmore:4585, duelSpect:4588, viewerNeeded:4594, ponFaceUrl:4606, ponDie:4620, fxRoll:4624, fxNavH:4626, fxMine:4635, incLock:4637, fxGate:4638, fxEvent:4644, fxGuard:4645, fxAkainu:4646, fxAbyssFound:4647, abfFx:4648, AKVID:4664, akFx:4665, kwFx:4688, aquaFx:4732, admUnlock:4758, admMusicStart:4766, admMusicStop:4777, akTheme:4783, akScene:4805, ponFx:4829, ponGotFx:4842, grFx:4843, eventFx:4862, fxCard:4879, cardInfo:4881, cardFace:4888, cardFx:4901, fxBd:4930, fxAnchor:4936, botActing:4954, botSkipGo:4955, botSkipSync:4963, flushFx:4969, diceFx:4987, splitDice:5026

### сколько человек сейчас в игре (Firebase presence) (с 5029)
DEVT:5032, ccGuess:5035, ccGet:5040, modelGet:5052, devInfo:5078, presBadge:5082, presPaint:5083, presSet:5084, presInit:5090, render:5106, goalHtml:5157, advHtml:5169, nowHtml:5186, turnPill:5217, isMob:5226, mobHead:5227, topHtml:5238, actLbl:5261, sideHtml:5262, handHtml:5298, curtainHtml:5324, winHtml:5328, pendingHtml:5332, prepHtml:5349

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5376)
dsMode:5377, dsWanted:5379, dzSig:5380, dzRoll:5381, dsCompactHtml:5400, dzNext:5428, dzAuto:5439, dzMode:5446, dsMount:5455, mav:5469, resultHtml:5470, rulesSecs:5524, rulesRender:5528, rulesOpen:5536, rulesClose:5542, helpHtml:5557, musShort:5577, musLabel:5578, musicWant:5581, musicSync:5582, isStandalone:5608, verStamp:5610, refreshRow:5611, gameRefresh:5616, installRow:5644, setSave:5655, applyTheme:5656, fwBind:5661, ecoOn:5685, ecoApply:5686, achLoad:5700, ST0:5701, achCheck:5702, statLine:5713, statsHtml:5728, replayHtml:5736, setHtml:5751

### Зал славы (Firebase hall/) (с 5769)
hallSave:5770

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5777)
logLocalGet:5779, logLocalPut:5780, devInfo:5781, logRec:5791, logSave:5799, logCsv:5805, logGate:5812, logLoad:5822, hallHtml:5843, hallLoad:5844, sha256hex:5861, admClose:5876, admOpen:5877, galInfo:5920, galPhotos:5922, galHtml:5923, galOpen:5932, galClose:5945, galStep:5946, qoOpen:5957, qoClose:5962

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 5963)
raceSeed:5964, raceBest:5965, swimBest:5966, miniHtml:5967, miniBind:5978, swimTop:5979, raceTop:5987, raceOpen:5996, raceClose:6002

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6003)
rlName:6005, rlCode:6006, rlRef:6007, rlRender:6008, rlErr:6009, rlInit:6010, rlPlayers:6017, liveHtml:6018, liveBind:6040, rlCreate:6055, rlJoin:6065, rlEnter:6079, rlStart:6095, rlOpenGame:6102, rlSend:6120, rlLeave:6125, duelStats:6134, duelWins:6135, miniShip:6138, shipLine:6139, shipPickHtml:6140, shipPickBind:6142, duelHtml:6143, duelBind:6148, duelOpen:6149, duelDone:6155, mduelStats:6162, mduelWins:6163, mduelHtml:6165, mduelBind:6171, mduelPlay:6172, swimSave:6184, raceSave:6191, newsSeen:6211, newsPopSeen:6212, newsMark:6213, newsItem:6214, newsHtml:6215, newsPopHtml:6216, notifyTurn:6244, hintHtml:6257, hintMark:6271, endAsk:6276, endAskClose:6283, bind:6284, nodePos:6345, mapBase:6350, mapVert:6361, vertify:6362, smokerSees:6377, dkBgSrc:6382, asp3On:6390, dkOn:6391, dkFocus:6392, dkSea:6398, dkImg:6399, dkArt:6401, dkWeather:6409, dkNeigh:6410, dkLabel:6411, dkAv:6416, dkWait:6418, dkOv:6419, dkShake:6421, dkFlash:6422, dkBanner:6423, dkSpot:6425, dkPlay:6488, dkEvents:6498, dkRender:6516, dkHintOk:6669, dkHintHide:6670, dkPreload:6672, dkWv:6677, dkFx:6691, dkZoomTo:6710, dkZoomApply:6715, dkSailLaftel:6735, deckLoader:6773, dkSail:6786, dkReveal:6821, navBfs:6830, navFor:6832, navPlan:6838, navDanger:6849, navRisk:6855, navName:6856, navQuick:6857, navOpen:6871, mapCourse:6902, navClose:6916, renderMap:6926, worldPreviewHtml:7019, seaInfo:7040, pickSteps:7041, autoSea:7045, seaTaken:7046, seaPick:7053, pickBar:7057, pickNudge:7061, heroHtml:7066, gdFind:7070, gdSteps:7071, gdClose:7095, gdDraw:7096, startGuide:7121, gdAsk:7127, secHash:7158, secretOk:7159, secretAsk:7160, charBtn:7167, chBtn:7170, chSnap:7174, chFlip:7175, chSndReset:7186, chVid:7187, chInfo:7222, modalKey:7224, setModalKeep:7225, renderSetup:7226, safeId:7326, genCode:7327, hashState:7328, encMove:7333, decMove:7334, doMove:7335, botTurnLock:7346, submit:7351, pushMove:7359, onMoves:7368, drain:7372, netRebuild:7393, startOnline:7403, streamTop:7414, streamSide:7422, tvScene:7429, tvDecks:7452, renderStream:7471, netWatch:7492, streamLeave:7511, netErr:7516, loadScript:7521, fbLoad:7522, fbDb:7527, localUid:7540, netInit:7541, netJoin:7552, reactShow:7582, reactSend:7587, reactSub:7593, setSeat:7612, netRollOrder:7616, netStart:7622, netLeave:7630, netBanner:7636, renderLobby:7641, bNeed:7722, bPirateNames:7723, bWithRng:7724, bOppSide:7725, bSimWin:7738, bCardCost:7749, bPasCost:7750, bPrep:7751, bPrepCtx:7796, bPrepFor:7822, bNb:7827, bMap:7832, bStepToward:7853, bTypeNodes:7860, bUnknown:7861, bHolders:7862, bAvgWin:7864, bPvpWin:7870, bL:7877, bGuardReady:7878, bFreePons:7882, bFlagSpot:7884, bAllFreePons:7890, bGoal:7892, bVal:7946, bPend:7951, bFromNode:8026, bTurnSimple:8034, bTurn:8061, bGal:8197, botMove:8203, botSchedule:8217

### V143: обучающая партия — с нуля до победы за пару ходов (с 8238)
tutIntro:8244, startTutorial:8252, tutTarget:8267, tutRestrict:8279, tutCoach:8284, tutFinale:8304, tutOffer:8312

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8321)
backStep:8322, saveWrite:8489, saveClear:8490, saveBegin:8491, saveMove:8492, resumeInfo:8494, resumeCardHtml:8500, resumeLocal:8507, resumeNet:8508, exitGame:8509, saveRestore:8520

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
