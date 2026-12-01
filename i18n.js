'use strict';
// UI texts in three languages. tr('key', { vars }) — the text in the current language.
// In HTML: data-i18n (text), data-i18n-html (with markup), data-i18n-ph (placeholder), data-i18n-title (tooltip).
const I18n = (() => {
  const DICT = {
    uk: {
      'app': 'ABI: Merchant Helper',
      'btn.start': 'Почати ловлю', 'btn.stop': 'Зупинити', 'status.idle': 'Не запущено',
      'update.available': 'Вийшла v{v} — натисни, щоб оновитись', 'win.min': 'Згорнути', 'win.max': 'Розгорнути', 'win.close': 'Закрити',
      'h.result': 'Результат', 'result.wait': 'Чекаю на звук…',
      'act.rename': 'Перейменувати звук', 'act.delSound': 'Видалити звук', 'act.delItem': 'Прибрати предмет', 'act.addItem': 'Додати предмет', 'btn.done': 'Мапа повна', 'btn.rescan': 'Шукати заново',
      'pb.good': 'Вигідно', 'pb.gamble': 'Лотерея', 'pb.bad': 'Не окупиться', 'pb.ev': 'у середньому ~{ev} за {price} ({diff})', 'pb.more': 'шанс окупитися {p}',
      'opt.alert': 'Сигнал на вигідний вантаж', 'opt.gameLang': 'Мова гри', 'gameLang.auto': 'авто', 'log.gameLang': 'Мова гри визначена: {lang}', 'session.title': 'Ця сесія', 'session.bought': 'Куплено', 'session.spent': 'Витрачено', 'session.reds': 'Червоних', 'session.worth': 'Предмети ~{value}', 'session.reset': 'Скинути', 'session.none': 'Покупок ще немає. Купи вантаж під час ловлі — він зʼявиться тут.', 'session.line': 'Куплено {n} за {spent} · червоних: {red} · вартість ~{value}', 'session.last': 'Остання: {item}', 'log.alert': 'Вигідний вантаж: {cargo} — червоний {red}, окупність {diff}',
      'best.title': 'Найкращі покупки (до {n})', 'opt.buys': 'Покупок за рейд', 'opt.value': 'Рахувати вартість за', 'value.market': 'ринкова', 'value.trader': 'здача торговцю',

      'mode.title': 'Як показувати результат: на другому моніторі чи вікном поверх гри', 'mode.second': 'Другий екран', 'mode.overlay': 'Оверлей (1 монітор)', 'btn.overlay': 'Відкрити оверлей',
      'overlay.here': 'Результат і схема — у вікні оверлея поверх гри.', 'log.overlay': 'Оверлей відкрито: перетягни його на ліву половину екрана (праву, з торговцем, програма сканує).', 'log.noPip': 'Не вдалося відкрити вікно поверх гри.',
      'help.8': '<b>Один монітор?</b> У <b>Налаштуваннях → Екран</b> вибери <b>Оверлей</b>: після «Почати ловлю» результат і схема зʼявляться в маленькому вікні поверх гри. Постав його на ліву половину екрана.',

      'map.hint': 'Наведи мишку на вантаж на схемі, щоб побачити подробиці. Клік призначає йому останній звук, правий клік очищає.',
      'h.level': 'Рівень звуку', 'lbl.sens': 'Найтихіший звук', 'lbl.thr': 'Впевненість для показу', 'lbl.beep': 'Сигнал', 'unit.db': 'дБ',
      'tab.catch': 'Ловля', 'tab.setup': 'Налаштування', 'opt.mode': 'Де показувати', 'opt.uiLang': 'Мова програми', 'set.screen': 'Екран', 'set.screenHint': 'Другий екран: тримай програму на іншому моніторі. Оверлей: результат і мапа в малому вікні поверх гри.', 'set.merchant': 'Торговець', 'set.merchantHint': 'Як рахувати вигоду вантажу і якою мовою читати гру.', 'set.soundHint': 'Тихіший поріг ловить більше звуків, але й більше шуму. Вища впевненість показує менше, але точніше.', 'h.log': 'Журнал', 'h.sounds': 'Звуки', 'btn.lib': 'Завантажити звуки з папки',
      'tip.profile': 'Карта і режим: від них залежать шанси', 'opt.allMaps': 'Усі карти (середнє)',
      'lbl.blue': 'Враховувати сині', 'tip.blue': 'У таблицях abibuilder сині предмети в торговця є, але в грі їх не трапляється',
      'ph.newName': 'Назва звуку, напр. «Скло»', 'btn.add': 'Додати',
      'btn.export': 'Експорт', 'btn.import': 'Імпорт', 'btn.clear': 'Очистити все',
      'h.help': 'Як користуватись',
      'help.1': 'Запусти <b>ABI: Merchant Helper</b>. Вікно тримай на другому моніторі або під рукою через Alt+Tab.',
      'help.2': 'Натисни «Почати ловлю». Програма сама бере звук і картинку лише гри. Гра має бути в режимі «Вікно без рамки» (Borderless).',
      'help.3': '<b>Сітка.</b> Відкрий торговця (список нагорі), курсор поза сіткою. Програма сама знайде сітку й прочитає написи вантажів. Повільно прокрути список до кінця — схема заморозиться сама.',
      'help.4': '<b>Наведи.</b> Наведи курсор на вантаж — програма прочитає назву й ціну з рамки й покаже шанс краснухи ще до смикання.',
      'help.5': '<b>Перетягни.</b> Смикни вантаж: звук уточнить, що всередині. На схемі зʼявляться можливі предмети з відсотками.',
      'help.6': 'Краснухи бувають переважно в Mystery Cargo, але й у рідкісних категорійних вантажах (Rare Collectibles, Rare Medical Supplies, Uncommon Military Items…). Вантажі, де червоних не буває (Tools, Paper…), на схемі притушені.',
      'help.7': '<b>Купив?</b> Схема лишається як була. Натисни <b>Шукати заново</b> і прогорни список ще раз.',
      'help.note': 'Усе зберігається на цьому ПК. Через «Експорт» базу можна передати друзям.',
      'status.cancelled': 'Скасовано: {msg}',
      'status.noAudio': 'Немає звуку гри: захоплення програми не відповіло. Перезапусти ABI: Merchant Helper.',
      'status.audioClosed': 'Звʼязок зі звуком гри обірвався, перепідключаюсь… (якщо довго — перезапусти ABI: Merchant Helper)',
      'status.listenAll': 'Слухаю весь звук ПК ({rate} Гц)', 'status.listening': 'Слухаю',
      'status.game': 'Слухаю лише гру (UAGame.exe)', 'status.wait': 'Гра не запущена — чекаю UAGame.exe',
      'status.error': 'Звук гри не захоплюється: {msg}', 'status.stopped': 'Зупинено',
      'status.startFirst': 'Спочатку запусти захоплення',
      'status.importing': 'Імпорт бібліотеки…', 'status.importingN': 'Імпорт бібліотеки: звук {i} з {n}',
      'status.libDone': 'Бібліотеку імпортовано', 'status.importFail': 'Помилка імпорту',
      'log.started': 'Захоплення запущено: {audio}, {screen}',
      'log.audioGame': 'звук лише гри', 'log.audioAll': 'весь звук ПК',
      'log.screenServer': 'екран знімає програма', 'log.screenBrowser': 'екран вибрано вручну',
      'log.black': 'Картинка гри чорна: постав у грі режим «Вікно без рамки» (Borderless), з повноекранного Windows не дає знімок',
      'log.nogame': 'Вікно гри не знайдено: чекаю UAGame.exe', 'log.minimized': 'Гра згорнута: знімаю, коли розгорнеш',
      'log.gameWin': 'Знімаю лише вікно гри', 'log.screenClosed': 'Передача екрана обірвалась, перепідключаюсь…', 'log.reconnected': 'Звʼязок із сервером відновлено',
      'log.saved': 'Збережено зразок для «{name}» (усього {n})',
      'log.noSounds': 'Звук почуто, але звуків ще немає: імпортуй бібліотеку або запиши свої',
      'log.down': 'Поклав «{name}» {p}, пропускаю', 'log.unknown': 'Невідомий звук (найближче «{name}» {p})',
      'log.noise': 'Шум «{name}» {p}, ігнорую',
      'log.hitCargo': '«{name}» {p} → вантаж {size} {cell}, краснуха {red}',
      'log.hit': '«{name}» {p} → краснуха {red}', 'log.noCargo': ', вантаж не знайдено, клацни по ньому на схемі',
      'log.video': 'Відео зупинилось: {msg}', 'log.reopen': 'Торговця відкрито знову, нова схема',
      'log.bar': 'Смугу прокрутки знайдено', 'log.frozen': 'Схему зібрано: {n} вантажів',
      'log.ocrFail': 'Читання написів недоступне: {msg}', 'log.mapFail': 'Схему не вдалося намалювати: {msg}',
      'log.saveFail': 'Не вдалося зберегти: {msg}',
      'log.libDone': 'Бібліотеку імпортовано: {s} звуків, {i} предметів', 'log.libFail': 'Помилка імпорту бібліотеки: {msg}',
      'log.manualFreeze': 'Схему зафіксовано вручну: {n} вантажів', 'log.imgFail': 'Не вдалося відкрити картинку: {msg}',
      'log.imported': 'Імпортовано {n} звуків', 'log.importFail': 'Помилка імпорту: {msg}',
      'card.red': 'КРАСНУХА!', 'card.redP': 'Краснуха {p}', 'card.notRed': 'Не краснуха',
      'card.sub': 'Звук «{name}», збіг {p}', 'card.cargo': ', вантаж {size}',
      'card.alt': 'Схоже також на «{name}» ({p}): краснуха {red}', 'doc.title': '● {p} краснуха | {app}',
      'hover.title': 'Наведено', 'hover.maybe': 'Може бути краснуха: {p}', 'hover.none': 'Краснух нема',
      'hover.drag': 'Тепер смикни його — звук уточнить.', 'pop.red': 'Шанс краснухи', 'pop.unknown': 'Ще невідомо: наведи на вантаж у грі й смикни його',
      'stage.startHint': 'Гра має бути у вікні без рамки (Borderless).', 'btn.how': 'Як це працює', 'map.aria': 'Мапа вантажів: стрілки вибирають вантаж, Enter дає йому останній звук, Delete стирає', 'stage.start': 'Натисни «Почати ловлю»', 'stage.open': 'Відкрий торговця', 'stage.openHint': 'Сітка знайдеться сама. Курсор тримай поза сіткою.',
      'stage.scan': 'Прокрути список до кінця · {n}', 'stage.scanHint': 'Повільно гортай униз, курсор поза сіткою. Схема заморозиться сама.',
      'stage.scanHintEnd': 'Ще мить, схема майже готова. Курсор тримай поза сіткою.',
      'stage.ready': 'Схема готова · {n}', 'stage.readyHint': 'Наведи на вантаж, дочекайся картки й смикни. Схема більше не зміниться: купив — натисни «Шукати заново».',
      'map.empty': 'Відкрий торговця, сітка зʼявиться тут',
      'sounds.empty': 'Звуків ще немає. Додай перший вище.', 'opt.size': 'розмір',
      'btn.cancel': 'Скасувати', 'btn.record': '● Записати',
      'snd.lib': 'Бібліотека · ', 'snd.samples': 'Зразків: {n}', 'snd.reset': 'скинути', 'snd.red': 'краснуха {p}',
      'snd.noise': 'шум, ігнорується', 'snd.recording': 'Тягни предмет у грі…', 'snd.items': 'Предмети: {n}',
      'tip.img': 'Картинка', 'ph.item': 'Предмет', 'tip.weight': 'Вага (як часто трапляється)',
      'prompt.rename': 'Нова назва звуку', 'confirm.delSound': 'Видалити звук «{name}»?',
      'confirm.delSamples': 'Видалити всі свої зразки цього звуку?', 'confirm.clear': 'Видалити всі звуки й предмети?',
      'q.red': 'Червоний', 'q.gold': 'Золотий', 'q.purple': 'Фіолетовий', 'q.blue': 'Синій', 'q.green': 'Зелений', 'q.white': 'Білий',
    },
    en: {
      'app': 'ABI: Merchant Helper',
      'btn.start': 'Start catching', 'btn.stop': 'Stop', 'status.idle': 'Not running',
      'update.available': 'v{v} is out — click to update', 'win.min': 'Minimize', 'win.max': 'Maximize', 'win.close': 'Close',
      'h.result': 'Result', 'result.wait': 'Waiting for a sound…',
      'act.rename': 'Rename the sound', 'act.delSound': 'Delete the sound', 'act.delItem': 'Remove the item', 'act.addItem': 'Add the item', 'btn.done': 'Map is complete', 'btn.rescan': 'Scan again',
      'pb.good': 'Worth it', 'pb.gamble': 'A gamble', 'pb.bad': 'Won’t pay off', 'pb.ev': 'on average ~{ev} for {price} ({diff})', 'pb.more': 'chance to pay off {p}',
      'opt.alert': 'Alert on a good cargo', 'opt.gameLang': 'Game language', 'gameLang.auto': 'auto', 'log.gameLang': 'Game language detected: {lang}', 'session.title': 'This session', 'session.bought': 'Bought', 'session.spent': 'Spent', 'session.reds': 'Reds', 'session.worth': 'Items ~{value}', 'session.reset': 'Reset', 'session.none': 'No purchases yet. Buy a cargo while catching and it shows up here.', 'session.line': 'Bought {n} for {spent} · reds: {red} · worth ~{value}', 'session.last': 'Last: {item}', 'log.alert': 'Good cargo: {cargo}, red {red}, payback {diff}',
      'best.title': 'Best buys (up to {n})', 'opt.buys': 'Purchases per raid', 'opt.value': 'Count item value by', 'value.market': 'market price', 'value.trader': 'trader hand-in',

      'mode.title': 'Where to show the result: on a second monitor or in a window over the game', 'mode.second': 'Second screen', 'mode.overlay': 'Overlay (one monitor)', 'btn.overlay': 'Open overlay',
      'overlay.here': 'The result and the map are in the overlay window over the game.', 'log.overlay': 'Overlay opened: drag it to the left half of the screen (the right half, with the merchant, is scanned).', 'log.noPip': 'Could not open the window over the game.',
      'help.8': '<b>One monitor?</b> In <b>Setup → Screen</b> pick <b>Overlay</b>: after "Start catching" the result and the map appear in a small window over the game. Put it on the left half of the screen.',

      'map.hint': 'Hover a cargo on the map for details. Click assigns the last sound to it, right-click clears.',
      'h.level': 'Sound level', 'lbl.sens': 'Quietest sound to catch', 'lbl.thr': 'How sure before showing', 'lbl.beep': 'Beep', 'unit.db': 'dB',
      'tab.catch': 'Catch', 'tab.setup': 'Setup', 'opt.mode': 'Show on', 'opt.uiLang': 'App language', 'set.screen': 'Screen', 'set.screenHint': 'Second screen: keep the app on another monitor. Overlay: the result and the map in a small window over the game.', 'set.merchant': 'Merchant', 'set.merchantHint': 'How to count a cargo\'s payback, and which language to read the game in.', 'set.soundHint': 'A quieter threshold catches more sounds, and more noise. Higher sureness shows fewer results, but more accurate ones.', 'h.log': 'Log', 'h.sounds': 'Sounds', 'btn.lib': 'Load sounds from a folder',
      'tip.profile': 'Map and mode: odds depend on them', 'opt.allMaps': 'All maps (average)',
      'lbl.blue': 'Count blue items', 'tip.blue': 'abibuilder tables list blue items at the merchant, but they never show up in game',
      'ph.newName': 'Sound name, e.g. "Glass"', 'btn.add': 'Add',
      'btn.export': 'Export', 'btn.import': 'Import', 'btn.clear': 'Clear all',
      'h.help': 'How to use',
      'help.1': 'Start <b>ABI: Merchant Helper</b>. Keep the window on a second monitor or reach it with Alt+Tab.',
      'help.2': 'Press "Start catching". The app takes the sound and picture of the game only. The game must run in Borderless window mode.',
      'help.3': '<b>Grid.</b> Open the merchant (list at the top), cursor off the grid. The app finds the grid and reads cargo labels by itself. Scroll the list slowly to the end — the map freezes on its own.',
      'help.4': '<b>Hover.</b> Hover a cargo — the app reads its name and price from the tooltip and shows the red chance before you drag it.',
      'help.5': '<b>Drag.</b> Drag the cargo: the sound tells what is inside. Possible items with percentages appear on the map.',
      'help.6': 'Reds mostly drop from Mystery Cargo, but also from some rarer category cargo (Rare Collectibles, Rare Medical Supplies, Uncommon Military Items…). Cargo that never holds reds (Tools, Paper…) is dimmed on the map.',
      'help.7': '<b>Bought something?</b> The map stays as it was. Press <b>Scan again</b> and scroll the list once more.',
      'help.note': 'Everything is stored on this PC. Use "Export" to share the base with friends.',
      'status.cancelled': 'Cancelled: {msg}',
      'status.noAudio': 'No game sound: the app\'s capture did not answer. Restart ABI: Merchant Helper.',
      'status.audioClosed': 'Lost the game sound, reconnecting… (if it takes long, restart ABI: Merchant Helper)',
      'status.listenAll': 'Listening to all PC audio ({rate} Hz)', 'status.listening': 'Listening',
      'status.game': 'Listening to the game only (UAGame.exe)', 'status.wait': 'Game not running — waiting for UAGame.exe',
      'status.error': 'Game audio capture failed: {msg}', 'status.stopped': 'Stopped',
      'status.startFirst': 'Start catching first',
      'status.importing': 'Importing library…', 'status.importingN': 'Importing library: sound {i} of {n}',
      'status.libDone': 'Library imported', 'status.importFail': 'Import failed',
      'log.started': 'Capture started: {audio}, {screen}',
      'log.audioGame': 'game sound only', 'log.audioAll': 'all PC sound',
      'log.screenServer': 'screen grabbed by the app', 'log.screenBrowser': 'screen picked by hand',
      'log.black': 'The game picture is black: switch the game to Borderless window mode, Windows gives no picture in fullscreen',
      'log.nogame': 'Game window not found: waiting for UAGame.exe', 'log.minimized': 'Game is minimized: capturing when you restore it',
      'log.gameWin': 'Capturing the game window only', 'log.screenClosed': 'Lost the screen feed, reconnecting…', 'log.reconnected': 'Connection to the server restored',
      'log.saved': 'Saved a sample for "{name}" ({n} total)',
      'log.noSounds': 'Heard a sound, but there are no sounds yet: import the library or record your own',
      'log.down': 'Dropped "{name}" {p}, skipping', 'log.unknown': 'Unknown sound (closest "{name}" {p})',
      'log.noise': 'Noise "{name}" {p}, ignoring',
      'log.hitCargo': '"{name}" {p} → cargo {size} {cell}, red {red}',
      'log.hit': '"{name}" {p} → red {red}', 'log.noCargo': ', cargo not found, click it on the map',
      'log.video': 'Video stopped: {msg}', 'log.reopen': 'Merchant reopened, new map',
      'log.bar': 'Scrollbar found', 'log.frozen': 'Map built: {n} cargos',
      'log.ocrFail': 'Label reading unavailable: {msg}', 'log.mapFail': 'Could not draw the map: {msg}',
      'log.saveFail': 'Could not save: {msg}',
      'log.libDone': 'Library imported: {s} sounds, {i} items', 'log.libFail': 'Library import failed: {msg}',
      'log.manualFreeze': 'Map fixed manually: {n} cargos', 'log.imgFail': 'Could not open the picture: {msg}',
      'log.imported': 'Imported {n} sounds', 'log.importFail': 'Import failed: {msg}',
      'card.red': 'RED!', 'card.redP': 'Red {p}', 'card.notRed': 'Not red',
      'card.sub': 'Sound "{name}", match {p}', 'card.cargo': ', cargo {size}',
      'card.alt': 'Also similar to "{name}" ({p}): red {red}', 'doc.title': '● {p} red | {app}',
      'hover.title': 'Hovered', 'hover.maybe': 'Could be red: {p}', 'hover.none': 'No reds',
      'hover.drag': 'Now drag it — the sound will tell more.', 'pop.red': 'Red chance', 'pop.unknown': 'Unknown yet: hover the cargo in game and drag it',
      'stage.startHint': 'The game must run in Borderless window mode.', 'btn.how': 'How it works', 'map.aria': 'Cargo map: arrows choose a cargo, Enter gives it the last sound, Delete clears it', 'stage.start': 'Press "Start catching"', 'stage.open': 'Open the merchant', 'stage.openHint': 'The grid is found automatically. Keep the cursor off the grid.',
      'stage.scan': 'Scroll the list to the end · {n}', 'stage.scanHint': 'Scroll down slowly, cursor off the grid. The map freezes on its own.',
      'stage.scanHintEnd': 'One moment, the map is almost ready. Keep the cursor off the grid.',
      'stage.ready': 'Map ready · {n}', 'stage.readyHint': 'Hover a cargo, wait for the card and drag it. The map stays as is: after a purchase press “Scan again”.',
      'map.empty': 'Open the merchant, the grid will appear here',
      'sounds.empty': 'No sounds yet. Add the first one above.', 'opt.size': 'size',
      'btn.cancel': 'Cancel', 'btn.record': '● Record',
      'snd.lib': 'Library · ', 'snd.samples': 'Samples: {n}', 'snd.reset': 'reset', 'snd.red': 'red {p}',
      'snd.noise': 'noise, ignored', 'snd.recording': 'Drag the item in game…', 'snd.items': 'Items: {n}',
      'tip.img': 'Picture', 'ph.item': 'Item', 'tip.weight': 'Weight (how often it drops)',
      'prompt.rename': 'New sound name', 'confirm.delSound': 'Delete sound "{name}"?',
      'confirm.delSamples': 'Delete all your samples of this sound?', 'confirm.clear': 'Delete all sounds and items?',
      'q.red': 'Red', 'q.gold': 'Gold', 'q.purple': 'Purple', 'q.blue': 'Blue', 'q.green': 'Green', 'q.white': 'White',
    },
    ru: {
      'app': 'ABI: Merchant Helper',
      'btn.start': 'Начать ловлю', 'btn.stop': 'Остановить', 'status.idle': 'Не запущено',
      'update.available': 'Вышла v{v} — нажми, чтобы обновиться', 'win.min': 'Свернуть', 'win.max': 'Развернуть', 'win.close': 'Закрыть',
      'h.result': 'Результат', 'result.wait': 'Жду звук…',
      'act.rename': 'Переименовать звук', 'act.delSound': 'Удалить звук', 'act.delItem': 'Убрать предмет', 'act.addItem': 'Добавить предмет', 'btn.done': 'Карта полная', 'btn.rescan': 'Искать заново',
      'pb.good': 'Выгодно', 'pb.gamble': 'Лотерея', 'pb.bad': 'Не окупится', 'pb.ev': 'в среднем ~{ev} за {price} ({diff})', 'pb.more': 'шанс окупиться {p}',
      'opt.alert': 'Сигнал на выгодный груз', 'opt.gameLang': 'Язык игры', 'gameLang.auto': 'авто', 'log.gameLang': 'Язык игры определён: {lang}', 'session.title': 'Эта сессия', 'session.bought': 'Куплено', 'session.spent': 'Потрачено', 'session.reds': 'Красных', 'session.worth': 'Предметы ~{value}', 'session.reset': 'Сбросить', 'session.none': 'Покупок пока нет. Купи груз во время ловли — он появится здесь.', 'session.line': 'Куплено {n} за {spent} · красных: {red} · стоимость ~{value}', 'session.last': 'Последняя: {item}', 'log.alert': 'Выгодный груз: {cargo} — красный {red}, окупаемость {diff}',
      'best.title': 'Лучшие покупки (до {n})', 'opt.buys': 'Покупок за рейд', 'opt.value': 'Считать стоимость по', 'value.market': 'рыночная', 'value.trader': 'сдача торговцу',

      'mode.title': 'Как показывать результат: на втором мониторе или окном поверх игры', 'mode.second': 'Второй экран', 'mode.overlay': 'Оверлей (1 монитор)', 'btn.overlay': 'Открыть оверлей',
      'overlay.here': 'Результат и схема — в окне оверлея поверх игры.', 'log.overlay': 'Оверлей открыт: перетащи его на левую половину экрана (правую, с торговцем, программа сканирует).', 'log.noPip': 'Не удалось открыть окно поверх игры.',
      'help.8': '<b>Один монитор?</b> В <b>Настройках → Экран</b> выбери <b>Оверлей</b>: после «Начать ловлю» результат и схема появятся в маленьком окне поверх игры. Поставь его на левую половину экрана.',

      'map.hint': 'Наведи мышку на груз на схеме, чтобы увидеть подробности. Клик назначает ему последний звук, правый клик очищает.',
      'h.level': 'Уровень звука', 'lbl.sens': 'Самый тихий звук', 'lbl.thr': 'Уверенность для показа', 'lbl.beep': 'Сигнал', 'unit.db': 'дБ',
      'tab.catch': 'Ловля', 'tab.setup': 'Настройки', 'opt.mode': 'Где показывать', 'opt.uiLang': 'Язык программы', 'set.screen': 'Экран', 'set.screenHint': 'Второй экран: держи программу на другом мониторе. Оверлей: результат и карта в маленьком окне поверх игры.', 'set.merchant': 'Торговец', 'set.merchantHint': 'Как считать выгоду груза и на каком языке читать игру.', 'set.soundHint': 'Более тихий порог ловит больше звуков, но и больше шума. Более высокая уверенность показывает меньше, но точнее.', 'h.log': 'Журнал', 'h.sounds': 'Звуки', 'btn.lib': 'Загрузить звуки из папки',
      'tip.profile': 'Карта и режим: от них зависят шансы', 'opt.allMaps': 'Все карты (среднее)',
      'lbl.blue': 'Учитывать синие', 'tip.blue': 'В таблицах abibuilder синие предметы у торговца есть, но в игре они не попадаются',
      'ph.newName': 'Название звука, напр. «Стекло»', 'btn.add': 'Добавить',
      'btn.export': 'Экспорт', 'btn.import': 'Импорт', 'btn.clear': 'Очистить всё',
      'h.help': 'Как пользоваться',
      'help.1': 'Запусти <b>ABI: Merchant Helper</b>. Окно держи на втором мониторе или под рукой через Alt+Tab.',
      'help.2': 'Нажми «Начать ловлю». Программа сама берёт звук и картинку только игры. Игра должна быть в режиме «Окно без рамки» (Borderless).',
      'help.3': '<b>Сетка.</b> Открой торговца (список наверху), курсор вне сетки. Программа сама найдёт сетку и прочитает надписи грузов. Медленно прокрути список до конца — схема заморозится сама.',
      'help.4': '<b>Наведи.</b> Наведи курсор на груз — программа прочитает название и цену из рамки и покажет шанс красного ещё до перетаскивания.',
      'help.5': '<b>Перетащи.</b> Дёрни груз: звук уточнит, что внутри. На схеме появятся возможные предметы с процентами.',
      'help.6': 'Красные бывают в основном в Mystery Cargo, но и в редких категорийных грузах (Rare Collectibles, Rare Medical Supplies, Uncommon Military Items…). Грузы, где красных не бывает (Tools, Paper…), на схеме приглушены.',
      'help.7': '<b>Купил?</b> Схема остаётся как была. Нажми <b>Искать заново</b> и пролистай список ещё раз.',
      'help.note': 'Всё хранится на этом ПК. Через «Экспорт» базу можно передать друзьям.',
      'status.cancelled': 'Отменено: {msg}',
      'status.noAudio': 'Нет звука игры: захват программы не ответил. Перезапусти ABI: Merchant Helper.',
      'status.audioClosed': 'Связь со звуком игры оборвалась, переподключаюсь… (если долго — перезапусти ABI: Merchant Helper)',
      'status.listenAll': 'Слушаю весь звук ПК ({rate} Гц)', 'status.listening': 'Слушаю',
      'status.game': 'Слушаю только игру (UAGame.exe)', 'status.wait': 'Игра не запущена — жду UAGame.exe',
      'status.error': 'Звук игры не захватывается: {msg}', 'status.stopped': 'Остановлено',
      'status.startFirst': 'Сначала запусти захват',
      'status.importing': 'Импорт библиотеки…', 'status.importingN': 'Импорт библиотеки: звук {i} из {n}',
      'status.libDone': 'Библиотека импортирована', 'status.importFail': 'Ошибка импорта',
      'log.started': 'Захват запущен: {audio}, {screen}',
      'log.audioGame': 'звук только игры', 'log.audioAll': 'весь звук ПК',
      'log.screenServer': 'экран снимает программа', 'log.screenBrowser': 'экран выбран вручную',
      'log.black': 'Картинка игры чёрная: поставь в игре режим «Окно без рамки» (Borderless), из полноэкранного Windows не даёт снимок',
      'log.nogame': 'Окно игры не найдено: жду UAGame.exe', 'log.minimized': 'Игра свёрнута: снимаю, когда развернёшь',
      'log.gameWin': 'Снимаю только окно игры', 'log.screenClosed': 'Передача экрана оборвалась, переподключаюсь…', 'log.reconnected': 'Связь с сервером восстановлена',
      'log.saved': 'Сохранён образец для «{name}» (всего {n})',
      'log.noSounds': 'Звук услышан, но звуков ещё нет: импортируй библиотеку или запиши свои',
      'log.down': 'Положил «{name}» {p}, пропускаю', 'log.unknown': 'Неизвестный звук (ближайший «{name}» {p})',
      'log.noise': 'Шум «{name}» {p}, игнорирую',
      'log.hitCargo': '«{name}» {p} → груз {size} {cell}, красный {red}',
      'log.hit': '«{name}» {p} → красный {red}', 'log.noCargo': ', груз не найден, кликни по нему на схеме',
      'log.video': 'Видео остановилось: {msg}', 'log.reopen': 'Торговец открыт заново, новая схема',
      'log.bar': 'Полоса прокрутки найдена', 'log.frozen': 'Схема собрана: {n} грузов',
      'log.ocrFail': 'Чтение надписей недоступно: {msg}', 'log.mapFail': 'Схему не удалось нарисовать: {msg}',
      'log.saveFail': 'Не удалось сохранить: {msg}',
      'log.libDone': 'Библиотека импортирована: {s} звуков, {i} предметов', 'log.libFail': 'Ошибка импорта библиотеки: {msg}',
      'log.manualFreeze': 'Схема зафиксирована вручную: {n} грузов', 'log.imgFail': 'Не удалось открыть картинку: {msg}',
      'log.imported': 'Импортировано {n} звуков', 'log.importFail': 'Ошибка импорта: {msg}',
      'card.red': 'КРАСНЫЙ!', 'card.redP': 'Красный {p}', 'card.notRed': 'Не красный',
      'card.sub': 'Звук «{name}», совпадение {p}', 'card.cargo': ', груз {size}',
      'card.alt': 'Похоже также на «{name}» ({p}): красный {red}', 'doc.title': '● {p} красный | {app}',
      'hover.title': 'Наведено', 'hover.maybe': 'Может быть красный: {p}', 'hover.none': 'Красных нет',
      'hover.drag': 'Теперь дёрни его — звук уточнит.', 'pop.red': 'Шанс красного', 'pop.unknown': 'Пока неизвестно: наведи на груз в игре и дёрни его',
      'stage.startHint': 'Игра должна быть в окне без рамки (Borderless).', 'btn.how': 'Как это работает', 'map.aria': 'Карта грузов: стрелки выбирают груз, Enter даёт ему последний звук, Delete стирает', 'stage.start': 'Нажми «Начать ловлю»', 'stage.open': 'Открой торговца', 'stage.openHint': 'Сетка найдётся сама. Курсор держи вне сетки.',
      'stage.scan': 'Прокрути список до конца · {n}', 'stage.scanHint': 'Медленно листай вниз, курсор вне сетки. Схема заморозится сама.',
      'stage.scanHintEnd': 'Ещё мгновение, схема почти готова. Курсор держи вне сетки.',
      'stage.ready': 'Схема готова · {n}', 'stage.readyHint': 'Наведи на груз, дождись карточки и дёрни. Схема больше не изменится: купил — нажми «Искать заново».',
      'map.empty': 'Открой торговца, сетка появится здесь',
      'sounds.empty': 'Звуков ещё нет. Добавь первый выше.', 'opt.size': 'размер',
      'btn.cancel': 'Отмена', 'btn.record': '● Записать',
      'snd.lib': 'Библиотека · ', 'snd.samples': 'Образцов: {n}', 'snd.reset': 'сбросить', 'snd.red': 'красный {p}',
      'snd.noise': 'шум, игнорируется', 'snd.recording': 'Тащи предмет в игре…', 'snd.items': 'Предметы: {n}',
      'tip.img': 'Картинка', 'ph.item': 'Предмет', 'tip.weight': 'Вес (как часто выпадает)',
      'prompt.rename': 'Новое название звука', 'confirm.delSound': 'Удалить звук «{name}»?',
      'confirm.delSamples': 'Удалить все свои образцы этого звука?', 'confirm.clear': 'Удалить все звуки и предметы?',
      'q.red': 'Красный', 'q.gold': 'Золотой', 'q.purple': 'Фиолетовый', 'q.blue': 'Синий', 'q.green': 'Зелёный', 'q.white': 'Белый',
    },
  };
  const LOCALE = { uk: 'uk-UA', en: 'en-US', ru: 'ru-RU' };
  // the app was called abi-ear and ABI Kaluvan before: saved settings, sounds and purchases move to the new keys once
  try {
    for (const k of Object.keys(localStorage)) {
      const m = /^abi-(?:ear|kaluvan)-(.+)$/.exec(k);
      if (!m) continue;
      if (localStorage.getItem('abi-mh-' + m[1]) === null) localStorage.setItem('abi-mh-' + m[1], localStorage.getItem(k));
      localStorage.removeItem(k);
    }
  } catch {}
  const KEY = 'abi-mh-lang-v1';
  let lang = 'en';
  try { lang = JSON.parse(localStorage.getItem(KEY)) || 'en'; } catch {}
  if (!DICT[lang]) lang = 'en';

  function t(key, vars) {
    let s = DICT[lang][key] ?? DICT.uk[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  // Static page texts: elements with data-i18n*
  function apply(root = document) {
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  }

  function setLang(l) {
    if (!DICT[l]) return;
    lang = l;
    try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {}
    apply();
  }

  return { t, apply, setLang, get lang() { return lang; }, get locale() { return LOCALE[lang]; } };
})();
const tr = I18n.t;
