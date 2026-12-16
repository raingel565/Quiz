# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2256, 2259, 5985, 6697 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9087:`</script>`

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
isQ:2155, oppImg:2181, dk3dCv:2184, dkShipArt:2185, av:2212, activeC:2249, islOf:2258, SW_ON:2279, swOn:2280, swSeas:2281, swDraw:2282, swInit:2289, swCur:2290, swOfP:2291, apModOf:2292, swShow:2293, seedv:2318, rnd:2319, d:2320, shuffle:2321, card:2323, link:2326, rebuildAdj:2327, mulb:2339, segX:2340, segDist:2341, genWorld:2343, setWorld:2417, worldFor:2421, worldDist:2422, baseGraph:2430, seaOf:2431, P:2434, SFX:2461, coinSnd:2584, coinWatch:2585, fxSnd:2586, logSnd:2587, logGroups:2615, logOpen:2622, toastTick:2635, toastClose:2643, toastSync:2644, toastPush:2645, logBanner:2681, logTn:2683, log:2684, lgViewer:2686, lgv:2687, logP:2688, pname:2689, typeOf:2690, isCombat:2691, baseStat:2694, shipAb:2696, stats:2697, newGame:2699, pay:2767, recycleAtk:2768, drawDeck:2769, drawFor:2776, cfull:2787, cname:2795, cdesc:2803, ask:2804, optsOf:2811, deadAt:2812, iceOn:2813, iceEdge:2814, walled:2815, nbrsOf:2816, revealed:2824, drawToken:2825, guardPlace:2839, GINT:2853, guardSpawn:2854, guardOpen:2860, guardDueNow:2861, guardNext:2864, guardMove:2869, ponRestore:2879, guardRelocate:2883, nodeNum:2899, locName:2900, flagCount:2901, playersAt:2902, gA:2908, gLimit:2909, guardFree:2911, guardOk:2912, mgMount:2915, mgFinish:2927, mgDraw:2934, keyVid:2978, guardTake:2997, guardP:3011, dispWin:3015, dispLost:3016, simDispute:3017, guardTrial:3032, gtOpen:3045, guardMind:3054, qlAvail:3062, qlStart:3063, qlGo:3067, qlWin:3072, kidDuel:3076, arrive:3088, tokenFx:3109, resolveFog:3125, hasTre:3132, jailEntry:3133, discardCard:3148, discardTre:3153, discardTre2:3163, TKN:3165, incomeRoll:3169, beginTurn:3192, galRoll:3224, eggOk:3226, penRoll:3227, dolRoll:3229, catRoll:3231, startTurnMain:3232, SIM_T:3234, simPaused:3236, simLeft:3237, simFmt:3238, simPill:3239, simTick:3240, tlLoad:3256, tlRec:3257, tlRow:3262, endTurn:3267, ridersAll:3290, RD:3291, adm:3292, plocOf:3294, akPath:3295, hardJail:3301, akainuDuels:3308, riderSeas:3319, lavaRain:3320, kizaruBlind:3356, fujiMarks:3375, admRetreat:3391, admDefeat:3396, akainuPhase:3412, akainuPhaseOne:3434, spawnMonster:3475, monsterReward:3483, startMonsterFight:3493, outAt:3515, outOf:3516, ponStored:3517, ponN:3518, outDrop:3519, outStorm:3520, outGate:3554, endRound:3564, shipRange:3613, mvOk:3614, mvPay:3615, isDock:3617, bdgK:3618, shipOf:3619, shipSteps:3620, shipName:3621, shipSync:3622, shipNew:3623, fleetOf:3624, shipOwned:3625, shipCount:3627, shipTaken:3628, shipShop:3629, giveLaser:3630, shipInfo:3631, shipLine0:3635, dockOpen:3636, dockBuy:3647, dockSwap:3655, dockUp:3663, ndKey:3677, ndWhy:3679, ndCan:3691, navalChallenge:3692, navalFightBot:3703, navalFight:3711, navalDone:3718, finShip:3735, imuFight:3751, teamSide:3767, teamApply:3772, teamPreps:3777, imuCoop:3778, imuTeam:3779, tkOk:3802, passItems:3803, passMenu:3809, passCards:3820, busterFights:3830, swReveal:3837, swForecast:3875, busterFight:3883, shipMount:3901, ndStart:3921, ndStop:3942, moveZunToSea:3957, setZun:3962, modeOf:3973, ownersKey:3975, searchStep:3976, doSearchEasy:3994, doSearchRoll:4010, rogerGold:4035, checkLaftelArrival:4042, coopLose:4048, win:4049, giveTask:4051, taskDone:4056, checkTasks:4071, giveCards:4083, statRoom:4087, mileGive:4088, mileStep:4092, treLeft:4096, giveRearm:4097, applyOpt:4102, taskReward:4109, evT:4114, evSlot:4115, cancelTask:4116, taskEvent:4120, marchCheck:4135, completeTask:4139, prepKey:4150, validPrep:4151, randomPrep:4161, sideFromPrep:4171, runDuel:4178, applyDuelCards:4236, duelChoice:4250, manualOk:4256, duelProbe:4257, duelDry:4258, mdClose:4259, mdKey:4261, manualDuel:4262, reqPrep:4360, startPvp:4363, afterPvp:4390, smokerArrest:4437, vaultCount:4448, smokerDeliver:4449, gadmFight:4457, huntPrice:4480, huntV:4484, huntIntro:4485, huntOf:4495, huntLoc:4496, huntPath:4497, huntPhase:4502, huntFight:4526, huntResolve:4535, pactOn:4552, dealText:4553, dealOk:4557, dealAsk:4559, bDeal:4570, dealSend:4578, dealCan:4579, dealOpen:4585, retreat:4602, riderTeamFight:4622, startNpcFight:4637, uniqueFight:4700, kingWill:4716, useTre:4725, bfsNear:4782, ownFlagNum:4787, actions:4789, act:4998, after:5005, $:5016, esc:5017, dmore:5019, duelSpect:5022, viewerNeeded:5028, ponFaceUrl:5040, ponDie:5054, fxRoll:5058, fxNavH:5060, fxMine:5069, incLock:5071, fxGate:5072, fxEvent:5078, fxGuard:5079, fxAkainu:5080, fxAbyssFound:5081, SPLV:5082, abfFx:5083, AKVID:5099, akFx:5100, KWVID:5122, kwFx:5123, wxSrc:5167, aquaFx:5169, admUnlock:5195, admMusicStart:5203, admMusicStop:5214, akTheme:5220, akScene:5242, ponFx:5266, ponGotFx:5279, grFx:5280, eventFx:5299, gojoSnd:5317, fxCard:5320, cardInfo:5322, cardFace:5329, cardFx:5342, fxBd:5372, fxAnchor:5378, botActing:5396, botSkipGo:5397, botSkipSync:5405, padSkip:5412, flushFx:5421, diceFx:5439, splitDice:5478

### сколько человек сейчас в игре (Firebase presence) (с 5481)
DEVT:5484, ccGuess:5487, ccGet:5492, modelGet:5504, devInfo:5530, presBadge:5534, presPaint:5535, presSet:5536, presInit:5542, render:5558, goalHtml:5609, advHtml:5621, nowHtml:5638, turnPill:5669, isMob:5678, mobHead:5679, topHtml:5690, actLbl:5713, sideHtml:5714, abilHtml:5754, handHtml:5760, curtainHtml:5786, winHtml:5790, pendingHtml:5795, prepHtml:5812

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5839)
dsMode:5840, dsWanted:5842, dzSig:5843, dzRoll:5844, dsCompactHtml:5863, dzNext:5891, dzAuto:5902, dzMode:5909, dsMount:5918, mav:5932, resultHtml:5933, rulesSecs:5987, rulesRender:5991, rulesOpen:5999, rulesClose:6005, helpHtml:6020, musShort:6040, musLabel:6041, musicWant:6044, musicSync:6045, isStandalone:6071, verStamp:6073, refreshRow:6074, gameRefresh:6079, installRow:6107, setSave:6118, applyTheme:6119, fwBind:6124, ecoOn:6148, ecoApply:6149, achLoad:6163, ST0:6164, achCheck:6165, statLine:6176, statsHtml:6191, replayHtml:6199, setHtml:6214

### Зал славы (Firebase hall/) (с 6232)
hallSave:6233

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6240)
logLocalGet:6242, logLocalPut:6243, devInfo:6244, logRec:6254, logSave:6262, logCsv:6268, logGate:6275, logLoad:6285, hallHtml:6306, hallLoad:6307, sha256hex:6324, admClose:6339, admOpen:6340, galInfo:6383, galPhotos:6385, galHtml:6386, galOpen:6395, galClose:6408, galStep:6409, qoOpen:6420, qoClose:6425

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6426)
raceSeed:6427, raceBest:6428, swimBest:6429

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6430)
lsg:6433, msSeg:6434, msetupHtml:6435, msHtml:6441, msBind:6449, miniHtml:6455, miniBind:6466, swimTop:6467, raceTop:6475, raceOpen:6484, raceClose:6490

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6491)
rlName:6493, rlCode:6494, rlRef:6495, rlRender:6496, rlErr:6497, rlInit:6498, rlPlayers:6505, liveHtml:6506, liveBind:6528, rlCreate:6543, rlJoin:6553, rlEnter:6567, rlStart:6583, rlOpenGame:6590, rlSend:6608, rlLeave:6613, duelStats:6622, duelWins:6623, miniShip:6626, shipLine:6627, shipPickHtml:6628, shipPickBind:6630, duelHtml:6631, duelBind:6636, duelOpen:6637, duelDone:6643, mduelStats:6650, mduelWins:6651, mduelHtml:6653, mduelBind:6659, mduelPlay:6660, swimSave:6672, raceSave:6679, newsSeen:6699, newsPopSeen:6700, newsMark:6701, newsItem:6702, newsBannerHtml:6703, newsBannerInit:6707, newsHtml:6710, newsPopHtml:6711, notifyTurn:6740, hintHtml:6753, hintMark:6767, endAsk:6772, endAskClose:6779, bind:6780, nodePos:6842, mapBase:6847, mapVert:6858, vertify:6859, smokerSees:6874, dkBgSrc:6894, asp3On:6902, dkOn:6903, dkFocus:6904, dkSea:6910, dkImg:6911, dkArt:6913, dkWeather:6924, dkNeigh:6925, dkLabel:6926, dkAv:6932, dkWait:6934, dkOv:6935, dkShake:6937, dkFlash:6938, dkBanner:6939, dkSpot:6941, dkPlay:7004, dkEvents:7014, aspRoar:7033, dkRender:7039, dkHintOk:7194, dkHintHide:7195, dkPreload:7197, dkWv:7202, dkFx:7217, dkZoomTo:7236, dkZoomApply:7241, dkSailLaftel:7261, deckLoader:7299, dkSail:7312, dkReveal:7347, navBfs:7356, navFor:7358, navPlan:7364, navDanger:7375, navRisk:7381, navName:7382, navQuick:7383, navOpen:7397, mapCourse:7428, navClose:7442, renderMap:7452, worldPreviewHtml:7545, seaInfo:7566, pickSteps:7567, autoSea:7571, seaTaken:7572, seaPick:7579, pickBar:7583, pickNudge:7587, heroHtml:7592, gdFind:7596, gdSteps:7597, gdClose:7621, gdDraw:7622, startGuide:7647, gdAsk:7653, secHash:7684, secretOk:7685, secretAsk:7686, charBtn:7693, chBtn:7696, chSnap:7700, chFlip:7701, chSndReset:7712, chVid:7713, chInfo:7748, modalKey:7750, setModalKeep:7751, renderSetup:7752, safeId:7855, genCode:7856, hashState:7857, encMove:7862, decMove:7863, doMove:7864, botTurnLock:7875, submit:7880, pushMove:7888, onMoves:7897, drain:7901, netRebuild:7922, startOnline:7932, streamTop:7943, streamSide:7951, tvScene:7958, tvDecks:7981, renderStream:8000, netWatch:8021, streamLeave:8040, netErr:8045, loadScript:8050, fbLoad:8051, fbDb:8056, localUid:8069, netInit:8070, netJoin:8081, reactShow:8111, reactSend:8116, reactSub:8122, setSeat:8141, netRollOrder:8145, netStart:8151, netLeave:8159, netBanner:8165, renderLobby:8170, bNeed:8252, bPirateNames:8253, bWithRng:8254, bOppSide:8255, bSimWin:8268, bCardCost:8279, bPasCost:8280, bPrep:8281, bPrepCtx:8326, bPrepFor:8352, bNb:8357, bMap:8362, bStepToward:8383, bTypeNodes:8390, bUnknown:8391, bHolders:8392, bAvgWin:8394, bPvpWin:8400, bL:8407, bGuardReady:8408, bFreePons:8412, bFlagSpot:8414, bAllFreePons:8420, bGoal:8422, bVal:8476, bPend:8481, bFromNode:8556, bTurnSimple:8564, bTurn:8591, bGal:8727, botMove:8733, botSchedule:8747

### V143: обучающая партия — с нуля до победы за пару ходов (с 8769)
tutIntro:8775, startTutorial:8783, tutTarget:8798, tutRestrict:8810, tutCoach:8815, tutFinale:8835, tutOffer:8843

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8852)
backStep:8853, saveWrite:9020, saveClear:9021, saveBegin:9022, saveMove:9023, resumeInfo:9025, resumeCardHtml:9031, resumeLocal:9038, resumeNet:9039, exitGame:9040, saveRestore:9051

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
