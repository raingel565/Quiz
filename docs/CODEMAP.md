# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2188, 2189, 2190, 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2253, 2256, 5940, 6652 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2135:`</style>` · 2138:`<script src="assets/ships.js?v` · 2139:`<script src="assets/duel-scene` · 2140:`<script src="assets/deck/sea.j` · 2141:`<script>` · 9040:`</script>`

## Разделы и функции верхнего уровня (имя:строка)

### (начало) (с 1)

### Soft dark theme: выпуклые панели, градиенты, мягкие тени (с 248)

### блоки и микроблоки (с 308)

### V67: заставка при входе (с 397)

### V44: графит + золото, интерфейс в стиле gaming-app (с 771)

### V45: окно дуэли — ровная сетка (с 864)

### V46: выбор персонажа и моря — шаги (с 880)

### V47: счётчик «в игре сейчас» (с 901)

### V48: зал славы (с 909)

### V49: Кинг — огненная стена (с 922)

### V51: босс Адская гончая (с 927)

### стартовый экран (лобби) (с 932)

### режим трансляции (ТВ): карта и журнал (с 1006)

### дуэль: аккуратная вёрстка (N28) (с 1088)

### галерея временно скрыта (13.12). Вернуть: ?gal=1 или localStorage.gal=1 (с 1120)

### дуэль: компактный вид (N353, 12.12). Откат: ?dsold=1 или localStorage.dsold=1 (с 1122)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1748)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1875)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1934)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2028)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2072)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2120)
isQ:2152, oppImg:2178, dk3dCv:2181, dkShipArt:2182, av:2209, activeC:2246, islOf:2255, SW_ON:2276, swOn:2277, swSeas:2278, swDraw:2279, swInit:2286, swCur:2287, swOfP:2288, apModOf:2289, swShow:2290, seedv:2315, rnd:2316, d:2317, shuffle:2318, card:2320, link:2323, rebuildAdj:2324, mulb:2336, segX:2337, segDist:2338, genWorld:2340, setWorld:2414, worldFor:2418, worldDist:2419, baseGraph:2427, seaOf:2428, P:2431, SFX:2458, coinSnd:2581, coinWatch:2582, fxSnd:2583, logSnd:2584, logGroups:2612, logOpen:2619, toastTick:2632, toastClose:2640, toastSync:2641, toastPush:2642, logBanner:2678, logTn:2680, log:2681, lgViewer:2683, lgv:2684, logP:2685, pname:2686, typeOf:2687, isCombat:2688, baseStat:2691, shipAb:2693, stats:2694, newGame:2696, pay:2763, recycleAtk:2764, drawDeck:2765, drawFor:2772, cfull:2783, cname:2791, cdesc:2799, ask:2800, optsOf:2807, deadAt:2808, iceOn:2809, iceEdge:2810, walled:2811, nbrsOf:2812, revealed:2820, drawToken:2821, guardPlace:2835, GINT:2849, guardSpawn:2850, guardOpen:2856, guardDueNow:2857, guardNext:2860, guardMove:2865, ponRestore:2875, guardRelocate:2879, nodeNum:2895, locName:2896, flagCount:2897, playersAt:2898, gA:2904, gLimit:2905, guardFree:2907, guardOk:2908, mgMount:2911, mgFinish:2923, mgDraw:2930, keyVid:2974, guardTake:2993, guardP:3007, guardTrial:3009, gtOpen:3022, guardMind:3031, qlAvail:3039, qlStart:3040, qlGo:3044, qlWin:3049, kidDuel:3053, arrive:3065, tokenFx:3086, resolveFog:3102, hasTre:3109, jailEntry:3110, discardCard:3125, discardTre:3130, discardTre2:3140, TKN:3142, incomeRoll:3146, beginTurn:3169, galRoll:3201, eggOk:3203, penRoll:3204, dolRoll:3206, catRoll:3208, startTurnMain:3209, tlLoad:3212, tlRec:3213, tlRow:3218, endTurn:3223, ridersAll:3245, RD:3246, adm:3247, plocOf:3249, akPath:3250, hardJail:3256, akainuDuels:3263, riderSeas:3274, lavaRain:3275, kizaruBlind:3311, fujiMarks:3330, admRetreat:3346, admDefeat:3351, akainuPhase:3367, akainuPhaseOne:3389, spawnMonster:3430, monsterReward:3438, startMonsterFight:3448, outAt:3470, outOf:3471, ponStored:3472, ponN:3473, outDrop:3474, outStorm:3475, outGate:3509, endRound:3519, shipRange:3568, mvOk:3569, mvPay:3570, isDock:3572, bdgK:3573, shipOf:3574, shipSteps:3575, shipName:3576, shipSync:3577, shipNew:3578, fleetOf:3579, shipOwned:3580, shipCount:3582, shipTaken:3583, shipShop:3584, giveLaser:3585, shipInfo:3586, shipLine0:3590, dockOpen:3591, dockBuy:3602, dockSwap:3610, dockUp:3618, ndKey:3632, ndWhy:3634, ndCan:3646, navalChallenge:3647, navalFightBot:3658, navalFight:3666, navalDone:3673, finShip:3690, imuFight:3706, teamSide:3722, teamApply:3727, teamPreps:3732, imuCoop:3733, imuTeam:3734, tkOk:3757, passItems:3758, passMenu:3764, passCards:3775, busterFights:3785, swReveal:3792, swForecast:3830, busterFight:3838, shipMount:3856, ndStart:3876, ndStop:3897, moveZunToSea:3912, setZun:3917, modeOf:3928, ownersKey:3930, searchStep:3931, doSearchEasy:3949, doSearchRoll:3965, rogerGold:3990, checkLaftelArrival:3997, coopLose:4003, win:4004, giveTask:4006, taskDone:4011, checkTasks:4026, giveCards:4038, statRoom:4042, mileGive:4043, mileStep:4047, treLeft:4051, giveRearm:4052, applyOpt:4057, taskReward:4064, evT:4069, evSlot:4070, cancelTask:4071, taskEvent:4075, marchCheck:4090, completeTask:4094, prepKey:4105, validPrep:4106, randomPrep:4116, sideFromPrep:4126, runDuel:4133, applyDuelCards:4191, duelChoice:4205, manualOk:4211, duelProbe:4212, duelDry:4213, mdClose:4214, mdKey:4216, manualDuel:4217, reqPrep:4315, startPvp:4318, afterPvp:4345, smokerArrest:4392, vaultCount:4403, smokerDeliver:4404, gadmFight:4412, huntPrice:4435, huntV:4439, huntIntro:4440, huntOf:4450, huntLoc:4451, huntPath:4452, huntPhase:4457, huntFight:4481, huntResolve:4490, pactOn:4507, dealText:4508, dealOk:4512, dealAsk:4514, bDeal:4525, dealSend:4533, dealCan:4534, dealOpen:4540, retreat:4557, riderTeamFight:4577, startNpcFight:4592, uniqueFight:4655, kingWill:4671, useTre:4680, bfsNear:4737, ownFlagNum:4742, actions:4744, act:4953, after:4960, $:4971, esc:4972, dmore:4974, duelSpect:4977, viewerNeeded:4983, ponFaceUrl:4995, ponDie:5009, fxRoll:5013, fxNavH:5015, fxMine:5024, incLock:5026, fxGate:5027, fxEvent:5033, fxGuard:5034, fxAkainu:5035, fxAbyssFound:5036, SPLV:5037, abfFx:5038, AKVID:5054, akFx:5055, KWVID:5077, kwFx:5078, wxSrc:5122, aquaFx:5124, admUnlock:5150, admMusicStart:5158, admMusicStop:5169, akTheme:5175, akScene:5197, ponFx:5221, ponGotFx:5234, grFx:5235, eventFx:5254, gojoSnd:5272, fxCard:5275, cardInfo:5277, cardFace:5284, cardFx:5297, fxBd:5327, fxAnchor:5333, botActing:5351, botSkipGo:5352, botSkipSync:5360, padSkip:5367, flushFx:5376, diceFx:5394, splitDice:5433

### сколько человек сейчас в игре (Firebase presence) (с 5436)
DEVT:5439, ccGuess:5442, ccGet:5447, modelGet:5459, devInfo:5485, presBadge:5489, presPaint:5490, presSet:5491, presInit:5497, render:5513, goalHtml:5564, advHtml:5576, nowHtml:5593, turnPill:5624, isMob:5633, mobHead:5634, topHtml:5645, actLbl:5668, sideHtml:5669, abilHtml:5709, handHtml:5715, curtainHtml:5741, winHtml:5745, pendingHtml:5750, prepHtml:5767

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5794)
dsMode:5795, dsWanted:5797, dzSig:5798, dzRoll:5799, dsCompactHtml:5818, dzNext:5846, dzAuto:5857, dzMode:5864, dsMount:5873, mav:5887, resultHtml:5888, rulesSecs:5942, rulesRender:5946, rulesOpen:5954, rulesClose:5960, helpHtml:5975, musShort:5995, musLabel:5996, musicWant:5999, musicSync:6000, isStandalone:6026, verStamp:6028, refreshRow:6029, gameRefresh:6034, installRow:6062, setSave:6073, applyTheme:6074, fwBind:6079, ecoOn:6103, ecoApply:6104, achLoad:6118, ST0:6119, achCheck:6120, statLine:6131, statsHtml:6146, replayHtml:6154, setHtml:6169

### Зал славы (Firebase hall/) (с 6187)
hallSave:6188

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6195)
logLocalGet:6197, logLocalPut:6198, devInfo:6199, logRec:6209, logSave:6217, logCsv:6223, logGate:6230, logLoad:6240, hallHtml:6261, hallLoad:6262, sha256hex:6279, admClose:6294, admOpen:6295, galInfo:6338, galPhotos:6340, galHtml:6341, galOpen:6350, galClose:6363, galStep:6364, qoOpen:6375, qoClose:6380

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6381)
raceSeed:6382, raceBest:6383, swimBest:6384

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6385)
lsg:6388, msSeg:6389, msetupHtml:6390, msHtml:6396, msBind:6404, miniHtml:6410, miniBind:6421, swimTop:6422, raceTop:6430, raceOpen:6439, raceClose:6445

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6446)
rlName:6448, rlCode:6449, rlRef:6450, rlRender:6451, rlErr:6452, rlInit:6453, rlPlayers:6460, liveHtml:6461, liveBind:6483, rlCreate:6498, rlJoin:6508, rlEnter:6522, rlStart:6538, rlOpenGame:6545, rlSend:6563, rlLeave:6568, duelStats:6577, duelWins:6578, miniShip:6581, shipLine:6582, shipPickHtml:6583, shipPickBind:6585, duelHtml:6586, duelBind:6591, duelOpen:6592, duelDone:6598, mduelStats:6605, mduelWins:6606, mduelHtml:6608, mduelBind:6614, mduelPlay:6615, swimSave:6627, raceSave:6634, newsSeen:6654, newsPopSeen:6655, newsMark:6656, newsItem:6657, newsBannerHtml:6658, newsBannerInit:6662, newsHtml:6665, newsPopHtml:6666, notifyTurn:6695, hintHtml:6708, hintMark:6722, endAsk:6727, endAskClose:6734, bind:6735, nodePos:6797, mapBase:6802, mapVert:6813, vertify:6814, smokerSees:6829, dkBgSrc:6849, asp3On:6857, dkOn:6858, dkFocus:6859, dkSea:6865, dkImg:6866, dkArt:6868, dkWeather:6879, dkNeigh:6880, dkLabel:6881, dkAv:6887, dkWait:6889, dkOv:6890, dkShake:6892, dkFlash:6893, dkBanner:6894, dkSpot:6896, dkPlay:6959, dkEvents:6969, aspRoar:6988, dkRender:6994, dkHintOk:7149, dkHintHide:7150, dkPreload:7152, dkWv:7157, dkFx:7172, dkZoomTo:7191, dkZoomApply:7196, dkSailLaftel:7216, deckLoader:7254, dkSail:7267, dkReveal:7302, navBfs:7311, navFor:7313, navPlan:7319, navDanger:7330, navRisk:7336, navName:7337, navQuick:7338, navOpen:7352, mapCourse:7383, navClose:7397, renderMap:7407, worldPreviewHtml:7500, seaInfo:7521, pickSteps:7522, autoSea:7526, seaTaken:7527, seaPick:7534, pickBar:7538, pickNudge:7542, heroHtml:7547, gdFind:7551, gdSteps:7552, gdClose:7576, gdDraw:7577, startGuide:7602, gdAsk:7608, secHash:7639, secretOk:7640, secretAsk:7641, charBtn:7648, chBtn:7651, chSnap:7655, chFlip:7656, chSndReset:7667, chVid:7668, chInfo:7703, modalKey:7705, setModalKeep:7706, renderSetup:7707, safeId:7810, genCode:7811, hashState:7812, encMove:7817, decMove:7818, doMove:7819, botTurnLock:7830, submit:7835, pushMove:7843, onMoves:7852, drain:7856, netRebuild:7877, startOnline:7887, streamTop:7898, streamSide:7906, tvScene:7913, tvDecks:7936, renderStream:7955, netWatch:7976, streamLeave:7995, netErr:8000, loadScript:8005, fbLoad:8006, fbDb:8011, localUid:8024, netInit:8025, netJoin:8036, reactShow:8066, reactSend:8071, reactSub:8077, setSeat:8096, netRollOrder:8100, netStart:8106, netLeave:8114, netBanner:8120, renderLobby:8125, bNeed:8206, bPirateNames:8207, bWithRng:8208, bOppSide:8209, bSimWin:8222, bCardCost:8233, bPasCost:8234, bPrep:8235, bPrepCtx:8280, bPrepFor:8306, bNb:8311, bMap:8316, bStepToward:8337, bTypeNodes:8344, bUnknown:8345, bHolders:8346, bAvgWin:8348, bPvpWin:8354, bL:8361, bGuardReady:8362, bFreePons:8366, bFlagSpot:8368, bAllFreePons:8374, bGoal:8376, bVal:8430, bPend:8435, bFromNode:8510, bTurnSimple:8518, bTurn:8545, bGal:8681, botMove:8687, botSchedule:8701

### V143: обучающая партия — с нуля до победы за пару ходов (с 8722)
tutIntro:8728, startTutorial:8736, tutTarget:8751, tutRestrict:8763, tutCoach:8768, tutFinale:8788, tutOffer:8796

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8805)
backStep:8806, saveWrite:8973, saveClear:8974, saveBegin:8975, saveMove:8976, resumeInfo:8978, resumeCardHtml:8984, resumeLocal:8991, resumeNet:8992, exitGame:8993, saveRestore:9004

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (108 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:100
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (239 стр.) scrollAnc:20, vis:29, cands:44, ocBuild:50, ocTick:60, ocOff:67, islandImg:68, show:73, move:85, ok:116, skip:125, back:131, kbOk:168, labels:169, gameFrame:174, toGame:176, padGame:177, poll:189, pr:196, edge:207, relax:230, padToast:233
- `assets/padnav.js` (33 стр.) vis:7, btns:8, mark:10, exitGame:13
- `assets/party.html` (192 стр.) shipIdx:52, drawShips:54, shipMove:60, shipOk:63, showShips:64, drawSlots:67, addSlot:72, startMatch:79, send:96, finish:111, poll:153, pr:158, edge:159
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (613 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:207, fxm:208, seaUp:209, lowfx:210, say:212, later:213, setHp:214, dots:215, drawSel:216, layout:228, applyAll:229, dmgOf:236, fl:238, fx:240, dbSvg:246, poly:247, dbInit:257, dbPlace:261, dbLayout:264, dbBreak:266, dbBeam:271, beam:272, mz:278, shake:279, hitFlash:280, flick:281, anim:282, hb:285, tick:286, aim:297, fire:299, defend:307, showEnd:312
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/shipview.js` (62 стр.) css:7, close:16, open:18
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (959 стр.) sh:307, sh:343, rng:369, mkObs:376, mineBoom:384, end:391, fb:392, addO:400, genTo:401, genTrack:432, mkShip:435, liveShips:437, liveNet:446, liveRecv:451, liveSend:459, pk:460, liveFx:463, liveShip:464, liveBoard:465, liveBegin:472, reset:475, proj:492, sy:493, lvlTxt:496, toggleLvl:497, dlTxt:500, toggleDl:501, kap:502, crvUpd:503, crvOff:504, sx:505, sc:506, wheelPt:509, wend:513, SSM:520, TURNK:521, dirNow:522, mkEl:523, fire:524, pkCtx:527, pkTone:528, pkNoise:530, pick:533, shoot:545, useLaser:547, updLZ:548, bossHit:549, laser:552, lzInit:559, prep:566
- `assets/race/endless.html` (885 стр.) sh:307, sh:343, rng:367, mkObs:374, mineBoom:382, end:389, fb:390, addO:398, genTo:399, genTrack:430, mkShip:433, reset:434, proj:449, sy:450, lvlTxt:453, toggleLvl:454, kap:455, crvUpd:456, crvOff:457, sx:458, sc:459, wheelPt:462, wend:466, SSM:473, TURNK:474, dirNow:475, mkEl:476, fire:477, pkCtx:481, pkTone:482, pkNoise:484, pick:487, shoot:499, useLaser:501, updLZ:502, bossRam:503, bossHit:504, laser:507, lzInit:513, prep:520, lzOk:530, lzDraw:531, bvInit:542, bvDraw:546, beam:547, boom:556, txt:557, say:558, hurt:559, step:564
