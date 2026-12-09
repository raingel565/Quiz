# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5769, 6480 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8849:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2609, pay:2673, recycleAtk:2674, drawDeck:2675, drawFor:2682, cfull:2693, cname:2701, cdesc:2709, ask:2710, optsOf:2717, deadAt:2718, iceOn:2719, iceEdge:2720, walled:2721, nbrsOf:2722, revealed:2730, drawToken:2731, guardPlace:2745, GINT:2759, guardSpawn:2760, guardOpen:2766, guardDueNow:2767, guardNext:2770, guardMove:2775, ponRestore:2785, guardRelocate:2789, nodeNum:2805, locName:2806, flagCount:2807, playersAt:2808, gA:2814, gLimit:2815, guardFree:2817, guardOk:2818, mgMount:2821, mgFinish:2833, mgDraw:2840, keyVid:2884, guardTake:2903, guardP:2917, guardTrial:2919, gtOpen:2932, guardMind:2941, qlAvail:2949, qlStart:2950, qlGo:2954, qlWin:2959, kidDuel:2963, arrive:2975, tokenFx:2996, resolveFog:3012, hasTre:3019, jailEntry:3020, discardCard:3035, discardTre:3040, discardTre2:3050, TKN:3052, incomeRoll:3056, beginTurn:3079, galRoll:3110, eggOk:3112, penRoll:3113, dolRoll:3115, catRoll:3117, startTurnMain:3118, endTurn:3119, ridersAll:3140, RD:3141, adm:3142, plocOf:3144, akPath:3145, hardJail:3151, akainuDuels:3158, riderSeas:3169, lavaRain:3170, kizaruBlind:3206, fujiMarks:3225, admRetreat:3241, admDefeat:3246, akainuPhase:3262, akainuPhaseOne:3284, spawnMonster:3325, monsterReward:3333, startMonsterFight:3343, outAt:3365, outOf:3366, ponStored:3367, ponN:3368, outDrop:3369, outStorm:3370, outGate:3404, endRound:3414, isDock:3462, bdgK:3463, shipOf:3464, shipSteps:3465, shipName:3466, shipSync:3467, shipNew:3468, fleetOf:3469, shipOwned:3470, shipCount:3472, shipTaken:3473, shipShop:3474, giveLaser:3475, shipInfo:3476, shipLine0:3480, dockOpen:3481, dockBuy:3492, dockSwap:3500, dockUp:3508, ndKey:3522, ndWhy:3524, ndCan:3536, navalChallenge:3537, navalFightBot:3548, navalFight:3556, navalDone:3563, finShip:3580, imuFight:3596, teamSide:3612, teamApply:3617, teamPreps:3622, imuCoop:3623, imuTeam:3624, tkOk:3647, passItems:3648, passMenu:3654, passCards:3665, busterFights:3675, busterFight:3680, shipMount:3698, ndStart:3718, ndStop:3739, moveZunToSea:3754, setZun:3759, modeOf:3770, ownersKey:3772, searchStep:3773, doSearchEasy:3791, doSearchRoll:3807, rogerGold:3832, checkLaftelArrival:3839, coopLose:3845, win:3846, giveTask:3848, taskDone:3853, checkTasks:3868, giveCards:3880, statRoom:3884, mileGive:3885, mileStep:3889, treLeft:3893, giveRearm:3894, applyOpt:3899, taskReward:3906, evT:3911, evSlot:3912, cancelTask:3913, taskEvent:3917, marchCheck:3932, completeTask:3936, prepKey:3947, validPrep:3948, randomPrep:3958, sideFromPrep:3968, runDuel:3975, applyDuelCards:4033, duelChoice:4047, manualOk:4053, duelProbe:4054, duelDry:4055, mdClose:4056, mdKey:4058, manualDuel:4059, reqPrep:4157, startPvp:4160, afterPvp:4187, smokerArrest:4234, vaultCount:4245, smokerDeliver:4246, gadmFight:4254, huntPrice:4277, huntV:4281, huntIntro:4282, huntOf:4292, huntLoc:4293, huntPath:4294, huntPhase:4299, huntFight:4323, huntResolve:4332, pactOn:4349, dealText:4350, dealOk:4354, dealAsk:4356, bDeal:4367, dealSend:4375, dealCan:4376, dealOpen:4382, retreat:4399, riderTeamFight:4419, startNpcFight:4434, uniqueFight:4497, kingWill:4513, useTre:4522, bfsNear:4577, ownFlagNum:4582, actions:4584, act:4791, after:4798, $:4809, esc:4810, dmore:4812, duelSpect:4815, viewerNeeded:4821, ponFaceUrl:4833, ponDie:4847, fxRoll:4851, fxNavH:4853, fxMine:4862, incLock:4864, fxGate:4865, fxEvent:4871, fxGuard:4872, fxAkainu:4873, fxAbyssFound:4874, SPLV:4875, abfFx:4876, AKVID:4892, akFx:4893, KWVID:4915, kwFx:4916, wxSrc:4960, aquaFx:4962, admUnlock:4988, admMusicStart:4996, admMusicStop:5007, akTheme:5013, akScene:5035, ponFx:5059, ponGotFx:5072, grFx:5073, eventFx:5092, gojoSnd:5110, fxCard:5113, cardInfo:5115, cardFace:5122, cardFx:5135, fxBd:5165, fxAnchor:5171, botActing:5189, botSkipGo:5190, botSkipSync:5198, padSkip:5205, flushFx:5214, diceFx:5232, splitDice:5271

### сколько человек сейчас в игре (Firebase presence) (с 5274)
DEVT:5277, ccGuess:5280, ccGet:5285, modelGet:5297, devInfo:5323, presBadge:5327, presPaint:5328, presSet:5329, presInit:5335, render:5351, goalHtml:5402, advHtml:5414, nowHtml:5431, turnPill:5462, isMob:5471, mobHead:5472, topHtml:5483, actLbl:5506, sideHtml:5507, handHtml:5544, curtainHtml:5570, winHtml:5574, pendingHtml:5579, prepHtml:5596

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5623)
dsMode:5624, dsWanted:5626, dzSig:5627, dzRoll:5628, dsCompactHtml:5647, dzNext:5675, dzAuto:5686, dzMode:5693, dsMount:5702, mav:5716, resultHtml:5717, rulesSecs:5771, rulesRender:5775, rulesOpen:5783, rulesClose:5789, helpHtml:5804, musShort:5824, musLabel:5825, musicWant:5828, musicSync:5829, isStandalone:5855, verStamp:5857, refreshRow:5858, gameRefresh:5863, installRow:5891, setSave:5902, applyTheme:5903, fwBind:5908, ecoOn:5932, ecoApply:5933, achLoad:5947, ST0:5948, achCheck:5949, statLine:5960, statsHtml:5975, replayHtml:5983, setHtml:5998

### Зал славы (Firebase hall/) (с 6016)
hallSave:6017

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6024)
logLocalGet:6026, logLocalPut:6027, devInfo:6028, logRec:6038, logSave:6046, logCsv:6052, logGate:6059, logLoad:6069, hallHtml:6090, hallLoad:6091, sha256hex:6108, admClose:6123, admOpen:6124, galInfo:6167, galPhotos:6169, galHtml:6170, galOpen:6179, galClose:6192, galStep:6193, qoOpen:6204, qoClose:6209

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6210)
raceSeed:6211, raceBest:6212, swimBest:6213

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6214)
lsg:6217, msSeg:6218, msetupHtml:6219, msHtml:6225, msBind:6232, miniHtml:6238, miniBind:6249, swimTop:6250, raceTop:6258, raceOpen:6267, raceClose:6273

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6274)
rlName:6276, rlCode:6277, rlRef:6278, rlRender:6279, rlErr:6280, rlInit:6281, rlPlayers:6288, liveHtml:6289, liveBind:6311, rlCreate:6326, rlJoin:6336, rlEnter:6350, rlStart:6366, rlOpenGame:6373, rlSend:6391, rlLeave:6396, duelStats:6405, duelWins:6406, miniShip:6409, shipLine:6410, shipPickHtml:6411, shipPickBind:6413, duelHtml:6414, duelBind:6419, duelOpen:6420, duelDone:6426, mduelStats:6433, mduelWins:6434, mduelHtml:6436, mduelBind:6442, mduelPlay:6443, swimSave:6455, raceSave:6462, newsSeen:6482, newsPopSeen:6483, newsMark:6484, newsItem:6485, newsHtml:6486, newsPopHtml:6487, notifyTurn:6515, hintHtml:6528, hintMark:6542, endAsk:6547, endAskClose:6554, bind:6555, nodePos:6617, mapBase:6622, mapVert:6633, vertify:6634, smokerSees:6649, dkBgSrc:6669, asp3On:6677, dkOn:6678, dkFocus:6679, dkSea:6685, dkImg:6686, dkArt:6688, dkWeather:6699, dkNeigh:6700, dkLabel:6701, dkAv:6707, dkWait:6709, dkOv:6710, dkShake:6712, dkFlash:6713, dkBanner:6714, dkSpot:6716, dkPlay:6779, dkEvents:6789, dkRender:6807, dkHintOk:6961, dkHintHide:6962, dkPreload:6964, dkWv:6969, dkFx:6983, dkZoomTo:7002, dkZoomApply:7007, dkSailLaftel:7027, deckLoader:7065, dkSail:7078, dkReveal:7113, navBfs:7122, navFor:7124, navPlan:7130, navDanger:7141, navRisk:7147, navName:7148, navQuick:7149, navOpen:7163, mapCourse:7194, navClose:7208, renderMap:7218, worldPreviewHtml:7311, seaInfo:7332, pickSteps:7333, autoSea:7337, seaTaken:7338, seaPick:7345, pickBar:7349, pickNudge:7353, heroHtml:7358, gdFind:7362, gdSteps:7363, gdClose:7387, gdDraw:7388, startGuide:7413, gdAsk:7419, secHash:7450, secretOk:7451, secretAsk:7452, charBtn:7459, chBtn:7462, chSnap:7466, chFlip:7467, chSndReset:7478, chVid:7479, chInfo:7514, modalKey:7516, setModalKeep:7517, renderSetup:7518, safeId:7619, genCode:7620, hashState:7621, encMove:7626, decMove:7627, doMove:7628, botTurnLock:7639, submit:7644, pushMove:7652, onMoves:7661, drain:7665, netRebuild:7686, startOnline:7696, streamTop:7707, streamSide:7715, tvScene:7722, tvDecks:7745, renderStream:7764, netWatch:7785, streamLeave:7804, netErr:7809, loadScript:7814, fbLoad:7815, fbDb:7820, localUid:7833, netInit:7834, netJoin:7845, reactShow:7875, reactSend:7880, reactSub:7886, setSeat:7905, netRollOrder:7909, netStart:7915, netLeave:7923, netBanner:7929, renderLobby:7934, bNeed:8015, bPirateNames:8016, bWithRng:8017, bOppSide:8018, bSimWin:8031, bCardCost:8042, bPasCost:8043, bPrep:8044, bPrepCtx:8089, bPrepFor:8115, bNb:8120, bMap:8125, bStepToward:8146, bTypeNodes:8153, bUnknown:8154, bHolders:8155, bAvgWin:8157, bPvpWin:8163, bL:8170, bGuardReady:8171, bFreePons:8175, bFlagSpot:8177, bAllFreePons:8183, bGoal:8185, bVal:8239, bPend:8244, bFromNode:8319, bTurnSimple:8327, bTurn:8354, bGal:8490, botMove:8496, botSchedule:8510

### V143: обучающая партия — с нуля до победы за пару ходов (с 8531)
tutIntro:8537, startTutorial:8545, tutTarget:8560, tutRestrict:8572, tutCoach:8577, tutFinale:8597, tutOffer:8605

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8614)
backStep:8615, saveWrite:8782, saveClear:8783, saveBegin:8784, saveMove:8785, resumeInfo:8787, resumeCardHtml:8793, resumeLocal:8800, resumeNet:8801, exitGame:8802, saveRestore:8813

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
