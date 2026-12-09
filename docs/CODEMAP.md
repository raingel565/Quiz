# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5610, 6321 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8687:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, walled:2717, nbrsOf:2718, revealed:2726, drawToken:2727, guardPlace:2741, guardSpawn:2755, guardOpen:2761, guardDueNow:2762, guardNext:2765, guardMove:2769, nodeNum:2779, locName:2780, flagCount:2781, playersAt:2782, gA:2788, gLimit:2789, guardFree:2791, guardOk:2792, mgMount:2795, mgFinish:2807, mgDraw:2814, keyVid:2858, guardTake:2877, guardP:2891, guardTrial:2893, gtOpen:2906, guardMind:2915, qlAvail:2923, qlStart:2924, qlGo:2928, qlWin:2933, kidDuel:2937, arrive:2949, tokenFx:2969, resolveFog:2985, hasTre:2992, jailEntry:2993, discardCard:3008, discardTre:3013, discardTre2:3023, TKN:3025, incomeRoll:3029, beginTurn:3052, galRoll:3083, eggOk:3085, penRoll:3086, dolRoll:3088, catRoll:3090, startTurnMain:3091, endTurn:3092, adm:3111, plocOf:3113, akPath:3114, hardJail:3120, akainuDuels:3127, lavaRain:3137, kizaruBlind:3171, fujiMarks:3187, admRetreat:3200, admDefeat:3205, akainuPhase:3217, spawnMonster:3258, monsterReward:3266, startMonsterFight:3276, outAt:3298, outOf:3299, ponStored:3300, ponN:3301, outDrop:3302, outStorm:3303, outGate:3337, endRound:3347, isDock:3391, bdgK:3392, shipOf:3393, shipSteps:3394, shipName:3395, shipSync:3396, shipNew:3397, fleetOf:3398, shipOwned:3399, shipCount:3401, shipTaken:3402, shipShop:3403, giveLaser:3404, shipInfo:3405, shipLine0:3409, dockOpen:3410, dockBuy:3421, dockSwap:3429, dockUp:3437, ndKey:3451, ndWhy:3453, ndCan:3465, navalChallenge:3466, navalFightBot:3477, navalFight:3485, navalDone:3492, finShip:3509, imuFight:3525, busterFights:3540, busterFight:3545, shipMount:3563, ndStart:3583, ndStop:3604, moveZunToSea:3619, setZun:3624, modeOf:3635, ownersKey:3637, searchStep:3638, doSearchEasy:3655, doSearchRoll:3671, rogerGold:3696, checkLaftelArrival:3703, win:3709, giveTask:3711, taskDone:3716, checkTasks:3731, giveCards:3743, statRoom:3747, mileGive:3748, mileStep:3752, treLeft:3756, giveRearm:3757, applyOpt:3762, taskReward:3769, evT:3774, evSlot:3775, cancelTask:3776, taskEvent:3780, marchCheck:3795, completeTask:3799, prepKey:3810, validPrep:3811, randomPrep:3821, sideFromPrep:3831, runDuel:3838, applyDuelCards:3896, duelChoice:3910, manualOk:3916, duelProbe:3917, duelDry:3918, mdClose:3919, mdKey:3921, manualDuel:3922, reqPrep:4020, startPvp:4023, afterPvp:4050, smokerArrest:4097, vaultCount:4108, smokerDeliver:4109, gadmFight:4117, huntPrice:4140, huntV:4144, huntIntro:4145, huntOf:4155, huntLoc:4156, huntPath:4157, huntPhase:4162, huntFight:4186, huntResolve:4195, pactOn:4212, dealText:4213, dealOk:4217, dealAsk:4219, bDeal:4230, dealSend:4238, dealCan:4239, dealOpen:4245, retreat:4262, startNpcFight:4282, uniqueFight:4344, kingWill:4360, useTre:4369, bfsNear:4424, ownFlagNum:4429, actions:4431, act:4633, after:4640, $:4651, esc:4652, dmore:4654, duelSpect:4657, viewerNeeded:4663, ponFaceUrl:4675, ponDie:4689, fxRoll:4693, fxNavH:4695, fxMine:4704, incLock:4706, fxGate:4707, fxEvent:4713, fxGuard:4714, fxAkainu:4715, fxAbyssFound:4716, SPLV:4717, abfFx:4718, AKVID:4734, akFx:4735, kwFx:4758, wxSrc:4802, aquaFx:4804, admUnlock:4830, admMusicStart:4838, admMusicStop:4849, akTheme:4855, akScene:4877, ponFx:4901, ponGotFx:4914, grFx:4915, eventFx:4934, gojoSnd:4952, fxCard:4955, cardInfo:4957, cardFace:4964, cardFx:4977, fxBd:5007, fxAnchor:5013, botActing:5031, botSkipGo:5032, botSkipSync:5040, padSkip:5047, flushFx:5056, diceFx:5074, splitDice:5113

### сколько человек сейчас в игре (Firebase presence) (с 5116)
DEVT:5119, ccGuess:5122, ccGet:5127, modelGet:5139, devInfo:5165, presBadge:5169, presPaint:5170, presSet:5171, presInit:5177, render:5193, goalHtml:5244, advHtml:5256, nowHtml:5273, turnPill:5304, isMob:5313, mobHead:5314, topHtml:5325, actLbl:5348, sideHtml:5349, handHtml:5386, curtainHtml:5412, winHtml:5416, pendingHtml:5420, prepHtml:5437

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5464)
dsMode:5465, dsWanted:5467, dzSig:5468, dzRoll:5469, dsCompactHtml:5488, dzNext:5516, dzAuto:5527, dzMode:5534, dsMount:5543, mav:5557, resultHtml:5558, rulesSecs:5612, rulesRender:5616, rulesOpen:5624, rulesClose:5630, helpHtml:5645, musShort:5665, musLabel:5666, musicWant:5669, musicSync:5670, isStandalone:5696, verStamp:5698, refreshRow:5699, gameRefresh:5704, installRow:5732, setSave:5743, applyTheme:5744, fwBind:5749, ecoOn:5773, ecoApply:5774, achLoad:5788, ST0:5789, achCheck:5790, statLine:5801, statsHtml:5816, replayHtml:5824, setHtml:5839

### Зал славы (Firebase hall/) (с 5857)
hallSave:5858

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5865)
logLocalGet:5867, logLocalPut:5868, devInfo:5869, logRec:5879, logSave:5887, logCsv:5893, logGate:5900, logLoad:5910, hallHtml:5931, hallLoad:5932, sha256hex:5949, admClose:5964, admOpen:5965, galInfo:6008, galPhotos:6010, galHtml:6011, galOpen:6020, galClose:6033, galStep:6034, qoOpen:6045, qoClose:6050

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6051)
raceSeed:6052, raceBest:6053, swimBest:6054

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6055)
lsg:6058, msSeg:6059, msetupHtml:6060, msHtml:6066, msBind:6073, miniHtml:6079, miniBind:6090, swimTop:6091, raceTop:6099, raceOpen:6108, raceClose:6114

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6115)
rlName:6117, rlCode:6118, rlRef:6119, rlRender:6120, rlErr:6121, rlInit:6122, rlPlayers:6129, liveHtml:6130, liveBind:6152, rlCreate:6167, rlJoin:6177, rlEnter:6191, rlStart:6207, rlOpenGame:6214, rlSend:6232, rlLeave:6237, duelStats:6246, duelWins:6247, miniShip:6250, shipLine:6251, shipPickHtml:6252, shipPickBind:6254, duelHtml:6255, duelBind:6260, duelOpen:6261, duelDone:6267, mduelStats:6274, mduelWins:6275, mduelHtml:6277, mduelBind:6283, mduelPlay:6284, swimSave:6296, raceSave:6303, newsSeen:6323, newsPopSeen:6324, newsMark:6325, newsItem:6326, newsHtml:6327, newsPopHtml:6328, notifyTurn:6356, hintHtml:6369, hintMark:6383, endAsk:6388, endAskClose:6395, bind:6396, nodePos:6458, mapBase:6463, mapVert:6474, vertify:6475, smokerSees:6490, dkBgSrc:6510, asp3On:6518, dkOn:6519, dkFocus:6520, dkSea:6526, dkImg:6527, dkArt:6529, dkWeather:6538, dkNeigh:6539, dkLabel:6540, dkAv:6546, dkWait:6548, dkOv:6549, dkShake:6551, dkFlash:6552, dkBanner:6553, dkSpot:6555, dkPlay:6618, dkEvents:6628, dkRender:6646, dkHintOk:6800, dkHintHide:6801, dkPreload:6803, dkWv:6808, dkFx:6822, dkZoomTo:6841, dkZoomApply:6846, dkSailLaftel:6866, deckLoader:6904, dkSail:6917, dkReveal:6952, navBfs:6961, navFor:6963, navPlan:6969, navDanger:6980, navRisk:6986, navName:6987, navQuick:6988, navOpen:7002, mapCourse:7033, navClose:7047, renderMap:7057, worldPreviewHtml:7150, seaInfo:7171, pickSteps:7172, autoSea:7176, seaTaken:7177, seaPick:7184, pickBar:7188, pickNudge:7192, heroHtml:7197, gdFind:7201, gdSteps:7202, gdClose:7226, gdDraw:7227, startGuide:7252, gdAsk:7258, secHash:7289, secretOk:7290, secretAsk:7291, charBtn:7298, chBtn:7301, chSnap:7305, chFlip:7306, chSndReset:7317, chVid:7318, chInfo:7353, modalKey:7355, setModalKeep:7356, renderSetup:7357, safeId:7457, genCode:7458, hashState:7459, encMove:7464, decMove:7465, doMove:7466, botTurnLock:7477, submit:7482, pushMove:7490, onMoves:7499, drain:7503, netRebuild:7524, startOnline:7534, streamTop:7545, streamSide:7553, tvScene:7560, tvDecks:7583, renderStream:7602, netWatch:7623, streamLeave:7642, netErr:7647, loadScript:7652, fbLoad:7653, fbDb:7658, localUid:7671, netInit:7672, netJoin:7683, reactShow:7713, reactSend:7718, reactSub:7724, setSeat:7743, netRollOrder:7747, netStart:7753, netLeave:7761, netBanner:7767, renderLobby:7772, bNeed:7853, bPirateNames:7854, bWithRng:7855, bOppSide:7856, bSimWin:7869, bCardCost:7880, bPasCost:7881, bPrep:7882, bPrepCtx:7927, bPrepFor:7953, bNb:7958, bMap:7963, bStepToward:7984, bTypeNodes:7991, bUnknown:7992, bHolders:7993, bAvgWin:7995, bPvpWin:8001, bL:8008, bGuardReady:8009, bFreePons:8013, bFlagSpot:8015, bAllFreePons:8021, bGoal:8023, bVal:8077, bPend:8082, bFromNode:8157, bTurnSimple:8165, bTurn:8192, bGal:8328, botMove:8334, botSchedule:8348

### V143: обучающая партия — с нуля до победы за пару ходов (с 8369)
tutIntro:8375, startTutorial:8383, tutTarget:8398, tutRestrict:8410, tutCoach:8415, tutFinale:8435, tutOffer:8443

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8452)
backStep:8453, saveWrite:8620, saveClear:8621, saveBegin:8622, saveMove:8623, resumeInfo:8625, resumeCardHtml:8631, resumeLocal:8638, resumeNet:8639, exitGame:8640, saveRestore:8651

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
