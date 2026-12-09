# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5767, 6478 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8847:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, GINT:2757, guardSpawn:2758, guardOpen:2764, guardDueNow:2765, guardNext:2768, guardMove:2773, ponRestore:2783, guardRelocate:2787, nodeNum:2803, locName:2804, flagCount:2805, playersAt:2806, gA:2812, gLimit:2813, guardFree:2815, guardOk:2816, mgMount:2819, mgFinish:2831, mgDraw:2838, keyVid:2882, guardTake:2901, guardP:2915, guardTrial:2917, gtOpen:2930, guardMind:2939, qlAvail:2947, qlStart:2948, qlGo:2952, qlWin:2957, kidDuel:2961, arrive:2973, tokenFx:2994, resolveFog:3010, hasTre:3017, jailEntry:3018, discardCard:3033, discardTre:3038, discardTre2:3048, TKN:3050, incomeRoll:3054, beginTurn:3077, galRoll:3108, eggOk:3110, penRoll:3111, dolRoll:3113, catRoll:3115, startTurnMain:3116, endTurn:3117, ridersAll:3138, RD:3139, adm:3140, plocOf:3142, akPath:3143, hardJail:3149, akainuDuels:3156, riderSeas:3167, lavaRain:3168, kizaruBlind:3204, fujiMarks:3223, admRetreat:3239, admDefeat:3244, akainuPhase:3260, akainuPhaseOne:3282, spawnMonster:3323, monsterReward:3331, startMonsterFight:3341, outAt:3363, outOf:3364, ponStored:3365, ponN:3366, outDrop:3367, outStorm:3368, outGate:3402, endRound:3412, isDock:3460, bdgK:3461, shipOf:3462, shipSteps:3463, shipName:3464, shipSync:3465, shipNew:3466, fleetOf:3467, shipOwned:3468, shipCount:3470, shipTaken:3471, shipShop:3472, giveLaser:3473, shipInfo:3474, shipLine0:3478, dockOpen:3479, dockBuy:3490, dockSwap:3498, dockUp:3506, ndKey:3520, ndWhy:3522, ndCan:3534, navalChallenge:3535, navalFightBot:3546, navalFight:3554, navalDone:3561, finShip:3578, imuFight:3594, teamSide:3610, teamApply:3615, teamPreps:3620, imuCoop:3621, imuTeam:3622, tkOk:3645, passItems:3646, passMenu:3652, passCards:3663, busterFights:3673, busterFight:3678, shipMount:3696, ndStart:3716, ndStop:3737, moveZunToSea:3752, setZun:3757, modeOf:3768, ownersKey:3770, searchStep:3771, doSearchEasy:3789, doSearchRoll:3805, rogerGold:3830, checkLaftelArrival:3837, coopLose:3843, win:3844, giveTask:3846, taskDone:3851, checkTasks:3866, giveCards:3878, statRoom:3882, mileGive:3883, mileStep:3887, treLeft:3891, giveRearm:3892, applyOpt:3897, taskReward:3904, evT:3909, evSlot:3910, cancelTask:3911, taskEvent:3915, marchCheck:3930, completeTask:3934, prepKey:3945, validPrep:3946, randomPrep:3956, sideFromPrep:3966, runDuel:3973, applyDuelCards:4031, duelChoice:4045, manualOk:4051, duelProbe:4052, duelDry:4053, mdClose:4054, mdKey:4056, manualDuel:4057, reqPrep:4155, startPvp:4158, afterPvp:4185, smokerArrest:4232, vaultCount:4243, smokerDeliver:4244, gadmFight:4252, huntPrice:4275, huntV:4279, huntIntro:4280, huntOf:4290, huntLoc:4291, huntPath:4292, huntPhase:4297, huntFight:4321, huntResolve:4330, pactOn:4347, dealText:4348, dealOk:4352, dealAsk:4354, bDeal:4365, dealSend:4373, dealCan:4374, dealOpen:4380, retreat:4397, riderTeamFight:4417, startNpcFight:4432, uniqueFight:4495, kingWill:4511, useTre:4520, bfsNear:4575, ownFlagNum:4580, actions:4582, act:4789, after:4796, $:4807, esc:4808, dmore:4810, duelSpect:4813, viewerNeeded:4819, ponFaceUrl:4831, ponDie:4845, fxRoll:4849, fxNavH:4851, fxMine:4860, incLock:4862, fxGate:4863, fxEvent:4869, fxGuard:4870, fxAkainu:4871, fxAbyssFound:4872, SPLV:4873, abfFx:4874, AKVID:4890, akFx:4891, KWVID:4913, kwFx:4914, wxSrc:4958, aquaFx:4960, admUnlock:4986, admMusicStart:4994, admMusicStop:5005, akTheme:5011, akScene:5033, ponFx:5057, ponGotFx:5070, grFx:5071, eventFx:5090, gojoSnd:5108, fxCard:5111, cardInfo:5113, cardFace:5120, cardFx:5133, fxBd:5163, fxAnchor:5169, botActing:5187, botSkipGo:5188, botSkipSync:5196, padSkip:5203, flushFx:5212, diceFx:5230, splitDice:5269

### сколько человек сейчас в игре (Firebase presence) (с 5272)
DEVT:5275, ccGuess:5278, ccGet:5283, modelGet:5295, devInfo:5321, presBadge:5325, presPaint:5326, presSet:5327, presInit:5333, render:5349, goalHtml:5400, advHtml:5412, nowHtml:5429, turnPill:5460, isMob:5469, mobHead:5470, topHtml:5481, actLbl:5504, sideHtml:5505, handHtml:5542, curtainHtml:5568, winHtml:5572, pendingHtml:5577, prepHtml:5594

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5621)
dsMode:5622, dsWanted:5624, dzSig:5625, dzRoll:5626, dsCompactHtml:5645, dzNext:5673, dzAuto:5684, dzMode:5691, dsMount:5700, mav:5714, resultHtml:5715, rulesSecs:5769, rulesRender:5773, rulesOpen:5781, rulesClose:5787, helpHtml:5802, musShort:5822, musLabel:5823, musicWant:5826, musicSync:5827, isStandalone:5853, verStamp:5855, refreshRow:5856, gameRefresh:5861, installRow:5889, setSave:5900, applyTheme:5901, fwBind:5906, ecoOn:5930, ecoApply:5931, achLoad:5945, ST0:5946, achCheck:5947, statLine:5958, statsHtml:5973, replayHtml:5981, setHtml:5996

### Зал славы (Firebase hall/) (с 6014)
hallSave:6015

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6022)
logLocalGet:6024, logLocalPut:6025, devInfo:6026, logRec:6036, logSave:6044, logCsv:6050, logGate:6057, logLoad:6067, hallHtml:6088, hallLoad:6089, sha256hex:6106, admClose:6121, admOpen:6122, galInfo:6165, galPhotos:6167, galHtml:6168, galOpen:6177, galClose:6190, galStep:6191, qoOpen:6202, qoClose:6207

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6208)
raceSeed:6209, raceBest:6210, swimBest:6211

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6212)
lsg:6215, msSeg:6216, msetupHtml:6217, msHtml:6223, msBind:6230, miniHtml:6236, miniBind:6247, swimTop:6248, raceTop:6256, raceOpen:6265, raceClose:6271

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6272)
rlName:6274, rlCode:6275, rlRef:6276, rlRender:6277, rlErr:6278, rlInit:6279, rlPlayers:6286, liveHtml:6287, liveBind:6309, rlCreate:6324, rlJoin:6334, rlEnter:6348, rlStart:6364, rlOpenGame:6371, rlSend:6389, rlLeave:6394, duelStats:6403, duelWins:6404, miniShip:6407, shipLine:6408, shipPickHtml:6409, shipPickBind:6411, duelHtml:6412, duelBind:6417, duelOpen:6418, duelDone:6424, mduelStats:6431, mduelWins:6432, mduelHtml:6434, mduelBind:6440, mduelPlay:6441, swimSave:6453, raceSave:6460, newsSeen:6480, newsPopSeen:6481, newsMark:6482, newsItem:6483, newsHtml:6484, newsPopHtml:6485, notifyTurn:6513, hintHtml:6526, hintMark:6540, endAsk:6545, endAskClose:6552, bind:6553, nodePos:6615, mapBase:6620, mapVert:6631, vertify:6632, smokerSees:6647, dkBgSrc:6667, asp3On:6675, dkOn:6676, dkFocus:6677, dkSea:6683, dkImg:6684, dkArt:6686, dkWeather:6697, dkNeigh:6698, dkLabel:6699, dkAv:6705, dkWait:6707, dkOv:6708, dkShake:6710, dkFlash:6711, dkBanner:6712, dkSpot:6714, dkPlay:6777, dkEvents:6787, dkRender:6805, dkHintOk:6959, dkHintHide:6960, dkPreload:6962, dkWv:6967, dkFx:6981, dkZoomTo:7000, dkZoomApply:7005, dkSailLaftel:7025, deckLoader:7063, dkSail:7076, dkReveal:7111, navBfs:7120, navFor:7122, navPlan:7128, navDanger:7139, navRisk:7145, navName:7146, navQuick:7147, navOpen:7161, mapCourse:7192, navClose:7206, renderMap:7216, worldPreviewHtml:7309, seaInfo:7330, pickSteps:7331, autoSea:7335, seaTaken:7336, seaPick:7343, pickBar:7347, pickNudge:7351, heroHtml:7356, gdFind:7360, gdSteps:7361, gdClose:7385, gdDraw:7386, startGuide:7411, gdAsk:7417, secHash:7448, secretOk:7449, secretAsk:7450, charBtn:7457, chBtn:7460, chSnap:7464, chFlip:7465, chSndReset:7476, chVid:7477, chInfo:7512, modalKey:7514, setModalKeep:7515, renderSetup:7516, safeId:7617, genCode:7618, hashState:7619, encMove:7624, decMove:7625, doMove:7626, botTurnLock:7637, submit:7642, pushMove:7650, onMoves:7659, drain:7663, netRebuild:7684, startOnline:7694, streamTop:7705, streamSide:7713, tvScene:7720, tvDecks:7743, renderStream:7762, netWatch:7783, streamLeave:7802, netErr:7807, loadScript:7812, fbLoad:7813, fbDb:7818, localUid:7831, netInit:7832, netJoin:7843, reactShow:7873, reactSend:7878, reactSub:7884, setSeat:7903, netRollOrder:7907, netStart:7913, netLeave:7921, netBanner:7927, renderLobby:7932, bNeed:8013, bPirateNames:8014, bWithRng:8015, bOppSide:8016, bSimWin:8029, bCardCost:8040, bPasCost:8041, bPrep:8042, bPrepCtx:8087, bPrepFor:8113, bNb:8118, bMap:8123, bStepToward:8144, bTypeNodes:8151, bUnknown:8152, bHolders:8153, bAvgWin:8155, bPvpWin:8161, bL:8168, bGuardReady:8169, bFreePons:8173, bFlagSpot:8175, bAllFreePons:8181, bGoal:8183, bVal:8237, bPend:8242, bFromNode:8317, bTurnSimple:8325, bTurn:8352, bGal:8488, botMove:8494, botSchedule:8508

### V143: обучающая партия — с нуля до победы за пару ходов (с 8529)
tutIntro:8535, startTutorial:8543, tutTarget:8558, tutRestrict:8570, tutCoach:8575, tutFinale:8595, tutOffer:8603

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8612)
backStep:8613, saveWrite:8780, saveClear:8781, saveBegin:8782, saveMove:8783, resumeInfo:8785, resumeCardHtml:8791, resumeLocal:8798, resumeNet:8799, exitGame:8800, saveRestore:8811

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
