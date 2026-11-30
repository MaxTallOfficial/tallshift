import type {ProductLocale} from './routes';

/** SALE-03: subscription and refund terms in plain language. No legal promise beyond decided rules. */
interface TermsSection {id: string; heading: string; body?: string[]; items?: {term: string; text: string}[]; links?: {href: string; label: string}[]}
interface TermsCopy {title: string; lead: string; navLabel: string; sections: TermsSection[]; updated: string}

const ru: TermsCopy = {
  title: 'Условия подписки и возвратов',
  lead: 'Что даёт подписка, как проходят оплата, продление и отмена, что остаётся у вас после её окончания и когда мы возвращаем деньги.',
  navLabel: 'Условия подписки',
  sections: [
    {id: 'what', heading: 'Что даёт подписка', body: ['Бесплатные примеры открыты всем после регистрации. Подписка открывает платные. К каждому примеру есть код и запрос для ИИ: запрос вставляют в ИИ-редактор своего React-проекта, чтобы добавить пример. Скачивать примеры и их обновления можно, пока подписка действует.'], items: [
      {term: 'Product', text: 'Шесть платных примеров для сайта продукта: первый экран с демо, возможности по шагам, сравнение тарифов и ещё три.'},
      {term: '«Всё»', text: 'Все платные примеры, сейчас их 23, и новые без доплаты.'},
    ]},
    {id: 'price', heading: 'Цены и оплата', body: ['Product — 16 $ в месяц или 160 $ в год. «Всё» — 39 $ в месяц или 390 $ в год. Год стоит как 10 месяцев.', 'Платёж проводит Polar — платёжный посредник (по-английски merchant of record). Он списывает деньги с карты в долларах США, добавляет налог, если он положен в вашей стране, и присылает чек. Итоговую сумму Polar покажет до оплаты.'], links: [{href: '/ru/pricing', label: 'Выбрать тариф'}]},
    {id: 'renewal', heading: 'Продление и отмена', body: ['Подписка продлевается сама, когда заканчивается оплаченный месяц или год: Polar списывает с карты оплату за следующий срок.', 'Отменить можно в любой момент: откройте «Кабинет» и нажмите «Чеки, карта и отмена» — откроется страница Polar, где подписку можно отменить. Доступ сохранится до конца оплаченного срока, новых списаний не будет.']},
    {id: 'change', heading: 'Смена тарифа и срока оплаты', body: ['В кабинете можно перейти с Product на «Всё» и с оплаты за месяц на оплату за год. Polar пересчитает оставшиеся дни и сразу спишет с карты только разницу.', 'Вернуться на Product или на оплату за месяц можно только после окончания оплаченного срока: отмените подписку, а когда она закончится, оформите новую.']},
    {id: 'after', heading: 'После окончания подписки', body: ['Скачанный код остаётся у вас. Новые скачивания и обновления закрываются.', 'Если мы исправим проблему безопасности (уязвимость) в примере, который вы уже скачали, это исправление можно будет скачать и после окончания подписки.']},
    {id: 'refunds', heading: 'Возвраты', body: ['Если после оплаты вы не скачали ни одного платного примера, вернём деньги полностью.', 'Если скачали, вернём деньги, когда пример работает не так, как описано, и мы не смогли это исправить, а также при двойной оплате.', 'Напишите на support@tallshift.com с почты, на которую зарегистрирован аккаунт. Деньги вернёт Polar на ту же карту. Эти условия не ограничивают прав, которые даёт вам закон вашей страны.']},
    {id: 'license', heading: 'Как можно использовать код', body: ['Условия лицензии для платных примеров ещё не утверждены. Когда утвердим, опубликуем их на этой странице и на странице каждого примера.']},
    {id: 'data', heading: 'Данные об оплате', body: ['Данные карты вы вводите на странице Polar, поэтому мы их не видим. Polar получает от нас адрес вашей почты и служебный номер аккаунта, чтобы связать оплату с ним.', 'Мы храним тариф и срок подписки, историю оплат и возвратов, а также какие платные примеры и когда вы скачивали: это нужно для возвратов и исправлений безопасности.'], links: [{href: '/ru/privacy', label: 'Какие данные хранит Tallshift'}]},
    {id: 'support', heading: 'Поддержка', body: ['Вопросы об оплате, возвратах и доступе — на support@tallshift.com. Обычно отвечаем за 1–3 рабочих дня.']},
  ],
  updated: 'Обновлено 30 ноября 2026 года.',
};

const en: TermsCopy = {
  title: 'Subscription and refund terms',
  lead: 'What the subscription gives you, how payment, renewal and cancellation work, what you keep after it ends and when we refund.',
  navLabel: 'Subscription terms',
  sections: [
    {id: 'what', heading: 'What the subscription gives you', body: ['Free examples are open to everyone after sign-up. A subscription unlocks the paid ones. Each example comes with code and an AI request: paste the request into the AI coding tool you use for your React project to add the example. You can download examples and their updates while the subscription is active.'], items: [
      {term: 'Product', text: 'Six paid examples for a product landing page: a demo opening section, a feature walkthrough, a plan comparison and three more.'},
      {term: '“All”', text: 'Every paid example, 23 today, plus new ones at no extra cost.'},
    ]},
    {id: 'price', heading: 'Prices and payment', body: ['Product costs $16 a month or $160 a year. “All” costs $39 a month or $390 a year. A year costs the same as 10 months.', 'Payments go through Polar, a payment intermediary (the merchant of record). It charges your card in US dollars, adds tax where your country requires it and sends the receipt. Polar shows the total before you pay.'], links: [{href: '/en/pricing', label: 'Choose a plan'}]},
    {id: 'renewal', heading: 'Renewal and cancellation', body: ['The subscription renews by itself when the paid month or year ends: Polar charges your card for the next period.', 'You can cancel any time: open Account and choose “Receipts, card and cancellation”. This opens Polar’s page, where you can cancel. Access stays until the end of the period you paid for, and nothing more is charged.']},
    {id: 'change', heading: 'Changing plan or billing period', body: ['In your account you can move from Product to “All” and from monthly to yearly billing. Polar recalculates the days left and charges only the difference right away.', 'You can move back to Product or to monthly billing only after the paid period ends: cancel, and once the subscription ends, subscribe again.']},
    {id: 'after', heading: 'After the subscription ends', body: ['You keep the code you downloaded. New downloads and updates stop.', 'If we fix a security problem (a vulnerability) in an example you already downloaded, you can download that fix even after the subscription ends.']},
    {id: 'refunds', heading: 'Refunds', body: ['If you have not downloaded any paid example since paying, we refund in full.', 'If you have, we refund when an example does not work as described and we could not fix it, or when you were charged twice.', 'Write to support@tallshift.com from the email address of your account. Polar returns the money to the same card. These terms do not limit the rights your local law gives you.']},
    {id: 'license', heading: 'How you may use the code', body: ['The licence terms for paid examples are not final yet. Once they are, we will publish them on this page and on each example page.']},
    {id: 'data', heading: 'Payment data', body: ['You enter card details on Polar’s page, so we never see them. We pass Polar your email address and an internal account number to link the payment to your account.', 'We keep your plan, subscription dates, payment and refund history, and which paid examples you downloaded and when: we need this for refunds and security fixes.'], links: [{href: '/en/privacy', label: 'What data Tallshift keeps'}]},
    {id: 'support', heading: 'Support', body: ['Questions about payments, refunds and access: support@tallshift.com. We usually reply within 1–3 business days.']},
  ],
  updated: 'Updated on 30 November 2026.',
};

const vi: TermsCopy = {
  title: 'Điều khoản thuê bao và hoàn tiền',
  lead: 'Thuê bao cho bạn những gì, thanh toán, gia hạn và hủy diễn ra thế nào, bạn giữ lại gì sau khi thuê bao kết thúc và khi nào chúng tôi hoàn tiền.',
  navLabel: 'Điều khoản thuê bao',
  sections: [
    {id: 'what', heading: 'Thuê bao cho bạn những gì', body: ['Mẫu miễn phí mở cho mọi người sau khi đăng ký. Thuê bao mở các mẫu trả phí. Mỗi mẫu có mã nguồn và yêu cầu cho AI: dán yêu cầu vào công cụ lập trình AI của dự án React để thêm mẫu. Bạn tải được mẫu và bản cập nhật khi thuê bao còn hiệu lực.'], items: [
      {term: 'Product', text: 'Sáu mẫu trả phí cho trang giới thiệu sản phẩm: phần mở đầu có demo, tính năng theo từng bước, bảng so sánh gói và ba mẫu khác.'},
      {term: '“Tất cả”', text: 'Mọi mẫu trả phí, hiện có 23 mẫu, cùng các mẫu mới mà không tốn thêm tiền.'},
    ]},
    {id: 'price', heading: 'Giá và thanh toán', body: ['Product: 16 US$ mỗi tháng hoặc 160 US$ mỗi năm. Gói Tất cả: 39 US$ mỗi tháng hoặc 390 US$ mỗi năm. Trả theo năm có giá bằng 10 tháng.', 'Polar là đơn vị trung gian thanh toán (merchant of record): trừ tiền thẻ bằng đô la Mỹ, cộng thuế nếu nước bạn yêu cầu và gửi biên lai. Polar cho bạn thấy tổng số tiền trước khi trả.'], links: [{href: '/vi/pricing', label: 'Chọn gói'}]},
    {id: 'renewal', heading: 'Gia hạn và hủy', body: ['Thuê bao tự gia hạn khi hết tháng hoặc năm đã trả: Polar trừ tiền thẻ cho kỳ tiếp theo.', 'Bạn có thể hủy bất cứ lúc nào: mở mục Tài khoản và chọn “Biên lai, thẻ và hủy thuê bao”, trang của Polar sẽ mở ra để bạn hủy. Quyền truy cập giữ đến hết kỳ đã trả; sau đó không bị trừ tiền nữa.']},
    {id: 'change', heading: 'Đổi gói hoặc kỳ thanh toán', body: ['Trong mục Tài khoản, bạn có thể chuyển từ Product sang gói Tất cả và từ trả theo tháng sang trả theo năm. Polar tính lại số ngày còn lại và chỉ trừ ngay phần chênh lệch.', 'Muốn quay lại Product hoặc trả theo tháng thì phải đợi hết kỳ đã trả: hãy hủy thuê bao, khi thuê bao kết thúc thì đăng ký lại.']},
    {id: 'after', heading: 'Sau khi thuê bao kết thúc', body: ['Bạn vẫn giữ mã nguồn đã tải. Tải mới và cập nhật dừng lại.', 'Nếu chúng tôi sửa một lỗi bảo mật (lỗ hổng) trong mẫu bạn đã tải, bạn vẫn tải được bản sửa đó sau khi thuê bao kết thúc.']},
    {id: 'refunds', heading: 'Hoàn tiền', body: ['Nếu từ khi trả tiền bạn chưa tải mẫu trả phí nào, chúng tôi hoàn toàn bộ.', 'Nếu đã tải, chúng tôi hoàn tiền khi mẫu không hoạt động như mô tả và chúng tôi không sửa được, hoặc khi bạn bị trừ tiền hai lần.', 'Hãy viết cho support@tallshift.com từ email của tài khoản. Polar hoàn tiền về đúng thẻ đó. Các điều khoản này không hạn chế quyền mà luật nước bạn dành cho bạn.']},
    {id: 'license', heading: 'Bạn được dùng mã nguồn thế nào', body: ['Điều khoản giấy phép cho mẫu trả phí chưa được hoàn tất. Khi hoàn tất, chúng tôi sẽ đăng trên trang này và trên trang của từng mẫu.']},
    {id: 'data', heading: 'Dữ liệu thanh toán', body: ['Bạn nhập thông tin thẻ trên trang của Polar nên chúng tôi không thấy thông tin đó. Chúng tôi gửi cho Polar email và mã nội bộ của tài khoản để gắn khoản thanh toán với tài khoản của bạn.', 'Chúng tôi lưu gói, thời hạn thuê bao, lịch sử thanh toán và hoàn tiền, cùng việc bạn đã tải mẫu trả phí nào và khi nào: thông tin này cần cho việc hoàn tiền và bản sửa bảo mật.'], links: [{href: '/vi/privacy', label: 'Tallshift lưu những dữ liệu nào'}]},
    {id: 'support', heading: 'Hỗ trợ', body: ['Câu hỏi về thanh toán, hoàn tiền và quyền truy cập: support@tallshift.com. Chúng tôi thường trả lời trong 1–3 ngày làm việc.']},
  ],
  updated: 'Cập nhật ngày 30 tháng 11 năm 2026.',
};

export const termsCopy: Record<ProductLocale, TermsCopy> = {en, ru, vi};
