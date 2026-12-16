# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2256, 2259, 6028, 6740 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9131:`</script>`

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

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1751)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1878)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1937)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 2031)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2075)

### меню лобби (мобильная): ровная сетка кнопок, без дыр. Откат: ?lbold=1 (с 2123)
isQ:2155, oppImg:2181, dk3dCv:2184, dkShipArt:2185, av:2212, activeC:2249, islOf:2258, SW_ON:2279, swOn:2280, swSeas:2281, swDraw:2282, swInit:2289, swCur:2290, swOfP:2291, apModOf:2292, swShow:2293, seedv:2318, rnd:2319, d:2320, shuffle:2321, card:2323, link:2326, rebuildAdj:2327, mulb:2339, segX:2340, segDist:2341, genWorld:2343, setWorld:2417, worldFor:2421, worldDist:2422, baseGraph:2430, seaOf:2431, P:2434, SFX:2461, coinSnd:2584, coinWatch:2585, fxSnd:2586, logSnd:2587, logGroups:2615, logOpen:2622, toastTick:2635, toastClose:2643, toastSync:2644, toastPush:2645, logBanner:2681, logTn:2683, log:2684, lgViewer:2686, lgv:2687, logP:2688, pname:2689, typeOf:2690, isCombat:2691, baseStat:2694, shipAb:2696, stats:2697, newGame:2699, pay:2768, recycleAtk:2769, drawDeck:2770, drawFor:2777, cfull:2788, cname:2796, cdesc:2804, ask:2805, optsOf:2812, deadAt:2813, iceOn:2814, iceEdge:2815, walled:2816, nbrsOf:2817, revealed:2825, drawToken:2826, guardPlace:2840, GINT:2854, guardSpawn:2855, guardOpen:2861, guardDueNow:2862, guardNext:2865, guardMove:2870, ponRestore:2880, guardRelocate:2884, nodeNum:2900, locName:2901, flagCount:2902, playersAt:2903, gA:2909, gLimit:2910, guardFree:2912, guardOk:2913, mgMount:2916, mgFinish:2928, mgDraw:2935, keyVid:2979, guardTake:2998, guardP:3012, dispWin:3016, dispLost:3017, simDispute:3018, guardTrial:3033, gtOpen:3046, guardMind:3055, qlAvail:3063, qlStart:3064, qlGo:3068, qlWin:3073, kidDuel:3077, arrive:3089, tokenFx:3110, resolveFog:3126, hasTre:3133, jailEntry:3134, discardCard:3149, discardTre:3154, discardTre2:3164, TKN:3166, incomeRoll:3170, beginTurn:3193, galRoll:3225, eggOk:3227, penRoll:3228, dolRoll:3230, catRoll:3232, startTurnMain:3233, CC_OFF:3237, ccHuman:3239, ccOn:3240, ccSnap:3241, ccLoad:3242, ccSwitch:3243, ccNext:3248, ccRoundStart:3258, ccIdle:3262, ccPump:3263, ccYield:3269, SIM_T:3275, simPaused:3277, simLeft:3278, simFmt:3279, simKey:3280, simPill:3281, simTick:3282, tlLoad:3298, tlRec:3299, tlRow:3304, endTurn:3309, ridersAll:3333, RD:3334, adm:3335, plocOf:3337, akPath:3338, hardJail:3344, akainuDuels:3351, riderSeas:3362, lavaRain:3363, kizaruBlind:3399, fujiMarks:3418, admRetreat:3434, admDefeat:3439, akainuPhase:3455, akainuPhaseOne:3477, spawnMonster:3518, monsterReward:3526, startMonsterFight:3536, outAt:3558, outOf:3559, ponStored:3560, ponN:3561, outDrop:3562, outStorm:3563, outGate:3597, endRound:3607, shipRange:3656, mvOk:3657, mvPay:3658, isDock:3660, bdgK:3661, shipOf:3662, shipSteps:3663, shipName:3664, shipSync:3665, shipNew:3666, fleetOf:3667, shipOwned:3668, shipCount:3670, shipTaken:3671, shipShop:3672, giveLaser:3673, shipInfo:3674, shipLine0:3678, dockOpen:3679, dockBuy:3690, dockSwap:3698, dockUp:3706, ndKey:3720, ndWhy:3722, ndCan:3734, navalChallenge:3735, navalFightBot:3746, navalFight:3754, navalDone:3761, finShip:3778, imuFight:3794, teamSide:3810, teamApply:3815, teamPreps:3820, imuCoop:3821, imuTeam:3822, tkOk:3845, passItems:3846, passMenu:3852, passCards:3863, busterFights:3873, swReveal:3880, swForecast:3918, busterFight:3926, shipMount:3944, ndStart:3964, ndStop:3985, moveZunToSea:4000, setZun:4005, modeOf:4016, ownersKey:4018, searchStep:4019, doSearchEasy:4037, doSearchRoll:4053, rogerGold:4078, checkLaftelArrival:4085, coopLose:4091, win:4092, giveTask:4094, taskDone:4099, checkTasks:4114, giveCards:4126, statRoom:4130, mileGive:4131, mileStep:4135, treLeft:4139, giveRearm:4140, applyOpt:4145, taskReward:4152, evT:4157, evSlot:4158, cancelTask:4159, taskEvent:4163, marchCheck:4178, completeTask:4182, prepKey:4193, validPrep:4194, randomPrep:4204, sideFromPrep:4214, runDuel:4221, applyDuelCards:4279, duelChoice:4293, manualOk:4299, duelProbe:4300, duelDry:4301, mdClose:4302, mdKey:4304, manualDuel:4305, reqPrep:4403, startPvp:4406, afterPvp:4433, smokerArrest:4480, vaultCount:4491, smokerDeliver:4492, gadmFight:4500, huntPrice:4523, huntV:4527, huntIntro:4528, huntOf:4538, huntLoc:4539, huntPath:4540, huntPhase:4545, huntFight:4569, huntResolve:4578, pactOn:4595, dealText:4596, dealOk:4600, dealAsk:4602, bDeal:4613, dealSend:4621, dealCan:4622, dealOpen:4628, retreat:4645, riderTeamFight:4665, startNpcFight:4680, uniqueFight:4743, kingWill:4759, useTre:4768, bfsNear:4825, ownFlagNum:4830, actions:4832, act:5041, after:5048, $:5059, esc:5060, dmore:5062, duelSpect:5065, viewerNeeded:5071, ponFaceUrl:5083, ponDie:5097, fxRoll:5101, fxNavH:5103, fxMine:5112, incLock:5114, fxGate:5115, fxEvent:5121, fxGuard:5122, fxAkainu:5123, fxAbyssFound:5124, SPLV:5125, abfFx:5126, AKVID:5142, akFx:5143, KWVID:5165, kwFx:5166, wxSrc:5210, aquaFx:5212, admUnlock:5238, admMusicStart:5246, admMusicStop:5257, akTheme:5263, akScene:5285, ponFx:5309, ponGotFx:5322, grFx:5323, eventFx:5342, gojoSnd:5360, fxCard:5363, cardInfo:5365, cardFace:5372, cardFx:5385, fxBd:5415, fxAnchor:5421, botActing:5439, botSkipGo:5440, botSkipSync:5448, padSkip:5455, flushFx:5464, diceFx:5482, splitDice:5521

### сколько человек сейчас в игре (Firebase presence) (с 5524)
DEVT:5527, ccGuess:5530, ccGet:5535, modelGet:5547, devInfo:5573, presBadge:5577, presPaint:5578, presSet:5579, presInit:5585, render:5601, goalHtml:5652, advHtml:5664, nowHtml:5681, turnPill:5712, isMob:5721, mobHead:5722, topHtml:5733, actLbl:5756, sideHtml:5757, abilHtml:5797, handHtml:5803, curtainHtml:5829, winHtml:5833, pendingHtml:5838, prepHtml:5855

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5882)
dsMode:5883, dsWanted:5885, dzSig:5886, dzRoll:5887, dsCompactHtml:5906, dzNext:5934, dzAuto:5945, dzMode:5952, dsMount:5961, mav:5975, resultHtml:5976, rulesSecs:6030, rulesRender:6034, rulesOpen:6042, rulesClose:6048, helpHtml:6063, musShort:6083, musLabel:6084, musicWant:6087, musicSync:6088, isStandalone:6114, verStamp:6116, refreshRow:6117, gameRefresh:6122, installRow:6150, setSave:6161, applyTheme:6162, fwBind:6167, ecoOn:6191, ecoApply:6192, achLoad:6206, ST0:6207, achCheck:6208, statLine:6219, statsHtml:6234, replayHtml:6242, setHtml:6257

### Зал славы (Firebase hall/) (с 6275)
hallSave:6276

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6283)
logLocalGet:6285, logLocalPut:6286, devInfo:6287, logRec:6297, logSave:6305, logCsv:6311, logGate:6318, logLoad:6328, hallHtml:6349, hallLoad:6350, sha256hex:6367, admClose:6382, admOpen:6383, galInfo:6426, galPhotos:6428, galHtml:6429, galOpen:6438, galClose:6451, galStep:6452, qoOpen:6463, qoClose:6468

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6469)
raceSeed:6470, raceBest:6471, swimBest:6472

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6473)
lsg:6476, msSeg:6477, msetupHtml:6478, msHtml:6484, msBind:6492, miniHtml:6498, miniBind:6509, swimTop:6510, raceTop:6518, raceOpen:6527, raceClose:6533

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6534)
rlName:6536, rlCode:6537, rlRef:6538, rlRender:6539, rlErr:6540, rlInit:6541, rlPlayers:6548, liveHtml:6549, liveBind:6571, rlCreate:6586, rlJoin:6596, rlEnter:6610, rlStart:6626, rlOpenGame:6633, rlSend:6651, rlLeave:6656, duelStats:6665, duelWins:6666, miniShip:6669, shipLine:6670, shipPickHtml:6671, shipPickBind:6673, duelHtml:6674, duelBind:6679, duelOpen:6680, duelDone:6686, mduelStats:6693, mduelWins:6694, mduelHtml:6696, mduelBind:6702, mduelPlay:6703, swimSave:6715, raceSave:6722, newsSeen:6742, newsPopSeen:6743, newsMark:6744, newsItem:6745, newsBannerHtml:6746, newsBannerInit:6750, newsHtml:6753, newsPopHtml:6754, notifyTurn:6783, hintHtml:6796, hintMark:6810, endAsk:6815, endAskClose:6822, bind:6823, nodePos:6885, mapBase:6890, mapVert:6901, vertify:6902, smokerSees:6917, dkBgSrc:6937, asp3On:6945, dkOn:6946, dkFocus:6947, dkSea:6953, dkImg:6954, dkArt:6956, dkWeather:6967, dkNeigh:6968, dkLabel:6969, dkAv:6975, dkWait:6977, dkOv:6978, dkShake:6980, dkFlash:6981, dkBanner:6982, dkSpot:6984, dkPlay:7047, dkEvents:7057, aspRoar:7076, dkRender:7082, dkHintOk:7237, dkHintHide:7238, dkPreload:7240, dkWv:7245, dkFx:7260, dkZoomTo:7279, dkZoomApply:7284, dkSailLaftel:7304, deckLoader:7342, dkSail:7355, dkReveal:7390, navBfs:7399, navFor:7401, navPlan:7407, navDanger:7418, navRisk:7424, navName:7425, navQuick:7426, navOpen:7440, mapCourse:7471, navClose:7485, renderMap:7495, worldPreviewHtml:7588, seaInfo:7609, pickSteps:7610, autoSea:7614, seaTaken:7615, seaPick:7622, pickBar:7626, pickNudge:7630, heroHtml:7635, gdFind:7639, gdSteps:7640, gdClose:7664, gdDraw:7665, startGuide:7690, gdAsk:7696, secHash:7727, secretOk:7728, secretAsk:7729, charBtn:7736, chBtn:7739, chSnap:7743, chFlip:7744, chSndReset:7755, chVid:7756, chInfo:7791, modalKey:7793, setModalKeep:7794, renderSetup:7795, safeId:7898, genCode:7899, hashState:7900, encMove:7905, decMove:7906, doMove:7907, botTurnLock:7918, submit:7923, pushMove:7931, onMoves:7940, drain:7944, netRebuild:7965, startOnline:7975, streamTop:7986, streamSide:7994, tvScene:8001, tvDecks:8024, renderStream:8043, netWatch:8064, streamLeave:8083, netErr:8088, loadScript:8093, fbLoad:8094, fbDb:8099, localUid:8112, netInit:8113, netJoin:8124, reactShow:8154, reactSend:8159, reactSub:8165, setSeat:8184, netRollOrder:8188, netStart:8194, netLeave:8202, netBanner:8208, renderLobby:8213, bNeed:8295, bPirateNames:8296, bWithRng:8297, bOppSide:8298, bSimWin:8311, bCardCost:8322, bPasCost:8323, bPrep:8324, bPrepCtx:8369, bPrepFor:8395, bNb:8400, bMap:8405, bStepToward:8426, bTypeNodes:8433, bUnknown:8434, bHolders:8435, bAvgWin:8437, bPvpWin:8443, bL:8450, bGuardReady:8451, bFreePons:8455, bFlagSpot:8457, bAllFreePons:8463, bGoal:8465, bVal:8519, bPend:8524, bFromNode:8599, bTurnSimple:8607, bTurn:8634, bGal:8770, botMove:8776, botSchedule:8790

### V143: обучающая партия — с нуля до победы за пару ходов (с 8813)
tutIntro:8819, startTutorial:8827, tutTarget:8842, tutRestrict:8854, tutCoach:8859, tutFinale:8879, tutOffer:8887

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8896)
backStep:8897, saveWrite:9064, saveClear:9065, saveBegin:9066, saveMove:9067, resumeInfo:9069, resumeCardHtml:9075, resumeLocal:9082, resumeNet:9083, exitGame:9084, saveRestore:9095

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
