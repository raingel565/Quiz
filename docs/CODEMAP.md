# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2256, 2259, 6035, 6747 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9138:`</script>`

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
DEVT:5527, ccGuess:5530, ccGet:5535, modelGet:5547, devInfo:5573, presBadge:5577, presPaint:5578, presSet:5579, presInit:5585, render:5602, render0:5608, goalHtml:5659, advHtml:5671, nowHtml:5688, turnPill:5719, isMob:5728, mobHead:5729, topHtml:5740, actLbl:5763, sideHtml:5764, abilHtml:5804, handHtml:5810, curtainHtml:5836, winHtml:5840, pendingHtml:5845, prepHtml:5862

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5889)
dsMode:5890, dsWanted:5892, dzSig:5893, dzRoll:5894, dsCompactHtml:5913, dzNext:5941, dzAuto:5952, dzMode:5959, dsMount:5968, mav:5982, resultHtml:5983, rulesSecs:6037, rulesRender:6041, rulesOpen:6049, rulesClose:6055, helpHtml:6070, musShort:6090, musLabel:6091, musicWant:6094, musicSync:6095, isStandalone:6121, verStamp:6123, refreshRow:6124, gameRefresh:6129, installRow:6157, setSave:6168, applyTheme:6169, fwBind:6174, ecoOn:6198, ecoApply:6199, achLoad:6213, ST0:6214, achCheck:6215, statLine:6226, statsHtml:6241, replayHtml:6249, setHtml:6264

### Зал славы (Firebase hall/) (с 6282)
hallSave:6283

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6290)
logLocalGet:6292, logLocalPut:6293, devInfo:6294, logRec:6304, logSave:6312, logCsv:6318, logGate:6325, logLoad:6335, hallHtml:6356, hallLoad:6357, sha256hex:6374, admClose:6389, admOpen:6390, galInfo:6433, galPhotos:6435, galHtml:6436, galOpen:6445, galClose:6458, galStep:6459, qoOpen:6470, qoClose:6475

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6476)
raceSeed:6477, raceBest:6478, swimBest:6479

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6480)
lsg:6483, msSeg:6484, msetupHtml:6485, msHtml:6491, msBind:6499, miniHtml:6505, miniBind:6516, swimTop:6517, raceTop:6525, raceOpen:6534, raceClose:6540

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6541)
rlName:6543, rlCode:6544, rlRef:6545, rlRender:6546, rlErr:6547, rlInit:6548, rlPlayers:6555, liveHtml:6556, liveBind:6578, rlCreate:6593, rlJoin:6603, rlEnter:6617, rlStart:6633, rlOpenGame:6640, rlSend:6658, rlLeave:6663, duelStats:6672, duelWins:6673, miniShip:6676, shipLine:6677, shipPickHtml:6678, shipPickBind:6680, duelHtml:6681, duelBind:6686, duelOpen:6687, duelDone:6693, mduelStats:6700, mduelWins:6701, mduelHtml:6703, mduelBind:6709, mduelPlay:6710, swimSave:6722, raceSave:6729, newsSeen:6749, newsPopSeen:6750, newsMark:6751, newsItem:6752, newsBannerHtml:6753, newsBannerInit:6757, newsHtml:6760, newsPopHtml:6761, notifyTurn:6790, hintHtml:6803, hintMark:6817, endAsk:6822, endAskClose:6829, bind:6830, nodePos:6892, mapBase:6897, mapVert:6908, vertify:6909, smokerSees:6924, dkBgSrc:6944, asp3On:6952, dkOn:6953, dkFocus:6954, dkSea:6960, dkImg:6961, dkArt:6963, dkWeather:6974, dkNeigh:6975, dkLabel:6976, dkAv:6982, dkWait:6984, dkOv:6985, dkShake:6987, dkFlash:6988, dkBanner:6989, dkSpot:6991, dkPlay:7054, dkEvents:7064, aspRoar:7083, dkRender:7089, dkHintOk:7244, dkHintHide:7245, dkPreload:7247, dkWv:7252, dkFx:7267, dkZoomTo:7286, dkZoomApply:7291, dkSailLaftel:7311, deckLoader:7349, dkSail:7362, dkReveal:7397, navBfs:7406, navFor:7408, navPlan:7414, navDanger:7425, navRisk:7431, navName:7432, navQuick:7433, navOpen:7447, mapCourse:7478, navClose:7492, renderMap:7502, worldPreviewHtml:7595, seaInfo:7616, pickSteps:7617, autoSea:7621, seaTaken:7622, seaPick:7629, pickBar:7633, pickNudge:7637, heroHtml:7642, gdFind:7646, gdSteps:7647, gdClose:7671, gdDraw:7672, startGuide:7697, gdAsk:7703, secHash:7734, secretOk:7735, secretAsk:7736, charBtn:7743, chBtn:7746, chSnap:7750, chFlip:7751, chSndReset:7762, chVid:7763, chInfo:7798, modalKey:7800, setModalKeep:7801, renderSetup:7802, safeId:7905, genCode:7906, hashState:7907, encMove:7912, decMove:7913, doMove:7914, botTurnLock:7925, submit:7930, pushMove:7938, onMoves:7947, drain:7951, netRebuild:7972, startOnline:7982, streamTop:7993, streamSide:8001, tvScene:8008, tvDecks:8031, renderStream:8050, netWatch:8071, streamLeave:8090, netErr:8095, loadScript:8100, fbLoad:8101, fbDb:8106, localUid:8119, netInit:8120, netJoin:8131, reactShow:8161, reactSend:8166, reactSub:8172, setSeat:8191, netRollOrder:8195, netStart:8201, netLeave:8209, netBanner:8215, renderLobby:8220, bNeed:8302, bPirateNames:8303, bWithRng:8304, bOppSide:8305, bSimWin:8318, bCardCost:8329, bPasCost:8330, bPrep:8331, bPrepCtx:8376, bPrepFor:8402, bNb:8407, bMap:8412, bStepToward:8433, bTypeNodes:8440, bUnknown:8441, bHolders:8442, bAvgWin:8444, bPvpWin:8450, bL:8457, bGuardReady:8458, bFreePons:8462, bFlagSpot:8464, bAllFreePons:8470, bGoal:8472, bVal:8526, bPend:8531, bFromNode:8606, bTurnSimple:8614, bTurn:8641, bGal:8777, botMove:8783, botSchedule:8797

### V143: обучающая партия — с нуля до победы за пару ходов (с 8820)
tutIntro:8826, startTutorial:8834, tutTarget:8849, tutRestrict:8861, tutCoach:8866, tutFinale:8886, tutOffer:8894

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8903)
backStep:8904, saveWrite:9071, saveClear:9072, saveBegin:9073, saveMove:9074, resumeInfo:9076, resumeCardHtml:9082, resumeLocal:9089, resumeNet:9090, exitGame:9091, saveRestore:9102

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
