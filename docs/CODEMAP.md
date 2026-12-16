# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2188, 2189, 2190, 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2253, 2256, 5936, 6648 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2135:`</style>` · 2138:`<script src="assets/ships.js?v` · 2139:`<script src="assets/duel-scene` · 2140:`<script src="assets/deck/sea.j` · 2141:`<script>` · 9036:`</script>`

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
isQ:2152, oppImg:2178, dk3dCv:2181, dkShipArt:2182, av:2209, activeC:2246, islOf:2255, SW_ON:2276, swOn:2277, swSeas:2278, swDraw:2279, swInit:2286, swCur:2287, swOfP:2288, apModOf:2289, swShow:2290, seedv:2315, rnd:2316, d:2317, shuffle:2318, card:2320, link:2323, rebuildAdj:2324, mulb:2336, segX:2337, segDist:2338, genWorld:2340, setWorld:2414, worldFor:2418, worldDist:2419, baseGraph:2427, seaOf:2428, P:2431, SFX:2458, coinSnd:2581, coinWatch:2582, fxSnd:2583, logSnd:2584, logGroups:2612, logOpen:2619, toastTick:2632, toastClose:2640, toastSync:2641, toastPush:2642, logBanner:2678, logTn:2680, log:2681, lgViewer:2683, lgv:2684, logP:2685, pname:2686, typeOf:2687, isCombat:2688, baseStat:2691, shipAb:2693, stats:2694, newGame:2696, pay:2763, recycleAtk:2764, drawDeck:2765, drawFor:2772, cfull:2783, cname:2791, cdesc:2799, ask:2800, optsOf:2807, deadAt:2808, iceOn:2809, iceEdge:2810, walled:2811, nbrsOf:2812, revealed:2820, drawToken:2821, guardPlace:2835, GINT:2849, guardSpawn:2850, guardOpen:2856, guardDueNow:2857, guardNext:2860, guardMove:2865, ponRestore:2875, guardRelocate:2879, nodeNum:2895, locName:2896, flagCount:2897, playersAt:2898, gA:2904, gLimit:2905, guardFree:2907, guardOk:2908, mgMount:2911, mgFinish:2923, mgDraw:2930, keyVid:2974, guardTake:2993, guardP:3007, guardTrial:3009, gtOpen:3022, guardMind:3031, qlAvail:3039, qlStart:3040, qlGo:3044, qlWin:3049, kidDuel:3053, arrive:3065, tokenFx:3086, resolveFog:3102, hasTre:3109, jailEntry:3110, discardCard:3125, discardTre:3130, discardTre2:3140, TKN:3142, incomeRoll:3146, beginTurn:3169, galRoll:3201, eggOk:3203, penRoll:3204, dolRoll:3206, catRoll:3208, startTurnMain:3209, tlLoad:3212, tlRec:3213, tlRow:3218, endTurn:3223, ridersAll:3245, RD:3246, adm:3247, plocOf:3249, akPath:3250, hardJail:3256, akainuDuels:3263, riderSeas:3274, lavaRain:3275, kizaruBlind:3311, fujiMarks:3330, admRetreat:3346, admDefeat:3351, akainuPhase:3367, akainuPhaseOne:3389, spawnMonster:3430, monsterReward:3438, startMonsterFight:3448, outAt:3470, outOf:3471, ponStored:3472, ponN:3473, outDrop:3474, outStorm:3475, outGate:3509, endRound:3519, isDock:3568, bdgK:3569, shipOf:3570, shipSteps:3571, shipName:3572, shipSync:3573, shipNew:3574, fleetOf:3575, shipOwned:3576, shipCount:3578, shipTaken:3579, shipShop:3580, giveLaser:3581, shipInfo:3582, shipLine0:3586, dockOpen:3587, dockBuy:3598, dockSwap:3606, dockUp:3614, ndKey:3628, ndWhy:3630, ndCan:3642, navalChallenge:3643, navalFightBot:3654, navalFight:3662, navalDone:3669, finShip:3686, imuFight:3702, teamSide:3718, teamApply:3723, teamPreps:3728, imuCoop:3729, imuTeam:3730, tkOk:3753, passItems:3754, passMenu:3760, passCards:3771, busterFights:3781, swReveal:3788, swForecast:3826, busterFight:3834, shipMount:3852, ndStart:3872, ndStop:3893, moveZunToSea:3908, setZun:3913, modeOf:3924, ownersKey:3926, searchStep:3927, doSearchEasy:3945, doSearchRoll:3961, rogerGold:3986, checkLaftelArrival:3993, coopLose:3999, win:4000, giveTask:4002, taskDone:4007, checkTasks:4022, giveCards:4034, statRoom:4038, mileGive:4039, mileStep:4043, treLeft:4047, giveRearm:4048, applyOpt:4053, taskReward:4060, evT:4065, evSlot:4066, cancelTask:4067, taskEvent:4071, marchCheck:4086, completeTask:4090, prepKey:4101, validPrep:4102, randomPrep:4112, sideFromPrep:4122, runDuel:4129, applyDuelCards:4187, duelChoice:4201, manualOk:4207, duelProbe:4208, duelDry:4209, mdClose:4210, mdKey:4212, manualDuel:4213, reqPrep:4311, startPvp:4314, afterPvp:4341, smokerArrest:4388, vaultCount:4399, smokerDeliver:4400, gadmFight:4408, huntPrice:4431, huntV:4435, huntIntro:4436, huntOf:4446, huntLoc:4447, huntPath:4448, huntPhase:4453, huntFight:4477, huntResolve:4486, pactOn:4503, dealText:4504, dealOk:4508, dealAsk:4510, bDeal:4521, dealSend:4529, dealCan:4530, dealOpen:4536, retreat:4553, riderTeamFight:4573, startNpcFight:4588, uniqueFight:4651, kingWill:4667, useTre:4676, bfsNear:4733, ownFlagNum:4738, actions:4740, act:4949, after:4956, $:4967, esc:4968, dmore:4970, duelSpect:4973, viewerNeeded:4979, ponFaceUrl:4991, ponDie:5005, fxRoll:5009, fxNavH:5011, fxMine:5020, incLock:5022, fxGate:5023, fxEvent:5029, fxGuard:5030, fxAkainu:5031, fxAbyssFound:5032, SPLV:5033, abfFx:5034, AKVID:5050, akFx:5051, KWVID:5073, kwFx:5074, wxSrc:5118, aquaFx:5120, admUnlock:5146, admMusicStart:5154, admMusicStop:5165, akTheme:5171, akScene:5193, ponFx:5217, ponGotFx:5230, grFx:5231, eventFx:5250, gojoSnd:5268, fxCard:5271, cardInfo:5273, cardFace:5280, cardFx:5293, fxBd:5323, fxAnchor:5329, botActing:5347, botSkipGo:5348, botSkipSync:5356, padSkip:5363, flushFx:5372, diceFx:5390, splitDice:5429

### сколько человек сейчас в игре (Firebase presence) (с 5432)
DEVT:5435, ccGuess:5438, ccGet:5443, modelGet:5455, devInfo:5481, presBadge:5485, presPaint:5486, presSet:5487, presInit:5493, render:5509, goalHtml:5560, advHtml:5572, nowHtml:5589, turnPill:5620, isMob:5629, mobHead:5630, topHtml:5641, actLbl:5664, sideHtml:5665, abilHtml:5705, handHtml:5711, curtainHtml:5737, winHtml:5741, pendingHtml:5746, prepHtml:5763

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5790)
dsMode:5791, dsWanted:5793, dzSig:5794, dzRoll:5795, dsCompactHtml:5814, dzNext:5842, dzAuto:5853, dzMode:5860, dsMount:5869, mav:5883, resultHtml:5884, rulesSecs:5938, rulesRender:5942, rulesOpen:5950, rulesClose:5956, helpHtml:5971, musShort:5991, musLabel:5992, musicWant:5995, musicSync:5996, isStandalone:6022, verStamp:6024, refreshRow:6025, gameRefresh:6030, installRow:6058, setSave:6069, applyTheme:6070, fwBind:6075, ecoOn:6099, ecoApply:6100, achLoad:6114, ST0:6115, achCheck:6116, statLine:6127, statsHtml:6142, replayHtml:6150, setHtml:6165

### Зал славы (Firebase hall/) (с 6183)
hallSave:6184

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6191)
logLocalGet:6193, logLocalPut:6194, devInfo:6195, logRec:6205, logSave:6213, logCsv:6219, logGate:6226, logLoad:6236, hallHtml:6257, hallLoad:6258, sha256hex:6275, admClose:6290, admOpen:6291, galInfo:6334, galPhotos:6336, galHtml:6337, galOpen:6346, galClose:6359, galStep:6360, qoOpen:6371, qoClose:6376

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6377)
raceSeed:6378, raceBest:6379, swimBest:6380

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6381)
lsg:6384, msSeg:6385, msetupHtml:6386, msHtml:6392, msBind:6400, miniHtml:6406, miniBind:6417, swimTop:6418, raceTop:6426, raceOpen:6435, raceClose:6441

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6442)
rlName:6444, rlCode:6445, rlRef:6446, rlRender:6447, rlErr:6448, rlInit:6449, rlPlayers:6456, liveHtml:6457, liveBind:6479, rlCreate:6494, rlJoin:6504, rlEnter:6518, rlStart:6534, rlOpenGame:6541, rlSend:6559, rlLeave:6564, duelStats:6573, duelWins:6574, miniShip:6577, shipLine:6578, shipPickHtml:6579, shipPickBind:6581, duelHtml:6582, duelBind:6587, duelOpen:6588, duelDone:6594, mduelStats:6601, mduelWins:6602, mduelHtml:6604, mduelBind:6610, mduelPlay:6611, swimSave:6623, raceSave:6630, newsSeen:6650, newsPopSeen:6651, newsMark:6652, newsItem:6653, newsBannerHtml:6654, newsBannerInit:6658, newsHtml:6661, newsPopHtml:6662, notifyTurn:6691, hintHtml:6704, hintMark:6718, endAsk:6723, endAskClose:6730, bind:6731, nodePos:6793, mapBase:6798, mapVert:6809, vertify:6810, smokerSees:6825, dkBgSrc:6845, asp3On:6853, dkOn:6854, dkFocus:6855, dkSea:6861, dkImg:6862, dkArt:6864, dkWeather:6875, dkNeigh:6876, dkLabel:6877, dkAv:6883, dkWait:6885, dkOv:6886, dkShake:6888, dkFlash:6889, dkBanner:6890, dkSpot:6892, dkPlay:6955, dkEvents:6965, aspRoar:6984, dkRender:6990, dkHintOk:7145, dkHintHide:7146, dkPreload:7148, dkWv:7153, dkFx:7168, dkZoomTo:7187, dkZoomApply:7192, dkSailLaftel:7212, deckLoader:7250, dkSail:7263, dkReveal:7298, navBfs:7307, navFor:7309, navPlan:7315, navDanger:7326, navRisk:7332, navName:7333, navQuick:7334, navOpen:7348, mapCourse:7379, navClose:7393, renderMap:7403, worldPreviewHtml:7496, seaInfo:7517, pickSteps:7518, autoSea:7522, seaTaken:7523, seaPick:7530, pickBar:7534, pickNudge:7538, heroHtml:7543, gdFind:7547, gdSteps:7548, gdClose:7572, gdDraw:7573, startGuide:7598, gdAsk:7604, secHash:7635, secretOk:7636, secretAsk:7637, charBtn:7644, chBtn:7647, chSnap:7651, chFlip:7652, chSndReset:7663, chVid:7664, chInfo:7699, modalKey:7701, setModalKeep:7702, renderSetup:7703, safeId:7806, genCode:7807, hashState:7808, encMove:7813, decMove:7814, doMove:7815, botTurnLock:7826, submit:7831, pushMove:7839, onMoves:7848, drain:7852, netRebuild:7873, startOnline:7883, streamTop:7894, streamSide:7902, tvScene:7909, tvDecks:7932, renderStream:7951, netWatch:7972, streamLeave:7991, netErr:7996, loadScript:8001, fbLoad:8002, fbDb:8007, localUid:8020, netInit:8021, netJoin:8032, reactShow:8062, reactSend:8067, reactSub:8073, setSeat:8092, netRollOrder:8096, netStart:8102, netLeave:8110, netBanner:8116, renderLobby:8121, bNeed:8202, bPirateNames:8203, bWithRng:8204, bOppSide:8205, bSimWin:8218, bCardCost:8229, bPasCost:8230, bPrep:8231, bPrepCtx:8276, bPrepFor:8302, bNb:8307, bMap:8312, bStepToward:8333, bTypeNodes:8340, bUnknown:8341, bHolders:8342, bAvgWin:8344, bPvpWin:8350, bL:8357, bGuardReady:8358, bFreePons:8362, bFlagSpot:8364, bAllFreePons:8370, bGoal:8372, bVal:8426, bPend:8431, bFromNode:8506, bTurnSimple:8514, bTurn:8541, bGal:8677, botMove:8683, botSchedule:8697

### V143: обучающая партия — с нуля до победы за пару ходов (с 8718)
tutIntro:8724, startTutorial:8732, tutTarget:8747, tutRestrict:8759, tutCoach:8764, tutFinale:8784, tutOffer:8792

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8801)
backStep:8802, saveWrite:8969, saveClear:8970, saveBegin:8971, saveMove:8972, resumeInfo:8974, resumeCardHtml:8980, resumeLocal:8987, resumeNet:8988, exitGame:8989, saveRestore:9000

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
