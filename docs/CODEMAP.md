# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5743, 6454 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8823:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2772, ponRestore:2782, guardRelocate:2786, nodeNum:2802, locName:2803, flagCount:2804, playersAt:2805, gA:2811, gLimit:2812, guardFree:2814, guardOk:2815, mgMount:2818, mgFinish:2830, mgDraw:2837, keyVid:2881, guardTake:2900, guardP:2914, guardTrial:2916, gtOpen:2929, guardMind:2938, qlAvail:2946, qlStart:2947, qlGo:2951, qlWin:2956, kidDuel:2960, arrive:2972, tokenFx:2993, resolveFog:3009, hasTre:3016, jailEntry:3017, discardCard:3032, discardTre:3037, discardTre2:3047, TKN:3049, incomeRoll:3053, beginTurn:3076, galRoll:3107, eggOk:3109, penRoll:3110, dolRoll:3112, catRoll:3114, startTurnMain:3115, endTurn:3116, ridersAll:3137, RD:3138, adm:3139, plocOf:3141, akPath:3142, hardJail:3148, akainuDuels:3155, riderSeas:3165, lavaRain:3166, kizaruBlind:3202, fujiMarks:3221, admRetreat:3237, admDefeat:3242, akainuPhase:3258, akainuPhaseOne:3280, spawnMonster:3321, monsterReward:3329, startMonsterFight:3339, outAt:3361, outOf:3362, ponStored:3363, ponN:3364, outDrop:3365, outStorm:3366, outGate:3400, endRound:3410, isDock:3458, bdgK:3459, shipOf:3460, shipSteps:3461, shipName:3462, shipSync:3463, shipNew:3464, fleetOf:3465, shipOwned:3466, shipCount:3468, shipTaken:3469, shipShop:3470, giveLaser:3471, shipInfo:3472, shipLine0:3476, dockOpen:3477, dockBuy:3488, dockSwap:3496, dockUp:3504, ndKey:3518, ndWhy:3520, ndCan:3532, navalChallenge:3533, navalFightBot:3544, navalFight:3552, navalDone:3559, finShip:3576, imuFight:3592, imuCoop:3607, imuTeam:3608, tkOk:3637, passItems:3638, passMenu:3644, passCards:3655, busterFights:3665, busterFight:3670, shipMount:3688, ndStart:3708, ndStop:3729, moveZunToSea:3744, setZun:3749, modeOf:3760, ownersKey:3762, searchStep:3763, doSearchEasy:3781, doSearchRoll:3797, rogerGold:3822, checkLaftelArrival:3829, coopLose:3835, win:3836, giveTask:3838, taskDone:3843, checkTasks:3858, giveCards:3870, statRoom:3874, mileGive:3875, mileStep:3879, treLeft:3883, giveRearm:3884, applyOpt:3889, taskReward:3896, evT:3901, evSlot:3902, cancelTask:3903, taskEvent:3907, marchCheck:3922, completeTask:3926, prepKey:3937, validPrep:3938, randomPrep:3948, sideFromPrep:3958, runDuel:3965, applyDuelCards:4023, duelChoice:4037, manualOk:4043, duelProbe:4044, duelDry:4045, mdClose:4046, mdKey:4048, manualDuel:4049, reqPrep:4147, startPvp:4150, afterPvp:4177, smokerArrest:4224, vaultCount:4235, smokerDeliver:4236, gadmFight:4244, huntPrice:4267, huntV:4271, huntIntro:4272, huntOf:4282, huntLoc:4283, huntPath:4284, huntPhase:4289, huntFight:4313, huntResolve:4322, pactOn:4339, dealText:4340, dealOk:4344, dealAsk:4346, bDeal:4357, dealSend:4365, dealCan:4366, dealOpen:4372, retreat:4389, startNpcFight:4409, uniqueFight:4471, kingWill:4487, useTre:4496, bfsNear:4551, ownFlagNum:4556, actions:4558, act:4765, after:4772, $:4783, esc:4784, dmore:4786, duelSpect:4789, viewerNeeded:4795, ponFaceUrl:4807, ponDie:4821, fxRoll:4825, fxNavH:4827, fxMine:4836, incLock:4838, fxGate:4839, fxEvent:4845, fxGuard:4846, fxAkainu:4847, fxAbyssFound:4848, SPLV:4849, abfFx:4850, AKVID:4866, akFx:4867, KWVID:4889, kwFx:4890, wxSrc:4934, aquaFx:4936, admUnlock:4962, admMusicStart:4970, admMusicStop:4981, akTheme:4987, akScene:5009, ponFx:5033, ponGotFx:5046, grFx:5047, eventFx:5066, gojoSnd:5084, fxCard:5087, cardInfo:5089, cardFace:5096, cardFx:5109, fxBd:5139, fxAnchor:5145, botActing:5163, botSkipGo:5164, botSkipSync:5172, padSkip:5179, flushFx:5188, diceFx:5206, splitDice:5245

### сколько человек сейчас в игре (Firebase presence) (с 5248)
DEVT:5251, ccGuess:5254, ccGet:5259, modelGet:5271, devInfo:5297, presBadge:5301, presPaint:5302, presSet:5303, presInit:5309, render:5325, goalHtml:5376, advHtml:5388, nowHtml:5405, turnPill:5436, isMob:5445, mobHead:5446, topHtml:5457, actLbl:5480, sideHtml:5481, handHtml:5518, curtainHtml:5544, winHtml:5548, pendingHtml:5553, prepHtml:5570

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5597)
dsMode:5598, dsWanted:5600, dzSig:5601, dzRoll:5602, dsCompactHtml:5621, dzNext:5649, dzAuto:5660, dzMode:5667, dsMount:5676, mav:5690, resultHtml:5691, rulesSecs:5745, rulesRender:5749, rulesOpen:5757, rulesClose:5763, helpHtml:5778, musShort:5798, musLabel:5799, musicWant:5802, musicSync:5803, isStandalone:5829, verStamp:5831, refreshRow:5832, gameRefresh:5837, installRow:5865, setSave:5876, applyTheme:5877, fwBind:5882, ecoOn:5906, ecoApply:5907, achLoad:5921, ST0:5922, achCheck:5923, statLine:5934, statsHtml:5949, replayHtml:5957, setHtml:5972

### Зал славы (Firebase hall/) (с 5990)
hallSave:5991

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5998)
logLocalGet:6000, logLocalPut:6001, devInfo:6002, logRec:6012, logSave:6020, logCsv:6026, logGate:6033, logLoad:6043, hallHtml:6064, hallLoad:6065, sha256hex:6082, admClose:6097, admOpen:6098, galInfo:6141, galPhotos:6143, galHtml:6144, galOpen:6153, galClose:6166, galStep:6167, qoOpen:6178, qoClose:6183

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6184)
raceSeed:6185, raceBest:6186, swimBest:6187

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6188)
lsg:6191, msSeg:6192, msetupHtml:6193, msHtml:6199, msBind:6206, miniHtml:6212, miniBind:6223, swimTop:6224, raceTop:6232, raceOpen:6241, raceClose:6247

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6248)
rlName:6250, rlCode:6251, rlRef:6252, rlRender:6253, rlErr:6254, rlInit:6255, rlPlayers:6262, liveHtml:6263, liveBind:6285, rlCreate:6300, rlJoin:6310, rlEnter:6324, rlStart:6340, rlOpenGame:6347, rlSend:6365, rlLeave:6370, duelStats:6379, duelWins:6380, miniShip:6383, shipLine:6384, shipPickHtml:6385, shipPickBind:6387, duelHtml:6388, duelBind:6393, duelOpen:6394, duelDone:6400, mduelStats:6407, mduelWins:6408, mduelHtml:6410, mduelBind:6416, mduelPlay:6417, swimSave:6429, raceSave:6436, newsSeen:6456, newsPopSeen:6457, newsMark:6458, newsItem:6459, newsHtml:6460, newsPopHtml:6461, notifyTurn:6489, hintHtml:6502, hintMark:6516, endAsk:6521, endAskClose:6528, bind:6529, nodePos:6591, mapBase:6596, mapVert:6607, vertify:6608, smokerSees:6623, dkBgSrc:6643, asp3On:6651, dkOn:6652, dkFocus:6653, dkSea:6659, dkImg:6660, dkArt:6662, dkWeather:6673, dkNeigh:6674, dkLabel:6675, dkAv:6681, dkWait:6683, dkOv:6684, dkShake:6686, dkFlash:6687, dkBanner:6688, dkSpot:6690, dkPlay:6753, dkEvents:6763, dkRender:6781, dkHintOk:6935, dkHintHide:6936, dkPreload:6938, dkWv:6943, dkFx:6957, dkZoomTo:6976, dkZoomApply:6981, dkSailLaftel:7001, deckLoader:7039, dkSail:7052, dkReveal:7087, navBfs:7096, navFor:7098, navPlan:7104, navDanger:7115, navRisk:7121, navName:7122, navQuick:7123, navOpen:7137, mapCourse:7168, navClose:7182, renderMap:7192, worldPreviewHtml:7285, seaInfo:7306, pickSteps:7307, autoSea:7311, seaTaken:7312, seaPick:7319, pickBar:7323, pickNudge:7327, heroHtml:7332, gdFind:7336, gdSteps:7337, gdClose:7361, gdDraw:7362, startGuide:7387, gdAsk:7393, secHash:7424, secretOk:7425, secretAsk:7426, charBtn:7433, chBtn:7436, chSnap:7440, chFlip:7441, chSndReset:7452, chVid:7453, chInfo:7488, modalKey:7490, setModalKeep:7491, renderSetup:7492, safeId:7593, genCode:7594, hashState:7595, encMove:7600, decMove:7601, doMove:7602, botTurnLock:7613, submit:7618, pushMove:7626, onMoves:7635, drain:7639, netRebuild:7660, startOnline:7670, streamTop:7681, streamSide:7689, tvScene:7696, tvDecks:7719, renderStream:7738, netWatch:7759, streamLeave:7778, netErr:7783, loadScript:7788, fbLoad:7789, fbDb:7794, localUid:7807, netInit:7808, netJoin:7819, reactShow:7849, reactSend:7854, reactSub:7860, setSeat:7879, netRollOrder:7883, netStart:7889, netLeave:7897, netBanner:7903, renderLobby:7908, bNeed:7989, bPirateNames:7990, bWithRng:7991, bOppSide:7992, bSimWin:8005, bCardCost:8016, bPasCost:8017, bPrep:8018, bPrepCtx:8063, bPrepFor:8089, bNb:8094, bMap:8099, bStepToward:8120, bTypeNodes:8127, bUnknown:8128, bHolders:8129, bAvgWin:8131, bPvpWin:8137, bL:8144, bGuardReady:8145, bFreePons:8149, bFlagSpot:8151, bAllFreePons:8157, bGoal:8159, bVal:8213, bPend:8218, bFromNode:8293, bTurnSimple:8301, bTurn:8328, bGal:8464, botMove:8470, botSchedule:8484

### V143: обучающая партия — с нуля до победы за пару ходов (с 8505)
tutIntro:8511, startTutorial:8519, tutTarget:8534, tutRestrict:8546, tutCoach:8551, tutFinale:8571, tutOffer:8579

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8588)
backStep:8589, saveWrite:8756, saveClear:8757, saveBegin:8758, saveMove:8759, resumeInfo:8761, resumeCardHtml:8767, resumeLocal:8774, resumeNet:8775, exitGame:8776, saveRestore:8787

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
