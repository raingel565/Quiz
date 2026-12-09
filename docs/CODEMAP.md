# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2123, 2124, 2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2187, 2190, 5680, 6391 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2070:`</style>` · 2073:`<script src="assets/ships.js?v` · 2074:`<script src="assets/duel-scene` · 2075:`<script src="assets/deck/sea.j` · 2076:`<script>` · 8760:`</script>`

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
isQ:2087, oppImg:2113, dk3dCv:2116, dkShipArt:2117, av:2144, activeC:2180, islOf:2189, seedv:2228, rnd:2229, d:2230, shuffle:2231, card:2233, link:2236, rebuildAdj:2237, mulb:2249, segX:2250, segDist:2251, genWorld:2253, setWorld:2327, worldFor:2331, worldDist:2332, baseGraph:2340, seaOf:2341, P:2344, SFX:2371, coinSnd:2494, coinWatch:2495, fxSnd:2496, logSnd:2497, logGroups:2525, logOpen:2532, toastTick:2545, toastClose:2553, toastSync:2554, toastPush:2555, logBanner:2591, logTn:2593, log:2594, lgViewer:2596, lgv:2597, logP:2598, pname:2599, typeOf:2600, isCombat:2601, baseStat:2604, shipAb:2606, stats:2607, newGame:2608, pay:2671, recycleAtk:2672, drawDeck:2673, drawFor:2680, cfull:2691, cname:2699, cdesc:2707, ask:2708, optsOf:2715, deadAt:2716, iceOn:2717, iceEdge:2718, walled:2719, nbrsOf:2720, revealed:2728, drawToken:2729, guardPlace:2743, guardSpawn:2757, guardOpen:2763, guardDueNow:2764, guardNext:2767, guardMove:2772, ponRestore:2782, guardRelocate:2786, nodeNum:2802, locName:2803, flagCount:2804, playersAt:2805, gA:2811, gLimit:2812, guardFree:2814, guardOk:2815, mgMount:2818, mgFinish:2830, mgDraw:2837, keyVid:2881, guardTake:2900, guardP:2914, guardTrial:2916, gtOpen:2929, guardMind:2938, qlAvail:2946, qlStart:2947, qlGo:2951, qlWin:2956, kidDuel:2960, arrive:2972, tokenFx:2993, resolveFog:3009, hasTre:3016, jailEntry:3017, discardCard:3032, discardTre:3037, discardTre2:3047, TKN:3049, incomeRoll:3053, beginTurn:3076, galRoll:3107, eggOk:3109, penRoll:3110, dolRoll:3112, catRoll:3114, startTurnMain:3115, endTurn:3116, ridersAll:3137, RD:3138, adm:3139, plocOf:3141, akPath:3142, hardJail:3148, akainuDuels:3155, riderSeas:3165, lavaRain:3166, kizaruBlind:3202, fujiMarks:3221, admRetreat:3237, admDefeat:3242, akainuPhase:3258, akainuPhaseOne:3280, spawnMonster:3321, monsterReward:3329, startMonsterFight:3339, outAt:3361, outOf:3362, ponStored:3363, ponN:3364, outDrop:3365, outStorm:3366, outGate:3400, endRound:3410, isDock:3458, bdgK:3459, shipOf:3460, shipSteps:3461, shipName:3462, shipSync:3463, shipNew:3464, fleetOf:3465, shipOwned:3466, shipCount:3468, shipTaken:3469, shipShop:3470, giveLaser:3471, shipInfo:3472, shipLine0:3476, dockOpen:3477, dockBuy:3488, dockSwap:3496, dockUp:3504, ndKey:3518, ndWhy:3520, ndCan:3532, navalChallenge:3533, navalFightBot:3544, navalFight:3552, navalDone:3559, finShip:3576, imuFight:3592, busterFights:3607, busterFight:3612, shipMount:3630, ndStart:3650, ndStop:3671, moveZunToSea:3686, setZun:3691, modeOf:3702, ownersKey:3704, searchStep:3705, doSearchEasy:3723, doSearchRoll:3739, rogerGold:3764, checkLaftelArrival:3771, coopLose:3777, win:3778, giveTask:3780, taskDone:3785, checkTasks:3800, giveCards:3812, statRoom:3816, mileGive:3817, mileStep:3821, treLeft:3825, giveRearm:3826, applyOpt:3831, taskReward:3838, evT:3843, evSlot:3844, cancelTask:3845, taskEvent:3849, marchCheck:3864, completeTask:3868, prepKey:3879, validPrep:3880, randomPrep:3890, sideFromPrep:3900, runDuel:3907, applyDuelCards:3965, duelChoice:3979, manualOk:3985, duelProbe:3986, duelDry:3987, mdClose:3988, mdKey:3990, manualDuel:3991, reqPrep:4089, startPvp:4092, afterPvp:4119, smokerArrest:4166, vaultCount:4177, smokerDeliver:4178, gadmFight:4186, huntPrice:4209, huntV:4213, huntIntro:4214, huntOf:4224, huntLoc:4225, huntPath:4226, huntPhase:4231, huntFight:4255, huntResolve:4264, pactOn:4281, dealText:4282, dealOk:4286, dealAsk:4288, bDeal:4299, dealSend:4307, dealCan:4308, dealOpen:4314, retreat:4331, startNpcFight:4351, uniqueFight:4413, kingWill:4429, useTre:4438, bfsNear:4493, ownFlagNum:4498, actions:4500, act:4702, after:4709, $:4720, esc:4721, dmore:4723, duelSpect:4726, viewerNeeded:4732, ponFaceUrl:4744, ponDie:4758, fxRoll:4762, fxNavH:4764, fxMine:4773, incLock:4775, fxGate:4776, fxEvent:4782, fxGuard:4783, fxAkainu:4784, fxAbyssFound:4785, SPLV:4786, abfFx:4787, AKVID:4803, akFx:4804, KWVID:4826, kwFx:4827, wxSrc:4871, aquaFx:4873, admUnlock:4899, admMusicStart:4907, admMusicStop:4918, akTheme:4924, akScene:4946, ponFx:4970, ponGotFx:4983, grFx:4984, eventFx:5003, gojoSnd:5021, fxCard:5024, cardInfo:5026, cardFace:5033, cardFx:5046, fxBd:5076, fxAnchor:5082, botActing:5100, botSkipGo:5101, botSkipSync:5109, padSkip:5116, flushFx:5125, diceFx:5143, splitDice:5182

### сколько человек сейчас в игре (Firebase presence) (с 5185)
DEVT:5188, ccGuess:5191, ccGet:5196, modelGet:5208, devInfo:5234, presBadge:5238, presPaint:5239, presSet:5240, presInit:5246, render:5262, goalHtml:5313, advHtml:5325, nowHtml:5342, turnPill:5373, isMob:5382, mobHead:5383, topHtml:5394, actLbl:5417, sideHtml:5418, handHtml:5455, curtainHtml:5481, winHtml:5485, pendingHtml:5490, prepHtml:5507

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5534)
dsMode:5535, dsWanted:5537, dzSig:5538, dzRoll:5539, dsCompactHtml:5558, dzNext:5586, dzAuto:5597, dzMode:5604, dsMount:5613, mav:5627, resultHtml:5628, rulesSecs:5682, rulesRender:5686, rulesOpen:5694, rulesClose:5700, helpHtml:5715, musShort:5735, musLabel:5736, musicWant:5739, musicSync:5740, isStandalone:5766, verStamp:5768, refreshRow:5769, gameRefresh:5774, installRow:5802, setSave:5813, applyTheme:5814, fwBind:5819, ecoOn:5843, ecoApply:5844, achLoad:5858, ST0:5859, achCheck:5860, statLine:5871, statsHtml:5886, replayHtml:5894, setHtml:5909

### Зал славы (Firebase hall/) (с 5927)
hallSave:5928

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5935)
logLocalGet:5937, logLocalPut:5938, devInfo:5939, logRec:5949, logSave:5957, logCsv:5963, logGate:5970, logLoad:5980, hallHtml:6001, hallLoad:6002, sha256hex:6019, admClose:6034, admOpen:6035, galInfo:6078, galPhotos:6080, galHtml:6081, galOpen:6090, galClose:6103, galStep:6104, qoOpen:6115, qoClose:6120

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6121)
raceSeed:6122, raceBest:6123, swimBest:6124

### Мини-игры: шаг 2 (корабль + сложность + трасса) и общие настройки графики; значе (с 6125)
lsg:6128, msSeg:6129, msetupHtml:6130, msHtml:6136, msBind:6143, miniHtml:6149, miniBind:6160, swimTop:6161, raceTop:6169, raceOpen:6178, raceClose:6184

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6185)
rlName:6187, rlCode:6188, rlRef:6189, rlRender:6190, rlErr:6191, rlInit:6192, rlPlayers:6199, liveHtml:6200, liveBind:6222, rlCreate:6237, rlJoin:6247, rlEnter:6261, rlStart:6277, rlOpenGame:6284, rlSend:6302, rlLeave:6307, duelStats:6316, duelWins:6317, miniShip:6320, shipLine:6321, shipPickHtml:6322, shipPickBind:6324, duelHtml:6325, duelBind:6330, duelOpen:6331, duelDone:6337, mduelStats:6344, mduelWins:6345, mduelHtml:6347, mduelBind:6353, mduelPlay:6354, swimSave:6366, raceSave:6373, newsSeen:6393, newsPopSeen:6394, newsMark:6395, newsItem:6396, newsHtml:6397, newsPopHtml:6398, notifyTurn:6426, hintHtml:6439, hintMark:6453, endAsk:6458, endAskClose:6465, bind:6466, nodePos:6528, mapBase:6533, mapVert:6544, vertify:6545, smokerSees:6560, dkBgSrc:6580, asp3On:6588, dkOn:6589, dkFocus:6590, dkSea:6596, dkImg:6597, dkArt:6599, dkWeather:6610, dkNeigh:6611, dkLabel:6612, dkAv:6618, dkWait:6620, dkOv:6621, dkShake:6623, dkFlash:6624, dkBanner:6625, dkSpot:6627, dkPlay:6690, dkEvents:6700, dkRender:6718, dkHintOk:6872, dkHintHide:6873, dkPreload:6875, dkWv:6880, dkFx:6894, dkZoomTo:6913, dkZoomApply:6918, dkSailLaftel:6938, deckLoader:6976, dkSail:6989, dkReveal:7024, navBfs:7033, navFor:7035, navPlan:7041, navDanger:7052, navRisk:7058, navName:7059, navQuick:7060, navOpen:7074, mapCourse:7105, navClose:7119, renderMap:7129, worldPreviewHtml:7222, seaInfo:7243, pickSteps:7244, autoSea:7248, seaTaken:7249, seaPick:7256, pickBar:7260, pickNudge:7264, heroHtml:7269, gdFind:7273, gdSteps:7274, gdClose:7298, gdDraw:7299, startGuide:7324, gdAsk:7330, secHash:7361, secretOk:7362, secretAsk:7363, charBtn:7370, chBtn:7373, chSnap:7377, chFlip:7378, chSndReset:7389, chVid:7390, chInfo:7425, modalKey:7427, setModalKeep:7428, renderSetup:7429, safeId:7530, genCode:7531, hashState:7532, encMove:7537, decMove:7538, doMove:7539, botTurnLock:7550, submit:7555, pushMove:7563, onMoves:7572, drain:7576, netRebuild:7597, startOnline:7607, streamTop:7618, streamSide:7626, tvScene:7633, tvDecks:7656, renderStream:7675, netWatch:7696, streamLeave:7715, netErr:7720, loadScript:7725, fbLoad:7726, fbDb:7731, localUid:7744, netInit:7745, netJoin:7756, reactShow:7786, reactSend:7791, reactSub:7797, setSeat:7816, netRollOrder:7820, netStart:7826, netLeave:7834, netBanner:7840, renderLobby:7845, bNeed:7926, bPirateNames:7927, bWithRng:7928, bOppSide:7929, bSimWin:7942, bCardCost:7953, bPasCost:7954, bPrep:7955, bPrepCtx:8000, bPrepFor:8026, bNb:8031, bMap:8036, bStepToward:8057, bTypeNodes:8064, bUnknown:8065, bHolders:8066, bAvgWin:8068, bPvpWin:8074, bL:8081, bGuardReady:8082, bFreePons:8086, bFlagSpot:8088, bAllFreePons:8094, bGoal:8096, bVal:8150, bPend:8155, bFromNode:8230, bTurnSimple:8238, bTurn:8265, bGal:8401, botMove:8407, botSchedule:8421

### V143: обучающая партия — с нуля до победы за пару ходов (с 8442)
tutIntro:8448, startTutorial:8456, tutTarget:8471, tutRestrict:8483, tutCoach:8488, tutFinale:8508, tutOffer:8516

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8525)
backStep:8526, saveWrite:8693, saveClear:8694, saveBegin:8695, saveMove:8696, resumeInfo:8698, resumeCardHtml:8704, resumeLocal:8711, resumeNet:8712, exitGame:8713, saveRestore:8724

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
