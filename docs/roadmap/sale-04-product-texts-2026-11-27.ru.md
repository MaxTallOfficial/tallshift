# SALE-04 · Тексты набора Product (RU / EN / VI) · 27.11.2026

> **Статус.** Итог полной проверки копирайтером. Источник для каталога, страниц примеров и демо; описания и границы — в [описаниях](sale-04-product-descriptions-2026-11-27.ru.md). Не утверждено Max Tall, вёрстка не проверена (кода нет). Строки с пометкой **«проверить после реализации»** зависят от финальных органов управления в демо.

## Правила, по которым написано

- Одно название везде: карточка, заголовок страницы, первая строка запроса для ИИ, заголовки инструкции. EN — основной язык, RU и VI совпадают по смыслу.
- EN-названия в регистре предложения, как в каталоге; без жаргона «Hero», «Reveal», «Steps». VI согласовано с бесплатными соседями («Phần mở đầu…», «Bộ chuyển…»).
- Заголовки и кнопки короткие: до двух строк на 320 px. Внутренних ID, кодовых имён и терминов вроде IntersectionObserver на первом слое нет.
- Вымышленный сервис — собирает изменения продукта и помогает выпустить заметку о новой версии. Названия бренда в тексте для посетителей нет. Все данные в демо помечены; клиентов, отзывов и результатов нет; цены Tallshift не используются. Оплаты нет нигде.
- Общий шаблон полей (как у C001/C002/E001): `modeHelp` — «Запрос попросит ИИ сохранить это или подстроить под сайт; в обоих случаях сохранить …»; `promptBody` — «Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом…».

## Общие подписи демо (одинаковы во всех шести примерах)

| Где | RU | EN | VI |
| --- | --- | --- | --- |
| Метка данных | Пример данных | Sample data | Dữ liệu mẫu |
| Метка цен (S006) | Пример цен | Sample prices | Giá mẫu |
| Метка схемы (S004, S005) | Иллюстрация | Illustration | Minh họa |
| Пояснение к метке (подсказка у метки, где есть место) | Выдуманный сервис, не настоящее предложение. | A fictional service, not a real offer. | Dịch vụ giả định, không phải ưu đãi thật. |
| Кнопки в демо | Ничего не отправляют | They send nothing | Không gửi gì |

---

## 1. E002 · Появление карточек по очереди

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Появление карточек по очереди | Cards appearing one by one | Hiện lần lượt từng thẻ |
| **Карточка каталога** | Карточки, пункты списка или строки появляются по очереди; даже у длинной группы последняя карточка начинает появляться не позже чем через 0,4 секунды. | Cards, list items or rows appear one after another; even in a long group the last card starts within 0.4 seconds. | Thẻ, mục danh sách hoặc hàng hiện lần lượt; kể cả với nhóm dài, thẻ cuối bắt đầu hiện trong vòng 0,4 giây. |

Почему меняем: текущее «Поочерёдное появление элементов» абстрактно («элементов» чего?); EN «Staggered reveal» из первой проверки — жаргон, заменён на понятное описание; VI «Hiện nhóm tuần tự» заменено на «từng thẻ» — яснее и совпадает с RU.

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Карточки появляются по очереди, когда группа попадает в видимую область. Проверьте эффект на 3, 12 и 40 карточках, настройте анимацию и скачайте код. | Cards appear one after another as the group enters the visible area. Try it with 3, 12 and 40 cards, customize the animation and download the source. | Các thẻ hiện lần lượt khi cả nhóm đi vào vùng đang xem. Hãy thử với 3, 12 và 40 thẻ, tùy chỉnh hoạt ảnh rồi tải mã nguồn. |
| demoHelp (сверено с демо 27.11) | Выберите 3, 12 или 40 карточек: даже у 40 карточек последняя начинает появляться не позже чем через 0,4 секунды. «Показать ещё» добавляет карточки, прежние остаются на месте. «Повторить» запускает эффект заново. | Choose 3, 12 or 40 cards: even with 40, the last card starts within 0.4 seconds. “Show more” adds cards while the earlier ones stay in place. “Replay” runs the effect again. | Chọn 3, 12 hoặc 40 thẻ: kể cả với 40 thẻ, thẻ cuối bắt đầu hiện trong vòng 0,4 giây. “Hiện thêm” thêm thẻ mới, các thẻ cũ giữ nguyên vị trí. “Phát lại” chạy lại hiệu ứng. |
| accentLabel | Цвет примера | Example color | Màu ví dụ |
| accentHelp | Для этого эффекта цвет не настраивается. | This effect has no color setting. | Hiệu ứng này không có thiết lập màu. |
| useBody | Для списка или сетки, которые должны появляться плавно: возможности, статьи, проекты. Длинный список не растягивается: последняя карточка начинает появляться не позже чем через 0,4 секунды. Тексты и ссылки остаются вашими. | For a list or grid that should appear smoothly, such as features, articles or projects. A long list does not drag on: the last card starts within 0.4 seconds. Your text and links stay as they are. | Cho danh sách hoặc lưới cần hiện mượt, chẳng hạn tính năng, bài viết hay dự án. Danh sách dài không bị kéo dài: thẻ cuối bắt đầu hiện trong vòng 0,4 giây. Văn bản và liên kết vẫn là của bạn. |
| modeHelp | Запрос попросит ИИ сохранить этот эффект или подстроить его под ваш сайт. В обоих случаях содержимое должно быть видно без анимации и при системном уменьшении движения, а порядок карточек не меняется. | The request asks AI to keep this effect or match your site. In either case, content must stay visible without animation and with reduced motion enabled, and the card order must not change. | Yêu cầu đề nghị AI giữ hiệu ứng này hoặc điều chỉnh theo website. Trong cả hai trường hợp, nội dung phải hiển thị được khi không có hoạt ảnh hoặc hệ thống bật giảm chuyển động, và thứ tự thẻ không đổi. |
| contextPlaceholder | На чём создан ваш сайт, какой список или сетку нужно оживить и сколько в ней элементов… | How your site is built, which list or grid should animate and how many items it has… | Website dùng công nghệ nào, danh sách hoặc lưới nào cần hoạt ảnh và có bao nhiêu phần tử… |
| instructionsHelp | Как добавить эффект в существующий React-проект и применить его к своему списку или сетке. Выбранные настройки уже включены в файлы. | How to add the effect to an existing React project and apply it to your list or grid. The files already include your selected settings. | Cách thêm hiệu ứng vào dự án React hiện có và áp dụng cho danh sách hoặc lưới của bạn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить появление карточек по очереди. Перед отправкой допишите в начале одну строку: какой список или сетку оживить. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the one-by-one reveal. Before sending, add one line at the top: which list or grid to animate. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm hiệu ứng hiện lần lượt. Trước khi gửi, hãy thêm một dòng ở đầu: danh sách hoặc lưới nào cần hoạt ảnh. |
| guideBody | Куда добавить файлы, как обернуть список или сетку, как задать порядок и время и как проверить страницу без анимации. | Where to put the files, how to wrap a list or grid, how to set the order and timing, and how to check the page without animation. | Nơi đặt tệp, cách bọc danh sách hoặc lưới, cách đặt thứ tự và thời gian, cách kiểm tra trang khi không có hoạt ảnh. |
| settingsHelp | Режим и длительность относятся к появлению одной карточки и применяются к примеру и файлам для скачивания. Шаг между карточками, общее время группы и порядок задаются в коде. | The mode and duration apply to one card appearing, in the example and the download files. The delay between cards, the total group time and the order are set in code. | Chế độ và thời lượng áp dụng cho việc một thẻ xuất hiện, trong ví dụ và các tệp tải xuống. Độ trễ giữa các thẻ, tổng thời gian của nhóm và thứ tự được đặt trong mã. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Заголовок окна | Изменения продукта | Product changes | Thay đổi của sản phẩm |
| Метка | Пример данных | Sample data | Dữ liệu mẫu |
| Подпись переключателя (сверено с демо 27.11) | Сколько карточек | How many cards | Số thẻ |
| Варианты | 3 · 12 · 40 | 3 · 12 · 40 | 3 · 12 · 40 |
| Кнопка добавления | Показать ещё | Show more | Hiện thêm |
| Кнопка повтора | Повторить | Replay | Phát lại |
| Счётчик (в области статуса) | Показано карточек: {n} | Cards shown: {n} | Số thẻ đang hiện: {n} |
| Карточка 1 | Экспорт в файл — выгрузка списка изменений одним файлом. | Export to file: download the list of changes in one file. | Xuất ra tệp — tải danh sách thay đổi trong một tệp. |
| Карточка 2 | Фильтр по версии — только изменения нужного выпуска. | Filter by version: only the changes of the release you need. | Lọc theo phiên bản — chỉ các thay đổi của bản phát hành cần xem. |
| Карточка 3 | Черновик заметки — собирается из выбранных изменений. | Draft note: built from the changes you pick. | Bản nháp ghi chú — dựng từ các thay đổi đã chọn. |
| Карточка 4 | Проверка текста — подсвечивает пункты без описания. | Text check: highlights items without a description. | Kiểm tra nội dung — đánh dấu các mục chưa có mô tả. |
| Карточка 5 | Ссылка на выпуск — делитесь заметкой одной ссылкой. | Release link: share the note with one link. | Liên kết bản phát hành — chia sẻ ghi chú bằng một liên kết. |
| Карточка 6 | Архив версий — старые заметки всегда под рукой. | Version archive: old notes stay at hand. | Kho phiên bản — các ghi chú cũ luôn sẵn có. |
| Карточки 7–40 | Шесть карточек повторяются по кругу; в начале заголовка номер: «7 · Экспорт в файл». | The six cards repeat in a loop, with the number first: “7 · Export to file”. | Sáu thẻ lặp lại theo vòng, số đứng đầu: “7 · Xuất ra tệp”. |

---

## 2. C004 · Переключатель показателей

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Переключатель показателей | Metric switcher | Bộ chuyển chỉ số |
| **Карточка каталога** | Блок с 2–4 ключевыми цифрами и переключателем групп, например периодов: все цифры и единицы меняются сразу. | Two to four key figures with a switch between groups, such as periods. All figures and units change at once. | Hai đến bốn số liệu chính cùng bộ chuyển giữa các nhóm, chẳng hạn theo khoảng thời gian; mọi số và đơn vị đổi cùng lúc. |

Почему меняем: «Переключение» — процесс, «Переключатель» — вещь, как у соседа «Bộ chuyển…»; EN совпадает с каталогом, только описание уточнено. VI без изменений.

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Блок с ключевыми цифрами и переключателем групп. Выберите период, настройте цвет и анимацию и скачайте код. | A block of key figures with a switch between groups. Choose a period, customize the color and animation, then download the source. | Khối số liệu chính với bộ chuyển giữa các nhóm. Chọn một khoảng thời gian, tùy chỉnh màu và hoạt ảnh rồi tải mã nguồn. |
| demoHelp (сверено с демо 27.11) | Выберите «За неделю», «За месяц» или «За квартал»: цифры, подписи и единицы изменятся сразу. С клавиатуры перейдите к переключателю клавишей Tab, затем меняйте группу стрелками. | Choose “Week”, “Month” or “Quarter”: the figures, labels and units change at once. With a keyboard, press Tab to reach the switch, then use the arrow keys to change the group. | Chọn “Tuần”, “Tháng” hoặc “Quý”: số liệu, nhãn và đơn vị đổi ngay. Với bàn phím, nhấn Tab để tới bộ chuyển, rồi dùng phím mũi tên để đổi nhóm. |
| accentLabel | Цвет выбранной группы | Selected group color | Màu nhóm đang chọn |
| accentHelp | Меняет цвет выбранной группы в переключателе. | Changes the color of the selected group in the switch. | Đổi màu của nhóm đang chọn trong bộ chuyển. |
| useBody | Для 2–4 ключевых цифр, которые зависят от периода или группы: «за неделю / за месяц», «команда / компания». Цифры, единицы и названия групп задаёте вы. | For two to four key figures that depend on a period or group, such as week or month, team or company. You provide the figures, units and group names. | Cho hai đến bốn số liệu chính phụ thuộc vào khoảng thời gian hoặc nhóm, như tuần hoặc tháng, nhóm hoặc công ty. Bạn tự đặt số liệu, đơn vị và tên nhóm. |
| modeHelp | Запрос попросит ИИ сохранить этот блок или подставить ваши данные. В обоих случаях нужно сохранить переключение, запись чисел по языку страницы и управление с клавиатуры. | The request asks AI to keep this block or fill in your data. In either case, switching, number formatting for the page language and keyboard access must keep working. | Yêu cầu đề nghị AI giữ khối này hoặc điền dữ liệu của bạn. Trong cả hai trường hợp, phải giữ việc chuyển nhóm, định dạng số theo ngôn ngữ của trang và cách dùng bàn phím. |
| contextPlaceholder | На чём создан ваш сайт, какие цифры и группы нужно показать, в каких единицах… | How your site is built, which figures and groups to show and in which units… | Website dùng công nghệ nào, cần hiển thị số liệu và nhóm nào, theo đơn vị nào… |
| instructionsHelp | Как добавить блок в существующий React-проект и заменить цифры, единицы и названия групп своими. Выбранные настройки уже включены в файлы. | How to add the block to an existing React project and replace the figures, units and group names with yours. The files already include your selected settings. | Cách thêm khối vào dự án React hiện có và thay số liệu, đơn vị, tên nhóm bằng của bạn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить переключатель показателей. Перед отправкой допишите в начале одну строку: какие цифры и группы показать и где. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the metric switcher. Before sending, add one line at the top: which figures and groups to show, and where. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm bộ chuyển chỉ số. Trước khi gửi, hãy thêm một dòng ở đầu: hiển thị số liệu và nhóm nào, ở đâu. |
| guideBody | Куда добавить файлы, как описать группы и цифры, как задать язык записи чисел и как проверить переключение. | Where to put the files, how to describe the groups and figures, how to set the number language and how to check switching. | Nơi đặt tệp, cách mô tả nhóm và số liệu, cách đặt ngôn ngữ định dạng số và cách kiểm tra việc chuyển nhóm. |
| settingsHelp | Режим и длительность относятся к смене цифр и применяются к примеру и файлам для скачивания. | The mode and duration apply to the figures changing, in the example and the download files. | Chế độ và thời lượng áp dụng cho việc số liệu thay đổi, trong ví dụ và các tệp tải xuống. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Заголовок | Показатели выпусков | Release figures | Số liệu các bản phát hành |
| Метка | Пример данных | Sample data | Dữ liệu mẫu |
| Подпись переключателя (legend) | Период | Period | Khoảng thời gian |
| Группы | За неделю · За месяц · За квартал | Week · Month · Quarter | Tuần · Tháng · Quý |
| Область статуса (одна фраза при смене) | Показатели обновлены: {группа} | Figures updated: {group} | Số liệu đã cập nhật: {nhóm} |
| Показатель 1 | Собрано изменений, шт. | Changes collected, items | Thay đổi đã thu thập, mục |
| Показатель 2 | Среднее время от изменения до выпуска, дней | Average time from change to release, days | Thời gian trung bình từ thay đổi đến phát hành, ngày |
| Показатель 3 | Изменение числа обращений об ошибках (знак % ставит сама страница: «−12,5 %» / “−12.5%” / “−12,5%”) | Change in bug reports | Thay đổi số báo lỗi |
| Показатель 4 (без единицы) | Опубликовано заметок | Notes published | Ghi chú đã đăng |
| Пояснение к показателю 3 | По сравнению с прошлым периодом. | Compared with the previous period. | So với kỳ trước. |

Значения (одинаковы во всех языках, запись по локали): неделя — 128 · 4,5 · −12,5 · 3; месяц — 540 · 5,2 · −8,0 · 11; квартал — 1 620 · 6,1 · −2,0 · 34. Отрицательное значение есть во всех группах.

---

## 3. C003 · Навигация по разделам

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Навигация по разделам | Section navigation | Điều hướng theo mục |
| **Карточка каталога** | Полоса из 3–6 ссылок на разделы страницы или соседние страницы; выбранный пункт подсвечивается при прокрутке. | A bar of three to six links to sections of the page or nearby pages. The current one is highlighted as visitors scroll. | Thanh gồm ba đến sáu liên kết tới các mục trên trang hoặc trang lân cận; mục hiện tại được làm nổi bật khi cuộn. |

Название не меняется. Описание в каталоге заменено: старое («компактное меню…») не отличало пример от вкладок.

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Полоса ссылок на разделы страницы или соседние страницы сайта. Прокрутите окно примера, настройте цвет линии и анимацию и скачайте код. | A bar of links to sections of a page or nearby pages of a site. Scroll the example window, customize the line color and animation, then download the source. | Thanh liên kết tới các mục trên trang hoặc các trang lân cận của website. Hãy cuộn khung ví dụ, tùy chỉnh màu đường kẻ và hoạt ảnh rồi tải mã nguồn. |
| demoHelp (сверено с демо 27.11) | Прокрутите окно: выбранный пункт сменится сам. Нажмите пункт — окно перейдёт к разделу, а подпись под полосой покажет адрес ссылки. С клавиатуры переходите по ссылкам клавишей Tab. | Scroll the window and the selected item changes by itself. Press an item to jump to its section; the caption under the bar shows the link address. With a keyboard, press Tab to move between links. | Cuộn khung: mục đang chọn tự đổi. Nhấn một mục để chuyển tới phần tương ứng; dòng chú thích dưới thanh hiển thị địa chỉ liên kết. Với bàn phím, nhấn Tab để di chuyển giữa các liên kết. |
| accentLabel | Цвет линии выбора | Selection line color | Màu đường kẻ mục chọn |
| accentHelp | Меняет цвет линии под выбранным пунктом. | Changes the color of the line under the selected item. | Đổi màu đường kẻ dưới mục đang chọn. |
| useBody | Для лендинга из нескольких разделов или небольшого сайта: посетитель переходит к нужному месту и видит, где находится. Названия и адреса ссылок задаёте вы. | For a landing page with several sections or a small site: visitors jump to the right place and see where they are. You provide the link names and addresses. | Cho trang giới thiệu nhiều phần hoặc website nhỏ: khách truy cập chuyển tới đúng nơi và biết mình đang ở đâu. Bạn tự đặt tên và địa chỉ liên kết. |
| modeHelp | Запрос попросит ИИ поставить полосу над вашими разделами и связать пункты с ними. В обоих случаях ссылки должны остаться обычными ссылками, выбранный пункт — отмеченным, а управление — доступным с клавиатуры. | The request asks AI to place the bar above your sections and link its items to them. In either case, links must stay real links, the selected item must stay marked, and keyboard access must keep working. | Yêu cầu đề nghị AI đặt thanh phía trên các mục của bạn và liên kết các mục tới đó. Trong cả hai trường hợp, liên kết phải vẫn là liên kết thật, mục đang chọn vẫn được đánh dấu và vẫn dùng được bàn phím. |
| contextPlaceholder | На чём создан ваш сайт, какие у него разделы или страницы и как назвать пункты… | How your site is built, which sections or pages it has and what to call the items… | Website dùng công nghệ nào, có những mục hoặc trang nào và đặt tên các mục ra sao… |
| instructionsHelp | Как добавить полосу в существующий React-проект, связать пункты с разделами или страницами и подключить подсветку при прокрутке. Выбранные настройки уже включены в файлы. | How to add the bar to an existing React project, link the items to sections or pages and turn on highlighting while scrolling. The files already include your selected settings. | Cách thêm thanh vào dự án React hiện có, liên kết các mục tới phần hoặc trang và bật làm nổi bật khi cuộn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить навигацию по разделам. Перед отправкой допишите в начале одну строку: над какими разделами или для каких страниц нужна полоса. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the section navigation. Before sending, add one line at the top: which sections or pages the bar is for. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm điều hướng theo mục. Trước khi gửi, hãy thêm một dòng ở đầu: thanh dành cho những mục hoặc trang nào. |
| guideBody | Куда добавить файлы, как задать названия и адреса ссылок, как подключить подсветку выбранного раздела и как проверить полосу на узком экране. | Where to put the files, how to set link names and addresses, how to turn on highlighting of the current section and how to check the bar on a narrow screen. | Nơi đặt tệp, cách đặt tên và địa chỉ liên kết, cách bật làm nổi bật mục hiện tại và cách kiểm tra thanh trên màn hình hẹp. |
| settingsHelp | Режим и длительность относятся к движению линии выбора и применяются к примеру и файлам для скачивания. | The mode and duration apply to the selection line moving, in the example and the download files. | Chế độ và thời lượng áp dụng cho chuyển động của đường kẻ mục chọn, trong ví dụ và các tệp tải xuống. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Название полосы (доступное имя) | Разделы страницы | Page sections | Các mục của trang |
| Ссылки | Возможности · Тарифы · Вопросы | Features · Pricing · Questions | Tính năng · Gói dịch vụ · Câu hỏi |
| Метка окна | Пример страницы | Sample page | Trang mẫu |
| Подпись под полосой | Адрес выбранной ссылки: {адрес} | Address of the selected link: {address} | Địa chỉ liên kết đang chọn: {địa chỉ} |
| Адреса | #features · #pricing · #questions | то же | то же |
| Раздел «Возможности» | Заголовок: Всё об изменениях в одном месте. Текст: Список изменений собирается из разных источников и не теряется между выпусками. | Heading: All your changes in one place. Text: The list of changes is gathered from different sources and nothing gets lost between releases. | Tiêu đề: Mọi thay đổi ở một nơi. Nội dung: Danh sách thay đổi được gom từ nhiều nguồn và không bị thất lạc giữa các bản phát hành. |
| Раздел «Тарифы» | Заголовок: Тарифы для разных команд. Текст: Здесь были бы тарифы вашего сервиса: примерный раздел страницы. | Heading: Plans for different teams. Text: Your plans would go here: this is a sample page section. | Tiêu đề: Gói cho nhiều loại nhóm. Nội dung: Các gói của dịch vụ sẽ nằm ở đây: đây là mục trang mẫu. |
| Раздел «Вопросы» | Заголовок: Частые вопросы. Текст: Ответы на вопросы о выпуске заметок, например «Можно ли отредактировать заметку после публикации?». | Heading: Common questions. Text: Answers about publishing notes, for example “Can I edit a note after publishing?”. | Tiêu đề: Câu hỏi thường gặp. Nội dung: Giải đáp về việc đăng ghi chú, ví dụ “Có thể sửa ghi chú sau khi đăng không?”. |
| Подсказка прокрутки | Прокрутите окно. | Scroll the window. | Hãy cuộn khung. |

Для проверки 320 px (только в тестовом наборе, не показывается посетителю): RU «Возможности продукта для больших команд», EN «Features for large teams», VI «Tính năng dành cho các nhóm lớn».

---

## 4. S006 · Сравнение тарифов

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Сравнение тарифов | Pricing comparison | So sánh gói dịch vụ |
| **Карточка каталога** | Два–четыре тарифа рядом с переключателем «Месяц / Год» и таблицей сравнения. Оплата не входит. | Two to four plans side by side, a monthly/yearly switch and a comparison table. Payment is not included. | Hai đến bốn gói cạnh nhau, nút chuyển tháng/năm và bảng so sánh. Không bao gồm thanh toán. |

Названия не меняются (VI «gói giá» из первой проверки отвергнуто как калька). Описание в каталоге дополнено переключателем и таблицей, чтобы пример отличался от простой сетки.

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Тарифы рядом, переключатель «Месяц / Год» и таблица сравнения. Проверьте секцию на примерных ценах, настройте и скачайте код. Оплаты в примере нет. | Plans side by side, a monthly/yearly switch and a comparison table. Try the section with sample prices, customize it and download the source. The example takes no payment. | Các gói cạnh nhau, nút chuyển tháng/năm và bảng so sánh. Hãy thử mục này với giá mẫu, tùy chỉnh rồi tải mã nguồn. Ví dụ không có thanh toán. |
| demoHelp (проверено на демо 28.11.2026) | Переключите «Месяц» и «Год»: цены пересчитаются. Таблица ниже показывает, чем тарифы отличаются. Кнопки в примере ничего не делают. | Switch between “Month” and “Year” and the prices update. The table below shows how the plans differ. The buttons in the example send nothing. | Chuyển giữa “Tháng” và “Năm”, giá sẽ được tính lại. Bảng bên dưới cho thấy các gói khác nhau ở đâu. Các nút trong ví dụ không làm gì cả. |
| accentLabel | Цвет акцента | Accent color | Màu nhấn |
| accentHelp | Меняет цвет отметки «Рекомендуем», выбранного периода и кнопки рекомендуемого тарифа. | Changes the color of the “Recommended” badge, the selected period and the recommended plan’s button. | Đổi màu nhãn “Nên chọn”, khoảng thời gian đang chọn và nút của gói được đề xuất. |
| useBody | Когда посетителю нужно выбрать тариф, пакет или уровень услуги. Названия, цены, валюту, пункты сравнения и адрес каждой кнопки задаёте вы. Оплата не входит. | When visitors need to choose a plan, package or service level. You provide the names, prices, currency, comparison rows and where each button leads. Payment is not included. | Khi khách truy cập cần chọn gói, combo hoặc mức dịch vụ. Bạn tự đặt tên, giá, tiền tệ, các mục so sánh và nơi mỗi nút dẫn tới. Không bao gồm thanh toán. |
| modeHelp | Запрос попросит ИИ сохранить эту секцию или подставить ваши тарифы. В обоих случаях нужно сохранить пересчёт цен, таблицу сравнения с заголовками и доступные кнопки. | The request asks AI to keep this section or fill in your plans. In either case, price updates, the comparison table with its headings and accessible buttons must keep working. | Yêu cầu đề nghị AI giữ mục này hoặc điền các gói của bạn. Trong cả hai trường hợp, phải giữ việc tính lại giá, bảng so sánh có tiêu đề và các nút dùng được. |
| contextPlaceholder | На чём создан ваш сайт, какие у вас тарифы и цены, в какой валюте и куда ведёт кнопка каждого тарифа… | How your site is built, your plans and prices, the currency and where each plan’s button leads… | Website dùng công nghệ nào, các gói và giá của bạn, tiền tệ và nơi nút của mỗi gói dẫn tới… |
| instructionsHelp | Как добавить секцию в существующий React-проект и заменить тарифы, цены и пункты сравнения своими. Выбранные настройки уже включены в файлы. | How to add the section to an existing React project and replace the plans, prices and comparison rows with yours. The files already include your selected settings. | Cách thêm mục vào dự án React hiện có và thay các gói, giá và mục so sánh bằng của bạn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить сравнение тарифов. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the pricing comparison. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm phần so sánh gói dịch vụ. |
| guideBody | Куда добавить файлы, как описать тарифы, периоды и пункты сравнения, как задать валюту и язык записи цен и куда подключить кнопки. | Where to put the files, how to describe plans, periods and comparison rows, how to set the currency and price language and where to connect the buttons. | Nơi đặt tệp, cách mô tả gói, khoảng thời gian và mục so sánh, cách đặt tiền tệ, ngôn ngữ hiển thị giá và nơi gắn các nút. |
| settingsHelp | Режим и длительность относятся к смене цен при переключении периода и применяются к примеру и файлам для скачивания. | The mode and duration apply to prices changing when the period switches, in the example and the download files. | Chế độ và thời lượng áp dụng cho việc giá đổi khi chuyển khoảng thời gian, trong ví dụ và các tệp tải xuống. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Заголовок | Выберите тариф | Choose a plan | Chọn gói |
| Метка | Пример цен | Sample prices | Giá mẫu |
| Подпись переключателя (legend) | Цены за | Prices per | Giá theo |
| Периоды | Месяц · Год | Month · Year | Tháng · Năm |
| Бейдж скидки (только при годе, задан в данных) | Скидка 20% | Save 20% | Giảm 20% |
| Отметка тарифа | Рекомендуем | Recommended | Nên chọn |
| Тариф 1 | Личный · $10 за проект в месяц · при годе $8 | Solo · $10 per project per month · yearly $8 | Cá nhân · $10 mỗi dự án mỗi tháng · theo năm $8 |
| Тариф 2 (рекомендуемый) | Команда · $25 за участника в месяц · при годе $20 | Team · $25 per member per month · yearly $20 | Nhóm · $25 mỗi thành viên mỗi tháng · theo năm $20 |
| Тариф 3 | Компания · По запросу (без цены) | Company · On request (no price) | Doanh nghiệp · Theo yêu cầu (không có giá) |
| Пояснение при годе | Цена в месяц при выборе года. | Monthly price when you choose a year. | Giá mỗi tháng khi chọn theo năm. |
| Кнопки | Начать · Начать · Связаться | Get started · Get started · Contact us | Bắt đầu · Bắt đầu · Liên hệ |
| Под секцией | Кнопки в примере ничего не делают. | The buttons in this example do nothing. | Các nút trong ví dụ không làm gì cả. |
| Заголовок таблицы (caption) | Сравнение по пунктам | Comparison by feature | So sánh theo từng mục |
| Первый столбец таблицы | Что входит | What is included | Bao gồm những gì |
| Пункт: проекты | Проектов | Projects | Số dự án |
| Пункт: участники | Участников | Members | Số thành viên |
| Пункт: сбор | Автоматический сбор изменений из трекера задач | Automatic collection of changes from the task tracker | Tự động thu thập thay đổi từ công cụ quản lý công việc |
| Пункт: шаблоны | Шаблоны заметок о выпуске | Release note templates | Mẫu ghi chú phát hành |
| Пункт: страница | Публичная страница с историей версий | Public page with version history | Trang công khai có lịch sử phiên bản |
| Пункт: поддержка | Поддержка | Support | Hỗ trợ |
| Значения Личный | 1 · 1 · Не входит · 3 · Не входит · По почте | 1 · 1 · Not included · 3 · Not included · By email | 1 · 1 · Không có · 3 · Không có · Qua email |
| Значения Команда | 10 · До 20 · Входит · Все · Входит · Приоритетная | 10 · Up to 20 · Included · All · Included · Priority | 10 · Tối đa 20 · Có · Tất cả · Có · Ưu tiên |
| Значения Компания | Без ограничений · Без ограничений · Входит · Все · Входит · Персональный менеджер | Unlimited · Unlimited · Included · All · Included · Dedicated manager | Không giới hạn · Không giới hạn · Có · Tất cả · Có · Quản lý riêng |
| Мобильные блоки (узкая ширина) | Таблица становится блоками по пунктам: заголовок блока — название пункта; строки «тариф — значение». «Входит / Не входит» словами, не только галочкой. | The table becomes one block per feature: the feature name as the heading; rows “plan: value”. “Included / Not included” as words, not only a tick. | Bảng thành một khối cho mỗi mục: tên mục là tiêu đề; các dòng “gói: giá trị”. “Có / Không có” bằng chữ, không chỉ dấu tích. |
| Строка статуса под секцией (после кнопки тарифа) | Выбран тариф «Команда», период: месяц. В примере ничего не отправляется. · Для тарифа без цены: Нажата кнопка тарифа «Компания». В примере ничего не отправляется. | You chose the “Team” plan, period: month. Nothing is sent in this example. · No price: You pressed the “Company” plan button. Nothing is sent in this example. | Bạn đã chọn gói “Nhóm”, khoảng thời gian: tháng. Ví dụ không gửi gì. · Không có giá: Bạn đã nhấn nút của gói “Doanh nghiệp”. Ví dụ không gửi gì. |

Валюта в демо — доллар, чтобы не подменять реальные цены; цены Tallshift ($0 / $16 / $39) не использованы, имя «Старт» не взято, чтобы не путать с тарифом Starter. Значения в демо — примерные.

---

## 5. S004 · Первый экран с демо продукта

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Первый экран с демо продукта | Opening section with a product demo | Phần mở đầu có demo sản phẩm |
| **Карточка каталога** | Первый экран с заголовком, кнопками и окном, где работает макет продукта: вкладки переключают его состояния. | An opening section with a heading, buttons and a window holding a working mock-up of your product. Tabs switch its states. | Phần mở đầu có tiêu đề, nút và một khung chứa bản mô phỏng sản phẩm hoạt động được; các tab chuyển giữa các trạng thái. |

Почему меняем: EN «Product Demo Hero» из первой проверки — жаргон («hero»); взято «Opening section…» как у S001 и S007. EN в каталоге было «with a live demo» — «live» путает с видеотрансляцией. VI: «bản thử» → «demo sản phẩm», потому что «bản thử» читается как пробная версия.

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Первый экран с заголовком, кнопками и окном, где работает макет продукта. Переключайте состояния, настройте цвет и анимацию и скачайте код. | An opening section with a heading, buttons and a window with a working mock-up of a product. Switch the states, customize the color and animation, then download the source. | Phần mở đầu có tiêu đề, nút và một khung chứa bản mô phỏng sản phẩm hoạt động được. Hãy chuyển các trạng thái, tùy chỉnh màu và hoạt ảnh rồi tải mã nguồn. |
| demoHelp (проверено на демо 28.11.2026) | Нажмите вкладку «Собрать», «Разобрать», «Проверить» или «Опубликовать»: схема в окне сменится. Переключатель «Автопоказ» включает смену состояний сама, кнопка «Пауза» останавливает её. | Press the “Collect”, “Sort”, “Check” or “Publish” tab and the diagram in the window changes. The “Auto-play” switch changes states by itself; the “Pause” button stops it. | Nhấn tab “Thu thập”, “Phân loại”, “Kiểm tra” hoặc “Đăng” để sơ đồ trong khung đổi theo. Công tắc “Tự phát” tự chuyển trạng thái; nút “Tạm dừng” sẽ dừng lại. |
| accentLabel | Цвет акцента | Accent color | Màu nhấn |
| accentHelp | Меняет цвет главной кнопки, выбранной вкладки и акцентов в схеме. | Changes the color of the main button, the selected tab and the accents in the diagram. | Đổi màu nút chính, tab đang chọn và các điểm nhấn trong sơ đồ. |
| useBody | Для главной страницы продукта, который проще показать, чем объяснить. Заголовок, кнопки, названия состояний и тексты схем заменяете своими. | For the home page of a product that is easier to show than to explain. You replace the heading, buttons, state names and diagram text with your own. | Cho trang chủ của sản phẩm dễ cho xem hơn là giải thích. Bạn thay tiêu đề, nút, tên trạng thái và chữ trong sơ đồ bằng nội dung của mình. |
| modeHelp | Запрос попросит ИИ сохранить этот первый экран или заменить состояния и схемы шагами вашего продукта. В обоих случаях вкладки должны работать с клавиатуры, а автопоказ остаётся выключенным по умолчанию и с кнопкой «Пауза». | The request asks AI to keep this opening section or replace its states and diagrams with your product’s steps. In either case, the tabs must work with a keyboard, and auto-play stays off by default and has a “Pause” button. | Yêu cầu đề nghị AI giữ phần mở đầu này hoặc thay trạng thái và sơ đồ bằng các bước của sản phẩm bạn. Trong cả hai trường hợp, các tab phải dùng được bằng bàn phím, còn tự phát mặc định tắt và có nút “Tạm dừng”. |
| contextPlaceholder | На чём создан ваш сайт, что делает продукт и какие 2–4 состояния показать в окне… | How your site is built, what the product does and which two to four states to show in the window… | Website dùng công nghệ nào, sản phẩm làm gì và cần hiển thị hai đến bốn trạng thái nào trong khung… |
| instructionsHelp | Как добавить первый экран в существующий React-проект и заменить заголовок, состояния и схемы своими. Выбранные настройки уже включены в файлы. | How to add the opening section to an existing React project and replace the heading, states and diagrams with yours. The files already include your selected settings. | Cách thêm phần mở đầu vào dự án React hiện có và thay tiêu đề, trạng thái, sơ đồ bằng của bạn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить первый экран с демо продукта. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the opening section with a product demo. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm phần mở đầu có demo sản phẩm. |
| guideBody | Куда добавить файлы, как заменить заголовок, состояния и схемы, как включить автопоказ и как проверить вкладки. | Where to put the files, how to replace the heading, states and diagrams, how to turn on auto-play and how to check the tabs. | Nơi đặt tệp, cách thay tiêu đề, trạng thái và sơ đồ, cách bật tự phát và cách kiểm tra các tab. |
| settingsHelp | Режим и длительность относятся к смене состояний и применяются к примеру и файлам для скачивания. Автопоказ и его интервал задаются в коде. | The mode and duration apply to switching states, in the example and the download files. Auto-play and its interval are set in code. | Chế độ và thời lượng áp dụng cho việc chuyển trạng thái, trong ví dụ và các tệp tải xuống. Tự phát và khoảng thời gian của nó được đặt trong mã. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Заголовок (h1) | Заметка о выпуске из ваших изменений | A release note built from your changes | Ghi chú phát hành dựng từ các thay đổi của bạn |
| Подзаголовок | Сервис собирает изменения продукта, помогает отобрать главное и опубликовать заметку. | The service gathers product changes, helps you pick the main ones and publish a note. | Dịch vụ thu thập thay đổi của sản phẩm, giúp chọn mục chính và đăng ghi chú. |
| Кнопки | Начать · Как это работает | Get started · How it works | Bắt đầu · Cách hoạt động |
| Подпись кнопок | Кнопки в примере ничего не делают. | The buttons in this example do nothing. | Các nút trong ví dụ không làm gì cả. |
| Название вкладок (доступное имя) | Этапы работы сервиса | Stages of the service | Các giai đoạn của dịch vụ |
| Вкладки | Собрать · Разобрать · Проверить · Опубликовать | Collect · Sort · Check · Publish | Thu thập · Phân loại · Kiểm tra · Đăng |
| Метка окна | Иллюстрация | Illustration | Minh họa |
| Пояснение к метке | Макет, а не снимок настоящего продукта. | A mock-up, not a screenshot of a real product. | Bản mô phỏng, không phải ảnh chụp sản phẩm thật. |
| Автопоказ | Автопоказ (переключатель) · Пауза · Продолжить | Auto-play (switch) · Pause · Resume | Tự phát (công tắc) · Tạm dừng · Tiếp tục |
| Подпись схемы 1 | Изменения из разных мест попадают в один список. | Changes from different places land in one list. | Thay đổi từ nhiều nơi được gom vào một danh sách. |
| Текст схемы 1 | Колонка «Все изменения»: Исправлен вход по ссылке · Экспорт в файл · Страницы загружаются быстрее | Column “All changes”: Fixed sign-in by link · Export to a file · Faster page load | Cột “Mọi thay đổi”: Sửa lỗi đăng nhập bằng liên kết · Xuất ra tệp · Trang tải nhanh hơn |
| Подпись схемы 2 | Выберите, что войдёт в заметку, и отметьте важное. | Pick what goes into the note and mark what matters most. | Chọn mục đưa vào ghi chú và đánh dấu mục quan trọng. |
| Текст схемы 2 | Те же строки с флажками; метки: Важно · Новое · Исправление | The same rows with checkboxes; tags: Important · New · Fix | Các dòng đó kèm ô chọn; nhãn: Quan trọng · Mới · Sửa lỗi |
| Подпись схемы 3 | Сервис подсвечивает пункты, в которых не хватает описания. | The service highlights items that lack a description. | Dịch vụ đánh dấu các mục còn thiếu mô tả. |
| Текст схемы 3 | У одной строки метка «Нужно описание», у остальных — «Готово» | One row is tagged “Needs a description”, the others “Done” | Một dòng có nhãn “Cần mô tả”, các dòng còn lại là “Xong” |
| Подпись схемы 4 | Заметка получает адрес, которым можно поделиться. | The note gets an address you can share. | Ghi chú có địa chỉ để chia sẻ. |
| Текст схемы 4 | Страница заметки «Версия 2.4» и поле «Ссылка на заметку» | A note page “Version 2.4” and a “Link to the note” field | Trang ghi chú “Phiên bản 2.4” và ô “Liên kết tới ghi chú” |

---

## 6. S005 · Возможности по шагам

| | RU | EN | VI |
| --- | --- | --- | --- |
| **Название** | Возможности по шагам | Features step by step | Tính năng theo từng bước |
| **Карточка каталога** | 3–5 шагов и одна картинка, которая собирается: каждый шаг добавляет к ней свою часть. | Three to five steps and one picture that builds up: each step adds its own part. | Ba đến năm bước và một hình minh họa được dựng dần: mỗi bước thêm phần của mình. |

Почему меняем: «Возможности продукта по шагам» дублирует «продукта» (заголовок сам про продукт); EN «Feature Steps» из первой проверки не называет функцию — «step by step» понятнее. VI без изменений. Описание в каталоге старое («пункт с визуальным примером») не отличало пример от «Сетки преимуществ».

### Страница примера

| Поле | RU | EN | VI |
| --- | --- | --- | --- |
| lead | Секция из нескольких шагов и одной картинки, которая собирается по мере выбора шага. Выбирайте шаги, настройте цвет и анимацию и скачайте код. | A section of several steps and one picture that builds up as you pick a step. Select the steps, customize the color and animation, then download the source. | Mục gồm vài bước và một hình minh họa được dựng dần theo bước đang chọn. Hãy chọn các bước, tùy chỉnh màu và hoạt ảnh rồi tải mã nguồn. |
| demoHelp (сверено с демо 28.11) | Нажмите шаг слева: к картинке справа добавится его часть. С клавиатуры переходите к шагам клавишей Tab, а выбирайте шаг клавишей Enter или пробелом. На телефоне шаги идут один под другим, а часть картинки стоит под каждым шагом. | Press a step on the left and its part is added to the picture on the right. With a keyboard, press Tab to reach a step and Enter or Space to select it. On a phone the steps run one under another, with each step’s part of the picture beneath it. | Nhấn một bước ở bên trái, phần của bước đó sẽ được thêm vào hình bên phải. Với bàn phím, nhấn Tab để đến một bước, rồi nhấn Enter hoặc phím cách để chọn. Trên điện thoại, các bước xếp dọc, phần hình của mỗi bước nằm ngay dưới nó. |
| accentLabel | Цвет акцента | Accent color | Màu nhấn |
| accentHelp | Меняет цвет выбранного шага и слоёв картинки. | Changes the color of the selected step and the picture layers. | Đổi màu bước đang chọn và các lớp của hình. |
| useBody | Чтобы показать, как возможности продукта складываются в результат: от первого шага к готовому итогу. Шаги, тексты и части картинки заменяете своими. | To show how a product’s features add up to a result, from the first step to the finished outcome. You replace the steps, texts and picture parts with your own. | Để cho thấy các tính năng của sản phẩm cộng lại thành kết quả, từ bước đầu đến thành quả hoàn chỉnh. Bạn thay các bước, văn bản và phần hình bằng nội dung của mình. |
| modeHelp | Запрос попросит ИИ сохранить эту секцию или заменить шаги и части картинки возможностями вашего продукта. В обоих случаях шаги остаются кнопками, доступными с клавиатуры, а на телефоне ничего не прячется. | The request asks AI to keep this section or replace the steps and picture parts with your product’s features. In either case, the steps stay keyboard-accessible buttons and nothing is hidden on a phone. | Yêu cầu đề nghị AI giữ mục này hoặc thay các bước và phần hình bằng tính năng của sản phẩm bạn. Trong cả hai trường hợp, các bước vẫn là nút dùng được bằng bàn phím và trên điện thoại không có gì bị ẩn. |
| contextPlaceholder | На чём создан ваш сайт, какие 3–5 возможностей показать и в каком порядке они складываются в результат… | How your site is built, which three to five features to show and in what order they build up to a result… | Website dùng công nghệ nào, cần hiển thị ba đến năm tính năng nào và theo thứ tự nào để tạo ra kết quả… |
| instructionsHelp | Как добавить секцию в существующий React-проект и заменить шаги, тексты и части картинки своими. Выбранные настройки уже включены в файлы. | How to add the section to an existing React project and replace the steps, texts and picture parts with yours. The files already include your selected settings. | Cách thêm mục vào dự án React hiện có và thay các bước, văn bản, phần hình bằng của bạn. Các tệp đã có thiết lập bạn chọn. |
| promptBody | Текст с полным кодом и настройками. Скопируйте его в ИИ-помощника, в котором работаете над своим React-проектом, чтобы добавить возможности по шагам. | Text with the complete source and settings. Copy it into the AI assistant you use for your React project to add the features-step-by-step section. | Văn bản gồm toàn bộ mã nguồn và thiết lập. Sao chép vào trợ lý AI bạn dùng cho dự án React để thêm mục tính năng theo từng bước. |
| guideBody | Куда добавить файлы, как заменить шаги, тексты и части картинки и как проверить секцию на узком экране. | Where to put the files, how to replace the steps, texts and picture parts and how to check the section on a narrow screen. | Nơi đặt tệp, cách thay các bước, văn bản và phần hình, cách kiểm tra mục trên màn hình hẹp. |
| settingsHelp | Режим и длительность относятся к появлению слоя картинки и применяются к примеру и файлам для скачивания. | The mode and duration apply to a picture layer appearing, in the example and the download files. | Chế độ và thời lượng áp dụng cho việc một lớp của hình xuất hiện, trong ví dụ và các tệp tải xuống. |

### Внутри демо

| Элемент | RU | EN | VI |
| --- | --- | --- | --- |
| Заголовок (h2) | Как заметка о версии складывается из изменений | How a release note builds up from changes | Ghi chú phát hành được dựng từ các thay đổi như thế nào |
| Название списка шагов (доступное имя) | Шаги | Steps | Các bước |
| Номер шага | Шаг {n} из {всего} | Step {n} of {total} | Bước {n} trên {tổng} |
| Метка картинки | Иллюстрация | Illustration | Minh họa |
| Шаг 1: название | Соберите изменения | Collect changes | Thu thập thay đổi |
| Шаг 1: текст | Все правки продукта попадают в один список: ничего не теряется между выпусками. | Every product change lands in one list, so nothing gets lost between releases. | Mọi chỉnh sửa của sản phẩm được gom vào một danh sách, không gì bị thất lạc giữa các bản phát hành. |
| Шаг 1: часть картинки | Что видно: список из трёх изменений | What you see: a list of three changes | Hiện có: danh sách ba thay đổi |
| Шаг 2: название | Выберите главное | Pick what matters | Chọn mục chính |
| Шаг 2: текст | Отметьте изменения, которые войдут в заметку, и добавьте метки «Важно» или «Новое». | Mark the changes that go into the note and add “Important” or “New” tags. | Đánh dấu các thay đổi sẽ đưa vào ghi chú và thêm nhãn “Quan trọng” hoặc “Mới”. |
| Шаг 2: часть картинки | Что добавилось: флажки и метки на строках | What was added: checkboxes and tags on the rows | Vừa thêm: ô chọn và nhãn trên các dòng |
| Шаг 3: название | Проверьте текст | Check the text | Kiểm tra nội dung |
| Шаг 3: текст | Сервис покажет пункты без описания, чтобы вы дописали их до публикации. | The service shows items without a description so you can finish them before publishing. | Dịch vụ chỉ ra các mục chưa có mô tả để bạn bổ sung trước khi đăng. |
| Шаг 3: часть картинки | Что добавилось: отметка «Нужно описание» у одной строки | What was added: a “Needs a description” mark on one row | Vừa thêm: nhãn “Cần mô tả” ở một dòng |
| Шаг 4: название | Опубликуйте заметку | Publish the note | Đăng ghi chú |
| Шаг 4: текст | Заметка получает свою страницу и ссылку, которой можно поделиться. | The note gets its own page and a link you can share. | Ghi chú có trang riêng và liên kết để chia sẻ. |
| Шаг 4: часть картинки | Что получилось: страница «Версия 2.4» со ссылкой | What you get: a “Version 2.4” page with a link | Kết quả: trang “Phiên bản 2.4” kèm liên kết |

---

## Сводка: что проверить после реализации

- Все `demoHelp` — по фактическим подписям кнопок и переключателей (E002: «Повторить», «Сколько карточек»; S004: «Автопоказ», «Пауза»).
- Длина названий вкладок, шагов и пунктов таблицы на 320 px в RU и VI; при переносе слов сокращать текст, а не шрифт.
- Подписи «Пример данных», «Пример цен», «Иллюстрация» видны без наведения; пояснение к метке — подсказка рядом, не отдельное меню.
- Числа и цены в трёх языках выводятся с явной локалью; в EN «1,620», в RU «1 620», в VI «1.620».
- Вымышленные названия («Личный», «Команда», «Компания», «Версия 2.4») не совпадают с реальным брендом: проверить до публикации.
