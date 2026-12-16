# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2191, 2192, 2193, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209, 2210, 2211, 2256, 2259, 5964, 6676 (всего 25, ~638 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script>try{if(/[?&]abold=1/.t` · 6:`<script>try{if(/[?&]lbold=1/.t` · 7:`<script>try{if(/[?&]gal=1/.tes` · 8:`<script>try{if(/[?&]dsold=1/.t` · 9:`<script type="importmap">{"imp` · 10:`<script type="module" src="ass` · 11:`<script>window.GL_NOVOX=1;</sc` · 12:`<script>/* десктоп: игра живёт` · 26:`<style>` · 2138:`</style>` · 2141:`<script src="assets/ships.js?v` · 2142:`<script src="assets/duel-scene` · 2143:`<script src="assets/deck/sea.j` · 2144:`<script>` · 9065:`</script>`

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
isQ:2155, oppImg:2181, dk3dCv:2184, dkShipArt:2185, av:2212, activeC:2249, islOf:2258, SW_ON:2279, swOn:2280, swSeas:2281, swDraw:2282, swInit:2289, swCur:2290, swOfP:2291, apModOf:2292, swShow:2293, seedv:2318, rnd:2319, d:2320, shuffle:2321, card:2323, link:2326, rebuildAdj:2327, mulb:2339, segX:2340, segDist:2341, genWorld:2343, setWorld:2417, worldFor:2421, worldDist:2422, baseGraph:2430, seaOf:2431, P:2434, SFX:2461, coinSnd:2584, coinWatch:2585, fxSnd:2586, logSnd:2587, logGroups:2615, logOpen:2622, toastTick:2635, toastClose:2643, toastSync:2644, toastPush:2645, logBanner:2681, logTn:2683, log:2684, lgViewer:2686, lgv:2687, logP:2688, pname:2689, typeOf:2690, isCombat:2691, baseStat:2694, shipAb:2696, stats:2697, newGame:2699, pay:2767, recycleAtk:2768, drawDeck:2769, drawFor:2776, cfull:2787, cname:2795, cdesc:2803, ask:2804, optsOf:2811, deadAt:2812, iceOn:2813, iceEdge:2814, walled:2815, nbrsOf:2816, revealed:2824, drawToken:2825, guardPlace:2839, GINT:2853, guardSpawn:2854, guardOpen:2860, guardDueNow:2861, guardNext:2864, guardMove:2869, ponRestore:2879, guardRelocate:2883, nodeNum:2899, locName:2900, flagCount:2901, playersAt:2902, gA:2908, gLimit:2909, guardFree:2911, guardOk:2912, mgMount:2915, mgFinish:2927, mgDraw:2934, keyVid:2978, guardTake:2997, guardP:3011, guardTrial:3013, gtOpen:3026, guardMind:3035, qlAvail:3043, qlStart:3044, qlGo:3048, qlWin:3053, kidDuel:3057, arrive:3069, tokenFx:3090, resolveFog:3106, hasTre:3113, jailEntry:3114, discardCard:3129, discardTre:3134, discardTre2:3144, TKN:3146, incomeRoll:3150, beginTurn:3173, galRoll:3205, eggOk:3207, penRoll:3208, dolRoll:3210, catRoll:3212, startTurnMain:3213, SIM_T:3215, simLeft:3217, simFmt:3218, simPill:3219, simTick:3220, tlLoad:3235, tlRec:3236, tlRow:3241, endTurn:3246, ridersAll:3269, RD:3270, adm:3271, plocOf:3273, akPath:3274, hardJail:3280, akainuDuels:3287, riderSeas:3298, lavaRain:3299, kizaruBlind:3335, fujiMarks:3354, admRetreat:3370, admDefeat:3375, akainuPhase:3391, akainuPhaseOne:3413, spawnMonster:3454, monsterReward:3462, startMonsterFight:3472, outAt:3494, outOf:3495, ponStored:3496, ponN:3497, outDrop:3498, outStorm:3499, outGate:3533, endRound:3543, shipRange:3592, mvOk:3593, mvPay:3594, isDock:3596, bdgK:3597, shipOf:3598, shipSteps:3599, shipName:3600, shipSync:3601, shipNew:3602, fleetOf:3603, shipOwned:3604, shipCount:3606, shipTaken:3607, shipShop:3608, giveLaser:3609, shipInfo:3610, shipLine0:3614, dockOpen:3615, dockBuy:3626, dockSwap:3634, dockUp:3642, ndKey:3656, ndWhy:3658, ndCan:3670, navalChallenge:3671, navalFightBot:3682, navalFight:3690, navalDone:3697, finShip:3714, imuFight:3730, teamSide:3746, teamApply:3751, teamPreps:3756, imuCoop:3757, imuTeam:3758, tkOk:3781, passItems:3782, passMenu:3788, passCards:3799, busterFights:3809, swReveal:3816, swForecast:3854, busterFight:3862, shipMount:3880, ndStart:3900, ndStop:3921, moveZunToSea:3936, setZun:3941, modeOf:3952, ownersKey:3954, searchStep:3955, doSearchEasy:3973, doSearchRoll:3989, rogerGold:4014, checkLaftelArrival:4021, coopLose:4027, win:4028, giveTask:4030, taskDone:4035, checkTasks:4050, giveCards:4062, statRoom:4066, mileGive:4067, mileStep:4071, treLeft:4075, giveRearm:4076, applyOpt:4081, taskReward:4088, evT:4093, evSlot:4094, cancelTask:4095, taskEvent:4099, marchCheck:4114, completeTask:4118, prepKey:4129, validPrep:4130, randomPrep:4140, sideFromPrep:4150, runDuel:4157, applyDuelCards:4215, duelChoice:4229, manualOk:4235, duelProbe:4236, duelDry:4237, mdClose:4238, mdKey:4240, manualDuel:4241, reqPrep:4339, startPvp:4342, afterPvp:4369, smokerArrest:4416, vaultCount:4427, smokerDeliver:4428, gadmFight:4436, huntPrice:4459, huntV:4463, huntIntro:4464, huntOf:4474, huntLoc:4475, huntPath:4476, huntPhase:4481, huntFight:4505, huntResolve:4514, pactOn:4531, dealText:4532, dealOk:4536, dealAsk:4538, bDeal:4549, dealSend:4557, dealCan:4558, dealOpen:4564, retreat:4581, riderTeamFight:4601, startNpcFight:4616, uniqueFight:4679, kingWill:4695, useTre:4704, bfsNear:4761, ownFlagNum:4766, actions:4768, act:4977, after:4984, $:4995, esc:4996, dmore:4998, duelSpect:5001, viewerNeeded:5007, ponFaceUrl:5019, ponDie:5033, fxRoll:5037, fxNavH:5039, fxMine:5048, incLock:5050, fxGate:5051, fxEvent:5057, fxGuard:5058, fxAkainu:5059, fxAbyssFound:5060, SPLV:5061, abfFx:5062, AKVID:5078, akFx:5079, KWVID:5101, kwFx:5102, wxSrc:5146, aquaFx:5148, admUnlock:5174, admMusicStart:5182, admMusicStop:5193, akTheme:5199, akScene:5221, ponFx:5245, ponGotFx:5258, grFx:5259, eventFx:5278, gojoSnd:5296, fxCard:5299, cardInfo:5301, cardFace:5308, cardFx:5321, fxBd:5351, fxAnchor:5357, botActing:5375, botSkipGo:5376, botSkipSync:5384, padSkip:5391, flushFx:5400, diceFx:5418, splitDice:5457

### сколько человек сейчас в игре (Firebase presence) (с 5460)
DEVT:5463, ccGuess:5466, ccGet:5471, modelGet:5483, devInfo:5509, presBadge:5513, presPaint:5514, presSet:5515, presInit:5521, render:5537, goalHtml:5588, advHtml:5600, nowHtml:5617, turnPill:5648, isMob:5657, mobHead:5658, topHtml:5669, actLbl:5692, sideHtml:5693, abilHtml:5733, handHtml:5739, curtainHtml:5765, winHtml:5769, pendingHtml:5774, prepHtml:5791

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5818)
dsMode:5819, dsWanted:5821, dzSig:5822, dzRoll:5823, dsCompactHtml:5842, dzNext:5870, dzAuto:5881, dzMode:5888, dsMount:5897, mav:5911, resultHtml:5912, rulesSecs:5966, rulesRender:5970, rulesOpen:5978, rulesClose:5984, helpHtml:5999, musShort:6019, musLabel:6020, musicWant:6023, musicSync:6024, isStandalone:6050, verStamp:6052, refreshRow:6053, gameRefresh:6058, installRow:6086, setSave:6097, applyTheme:6098, fwBind:6103, ecoOn:6127, ecoApply:6128, achLoad:6142, ST0:6143, achCheck:6144, statLine:6155, statsHtml:6170, replayHtml:6178, setHtml:6193

### Зал славы (Firebase hall/) (с 6211)
hallSave:6212

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 6219)
logLocalGet:6221, logLocalPut:6222, devInfo:6223, logRec:6233, logSave:6241, logCsv:6247, logGate:6254, logLoad:6264, hallHtml:6285, hallLoad:6286, sha256hex:6303, admClose:6318, admOpen:6319, galInfo:6362, galPhotos:6364, galHtml:6365, galOpen:6374, galClose:6387, galStep:6388, qoOpen:6399, qoClose:6404

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6405)
raceSeed:6406, raceBest:6407, swimBest:6408

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6409)
lsg:6412, msSeg:6413, msetupHtml:6414, msHtml:6420, msBind:6428, miniHtml:6434, miniBind:6445, swimTop:6446, raceTop:6454, raceOpen:6463, raceClose:6469

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6470)
rlName:6472, rlCode:6473, rlRef:6474, rlRender:6475, rlErr:6476, rlInit:6477, rlPlayers:6484, liveHtml:6485, liveBind:6507, rlCreate:6522, rlJoin:6532, rlEnter:6546, rlStart:6562, rlOpenGame:6569, rlSend:6587, rlLeave:6592, duelStats:6601, duelWins:6602, miniShip:6605, shipLine:6606, shipPickHtml:6607, shipPickBind:6609, duelHtml:6610, duelBind:6615, duelOpen:6616, duelDone:6622, mduelStats:6629, mduelWins:6630, mduelHtml:6632, mduelBind:6638, mduelPlay:6639, swimSave:6651, raceSave:6658, newsSeen:6678, newsPopSeen:6679, newsMark:6680, newsItem:6681, newsBannerHtml:6682, newsBannerInit:6686, newsHtml:6689, newsPopHtml:6690, notifyTurn:6719, hintHtml:6732, hintMark:6746, endAsk:6751, endAskClose:6758, bind:6759, nodePos:6821, mapBase:6826, mapVert:6837, vertify:6838, smokerSees:6853, dkBgSrc:6873, asp3On:6881, dkOn:6882, dkFocus:6883, dkSea:6889, dkImg:6890, dkArt:6892, dkWeather:6903, dkNeigh:6904, dkLabel:6905, dkAv:6911, dkWait:6913, dkOv:6914, dkShake:6916, dkFlash:6917, dkBanner:6918, dkSpot:6920, dkPlay:6983, dkEvents:6993, aspRoar:7012, dkRender:7018, dkHintOk:7173, dkHintHide:7174, dkPreload:7176, dkWv:7181, dkFx:7196, dkZoomTo:7215, dkZoomApply:7220, dkSailLaftel:7240, deckLoader:7278, dkSail:7291, dkReveal:7326, navBfs:7335, navFor:7337, navPlan:7343, navDanger:7354, navRisk:7360, navName:7361, navQuick:7362, navOpen:7376, mapCourse:7407, navClose:7421, renderMap:7431, worldPreviewHtml:7524, seaInfo:7545, pickSteps:7546, autoSea:7550, seaTaken:7551, seaPick:7558, pickBar:7562, pickNudge:7566, heroHtml:7571, gdFind:7575, gdSteps:7576, gdClose:7600, gdDraw:7601, startGuide:7626, gdAsk:7632, secHash:7663, secretOk:7664, secretAsk:7665, charBtn:7672, chBtn:7675, chSnap:7679, chFlip:7680, chSndReset:7691, chVid:7692, chInfo:7727, modalKey:7729, setModalKeep:7730, renderSetup:7731, safeId:7834, genCode:7835, hashState:7836, encMove:7841, decMove:7842, doMove:7843, botTurnLock:7854, submit:7859, pushMove:7867, onMoves:7876, drain:7880, netRebuild:7901, startOnline:7911, streamTop:7922, streamSide:7930, tvScene:7937, tvDecks:7960, renderStream:7979, netWatch:8000, streamLeave:8019, netErr:8024, loadScript:8029, fbLoad:8030, fbDb:8035, localUid:8048, netInit:8049, netJoin:8060, reactShow:8090, reactSend:8095, reactSub:8101, setSeat:8120, netRollOrder:8124, netStart:8130, netLeave:8138, netBanner:8144, renderLobby:8149, bNeed:8230, bPirateNames:8231, bWithRng:8232, bOppSide:8233, bSimWin:8246, bCardCost:8257, bPasCost:8258, bPrep:8259, bPrepCtx:8304, bPrepFor:8330, bNb:8335, bMap:8340, bStepToward:8361, bTypeNodes:8368, bUnknown:8369, bHolders:8370, bAvgWin:8372, bPvpWin:8378, bL:8385, bGuardReady:8386, bFreePons:8390, bFlagSpot:8392, bAllFreePons:8398, bGoal:8400, bVal:8454, bPend:8459, bFromNode:8534, bTurnSimple:8542, bTurn:8569, bGal:8705, botMove:8711, botSchedule:8725

### V143: обучающая партия — с нуля до победы за пару ходов (с 8747)
tutIntro:8753, startTutorial:8761, tutTarget:8776, tutRestrict:8788, tutCoach:8793, tutFinale:8813, tutOffer:8821

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8830)
backStep:8831, saveWrite:8998, saveClear:8999, saveBegin:9000, saveMove:9001, resumeInfo:9003, resumeCardHtml:9009, resumeLocal:9016, resumeNet:9017, exitGame:9018, saveRestore:9029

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
