# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5718, 6429 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8798:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2772, ponRestore:2782, guardRelocate:2786, nodeNum:2802, locName:2803, flagCount:2804, playersAt:2805, gA:2811, gLimit:2812, guardFree:2814, guardOk:2815, mgMount:2818, mgFinish:2830, mgDraw:2837, keyVid:2881, guardTake:2900, guardP:2914, guardTrial:2916, gtOpen:2929, guardMind:2938, qlAvail:2946, qlStart:2947, qlGo:2951, qlWin:2956, kidDuel:2960, arrive:2972, tokenFx:2993, resolveFog:3009, hasTre:3016, jailEntry:3017, discardCard:3032, discardTre:3037, discardTre2:3047, TKN:3049, incomeRoll:3053, beginTurn:3076, galRoll:3107, eggOk:3109, penRoll:3110, dolRoll:3112, catRoll:3114, startTurnMain:3115, endTurn:3116, ridersAll:3137, RD:3138, adm:3139, plocOf:3141, akPath:3142, hardJail:3148, akainuDuels:3155, riderSeas:3165, lavaRain:3166, kizaruBlind:3202, fujiMarks:3221, admRetreat:3237, admDefeat:3242, akainuPhase:3258, akainuPhaseOne:3280, spawnMonster:3321, monsterReward:3329, startMonsterFight:3339, outAt:3361, outOf:3362, ponStored:3363, ponN:3364, outDrop:3365, outStorm:3366, outGate:3400, endRound:3410, isDock:3458, bdgK:3459, shipOf:3460, shipSteps:3461, shipName:3462, shipSync:3463, shipNew:3464, fleetOf:3465, shipOwned:3466, shipCount:3468, shipTaken:3469, shipShop:3470, giveLaser:3471, shipInfo:3472, shipLine0:3476, dockOpen:3477, dockBuy:3488, dockSwap:3496, dockUp:3504, ndKey:3518, ndWhy:3520, ndCan:3532, navalChallenge:3533, navalFightBot:3544, navalFight:3552, navalDone:3559, finShip:3576, imuFight:3592, imuCoop:3607, imuTeam:3608, passCards:3634, busterFights:3644, busterFight:3649, shipMount:3667, ndStart:3687, ndStop:3708, moveZunToSea:3723, setZun:3728, modeOf:3739, ownersKey:3741, searchStep:3742, doSearchEasy:3760, doSearchRoll:3776, rogerGold:3801, checkLaftelArrival:3808, coopLose:3814, win:3815, giveTask:3817, taskDone:3822, checkTasks:3837, giveCards:3849, statRoom:3853, mileGive:3854, mileStep:3858, treLeft:3862, giveRearm:3863, applyOpt:3868, taskReward:3875, evT:3880, evSlot:3881, cancelTask:3882, taskEvent:3886, marchCheck:3901, completeTask:3905, prepKey:3916, validPrep:3917, randomPrep:3927, sideFromPrep:3937, runDuel:3944, applyDuelCards:4002, duelChoice:4016, manualOk:4022, duelProbe:4023, duelDry:4024, mdClose:4025, mdKey:4027, manualDuel:4028, reqPrep:4126, startPvp:4129, afterPvp:4156, smokerArrest:4203, vaultCount:4214, smokerDeliver:4215, gadmFight:4223, huntPrice:4246, huntV:4250, huntIntro:4251, huntOf:4261, huntLoc:4262, huntPath:4263, huntPhase:4268, huntFight:4292, huntResolve:4301, pactOn:4318, dealText:4319, dealOk:4323, dealAsk:4325, bDeal:4336, dealSend:4344, dealCan:4345, dealOpen:4351, retreat:4368, startNpcFight:4388, uniqueFight:4450, kingWill:4466, useTre:4475, bfsNear:4530, ownFlagNum:4535, actions:4537, act:4740, after:4747, $:4758, esc:4759, dmore:4761, duelSpect:4764, viewerNeeded:4770, ponFaceUrl:4782, ponDie:4796, fxRoll:4800, fxNavH:4802, fxMine:4811, incLock:4813, fxGate:4814, fxEvent:4820, fxGuard:4821, fxAkainu:4822, fxAbyssFound:4823, SPLV:4824, abfFx:4825, AKVID:4841, akFx:4842, KWVID:4864, kwFx:4865, wxSrc:4909, aquaFx:4911, admUnlock:4937, admMusicStart:4945, admMusicStop:4956, akTheme:4962, akScene:4984, ponFx:5008, ponGotFx:5021, grFx:5022, eventFx:5041, gojoSnd:5059, fxCard:5062, cardInfo:5064, cardFace:5071, cardFx:5084, fxBd:5114, fxAnchor:5120, botActing:5138, botSkipGo:5139, botSkipSync:5147, padSkip:5154, flushFx:5163, diceFx:5181, splitDice:5220

### сколько человек сейчас в игре (Firebase presence) (с 5223)
DEVT:5226, ccGuess:5229, ccGet:5234, modelGet:5246, devInfo:5272, presBadge:5276, presPaint:5277, presSet:5278, presInit:5284, render:5300, goalHtml:5351, advHtml:5363, nowHtml:5380, turnPill:5411, isMob:5420, mobHead:5421, topHtml:5432, actLbl:5455, sideHtml:5456, handHtml:5493, curtainHtml:5519, winHtml:5523, pendingHtml:5528, prepHtml:5545

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5572)
dsMode:5573, dsWanted:5575, dzSig:5576, dzRoll:5577, dsCompactHtml:5596, dzNext:5624, dzAuto:5635, dzMode:5642, dsMount:5651, mav:5665, resultHtml:5666, rulesSecs:5720, rulesRender:5724, rulesOpen:5732, rulesClose:5738, helpHtml:5753, musShort:5773, musLabel:5774, musicWant:5777, musicSync:5778, isStandalone:5804, verStamp:5806, refreshRow:5807, gameRefresh:5812, installRow:5840, setSave:5851, applyTheme:5852, fwBind:5857, ecoOn:5881, ecoApply:5882, achLoad:5896, ST0:5897, achCheck:5898, statLine:5909, statsHtml:5924, replayHtml:5932, setHtml:5947

### Зал славы (Firebase hall/) (с 5965)
hallSave:5966

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5973)
logLocalGet:5975, logLocalPut:5976, devInfo:5977, logRec:5987, logSave:5995, logCsv:6001, logGate:6008, logLoad:6018, hallHtml:6039, hallLoad:6040, sha256hex:6057, admClose:6072, admOpen:6073, galInfo:6116, galPhotos:6118, galHtml:6119, galOpen:6128, galClose:6141, galStep:6142, qoOpen:6153, qoClose:6158

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6159)
raceSeed:6160, raceBest:6161, swimBest:6162

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6163)
lsg:6166, msSeg:6167, msetupHtml:6168, msHtml:6174, msBind:6181, miniHtml:6187, miniBind:6198, swimTop:6199, raceTop:6207, raceOpen:6216, raceClose:6222

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6223)
rlName:6225, rlCode:6226, rlRef:6227, rlRender:6228, rlErr:6229, rlInit:6230, rlPlayers:6237, liveHtml:6238, liveBind:6260, rlCreate:6275, rlJoin:6285, rlEnter:6299, rlStart:6315, rlOpenGame:6322, rlSend:6340, rlLeave:6345, duelStats:6354, duelWins:6355, miniShip:6358, shipLine:6359, shipPickHtml:6360, shipPickBind:6362, duelHtml:6363, duelBind:6368, duelOpen:6369, duelDone:6375, mduelStats:6382, mduelWins:6383, mduelHtml:6385, mduelBind:6391, mduelPlay:6392, swimSave:6404, raceSave:6411, newsSeen:6431, newsPopSeen:6432, newsMark:6433, newsItem:6434, newsHtml:6435, newsPopHtml:6436, notifyTurn:6464, hintHtml:6477, hintMark:6491, endAsk:6496, endAskClose:6503, bind:6504, nodePos:6566, mapBase:6571, mapVert:6582, vertify:6583, smokerSees:6598, dkBgSrc:6618, asp3On:6626, dkOn:6627, dkFocus:6628, dkSea:6634, dkImg:6635, dkArt:6637, dkWeather:6648, dkNeigh:6649, dkLabel:6650, dkAv:6656, dkWait:6658, dkOv:6659, dkShake:6661, dkFlash:6662, dkBanner:6663, dkSpot:6665, dkPlay:6728, dkEvents:6738, dkRender:6756, dkHintOk:6910, dkHintHide:6911, dkPreload:6913, dkWv:6918, dkFx:6932, dkZoomTo:6951, dkZoomApply:6956, dkSailLaftel:6976, deckLoader:7014, dkSail:7027, dkReveal:7062, navBfs:7071, navFor:7073, navPlan:7079, navDanger:7090, navRisk:7096, navName:7097, navQuick:7098, navOpen:7112, mapCourse:7143, navClose:7157, renderMap:7167, worldPreviewHtml:7260, seaInfo:7281, pickSteps:7282, autoSea:7286, seaTaken:7287, seaPick:7294, pickBar:7298, pickNudge:7302, heroHtml:7307, gdFind:7311, gdSteps:7312, gdClose:7336, gdDraw:7337, startGuide:7362, gdAsk:7368, secHash:7399, secretOk:7400, secretAsk:7401, charBtn:7408, chBtn:7411, chSnap:7415, chFlip:7416, chSndReset:7427, chVid:7428, chInfo:7463, modalKey:7465, setModalKeep:7466, renderSetup:7467, safeId:7568, genCode:7569, hashState:7570, encMove:7575, decMove:7576, doMove:7577, botTurnLock:7588, submit:7593, pushMove:7601, onMoves:7610, drain:7614, netRebuild:7635, startOnline:7645, streamTop:7656, streamSide:7664, tvScene:7671, tvDecks:7694, renderStream:7713, netWatch:7734, streamLeave:7753, netErr:7758, loadScript:7763, fbLoad:7764, fbDb:7769, localUid:7782, netInit:7783, netJoin:7794, reactShow:7824, reactSend:7829, reactSub:7835, setSeat:7854, netRollOrder:7858, netStart:7864, netLeave:7872, netBanner:7878, renderLobby:7883, bNeed:7964, bPirateNames:7965, bWithRng:7966, bOppSide:7967, bSimWin:7980, bCardCost:7991, bPasCost:7992, bPrep:7993, bPrepCtx:8038, bPrepFor:8064, bNb:8069, bMap:8074, bStepToward:8095, bTypeNodes:8102, bUnknown:8103, bHolders:8104, bAvgWin:8106, bPvpWin:8112, bL:8119, bGuardReady:8120, bFreePons:8124, bFlagSpot:8126, bAllFreePons:8132, bGoal:8134, bVal:8188, bPend:8193, bFromNode:8268, bTurnSimple:8276, bTurn:8303, bGal:8439, botMove:8445, botSchedule:8459

### V143: обучающая партия — с нуля до победы за пару ходов (с 8480)
tutIntro:8486, startTutorial:8494, tutTarget:8509, tutRestrict:8521, tutCoach:8526, tutFinale:8546, tutOffer:8554

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8563)
backStep:8564, saveWrite:8731, saveClear:8732, saveBegin:8733, saveMove:8734, resumeInfo:8736, resumeCardHtml:8742, resumeLocal:8749, resumeNet:8750, exitGame:8751, saveRestore:8762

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
