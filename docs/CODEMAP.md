# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2256, 2259, 5983, 6695 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9085:`</script>`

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
isQ:2155, oppImg:2181, dk3dCv:2184, dkShipArt:2185, av:2212, activeC:2249, islOf:2258, SW_ON:2279, swOn:2280, swSeas:2281, swDraw:2282, swInit:2289, swCur:2290, swOfP:2291, apModOf:2292, swShow:2293, seedv:2318, rnd:2319, d:2320, shuffle:2321, card:2323, link:2326, rebuildAdj:2327, mulb:2339, segX:2340, segDist:2341, genWorld:2343, setWorld:2417, worldFor:2421, worldDist:2422, baseGraph:2430, seaOf:2431, P:2434, SFX:2461, coinSnd:2584, coinWatch:2585, fxSnd:2586, logSnd:2587, logGroups:2615, logOpen:2622, toastTick:2635, toastClose:2643, toastSync:2644, toastPush:2645, logBanner:2681, logTn:2683, log:2684, lgViewer:2686, lgv:2687, logP:2688, pname:2689, typeOf:2690, isCombat:2691, baseStat:2694, shipAb:2696, stats:2697, newGame:2699, pay:2767, recycleAtk:2768, drawDeck:2769, drawFor:2776, cfull:2787, cname:2795, cdesc:2803, ask:2804, optsOf:2811, deadAt:2812, iceOn:2813, iceEdge:2814, walled:2815, nbrsOf:2816, revealed:2824, drawToken:2825, guardPlace:2839, GINT:2853, guardSpawn:2854, guardOpen:2860, guardDueNow:2861, guardNext:2864, guardMove:2869, ponRestore:2879, guardRelocate:2883, nodeNum:2899, locName:2900, flagCount:2901, playersAt:2902, gA:2908, gLimit:2909, guardFree:2911, guardOk:2912, mgMount:2915, mgFinish:2927, mgDraw:2934, keyVid:2978, guardTake:2997, guardP:3011, dispWin:3015, dispLost:3016, simDispute:3017, guardTrial:3032, gtOpen:3045, guardMind:3054, qlAvail:3062, qlStart:3063, qlGo:3067, qlWin:3072, kidDuel:3076, arrive:3088, tokenFx:3109, resolveFog:3125, hasTre:3132, jailEntry:3133, discardCard:3148, discardTre:3153, discardTre2:3163, TKN:3165, incomeRoll:3169, beginTurn:3192, galRoll:3224, eggOk:3226, penRoll:3227, dolRoll:3229, catRoll:3231, startTurnMain:3232, SIM_T:3234, simLeft:3236, simFmt:3237, simPill:3238, simTick:3239, tlLoad:3254, tlRec:3255, tlRow:3260, endTurn:3265, ridersAll:3288, RD:3289, adm:3290, plocOf:3292, akPath:3293, hardJail:3299, akainuDuels:3306, riderSeas:3317, lavaRain:3318, kizaruBlind:3354, fujiMarks:3373, admRetreat:3389, admDefeat:3394, akainuPhase:3410, akainuPhaseOne:3432, spawnMonster:3473, monsterReward:3481, startMonsterFight:3491, outAt:3513, outOf:3514, ponStored:3515, ponN:3516, outDrop:3517, outStorm:3518, outGate:3552, endRound:3562, shipRange:3611, mvOk:3612, mvPay:3613, isDock:3615, bdgK:3616, shipOf:3617, shipSteps:3618, shipName:3619, shipSync:3620, shipNew:3621, fleetOf:3622, shipOwned:3623, shipCount:3625, shipTaken:3626, shipShop:3627, giveLaser:3628, shipInfo:3629, shipLine0:3633, dockOpen:3634, dockBuy:3645, dockSwap:3653, dockUp:3661, ndKey:3675, ndWhy:3677, ndCan:3689, navalChallenge:3690, navalFightBot:3701, navalFight:3709, navalDone:3716, finShip:3733, imuFight:3749, teamSide:3765, teamApply:3770, teamPreps:3775, imuCoop:3776, imuTeam:3777, tkOk:3800, passItems:3801, passMenu:3807, passCards:3818, busterFights:3828, swReveal:3835, swForecast:3873, busterFight:3881, shipMount:3899, ndStart:3919, ndStop:3940, moveZunToSea:3955, setZun:3960, modeOf:3971, ownersKey:3973, searchStep:3974, doSearchEasy:3992, doSearchRoll:4008, rogerGold:4033, checkLaftelArrival:4040, coopLose:4046, win:4047, giveTask:4049, taskDone:4054, checkTasks:4069, giveCards:4081, statRoom:4085, mileGive:4086, mileStep:4090, treLeft:4094, giveRearm:4095, applyOpt:4100, taskReward:4107, evT:4112, evSlot:4113, cancelTask:4114, taskEvent:4118, marchCheck:4133, completeTask:4137, prepKey:4148, validPrep:4149, randomPrep:4159, sideFromPrep:4169, runDuel:4176, applyDuelCards:4234, duelChoice:4248, manualOk:4254, duelProbe:4255, duelDry:4256, mdClose:4257, mdKey:4259, manualDuel:4260, reqPrep:4358, startPvp:4361, afterPvp:4388, smokerArrest:4435, vaultCount:4446, smokerDeliver:4447, gadmFight:4455, huntPrice:4478, huntV:4482, huntIntro:4483, huntOf:4493, huntLoc:4494, huntPath:4495, huntPhase:4500, huntFight:4524, huntResolve:4533, pactOn:4550, dealText:4551, dealOk:4555, dealAsk:4557, bDeal:4568, dealSend:4576, dealCan:4577, dealOpen:4583, retreat:4600, riderTeamFight:4620, startNpcFight:4635, uniqueFight:4698, kingWill:4714, useTre:4723, bfsNear:4780, ownFlagNum:4785, actions:4787, act:4996, after:5003, $:5014, esc:5015, dmore:5017, duelSpect:5020, viewerNeeded:5026, ponFaceUrl:5038, ponDie:5052, fxRoll:5056, fxNavH:5058, fxMine:5067, incLock:5069, fxGate:5070, fxEvent:5076, fxGuard:5077, fxAkainu:5078, fxAbyssFound:5079, SPLV:5080, abfFx:5081, AKVID:5097, akFx:5098, KWVID:5120, kwFx:5121, wxSrc:5165, aquaFx:5167, admUnlock:5193, admMusicStart:5201, admMusicStop:5212, akTheme:5218, akScene:5240, ponFx:5264, ponGotFx:5277, grFx:5278, eventFx:5297, gojoSnd:5315, fxCard:5318, cardInfo:5320, cardFace:5327, cardFx:5340, fxBd:5370, fxAnchor:5376, botActing:5394, botSkipGo:5395, botSkipSync:5403, padSkip:5410, flushFx:5419, diceFx:5437, splitDice:5476

### сколько человек сейчас в игре (Firebase presence) (с 5479)
DEVT:5482, ccGuess:5485, ccGet:5490, modelGet:5502, devInfo:5528, presBadge:5532, presPaint:5533, presSet:5534, presInit:5540, render:5556, goalHtml:5607, advHtml:5619, nowHtml:5636, turnPill:5667, isMob:5676, mobHead:5677, topHtml:5688, actLbl:5711, sideHtml:5712, abilHtml:5752, handHtml:5758, curtainHtml:5784, winHtml:5788, pendingHtml:5793, prepHtml:5810

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5837)
dsMode:5838, dsWanted:5840, dzSig:5841, dzRoll:5842, dsCompactHtml:5861, dzNext:5889, dzAuto:5900, dzMode:5907, dsMount:5916, mav:5930, resultHtml:5931, rulesSecs:5985, rulesRender:5989, rulesOpen:5997, rulesClose:6003, helpHtml:6018, musShort:6038, musLabel:6039, musicWant:6042, musicSync:6043, isStandalone:6069, verStamp:6071, refreshRow:6072, gameRefresh:6077, installRow:6105, setSave:6116, applyTheme:6117, fwBind:6122, ecoOn:6146, ecoApply:6147, achLoad:6161, ST0:6162, achCheck:6163, statLine:6174, statsHtml:6189, replayHtml:6197, setHtml:6212

### Зал славы (Firebase hall/) (с 6230)
hallSave:6231

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6238)
logLocalGet:6240, logLocalPut:6241, devInfo:6242, logRec:6252, logSave:6260, logCsv:6266, logGate:6273, logLoad:6283, hallHtml:6304, hallLoad:6305, sha256hex:6322, admClose:6337, admOpen:6338, galInfo:6381, galPhotos:6383, galHtml:6384, galOpen:6393, galClose:6406, galStep:6407, qoOpen:6418, qoClose:6423

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6424)
raceSeed:6425, raceBest:6426, swimBest:6427

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6428)
lsg:6431, msSeg:6432, msetupHtml:6433, msHtml:6439, msBind:6447, miniHtml:6453, miniBind:6464, swimTop:6465, raceTop:6473, raceOpen:6482, raceClose:6488

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6489)
rlName:6491, rlCode:6492, rlRef:6493, rlRender:6494, rlErr:6495, rlInit:6496, rlPlayers:6503, liveHtml:6504, liveBind:6526, rlCreate:6541, rlJoin:6551, rlEnter:6565, rlStart:6581, rlOpenGame:6588, rlSend:6606, rlLeave:6611, duelStats:6620, duelWins:6621, miniShip:6624, shipLine:6625, shipPickHtml:6626, shipPickBind:6628, duelHtml:6629, duelBind:6634, duelOpen:6635, duelDone:6641, mduelStats:6648, mduelWins:6649, mduelHtml:6651, mduelBind:6657, mduelPlay:6658, swimSave:6670, raceSave:6677, newsSeen:6697, newsPopSeen:6698, newsMark:6699, newsItem:6700, newsBannerHtml:6701, newsBannerInit:6705, newsHtml:6708, newsPopHtml:6709, notifyTurn:6738, hintHtml:6751, hintMark:6765, endAsk:6770, endAskClose:6777, bind:6778, nodePos:6840, mapBase:6845, mapVert:6856, vertify:6857, smokerSees:6872, dkBgSrc:6892, asp3On:6900, dkOn:6901, dkFocus:6902, dkSea:6908, dkImg:6909, dkArt:6911, dkWeather:6922, dkNeigh:6923, dkLabel:6924, dkAv:6930, dkWait:6932, dkOv:6933, dkShake:6935, dkFlash:6936, dkBanner:6937, dkSpot:6939, dkPlay:7002, dkEvents:7012, aspRoar:7031, dkRender:7037, dkHintOk:7192, dkHintHide:7193, dkPreload:7195, dkWv:7200, dkFx:7215, dkZoomTo:7234, dkZoomApply:7239, dkSailLaftel:7259, deckLoader:7297, dkSail:7310, dkReveal:7345, navBfs:7354, navFor:7356, navPlan:7362, navDanger:7373, navRisk:7379, navName:7380, navQuick:7381, navOpen:7395, mapCourse:7426, navClose:7440, renderMap:7450, worldPreviewHtml:7543, seaInfo:7564, pickSteps:7565, autoSea:7569, seaTaken:7570, seaPick:7577, pickBar:7581, pickNudge:7585, heroHtml:7590, gdFind:7594, gdSteps:7595, gdClose:7619, gdDraw:7620, startGuide:7645, gdAsk:7651, secHash:7682, secretOk:7683, secretAsk:7684, charBtn:7691, chBtn:7694, chSnap:7698, chFlip:7699, chSndReset:7710, chVid:7711, chInfo:7746, modalKey:7748, setModalKeep:7749, renderSetup:7750, safeId:7853, genCode:7854, hashState:7855, encMove:7860, decMove:7861, doMove:7862, botTurnLock:7873, submit:7878, pushMove:7886, onMoves:7895, drain:7899, netRebuild:7920, startOnline:7930, streamTop:7941, streamSide:7949, tvScene:7956, tvDecks:7979, renderStream:7998, netWatch:8019, streamLeave:8038, netErr:8043, loadScript:8048, fbLoad:8049, fbDb:8054, localUid:8067, netInit:8068, netJoin:8079, reactShow:8109, reactSend:8114, reactSub:8120, setSeat:8139, netRollOrder:8143, netStart:8149, netLeave:8157, netBanner:8163, renderLobby:8168, bNeed:8250, bPirateNames:8251, bWithRng:8252, bOppSide:8253, bSimWin:8266, bCardCost:8277, bPasCost:8278, bPrep:8279, bPrepCtx:8324, bPrepFor:8350, bNb:8355, bMap:8360, bStepToward:8381, bTypeNodes:8388, bUnknown:8389, bHolders:8390, bAvgWin:8392, bPvpWin:8398, bL:8405, bGuardReady:8406, bFreePons:8410, bFlagSpot:8412, bAllFreePons:8418, bGoal:8420, bVal:8474, bPend:8479, bFromNode:8554, bTurnSimple:8562, bTurn:8589, bGal:8725, botMove:8731, botSchedule:8745

### V143: обучающая партия — с нуля до победы за пару ходов (с 8767)
tutIntro:8773, startTutorial:8781, tutTarget:8796, tutRestrict:8808, tutCoach:8813, tutFinale:8833, tutOffer:8841

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8850)
backStep:8851, saveWrite:9018, saveClear:9019, saveBegin:9020, saveMove:9021, resumeInfo:9023, resumeCardHtml:9029, resumeLocal:9036, resumeNet:9037, exitGame:9038, saveRestore:9049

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
