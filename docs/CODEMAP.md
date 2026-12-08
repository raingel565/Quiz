# Карта кода «Бездна» (генерируется: `python3 tools/codemap.py`)

Читай ЭТОТ файл вместо чтения всего index.html. Нужное место: найди функцию/раздел здесь → `Read` с offset/limit на нужные строки.

## ⚠ Тяжёлые строки (картинки base64) — НЕ читать Read-ом, а при grep резать `| cut -c1-160`

Строки: 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118, 2119, 2120, 2121, 2122, 2123, 2124, 2125, 2168, 2171, 5562, 6249 (всего 25, ~637 КБ). Это таблица `SHIPS` и подобные.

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

5:`<script type="importmap">{"imp` · 6:`<script type="module" src="ass` · 7:`<script>window.GL_NOVOX=1;</sc` · 8:`<script>/* десктоп: игра живёт` · 22:`<style>` · 2053:`</style>` · 2056:`<script src="assets/ships.js?v` · 2057:`<script src="assets/duel-scene` · 2058:`<script src="assets/deck/sea.j` · 2059:`<script>` · 8598:`</script>`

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

### V49: Кинг — огненная стена (с 915)

### V51: босс Адская гончая (с 920)

### стартовый экран (лобби) (с 925)

### режим трансляции (ТВ): карта и журнал (с 999)

### дуэль: аккуратная вёрстка (N28) (с 1081)

### КИБЕР-ТЕМА: стартовое меню, режимы, выбор героев (N164) (с 1681)

### КИБЕР-ТЕМА: весь интерфейс (N165) (с 1808)

### N304: новый вид стартового экрана (макет от Максима). Откат: ?ui=old или localSt (с 1867)

### N305: спокойный, компактный вид стартового экрана (в духе Apple) (с 1961)

### Спокойный интерфейс остальной игры (в духе стартового экрана). Откат: ?ui=old ил (с 2005)
isQ:2069, oppImg:2095, dk3dCv:2098, dkShipArt:2099, av:2126, activeC:2161, islOf:2170, seedv:2209, rnd:2210, d:2211, shuffle:2212, card:2214, link:2217, rebuildAdj:2218, mulb:2230, segX:2231, segDist:2232, genWorld:2234, setWorld:2308, worldFor:2312, worldDist:2313, baseGraph:2321, seaOf:2322, P:2325, SFX:2352, coinSnd:2475, coinWatch:2476, fxSnd:2477, logSnd:2478, logGroups:2506, logOpen:2513, toastTick:2526, toastClose:2534, toastSync:2535, toastPush:2536, logBanner:2572, logTn:2574, log:2575, lgViewer:2577, lgv:2578, logP:2579, pname:2580, typeOf:2581, isCombat:2582, baseStat:2585, shipAb:2587, stats:2588, newGame:2589, pay:2651, recycleAtk:2652, drawDeck:2653, drawFor:2660, cfull:2671, cname:2679, cdesc:2687, ask:2688, optsOf:2695, deadAt:2696, walled:2697, nbrsOf:2698, revealed:2706, drawToken:2707, guardPlace:2721, guardSpawn:2735, guardOpen:2741, guardDueNow:2742, guardNext:2745, guardMove:2749, nodeNum:2759, locName:2760, flagCount:2761, playersAt:2762, gA:2768, gLimit:2769, guardFree:2771, guardOk:2772, mgMount:2775, mgFinish:2787, mgDraw:2794, keyVid:2838, guardTake:2857, guardP:2871, guardTrial:2873, gtOpen:2886, guardMind:2895, qlAvail:2903, qlStart:2904, qlGo:2908, qlWin:2913, kidDuel:2917, arrive:2929, tokenFx:2949, resolveFog:2965, hasTre:2972, jailEntry:2973, discardCard:2988, discardTre:2993, discardTre2:3003, TKN:3005, incomeRoll:3009, beginTurn:3032, galRoll:3063, eggOk:3065, penRoll:3066, dolRoll:3068, catRoll:3070, startTurnMain:3071, endTurn:3072, adm:3091, plocOf:3093, akPath:3094, hardJail:3100, akainuDuels:3107, lavaRain:3117, kizaruBlind:3151, fujiMarks:3167, admRetreat:3180, admDefeat:3185, akainuPhase:3197, spawnMonster:3238, monsterReward:3246, startMonsterFight:3256, outAt:3278, outOf:3279, ponStored:3280, ponN:3281, outDrop:3282, outStorm:3283, outGate:3317, endRound:3327, isDock:3371, bdgK:3372, shipOf:3373, shipSteps:3374, shipName:3375, shipSync:3376, shipNew:3377, fleetOf:3378, shipOwned:3379, shipCount:3381, shipTaken:3382, shipShop:3383, giveLaser:3384, shipInfo:3385, shipLine0:3389, dockOpen:3390, dockBuy:3401, dockSwap:3409, dockUp:3417, ndKey:3431, ndWhy:3433, ndCan:3445, navalChallenge:3446, navalFightBot:3457, navalFight:3465, navalDone:3472, finShip:3489, imuFight:3505, busterFights:3520, busterFight:3525, shipMount:3543, ndStart:3563, ndStop:3584, moveZunToSea:3599, setZun:3604, modeOf:3615, ownersKey:3617, searchStep:3618, doSearchEasy:3635, doSearchRoll:3651, rogerGold:3676, checkLaftelArrival:3683, win:3689, giveTask:3691, taskDone:3696, checkTasks:3711, giveCards:3723, statRoom:3727, mileGive:3728, mileStep:3732, treLeft:3736, giveRearm:3737, applyOpt:3742, taskReward:3749, evT:3754, evSlot:3755, cancelTask:3756, taskEvent:3760, marchCheck:3775, completeTask:3779, prepKey:3790, validPrep:3791, randomPrep:3801, sideFromPrep:3811, runDuel:3818, applyDuelCards:3876, manualOk:3889, duelProbe:3890, duelDry:3891, mdClose:3892, mdKey:3894, manualDuel:3895, reqPrep:3993, startPvp:3996, afterPvp:4023, smokerArrest:4069, vaultCount:4080, smokerDeliver:4081, gadmFight:4089, huntPrice:4112, huntV:4116, huntIntro:4117, huntOf:4127, huntLoc:4128, huntPath:4129, huntPhase:4134, huntFight:4158, huntResolve:4167, pactOn:4184, dealText:4185, dealOk:4189, dealAsk:4191, bDeal:4202, dealSend:4210, dealCan:4211, dealOpen:4217, retreat:4234, startNpcFight:4254, uniqueFight:4316, kingWill:4332, useTre:4341, bfsNear:4396, ownFlagNum:4401, actions:4403, act:4604, after:4611, $:4622, esc:4623, dmore:4625, duelSpect:4628, viewerNeeded:4634, ponFaceUrl:4646, ponDie:4660, fxRoll:4664, fxNavH:4666, fxMine:4675, incLock:4677, fxGate:4678, fxEvent:4684, fxGuard:4685, fxAkainu:4686, fxAbyssFound:4687, abfFx:4688, AKVID:4704, akFx:4705, kwFx:4728, aquaFx:4772, admUnlock:4798, admMusicStart:4806, admMusicStop:4817, akTheme:4823, akScene:4845, ponFx:4869, ponGotFx:4882, grFx:4883, eventFx:4902, fxCard:4919, cardInfo:4921, cardFace:4928, cardFx:4941, fxBd:4970, fxAnchor:4976, botActing:4994, botSkipGo:4995, botSkipSync:5003, flushFx:5009, diceFx:5027, splitDice:5066

### сколько человек сейчас в игре (Firebase presence) (с 5069)
DEVT:5072, ccGuess:5075, ccGet:5080, modelGet:5092, devInfo:5118, presBadge:5122, presPaint:5123, presSet:5124, presInit:5130, render:5146, goalHtml:5197, advHtml:5209, nowHtml:5226, turnPill:5257, isMob:5266, mobHead:5267, topHtml:5278, actLbl:5301, sideHtml:5302, handHtml:5338, curtainHtml:5364, winHtml:5368, pendingHtml:5372, prepHtml:5389

### V125: сцена дуэли поверх итога боя (assets/duel-scene.js). Сцена только показыва (с 5416)
dsMode:5417, dsWanted:5419, dzSig:5420, dzRoll:5421, dsCompactHtml:5440, dzNext:5468, dzAuto:5479, dzMode:5486, dsMount:5495, mav:5509, resultHtml:5510, rulesSecs:5564, rulesRender:5568, rulesOpen:5576, rulesClose:5582, helpHtml:5597, musShort:5617, musLabel:5618, musicWant:5621, musicSync:5622, isStandalone:5648, verStamp:5650, refreshRow:5651, gameRefresh:5656, installRow:5684, setSave:5695, applyTheme:5696, fwBind:5701, ecoOn:5725, ecoApply:5726, achLoad:5740, ST0:5741, achCheck:5742, statLine:5753, statsHtml:5768, replayHtml:5776, setHtml:5791

### Зал славы (Firebase hall/) (с 5809)
hallSave:5810

### Журнал всех партий (Firebase gamelog/ + копия на этом устройстве) (с 5817)
logLocalGet:5819, logLocalPut:5820, devInfo:5821, logRec:5831, logSave:5839, logCsv:5845, logGate:5852, logLoad:5862, hallHtml:5883, hallLoad:5884, sha256hex:5901, admClose:5916, admOpen:5917, galInfo:5960, galPhotos:5962, galHtml:5963, galOpen:5972, galClose:5985, galStep:5986, qoOpen:5997, qoClose:6002

### Мини-игры: Гонки пиратов (assets/race/, соло против ботов, трасса дня, рекорды в (с 6003)
raceSeed:6004, raceBest:6005, swimBest:6006, miniHtml:6007, miniBind:6018, swimTop:6019, raceTop:6027, raceOpen:6036, raceClose:6042

### Живой заезд: до 4 кораблей на общей трассе (Firebase racelive/<код>), боты ведёт (с 6043)
rlName:6045, rlCode:6046, rlRef:6047, rlRender:6048, rlErr:6049, rlInit:6050, rlPlayers:6057, liveHtml:6058, liveBind:6080, rlCreate:6095, rlJoin:6105, rlEnter:6119, rlStart:6135, rlOpenGame:6142, rlSend:6160, rlLeave:6165, duelStats:6174, duelWins:6175, miniShip:6178, shipLine:6179, shipPickHtml:6180, shipPickBind:6182, duelHtml:6183, duelBind:6188, duelOpen:6189, duelDone:6195, mduelStats:6202, mduelWins:6203, mduelHtml:6205, mduelBind:6211, mduelPlay:6212, swimSave:6224, raceSave:6231, newsSeen:6251, newsPopSeen:6252, newsMark:6253, newsItem:6254, newsHtml:6255, newsPopHtml:6256, notifyTurn:6284, hintHtml:6297, hintMark:6311, endAsk:6316, endAskClose:6323, bind:6324, nodePos:6385, mapBase:6390, mapVert:6401, vertify:6402, smokerSees:6417, dkBgSrc:6422, asp3On:6430, dkOn:6431, dkFocus:6432, dkSea:6438, dkImg:6439, dkArt:6441, dkWeather:6450, dkNeigh:6451, dkLabel:6452, dkAv:6458, dkWait:6460, dkOv:6461, dkShake:6463, dkFlash:6464, dkBanner:6465, dkSpot:6467, dkPlay:6530, dkEvents:6540, dkRender:6558, dkHintOk:6711, dkHintHide:6712, dkPreload:6714, dkWv:6719, dkFx:6733, dkZoomTo:6752, dkZoomApply:6757, dkSailLaftel:6777, deckLoader:6815, dkSail:6828, dkReveal:6863, navBfs:6872, navFor:6874, navPlan:6880, navDanger:6891, navRisk:6897, navName:6898, navQuick:6899, navOpen:6913, mapCourse:6944, navClose:6958, renderMap:6968, worldPreviewHtml:7061, seaInfo:7082, pickSteps:7083, autoSea:7087, seaTaken:7088, seaPick:7095, pickBar:7099, pickNudge:7103, heroHtml:7108, gdFind:7112, gdSteps:7113, gdClose:7137, gdDraw:7138, startGuide:7163, gdAsk:7169, secHash:7200, secretOk:7201, secretAsk:7202, charBtn:7209, chBtn:7212, chSnap:7216, chFlip:7217, chSndReset:7228, chVid:7229, chInfo:7264, modalKey:7266, setModalKeep:7267, renderSetup:7268, safeId:7368, genCode:7369, hashState:7370, encMove:7375, decMove:7376, doMove:7377, botTurnLock:7388, submit:7393, pushMove:7401, onMoves:7410, drain:7414, netRebuild:7435, startOnline:7445, streamTop:7456, streamSide:7464, tvScene:7471, tvDecks:7494, renderStream:7513, netWatch:7534, streamLeave:7553, netErr:7558, loadScript:7563, fbLoad:7564, fbDb:7569, localUid:7582, netInit:7583, netJoin:7594, reactShow:7624, reactSend:7629, reactSub:7635, setSeat:7654, netRollOrder:7658, netStart:7664, netLeave:7672, netBanner:7678, renderLobby:7683, bNeed:7764, bPirateNames:7765, bWithRng:7766, bOppSide:7767, bSimWin:7780, bCardCost:7791, bPasCost:7792, bPrep:7793, bPrepCtx:7838, bPrepFor:7864, bNb:7869, bMap:7874, bStepToward:7895, bTypeNodes:7902, bUnknown:7903, bHolders:7904, bAvgWin:7906, bPvpWin:7912, bL:7919, bGuardReady:7920, bFreePons:7924, bFlagSpot:7926, bAllFreePons:7932, bGoal:7934, bVal:7988, bPend:7993, bFromNode:8068, bTurnSimple:8076, bTurn:8103, bGal:8239, botMove:8245, botSchedule:8259

### V143: обучающая партия — с нуля до победы за пару ходов (с 8280)
tutIntro:8286, startTutorial:8294, tutTarget:8309, tutRestrict:8321, tutCoach:8326, tutFinale:8346, tutOffer:8354

### V140: кнопка «Назад» на телефоне — шаг назад вместо закрытия игры (с 8363)
backStep:8364, saveWrite:8531, saveClear:8532, saveBegin:8533, saveMove:8534, resumeInfo:8536, resumeCardHtml:8542, resumeLocal:8549, resumeNet:8550, exitGame:8551, saveRestore:8562

## Прочие файлы

- `assets/aspid3d.js` (59 стр.) init:8, load:18, draw:38, loop:51
- `assets/col.html` (21 стр.) 
- `assets/conlobby.js` (124 стр.) U:8, setU:9, mk:80, take:81, build:84, arrange:110, start:118
- `assets/conmenu.js` (118 стр.) txt:36, esc:37, splitCost:38, acts:39, infos:47, islandActs:53, items:61, pos:67, paint:71, can:87, openM:88, closeM:89
- `assets/deck3d.js` (107 стр.) init:34, load:44, points:60, frame:64, dkPhys:78, draw:85, loop:99
- `assets/duel-scene.js` (1264 стр.) hitstop:58, frame:59, startClock:61, stopClock:62, run:65, lagAng:70, mix:94, solve:95, bone:112, circ:114, attachSword:155, el:164, burst:165, ring:167, flash:168, shake:169, hitFx:170, tdot:347, flyer:348, boom:354, cutAt:355, bolt:356, hearts:372, cloud:373, sphere:375, legFlame:377, stretchArm:381, rubberArms:386, zap:561, cloud2:563, bladeFollow:565, crackTo:567, groundRings:571, attachCrown:722, legFlameC:759, bodyFlame:764, shade:766, shadeIn:768, shadeOut:769, bodyAura:824
- `assets/pad.js` (199 стр.) vis:19, cands:29, ocBuild:35, ocTick:45, ocOff:52, islandImg:53, show:58, move:69, ok:97, skip:105, back:111, kbOk:147, labels:148, gameFrame:153, toGame:155, padGame:156, poll:165, pr:172, edge:182
- `assets/party.html` (156 стр.) drawSlots:48, addSlot:53, startMatch:60, send:77, finish:92, poll:124, pr:129, edge:130
- `assets/rex3d.js` (72 стр.) init:9, load:19, draw:44, loop:64
- `assets/shipbattle.html` (602 стр.) pn:192, updLZ:194, lvOf:195, baseArt:198, stat:199, pS:200, mkBoss:201, nx:202, fxm:203, seaUp:204, lowfx:205, say:207, later:208, setHp:209, dots:210, drawSel:211, layout:223, applyAll:224, dmgOf:231, fl:233, fx:235, dbSvg:241, poly:242, dbInit:252, dbPlace:256, dbLayout:259, dbBreak:261, dbBeam:266, beam:267, mz:273, shake:274, hitFlash:275, flick:276, anim:277, hb:280, tick:281, aim:292, fire:294, defend:302, showEnd:307
- `assets/ships.js` (51 стр.) by:24, rnd:25, at:27, hpLv:38, atLv:39, upCost:44
- `assets/test3d.html` (118 стр.) resize:62, setView:70, setMode:73, loop:93
- `assets/test3d_parts.html` (157 стр.) rs:38, placeCam:45, add:75, splash:78, wl:80, explode:115, loop:141
- `assets/race/index.html` (941 стр.) sh:301, sh:337, gtPost:356, rng:363, mkObs:370, mineBoom:378, end:385, fb:386, addO:394, genTo:395, genTrack:426, mkShip:429, liveShips:431, liveNet:440, liveRecv:445, liveSend:453, pk:454, liveFx:457, liveShip:458, liveBoard:459, liveBegin:466, reset:469, proj:486, sy:487, lvlTxt:490, toggleLvl:491, dlTxt:494, toggleDl:495, kap:496, crvUpd:497, crvOff:498, sx:499, sc:500, wheelPt:503, wend:507, dirNow:514, mkEl:515, fire:516, pkCtx:519, pkTone:520, pkNoise:522, pick:525, shoot:537, useLaser:539, updLZ:540, bossHit:541, laser:544, lzInit:551, prep:558, lzOk:568
- `assets/race/endless.html` (868 стр.) sh:301, sh:337, gtPost:356, rng:361, mkObs:368, mineBoom:376, end:383, fb:384, addO:392, genTo:393, genTrack:424, mkShip:427, reset:428, proj:443, sy:444, lvlTxt:447, toggleLvl:448, kap:449, crvUpd:450, crvOff:451, sx:452, sc:453, wheelPt:456, wend:460, dirNow:467, mkEl:468, fire:469, pkCtx:473, pkTone:474, pkNoise:476, pick:479, shoot:491, useLaser:493, updLZ:494, bossHit:495, laser:498, lzInit:504, prep:511, lzOk:521, lzDraw:522, bvInit:533, bvDraw:537, beam:538, boom:547, txt:548, say:549, hurt:550, step:555, spray:624, sprayStep:626
