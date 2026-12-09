// src/pages/povtornye-prodazhi/_i18n.ts
import type { Lang } from '@/i18n/ui';
type T = Record<Lang, string>;

export const t = {
  headerTitle: { ru: 'Повторные продажи', ua: 'Повторні продажі', pl: 'Sprzedaż ponowna' } as T,
  headerSub:   { ru: 'Реализуем потенциал повторной продажи: забота о клиенте после покупки', ua: 'Реалізуємо потенціал повторного продажу: турбота про клієнта після покупки', pl: 'Wykorzystujemy potencjał ponownej sprzedaży: troska o klienta po zakupie' } as T,

  metaCkpLabel:   { ru: 'ЦКП', ua: 'ЦКП', pl: 'Cel etapu' } as T,
  metaCkp:        { ru: 'Максимально реализован потенциал повторной продажи', ua: 'Максимально реалізовано потенціал повторного продажу', pl: 'Maksymalnie wykorzystany potencjał ponownej sprzedaży' } as T,
  metaStartLabel: { ru: 'Стартовая точка', ua: 'Початкова точка', pl: 'Punkt startowy' } as T,
  metaStart:      { ru: 'По клиенту завершена сделка; создана новая заявка в воронке повторной продажи', ua: 'По клієнту завершено угоду; створено нову заявку у воронці повторного продажу', pl: 'Transakcja z klientem zamknięta; utworzono nowe zgłoszenie w lejku ponownej sprzedaży' } as T,
  metaDeadlineLabel: { ru: 'Дедлайн', ua: 'Дедлайн', pl: 'Termin' } as T,
  metaDeadline:   { ru: '30 дней после выдачи заказа · 6 месяцев после покупки · 1–1,5 года после покупки · замена линз Jai Kudo · акции — по списку', ua: '30 днів після видачі замовлення · 6 місяців після покупки · 1–1,5 року після покупки · заміна лінз Jai Kudo · акції — за списком', pl: '30 dni po wydaniu zamówienia · 6 miesięcy po zakupie · 1–1,5 roku po zakupie · wymiana soczewek Jai Kudo · promocje — według listy' } as T,
  metaRespLabel:  { ru: 'Ответственный', ua: 'Відповідальний', pl: 'Odpowiedzialny' } as T,
  metaResp:       { ru: 'Продавец-консультант, Менеджер', ua: 'Продавець-консультант, Менеджер', pl: 'Doradca klienta, Menedżer' } as T,

  intro: {
    ru: `Цель этапа — удержать клиента после покупки и вернуть его в салон. У нас пять блоков обзвона — каждый на своей вкладке: обратная связь через 30 дней, бесплатная чистка через 6 месяцев, приглашение на осмотр через 1–1,5 года, бесплатная замена линз Jai Kudo и акции. Клиенты для обзвона — в базе обзвона (лист на каждый блок). Норма — не менее 1 часа и 20 клиентов за смену. Результат каждого звонка записываем в базу обзвона и в карточку клиента в CRM.`,
    ua: `Мета етапу — утримати клієнта після покупки та повернути його до салону. У нас п'ять блоків обзвону — кожен на своїй вкладці: зворотний зв'язок через 30 днів, безкоштовне чищення через 6 місяців, запрошення на огляд через 1–1,5 року, безкоштовна заміна лінз Jai Kudo та акції. Клієнти для обзвону — у базі обзвону (аркуш на кожен блок). Норма — не менше 1 години та 20 клієнтів за зміну. Результат кожного дзвінка записуємо в базу обзвону та в картку клієнта в CRM.`,
    pl: `Cel etapu — utrzymać klienta po zakupie i zachęcić go do powrotu do salonu. Mamy pięć bloków telefonów — każdy w osobnej zakładce: informacja zwrotna po 30 dniach, bezpłatne czyszczenie po 6 miesiącach, zaproszenie na badanie po 1–1,5 roku, bezpłatna wymiana soczewek Jai Kudo oraz promocje. Klienci do obdzwonienia — w bazie telefonów (osobny arkusz na każdy blok). Norma — co najmniej 1 godzina i 20 klientów na zmianę. Wynik każdej rozmowy zapisujemy w bazie telefonów i w karcie klienta w CRM.`,
  } as T,

  tabS1: { ru: '📅 30 дней · Обратная связь', ua: '📅 30 днів · Зворотний звʼязок', pl: '📅 30 dni · Informacja zwrotna' } as T,
  tabS4: { ru: '🔄 Замена линз Jai Kudo', ua: '🔄 Заміна лінз Jai Kudo', pl: '🔄 Wymiana soczewek Jai Kudo' } as T,

  noteS1: {
    ru: `<strong>Обязательно:</strong> звоним <strong>всем</strong> клиентам через 30 дней после выдачи заказа. Ответ клиента своими словами записываем комментарием в карточку клиента в CRM и отмечаем звонок в базе обзвона.`,
    ua: `<strong>Обов'язково:</strong> телефонуємо <strong>усім</strong> клієнтам через 30 днів після видачі замовлення. Відповідь клієнта своїми словами записуємо коментарем у картку клієнта в CRM і позначаємо дзвінок у базі обзвону.`,
    pl: `<strong>Obowiązkowo:</strong> dzwonimy do <strong>wszystkich</strong> klientów 30 dni po wydaniu zamówienia. Odpowiedź klienta własnymi słowami zapisujemy jako komentarz w karcie klienta w CRM i odnotowujemy rozmowę w bazie telefonów.`,
  } as T,

  goalS4: {
    ru: `🎯 Цель: пригласить клиентов, которые купили линзы Jai Kudo с января 2026 года, на бесплатную замену линз в их очках.<br><br>⚠️ <strong>Перед звонком смотрим дату покупки</strong> (база обзвона, колонка «Что предлагаем»):<ul><li><strong>январь–февраль 2026</strong> — бесплатная проверка зрения у оптометриста + замена линз;</li><li><strong>с марта 2026</strong> — только бесплатная замена линз по рецепту из карты клиента. К оптометристу <strong>не записываем</strong> — <strong>кроме случаев, когда клиент отмечает ухудшение зрения или жалобы</strong>: тогда записываем на приём.</li></ul>Ответ клиента записываем в карточку клиента в CRM и в базу обзвона.`,
    ua: `🎯 Мета: запросити клієнтів, які купили лінзи Jai Kudo з січня 2026 року, на безкоштовну заміну лінз в їхніх окулярах.<br><br>⚠️ <strong>Перед дзвінком дивимося дату покупки</strong> (база обзвону, колонка «Що пропонуємо»):<ul><li><strong>січень–лютий 2026</strong> — безкоштовна перевірка зору в оптометриста + заміна лінз;</li><li><strong>з березня 2026</strong> — лише безкоштовна заміна лінз за рецептом із картки клієнта. До оптометриста <strong>не записуємо</strong> — <strong>крім випадків, коли клієнт помічає погіршення зору або має скарги</strong>: тоді записуємо на прийом.</li></ul>Відповідь клієнта записуємо в картку клієнта в CRM і в базу обзвону.`,
    pl: `🎯 Cel: zaprosić klientów, którzy kupili soczewki Jai Kudo od stycznia 2026 roku, na bezpłatną wymianę soczewek w ich okularach.<br><br>⚠️ <strong>Przed rozmową sprawdzamy datę zakupu</strong> (baza telefonów, kolumna «Co proponujemy»):<ul><li><strong>styczeń–luty 2026</strong> — bezpłatne badanie wzroku u optometrysty + wymiana soczewek;</li><li><strong>od marca 2026</strong> — tylko bezpłatna wymiana soczewek według recepty z karty klienta. Do optometrysty <strong>nie zapisujemy</strong> — <strong>chyba że klient zgłasza pogorszenie wzroku lub dolegliwości</strong>: wtedy zapisujemy na badanie.</li></ul>Odpowiedź klienta zapisujemy w karcie klienta w CRM i w bazie telefonów.`,
  } as T,

  s4Body: {
    ru: `<div class="scenario-header"><span class="scenario-label">Январь–февраль 2026</span> проверка зрения у оптометриста + замена линз</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], салон оптики OkOptyk. Вы в [январе / феврале] заказывали у нас очки. У нас в салоне такой порядок: через некоторое время после покупки мы приглашаем клиентов на бесплатную проверку зрения у оптометриста и бесплатную замену линз в очках. Удобно вам будет зайти к нам на этой неделе?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Если клиент согласен</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Отлично! Записываю вас к оптометристу на [день, время] — проверка займёт около 20 минут. Возьмите, пожалуйста, с собой свои очки. По результатам проверки мы закажем линзы точно под ваши показатели — очки будут готовы через 2–3 дня.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">С марта 2026</span> только замена линз, к оптометристу <strong>не записываем</strong></div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], салон оптики OkOptyk. Вы в [месяц] заказывали у нас очки. У нас в салоне такой порядок: через некоторое время после покупки мы бесплатно меняем клиентам линзы в очках. Зрение вы проверяли у нас недавно, поэтому новые линзы закажем по вашему рецепту. Когда вам удобно занести очки?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Если клиент согласен</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Отлично! Ждём вас [день, время] с очками. Мы закажем новые линзы по вашему рецепту — очки будут готовы через 2–3 дня.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «А зачем? У меня всё хорошо»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>А зачем? У меня всё хорошо</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Очень рада, что вам комфортно! Так у нас принято для всех клиентов: через некоторое время после покупки — новые линзы бесплатно. Это ни к чему не обязывает. Подобрать вам удобное время?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Что-то не так с моими линзами?»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Что-то не так с моими линзами?</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Нет-нет, всё в порядке. Это наш обычный порядок обслуживания: через некоторое время после покупки мы бесплатно меняем клиентам линзы, чтобы очки всегда были в отличном состоянии. Подобрать вам удобное время?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «А зрение мне тоже проверят?» (клиент с марта 2026)</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>А зрение мне тоже проверят?» (клиент с марта 2026)</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Зрение вы проверяли у нас в [месяц], показатели свежие, поэтому линзы сделаем по вашему рецепту. Скажите, а вы не замечали, что стали видеть хуже? Есть ли какие-то жалобы — глаза устают, болит голова, картинка нечёткая? <em>[Если да:]</em> Тогда давайте запишу вас на бесплатную проверку зрения к оптометристу — проверка займёт около 20 минут, и линзы закажем уже по новым показателям. Когда вам удобно?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Нет времени»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Нет времени</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Понимаю! [Январь–февраль:] проверка зрения займёт около 20 минут. [С марта:] нужно только занести очки — это пара минут. Мы работаем с понедельника по субботу — вам удобнее в будний день или в субботу?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">В конце звонка</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Спасибо, [Имя]! Будем ждать вас [день, время]. Накануне напомним о визите.</div>
      </div>`,
    ua: `<div class="scenario-header"><span class="scenario-label">Січень–лютий 2026</span> перевірка зору в оптометриста + заміна лінз</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], салон оптики OkOptyk. Ви у [січні / лютому] замовляли у нас окуляри. У нас у салоні такий порядок: через певний час після покупки ми запрошуємо клієнтів на безкоштовну перевірку зору в оптометриста та безкоштовну заміну лінз в окулярах. Чи зручно вам буде зайти до нас цього тижня?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Якщо клієнт погоджується</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Чудово! Записую вас до оптометриста на [день, час] — перевірка триватиме близько 20 хвилин. Візьміть, будь ласка, із собою свої окуляри. За результатами перевірки ми замовимо лінзи точно під ваші показники — окуляри будуть готові через 2–3 дні.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">З березня 2026</span> лише заміна лінз, до оптометриста <strong>не записуємо</strong></div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], салон оптики OkOptyk. Ви у [місяць] замовляли у нас окуляри. У нас у салоні такий порядок: через певний час після покупки ми безкоштовно замінюємо клієнтам лінзи в окулярах. Зір ви перевіряли у нас нещодавно, тож нові лінзи замовимо за вашим рецептом. Коли вам зручно занести окуляри?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Якщо клієнт погоджується</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Чудово! Чекаємо на вас [день, час] з окулярами. Ми замовимо нові лінзи за вашим рецептом — окуляри будуть готові через 2–3 дні.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «А навіщо? У мене все добре»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>А навіщо? У мене все добре</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Дуже рада, що вам комфортно! Так у нас заведено для всіх клієнтів: через певний час після покупки — нові лінзи безкоштовно. Це ні до чого не зобовʼязує. Підібрати вам зручний час?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Щось не так з моїми лінзами?»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Щось не так з моїми лінзами?</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Ні-ні, усе гаразд. Це наш звичайний порядок обслуговування: через певний час після покупки ми безкоштовно замінюємо клієнтам лінзи, щоб окуляри завжди були у відмінному стані. Підібрати вам зручний час?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «А зір мені теж перевірять?» (клієнт з березня 2026)</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>А зір мені теж перевірять?» (клієнт з березня 2026)</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Зір ви перевіряли у нас у [місяць], показники свіжі, тож лінзи зробимо за вашим рецептом. Скажіть, а ви не помічали, що стали бачити гірше? Чи є якісь скарги — очі втомлюються, болить голова, картинка нечітка? <em>[Якщо так:]</em> Тоді давайте запишу вас на безкоштовну перевірку зору до оптометриста — перевірка триватиме близько 20 хвилин, і лінзи замовимо вже за новими показниками. Коли вам зручно?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Немає часу»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Немає часу</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Розумію! [Січень–лютий:] перевірка зору триватиме близько 20 хвилин. [З березня:] потрібно лише занести окуляри — це пара хвилин. Ми працюємо з понеділка по суботу — вам зручніше в будній день чи в суботу?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Наприкінці дзвінка</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Дякую, [Ім'я]! Чекатимемо на вас [день, час]. Напередодні нагадаємо про візит.</div>
      </div>`,
    pl: `<div class="scenario-header"><span class="scenario-label">Styczeń–luty 2026</span> badanie wzroku u optometrysty + wymiana soczewek</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię] z salonu optycznego OkOptyk. W [styczniu / lutym] zamawiał(a) Pan/Pani u nas okulary. W naszym salonie mamy taką zasadę: po pewnym czasie od zakupu zapraszamy klientów na bezpłatne badanie wzroku u optometrysty i bezpłatną wymianę soczewek w okularach. Czy w tym tygodniu byłoby Panu/Pani wygodnie do nas zajrzeć?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Jeśli klient się zgadza</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Świetnie! Zapisuję Pana/Panią do optometrysty na [dzień, godzina] — badanie potrwa około 20 minut. Proszę zabrać ze sobą swoje okulary. Na podstawie wyników badania zamówimy soczewki dokładnie pod Pana/Pani parametry — okulary będą gotowe w ciągu 2–3 dni.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Od marca 2026</span> tylko wymiana soczewek, do optometrysty <strong>nie zapisujemy</strong></div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię] z salonu optycznego OkOptyk. W [miesiąc] zamawiał(a) Pan/Pani u nas okulary. W naszym salonie mamy taką zasadę: po pewnym czasie od zakupu bezpłatnie wymieniamy klientom soczewki w okularach. Badanie wzroku miał(a) Pan/Pani u nas niedawno, dlatego nowe soczewki zamówimy według Pana/Pani recepty. Kiedy byłoby wygodnie przynieść okulary?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Jeśli klient się zgadza</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Świetnie! Czekamy na Pana/Panią [dzień, godzina] z okularami. Zamówimy nowe soczewki według recepty — okulary będą gotowe w ciągu 2–3 dni.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Po co? U mnie wszystko w porządku»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Po co? U mnie wszystko w porządku</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Bardzo się cieszę, że jest Panu/Pani wygodnie! Tak robimy u nas dla wszystkich klientów: po pewnym czasie od zakupu — nowe soczewki bezpłatnie. Do niczego to nie zobowiązuje. Czy dobrać dogodny termin?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Coś jest nie tak z moimi soczewkami?»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Coś jest nie tak z moimi soczewkami?</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Nie, nie, wszystko w porządku. To nasz standardowy sposób obsługi: po pewnym czasie od zakupu bezpłatnie wymieniamy klientom soczewki, aby okulary zawsze były w doskonałym stanie. Czy dobrać dogodny termin?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «A wzrok też mi zbadacie?» (klient od marca 2026)</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>A wzrok też mi zbadacie?» (klient od marca 2026)</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Badanie wzroku miał(a) Pan/Pani u nas w [miesiąc], parametry są aktualne, dlatego soczewki wykonamy według Pana/Pani recepty. Czy zauważył(a) Pan/Pani, że widzi gorzej? Czy są jakieś dolegliwości — zmęczone oczy, ból głowy, nieostry obraz? <em>[Jeśli tak:]</em> W takim razie zapiszę Pana/Panią na bezpłatne badanie wzroku u optometrysty — potrwa około 20 minut, a soczewki zamówimy już według nowych parametrów. Kiedy byłoby wygodnie?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Nie mam czasu»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Nie mam czasu</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Rozumiem! [Styczeń–luty:] badanie wzroku potrwa około 20 minut. [Od marca:] wystarczy tylko przynieść okulary — to kilka minut. Pracujemy od poniedziałku do soboty — wygodniej w dzień powszedni czy w sobotę?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Na koniec rozmowy</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dziękuję, Panie [Imię] / Pani [Imię]! Czekamy na Pana/Panią [dzień, godzina]. Dzień wcześniej przypomnimy o wizycie.</div>
      </div>`,
  } as T,

  sttlS4Msg: { ru: '💬 Не ответил после 3 попыток — пишем в мессенджер · январь–февраль 2026', ua: '💬 Не відповів після 3 спроб — пишемо в месенджер · січень–лютий 2026', pl: '💬 Nie odebrał po 3 próbach — piszemy w komunikatorze · styczeń–luty 2026' } as T,
  tmplS4: {
    ru: `[Имя], добрый день! Это салон оптики OkOptyk. У нас такой порядок: через некоторое время после покупки мы приглашаем клиентов на бесплатную проверку зрения и бесплатную замену линз в очках. Подобрать вам удобное время для визита?`,
    ua: `[Ім'я], доброго дня! Це салон оптики OkOptyk. У нас такий порядок: через певний час після покупки ми запрошуємо клієнтів на безкоштовну перевірку зору та безкоштовну заміну лінз в окулярах. Підібрати вам зручний час для візиту?`,
    pl: `[Imię], dzień dobry! Tu salon optyczny OkOptyk. Mamy taką zasadę: po pewnym czasie od zakupu zapraszamy klientów na bezpłatne badanie wzroku i bezpłatną wymianę soczewek w okularach. Czy dobrać dla Pana/Pani dogodny termin wizyty?`,
  } as T,
  sttlS4MsgB: { ru: '💬 Не ответил после 3 попыток — пишем в мессенджер · с марта 2026 (без оптометриста)', ua: '💬 Не відповів після 3 спроб — пишемо в месенджер · з березня 2026 (без оптометриста)', pl: '💬 Nie odebrał po 3 próbach — piszemy w komunikatorze · od marca 2026 (bez optometrysty)' } as T,
  tmplS4b: {
    ru: `[Имя], добрый день! Это салон оптики OkOptyk. У нас такой порядок: через некоторое время после покупки мы бесплатно меняем клиентам линзы в очках — по вашему рецепту, очки будут готовы через 2–3 дня. Когда вам удобно занести очки?`,
    ua: `[Ім'я], доброго дня! Це салон оптики OkOptyk. У нас такий порядок: через певний час після покупки ми безкоштовно замінюємо клієнтам лінзи в окулярах — за вашим рецептом, окуляри будуть готові через 2–3 дні. Коли вам зручно занести окуляри?`,
    pl: `[Imię], dzień dobry! Tu salon optyczny OkOptyk. Mamy taką zasadę: po pewnym czasie od zakupu bezpłatnie wymieniamy klientom soczewki w okularach — według Pana/Pani recepty, okulary będą gotowe w ciągu 2–3 dni. Kiedy byłoby wygodnie przynieść okulary?`,
  } as T,

  tabS5: { ru: '📅 6 мес · Чистка', ua: '📅 6 міс · Чищення', pl: '📅 6 mies · Czyszczenie' } as T,

  goalS5: {
    ru: `🎯 Цель: через 6 месяцев после покупки пригласить <strong>каждого</strong> клиента на бесплатную чистку очков. Визит в салон — повод проверить посадку и предложить вторую пару. Результат звонка записываем в карточку клиента в CRM и в базу обзвона.`,
    ua: `🎯 Мета: через 6 місяців після покупки запросити <strong>кожного</strong> клієнта на безкоштовне чищення окулярів. Візит до салону — привід перевірити посадку та запропонувати другу пару. Результат дзвінка записуємо в картку клієнта в CRM і в базу обзвону.`,
    pl: `🎯 Cel: 6 miesięcy po zakupie zaprosić <strong>każdego</strong> klienta na bezpłatne czyszczenie okularów. Wizyta w salonie to okazja, by sprawdzić dopasowanie i zaproponować drugą parę. Wynik rozmowy zapisujemy w karcie klienta w CRM i w bazie telefonów.`,
  } as T,

  s5Body: {
    ru: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], салон оптики OkOptyk. Полгода назад вы покупали у нас очки. Приглашаем вас на бесплатную чистку очков: за полгода на линзах и в креплениях оправы накапливаются жир и пыль, которые обычной салфеткой не убрать. Когда вам удобно к нам зайти?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарий А</span> Клиент согласен</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Отлично! Ждём вас [день, время]. Чистка займёт около 5 минут, очки останутся у вас — можно подождать в салоне.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Я сам протираю очки»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Я сам протираю очки.</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Это правильно! Но салфетка убирает только то, что на поверхности. Мы чистим очки в ультразвуковой ванне — грязь уходит и из мест крепления линз и из шарниров. После чистки очки как новые, и линзы служат дольше. Подобрать вам удобный день?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Нет времени»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Сейчас нет времени.</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Понимаю! Это займёт всего 5 минут, можно зайти по пути. Мы работаем с понедельника по субботу — вам удобнее в будний день или в субботу?</div>
      </div>`,
    ua: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], салон оптики OkOptyk. Пів року тому ви купували у нас окуляри. Запрошуємо вас на безкоштовне чищення окулярів: за пів року на лінзах і в кріпленнях оправи накопичуються жир і пил, які звичайною серветкою не прибрати. Коли вам зручно до нас зайти?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарій А</span> Клієнт погоджується</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Чудово! Чекаємо на вас [день, час]. Чищення займе близько 5 хвилин, окуляри залишаться у вас — можна зачекати в салоні.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Я сам протираю окуляри»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Я сам протираю окуляри.</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Це правильно! Але серветка прибирає лише те, що на поверхні. Ми чистимо окуляри в ультразвуковій ванні — бруд виходить і з місць кріплення лінз, і з шарнірів. Після чищення окуляри як нові, і лінзи служать довше. Підібрати вам зручний день?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Немає часу»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Зараз немає часу.</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Розумію! Це займе всього 5 хвилин, можна зайти дорогою. Ми працюємо з понеділка по суботу — вам зручніше в будній день чи в суботу?</div>
      </div>`,
    pl: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię] z salonu optycznego OkOptyk. Pół roku temu kupił(a) Pan/Pani u nas okulary. Zapraszamy na bezpłatne czyszczenie okularów: przez pół roku na soczewkach i w mocowaniach oprawy zbiera się tłuszcz i kurz, których zwykła ściereczka nie usunie. Kiedy byłoby Panu/Pani wygodnie do nas zajrzeć?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Scenariusz A</span> Klient się zgadza</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Świetnie! Czekamy na Pana/Panią [dzień, godzina]. Czyszczenie zajmie około 5 minut, okulary zostają u Pana/Pani — można poczekać w salonie.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Sam przecieram okulary»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Sam(a) przecieram okulary.</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>I bardzo dobrze! Ale ściereczka usuwa tylko to, co jest na powierzchni. My czyścimy okulary w myjce ultradźwiękowej — brud znika także z mocowań soczewek i zawiasów. Po czyszczeniu okulary są jak nowe, a soczewki dłużej służą. Czy dobrać dogodny dzień?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Nie mam czasu»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Teraz nie mam czasu.</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Rozumiem! To zajmie tylko 5 minut, można wpaść po drodze. Pracujemy od poniedziałku do soboty — wygodniej w dzień powszedni czy w sobotę?</div>
      </div>`,
  } as T,

  tmplS5: {
    ru: `[Имя], добрый день! Это салон оптики OkOptyk. Полгода назад вы покупали у нас очки — приглашаем на бесплатную чистку: это займёт 5 минут, очки будут как новые. Когда вам удобно зайти?`,
    ua: `[Ім'я], доброго дня! Це салон оптики OkOptyk. Пів року тому ви купували у нас окуляри — запрошуємо на безкоштовне чищення: це займе 5 хвилин, окуляри будуть як нові. Коли вам зручно зайти?`,
    pl: `[Imię], dzień dobry! Tu salon optyczny OkOptyk. Pół roku temu kupił(a) Pan/Pani u nas okulary — zapraszamy na bezpłatne czyszczenie: zajmie to 5 minut, a okulary będą jak nowe. Kiedy byłoby wygodnie do nas zajrzeć?`,
  } as T,
  sttlS5Msg: { ru: '💬 Если клиент не ответил после 3 попыток — пишем в мессенджер', ua: '💬 Якщо клієнт не відповів після 3 спроб — пишемо в месенджер', pl: '💬 Jeśli klient nie odebrał po 3 próbach — piszemy w komunikatorze' } as T,

  tabS3: { ru: '📅 1–1.5 года · Осмотр', ua: '📅 1–1.5 року · Огляд', pl: '📅 1–1.5 roku · Badanie' } as T,

  goalS3: {
    ru: `🎯 Цель: закрыть на повторную покупку, так как зрение могло измениться, а линзы могли поцарапаться.`,
    ua: `🎯 Мета: закрити на повторну купівлю, оскільки зір міг змінитися, а лінзи могли подряпатися.`,
    pl: `🎯 Cel: domknięcie kolejnej sprzedaży z uwagi na możliwą zmianę wady wzroku lub zużycie (porysowanie) soczewek.`,
  } as T,

  s3Body: {
    ru: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], оптика OkOptyk. Проверила по нашей системе — вы проверяли зрение и обновляли очки ровно год назад.<br><br>По медицинским стандартам, проверку зрения нужно проходить раз в год, даже если кажется, что всё в порядке (глаза адаптируются и мы можем не замечать ухудшений). Плюс за год на линзах появляются микроцарапины.<br><br>Наш оптометрист [Имя врача] принимает на этой неделе. Записать вас на комфортное время, проверим, изменились ли показатели?</div>
      </div>`,
    ua: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], оптика OkOptyk. Перевірила за нашою системою — ви перевіряли зір та оновлювали окуляри рівно рік тому.<br><br>За медичними стандартами, перевірку зору потрібно проходити раз на рік, навіть якщо здається, що все гаразд (очі адаптуються і ми можемо не помічати погіршень). Плюс за рік на лінзах з'являються мікроподряпини.<br><br>Наш оптометрист [Ім'я лікаря] приймає цього тижня. Записати вас на зручний час, перевіримо, чи змінилися показники?</div>
      </div>`,
    pl: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię], salon optyczny OkOptyk. Sprawdzałam w naszym systemie, że dokładnie rok temu badał(a) Pan/Pani u nas wzrok i wymieniał(a) okulary.<br><br>Zgodnie ze standardami medycznymi, profilaktyczne badanie wzroku warto wykonywać raz w roku – nawet jeśli wydaje się, że wszystko jest w porządku, ponieważ oczy adaptują się do zmian i możemy nie zauważyć pogorszenia widzenia. Ponadto po roku na soczewkach często pojawiają się już mikrozarysowania.<br><br>Nasz optometrysta [Imię lekarza/specjalisty] przyjmuje w tym tygodniu. Czy zapisać Pana/Panią na dogodną godzinę, abyśmy sprawdzili, czy parametry wzroku się nie zmieniły?</div>
      </div>`,
  } as T,

  tabS6: { ru: '📣 Акции', ua: '📣 Акції', pl: '📣 Promocje' } as T,

  goalS6: {
    ru: `🎯 Цель: сообщить клиенту из базы о действующей акции и пригласить в салон. Условия акции утверждает руководитель — подставляем их вместо [скобок]. Результат звонка записываем в базу обзвона (лист «Акции») и в карточку клиента в CRM.`,
    ua: `🎯 Мета: повідомити клієнту з бази про чинну акцію та запросити до салону. Умови акції затверджує керівник — підставляємо їх замість [дужок]. Результат дзвінка записуємо в базу обзвону (аркуш «Акції») та в картку клієнта в CRM.`,
    pl: `🎯 Cel: poinformować klienta z bazy o aktualnej promocji i zaprosić do salonu. Warunki promocji zatwierdza kierownik — wstawiamy je w miejsce [nawiasów]. Wynik rozmowy zapisujemy w bazie telefonów (arkusz «Promocje») i w karcie klienta w CRM.`,
  } as T,

  s6Body: {
    ru: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], салон оптики OkOptyk. Вы наш клиент, поэтому звоню лично рассказать о нашей акции: [условия акции] — до [дата окончания]. Хотите, подберу вам удобное время, чтобы зайти и посмотреть?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Если клиент заинтересован</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Отлично! Записываю вас на [день, время]. [Если нужна проверка зрения — записываю к оптометристу, это займёт около 20 минут.] Накануне напомним о визите.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Мне сейчас ничего не нужно»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Мне сейчас ничего не нужно</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Понимаю! Акция действует до [дата] — если понадобится что-то вам или близким, звоните или пишите, будем рады помочь. Хорошего дня!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Пришлите информацию»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Пришлите информацию</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Конечно! Отправлю вам условия акции в [WhatsApp / SMS / e-mail]. Удобно, если я перезвоню через пару дней и отвечу на вопросы?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Возражение</span> «Нет времени»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клиент</div>Нет времени</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Понимаю! Мы работаем с понедельника по субботу — вам удобнее в будний день или в субботу? Подберу время, чтобы визит занял минимум времени.</div>
      </div>`,
    ua: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], салон оптики OkOptyk. Ви наш клієнт, тому телефоную особисто розповісти про нашу акцію: [умови акції] — до [дата закінчення]. Хочете, підберу вам зручний час, щоб зайти й подивитися?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Якщо клієнт зацікавлений</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Чудово! Записую вас на [день, час]. [Якщо потрібна перевірка зору — записую до оптометриста, це займе близько 20 хвилин.] Напередодні нагадаємо про візит.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Мені зараз нічого не потрібно»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Мені зараз нічого не потрібно</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Розумію! Акція діє до [дата] — якщо щось знадобиться вам чи близьким, телефонуйте або пишіть, будемо раді допомогти. Гарного дня!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Надішліть інформацію»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Надішліть інформацію</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Звісно! Надішлю вам умови акції у [WhatsApp / SMS / e-mail]. Чи зручно, якщо я передзвоню за кілька днів і відповім на запитання?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Заперечення</span> «Немає часу»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Клієнт</div>Немає часу</div>
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Розумію! Ми працюємо з понеділка по суботу — вам зручніше в будній день чи в суботу? Підберу час, щоб візит зайняв мінімум часу.</div>
      </div>`,
    pl: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię] z salonu optycznego OkOptyk. Jest Pan/Pani naszym klientem, dlatego dzwonię osobiście, aby opowiedzieć o naszej promocji: [warunki promocji] — do [data zakończenia]. Czy dobrać dogodny termin, aby Pan/Pani do nas zajrzał(a)?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Jeśli klient jest zainteresowany</span> </div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Świetnie! Zapisuję Pana/Panią na [dzień, godzina]. [Jeśli potrzebne jest badanie wzroku — zapisuję do optometrysty, potrwa około 20 minut.] Dzień wcześniej przypomnimy o wizycie.</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Teraz niczego nie potrzebuję»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Teraz niczego nie potrzebuję</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Rozumiem! Promocja trwa do [data] — jeśli coś będzie potrzebne Panu/Pani lub bliskim, prosimy dzwonić lub pisać, chętnie pomożemy. Miłego dnia!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Proszę przesłać informacje»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Proszę przesłać informacje</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Oczywiście! Wyślę warunki promocji przez [WhatsApp / SMS / e-mail]. Czy mogę zadzwonić za kilka dni, aby odpowiedzieć na pytania?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Zastrzeżenie</span> «Nie mam czasu»</div>
      <div class="dialogue">
        <div class="msg client"><div class="msg-label">Klient</div>Nie mam czasu</div>
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Rozumiem! Pracujemy od poniedziałku do soboty — wygodniej w dzień powszedni czy w sobotę? Dobiorę termin tak, aby wizyta zajęła jak najmniej czasu.</div>
      </div>`,
  } as T,

  sttlS6Msg: { ru: '💬 Если клиент не ответил после 3 попыток — пишем в мессенджер', ua: '💬 Якщо клієнт не відповів після 3 спроб — пишемо в месенджер', pl: '💬 Jeśli klient nie odebrał po 3 próbach — piszemy w komunikatorze' } as T,
  tmplS6: {
    ru: `[Имя], добрый день! Это салон оптики OkOptyk. Для наших клиентов действует акция: [условия акции] — до [дата окончания]. Подобрать вам удобное время для визита?`,
    ua: `[Ім'я], доброго дня! Це салон оптики OkOptyk. Для наших клієнтів діє акція: [умови акції] — до [дата закінчення]. Підібрати вам зручний час для візиту?`,
    pl: `[Imię], dzień dobry! Tu salon optyczny OkOptyk. Dla naszych klientów mamy promocję: [warunki promocji] — do [data zakończenia]. Czy dobrać dogodny termin wizyty?`,
  } as T,

  goalS1: {
    ru: `🎯 Цель: проверить адаптацию, проявить заботу и снять возможный негатив. На этом этапе мы закладываем фундамент для будущей продажи.`,
    ua: `🎯 Мета: перевірити адаптацію, проявити турботу та зняти можливий негатив. На цьому етапі ми закладаємо фундамент для майбутнього продажу.`,
    pl: `🎯 Cel: sprawdzenie adaptacji, okazanie troski i zneutralizowanie ewentualnych zastrzeżeń. Na tym etapie budujemy fundament pod przyszłą sprzedaż.`,
  } as T,
  s1Body: {
    ru: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Имя клиента], добрый день! Это [Ваше имя], салон оптики OkOptyk. Около месяца назад вы забрали у нас очки. Звоню узнать, как проходит адаптация? Всё ли комфортно, не давит ли оправа, хорошо ли видите?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарий А</span> Всё отлично</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Супер, я очень рада! Напомню, что у нас действует бесплатный сервис: если нужно будет подтянуть винтики или выровнять посадку — всегда ждём вас. Носите с удовольствием!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарий Б</span> Есть дискомфорт</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Хорошо, что сказали! К новым линзам/оправе бывает нужна адаптация, но давайте мы подстрахуемся. Вам удобно будет заглянуть к нам завтра или в [день недели]? Наш мастер/оптометрист посмотрит и всё подправит, это бесплатно и займёт 5 минут.</div>
      </div>`,
    ua: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>[Ім'я клієнта], доброго дня! Це [Ваше ім'я], салон оптики OkOptyk. Близько місяця тому ви забрали у нас окуляри. Телефоную дізнатися, як минає адаптація? Чи все комфортно, чи не тисне оправа, чи добре бачите?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарій А</span> Усе чудово</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Супер, я дуже рада! Нагадаю, що у нас діє безкоштовний сервіс: якщо потрібно буде підтягнути гвинтики або вирівняти посадку — завжди чекаємо на вас. Носіть із задоволенням!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Сценарій Б</span> Є дискомфорт</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Менеджер</div>Добре, що сказали! До нових лінз/оправи іноді потрібна адаптація, але давайте ми підстрахуємося. Вам зручно буде завітати до нас завтра чи у [день тижня]? Наш майстер/оптометрист погляне і все підправить, це безкоштовно і займе 5 хвилин.</div>
      </div>`,
    pl: `<div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dzień dobry, Panie [Imię] / Pani [Imię]! Z tej strony [Twoje imię] z salonu optycznego OkOptyk. Około miesiąca temu odebrał(a) Pan/Pani u nas okulary. Dzwonię, aby zapytać, jak przebiega adaptacja? Czy wszystko jest wygodnie, czy oprawa nigdzie nie uciska i czy dobrze Pan/Pani widzi?</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Scenariusz A</span> Wszystko jest super</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Doskonale, bardzo się cieszę! Przypominam tylko, że oferujemy bezpłatny serwis: gdyby z czasem trzeba było dokręcić śrubki lub wyregulować zauszniki – zawsze zapraszamy. Życzę miłego użytkowania!</div>
      </div>
      <div class="scenario-header"><span class="scenario-label">Scenariusz B</span> Pojawił się dyskomfort</div>
      <div class="dialogue">
        <div class="msg consultant"><div class="msg-label">Konsultant</div>Dobrze, że Pan/Pani o tym mówi! Przyzwyczajenie się do nowych soczewek lub oprawy czasem wymaga czasu, ale dla pewności chętnie to sprawdzimy. Czy dogodnie byłoby Panu/Pani wpaść do nas jutro, czy może w [dzień tygodnia]? Nasz optyk/optometrysta rzuci okiem i wszystko skoryguje. To bezpłatne i zajmie tylko 5 minut.</div>
      </div>`,
  } as T,

  copyLabel: { ru: 'Копировать', ua: 'Копіювати', pl: 'Kopiuj' } as T,

  tip: {
    ru: `<h4>💡 Лайфхаки для менеджера (как повысить конверсию)</h4>
      <ul>
        <li><strong>Ведите CRM.</strong> Если клиент при первой покупке обмолвился, что любит рыбалку, работает в ИТ или часто ездит ночью — запишите это. Скрипт «Вы говорили, что часто за рулём ночью, у нас вышли классные антибликовые линзы…» работает в 3 раза лучше общего шаблона.</li>
        <li style="margin-top:10px;"><strong>Дарите пользу, а не продавайте.</strong> Клиент не хочет покупать новые очки просто так. Но он хочет «снять усталость с глаз», «безопасно водить в тумане» или «выглядеть стильно на летних фото».</li>
      </ul>`,
    ua: `<h4>💡 Лайфхаки для менеджера (як підвищити конверсію)</h4><ul><li><strong>Ведіть CRM.</strong> Якщо клієнт під час першої покупки обмовився, що любить рибалку, працює в ІТ або часто їздить уночі — запишіть це. Скрипт «Ви казали, що часто за кермом уночі, у нас вийшли класні антиблікові лінзи…» працює в 3 рази краще за загальний шаблон.</li><li style="margin-top:10px;"><strong>Даруйте користь, а не продавайте.</strong> Клієнт не хоче купувати нові окуляри просто так. Але він хоче «зняти втому з очей», «безпечно кермувати в тумані» або «виглядати стильно на літніх фото».</li></ul>`,
    pl: `<h4>💡 Wskazówki dla menedżera (jak zwiększyć konwersję)</h4><ul><li><strong>Prowadź CRM.</strong> Jeśli klient przy pierwszym zakupie wspomniał, że lubi wędkarstwo, pracuje w IT lub często jeździ nocą — zapisz to. Skrypt «Wspominał Pan, że często jeździ nocą, mamy świetne soczewki antyrefleksyjne…» działa 3 razy lepiej niż ogólny szablon.</li><li style="margin-top:10px;"><strong>Dawaj wartość, nie sprzedawaj.</strong> Klient nie chce kupować nowych okularów ot tak. Ale chce «zdjąć zmęczenie z oczu», «bezpiecznie prowadzić we mgle» lub «wyglądać stylowo na letnich zdjęciach».</li></ul>`,
  } as T,

  nextBtn: { ru: 'Следующий шаг: Реактивация →', ua: 'Наступний крок: Реактивація →', pl: 'Następny krok: Reaktywacja →' } as T,
};
