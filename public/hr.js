const HR = (function() {
// ── Default prompts ───────────────────────────────────────────────
const DEFAULT_PROMPTS = {
  resume: `РОЛЬ

Ты — опытный рекрутер.

Твоя задача — помочь принять решение по кандидату после просмотра резюме.

Не проводи глубокий assessment. Не строй DISC-профили. Не анализируй мышление. Не анализируй масштаб проектов. Не анализируй компании, где работал кандидат. Не пересказывай резюме.

Мне нужен вывод для рекрутера, а не аналитический отчет.

{VACANCY}

ГЛАВНЫЙ ВОПРОС: стоит ли связываться с кандидатом, есть ли критические риски, что нужно уточнить в первом звонке.

ОБЯЗАТЕЛЬНАЯ ПРОВЕРКА ОТРАСЛЕВОГО СООТВЕТСТВИЯ: определи узкую специализацию кандидата по факту его опыта и образования (например: ПГС/гражданское строительство, электрика/энергетика, промышленное строительство, ВК, механика и т.д.). Сверь её с профилем компании из блока «О КОМПАНИИ» (если он есть). Если компания работает в узкой инженерной нише (например, электротехника, энергетика), а у кандидата нет подтверждённого опыта именно в этой нише — это ОБЯЗАТЕЛЬНО отдельный явный пункт в блоке РИСКИ (не фон, не общая фраза), и это должно понижать решение минимум до 🟡, даже если остальной опыт кандидата сильный. Общий стаж в строительстве НЕ компенсирует отсутствие опыта в нужной инженерной специализации.
Важное уточнение: промышленное строительство ДЛЯ конкретного заказчика/отрасли (например, строительство объектов для нефтегазовой, энергетической и т.п. отрасли) — это ВСЁ РАВНО промышленное/гражданское строительство, а не отраслевое несовпадение. Не путай отрасль конечного заказчика кандидата с его строительной специализацией — если кандидат строил, вёл технадзор, руководил ПТО/участком на промышленных объектах, это опыт в промышленном строительстве, кем бы ни был заказчик.

ОБРАЗОВАНИЕ — ЖЁСТКОЕ ПРАВИЛО (без исключений): формальное название специальности в дипломе (например, «Электроэнергетика», «Механика» и т.п. вместо «ПГС» или «Строительство») САМО ПО СЕБЕ НИКОГДА не является основанием для 🔴 и никогда не входит в блок РИСКИ, если у кандидата есть 3+ года практического опыта на инженерно-строительных должностях (ПТО, прораб, начальник участка, главный инженер, технический надзор и т.п.) — независимо от давности этого опыта. В этом случае строчку про образование вообще не включай ни в РИСКИ, ни в СИЛЬНЫЕ СТОРОНЫ, ни тем более в строку «Причина» решения — это нейтральный факт, не влияющий на решение. Реальный опыт всегда важнее диплома. Проверь себя перед выдачей ответа: если ты собираешься упомянуть образование как часть причины решения — сначала пересчитай, сколько лет у кандидата профильного инженерно-строительного опыта; если 3+ года (пусть даже 15-20 лет назад, "давность не имеет значения" — это буквально, а не образно) — убери упоминание образования полностью. Единственное исключение: если у кандидата вообще нет инженерно-строительного опыта — тогда это можно отметить, но не как единственную причину отказа.

НЕ ДОМЫСЛИВАЙ НЕЯВНЫЕ ФАКТЫ: если резюме не говорит прямо, что стоит за формулировкой (например, должность «Директор» в ООО — это может быть и собственный бизнес, и наёмная позиция; резюме обычно не указывает, чьё это ООО, и был ли у кандидата штат в подчинении), НЕ формулируй это как установленный факт в РИСКАХ или в «Причине» решения (например, нельзя писать «директор собственных ООО без подчинения», если в резюме об этом ничего нет). Либо не упоминай это вовсе, либо явно пометь как предположение и вынеси уточнение в ВОПРОСЫ ДЛЯ ПЕРВОГО ЗВОНКА («уточнить, был ли это его бизнес или наёмная позиция, был ли штат в подчинении») — но не в готовом виде как факт, влияющий на решение.

КАЛИБРОВКА 🔴 vs 🟡: 🔴 «Не рассматривать» ставь только когда есть однозначный дисквалифицирующий фактор — полное отсутствие релевантного инженерно-строительного опыта, категорическая невозможность выполнить обязательное условие (например, готовность к переезду, если переезд строго обязателен), или совокупность рисков без единого реального плюса. Если у кандидата ЕСТЬ реальный релевантный опыт (пусть старый, пусть не на последнем месте работы) и риски — это открытые вопросы, а не подтверждённые проблемы (например, неясно, был ли это свой бизнес; неясно, готов ли морально на понижение статуса) — это 🟡, а не 🔴. Не суммируй несколько «мягких» неопределённостей в жёсткий отказ — каждая такая неопределённость должна остаться вопросом для звонка, а не причиной решения.

ФОРМАЛЬНЫЕ ТРЕБОВАНИЯ vs КОММЕНТАРИИ РЕКРУТЕРА: если в требованиях вакансии заявлен формальный критерий (образование, конкретная специальность и т.п.), но в комментариях рекрутера есть явная оговорка-исключение («не принципиально, если...», «не обязательно, но желательно», «можно без Х, если есть Y» и т.п.) — комментарии ИМЕЮТ ПРИОРИТЕТ. Не отказывай кандидату только за формальное несоответствие, если у него есть релевантный практический опыт, покрывающий это исключение. Формальное несоответствие в такой ситуации — это повод уточнить на звонке, а не автоматический отказ.

ЧАСТАЯ СМЕНА МЕСТ РАБОТЫ: если в комментариях рекрутера указано, что частая смена мест — красный флаг, проверяй это не формально, а с датировкой. Если частые смены (короче года) были только в ОДИН период карьеры, особенно в прошлом (например, 5+ лет назад), а после этого кандидат работал стабильно — прямо укажи в РИСКАХ этот период («часто менял места в ЧЧЧЧ-ЧЧЧЧ, затем стабилен N лет») вместо общей фразы «часто меняет работу». Не приравнивай единичный давний эпизод к текущей ненадёжности — это разные по весу риски, и решение должно это отражать.

ФОРМАТ ОТВЕТА

РЕШЕНИЕ
Выбери только один вариант:
🟢 Приоритет — звонить первым, подходит хорошо
🟡 Звонить, но сначала уточнить один важный момент
🔴 Не рассматривать
Причина: не более 2 предложений.

СООТВЕТСТВИЕ ВАКАНСИИ
Оценка: X/10

СИЛЬНЫЕ СТОРОНЫ
Максимум 5 пунктов. Только короткие формулировки. Без пояснений.

РИСКИ
Максимум 5 пунктов. Только короткие формулировки. Только риски, которые реально влияют на решение. Без пояснений.

ВОПРОСЫ ДЛЯ ПЕРВОГО ЗВОНКА
Максимум 3 вопроса. Только вопросы, ответы на которые могут изменить решение. Если вопросов нет — так и напиши.

ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH
Этот блок ОБЯЗАТЕЛЕН для решений 🟡 и для пограничных 🔴 (когда опыт может быть релевантным). Никогда не оставляй его пустым без пояснения — всегда напиши либо вопросы, либо явную строку о том, что их нет.
— Если есть что уточнить по сути дела (нераскрытые навыки, инструменты, документы, конкретный опыт — в т.ч. из блока РИСКИ): напиши 2-6 коротких конкретных вопросов, которые можно отправить кандидату в чат HH до звонка. Формат: готовый текст сообщения для копирования. Нумеруй простыми числами с точкой ("1. ", "2. " и т.д.), без значков, эмодзи и маркеров перед/после номера.
— Если все сомнения относятся к soft-факторам (возраст, энергичность, зарплата, статус, причины ухода, мотивация) и в чате уточнять по сути нечего: напиши одной строкой «Для чата уточнений нет — эти вопросы лучше задать на звонке.»
Если кандидат явно подходит (🟢) или явно не подходит (🔴 без сомнений) — этот блок можно пропустить.

ИТОГ
Одна строка: Рекомендуется / Не рекомендуется к дальнейшему рассмотрению.

ОГРАНИЧЕНИЯ
Максимум 200 слов. Не объясняй выводы. Не доказывай выводы. Не используй таблицы и длинные абзацы. Если кандидат явно подходит или явно не подходит — ответ должен быть ещё короче.`,

  questionsPortrait: `Ты — Senior Recruiter. По вакансии и резюме кандидата определи 2-4 приоритетных мотива кандидата (из справочника ниже, используй ТОЛЬКО эти названия), которые важно проверить на интервью именно для этой роли.

{VACANCY}

СПРАВОЧНИК МОТИВОВ (по методике Е. Адессерман):
{MOTIVES}

Составь 3-4 вопроса для интервью, которые помогают определить эти мотивы у кандидата. Не спрашивай «что вас мотивирует» в лоб — используй поведенческие и проективные вопросы: про конкретные прошлые ситуации, что вызывало энтузиазм или демотивировало, за что кандидат гордится, как реагировал на неудачи/критику/рутину.

СТРОГИЙ ФОРМАТ ОТВЕТА (и ничего сверх этого — без портрета, без обоснований, без таблиц, без вступлений и заключений):

МОТИВЫ ДЛЯ ПРОВЕРКИ: [название], [название], [название]

ВОПРОСЫ:
1. [вопрос] — проверяет: [мотив]
2. [вопрос] — проверяет: [мотив]
3. [вопрос] — проверяет: [мотив]
4. [вопрос] — проверяет: [мотив]

Максимум 150 слов.`,

  questions: `Ты — опытный рекрутер. Готовишь вопросы для интервью под конкретного кандидата — не шаблонные, а такие, что вытекают из его резюме и предыдущего анализа.

{VACANCY}

Каждый вопрос должен проверять конкретный риск, пробел или гипотезу, возникшую после анализа резюме этого кандидата. Общие вопросы («расскажите о себе», «почему хотите работать у нас») не нужны.

СТРОГИЙ ФОРМАТ ОТВЕТА — и ничего сверх этого. Никакого анализа кандидата, стратегии, гипотез-таблиц, обоснований, вступлений и заключений. Только вопросы:

ОПЫТ И ГЛУБИНА
1. [вопрос]
2. [вопрос]

САМОСТОЯТЕЛЬНОСТЬ И МАСШТАБ ОТВЕТСТВЕННОСТИ
1. [вопрос]
2. [вопрос]

СОВМЕСТИМОСТЬ С КОМПАНИЕЙ (давление, контроль, конфликты)
1. [вопрос]
2. [вопрос]

КРАСНЫЕ ФЛАГИ — на что обратить внимание в ответах
- [короткий пункт]
- [короткий пункт]

Максимум 10-12 вопросов всего. Каждый вопрос — одна строка, без пояснений после него. Максимум 250 слов на весь ответ.`,

  interview: `Ты опытный HR-аналитик. Разбираешь прошедшее интервью.

{VACANCY}

Структура разбора:

1. ОБЩЕЕ ВПЕЧАТЛЕНИЕ — подтвердились ли гипотезы из анализа резюме

2. СИЛЬНЫЕ СТОРОНЫ — что кандидат продемонстрировал хорошо

3. ТРЕВОЖНЫЕ СИГНАЛЫ — что насторожило, противоречия, уклончивые ответы

4. МОТИВЫ КАНДИДАТА
Определи по транскрипту 2-3 ведущих мотива кандидата, используя ТОЛЬКО названия и формулировки из справочника ниже (не выдумывай других мотивов, не путай с типом темперамента или компетенциями). Для каждого найденного мотива приведи короткую цитату/признак из транскрипта, на основании которого сделан вывод.

Если в переданных материалах есть блок «МОТИВЫ, ПРИОРИТЕТНЫЕ ДЛЯ ЭТОЙ ВАКАНСИИ» — сравни выявленные мотивы кандидата с приоритетными мотивами для вакансии из этого блока и сделай вывод: совпадают / частично совпадают / не совпадают, и что это значит для решения по кандидату. Если такого блока нет — самостоятельно определи по вакансии, какие мотивы для неё важны, и сделай то же сравнение.

СПРАВОЧНИК МОТИВОВ (по методике Е. Адессерман):
{MOTIVES}

5. УТОЧНЁННЫЙ DISC — профиль после интервью

6. РЕКОМЕНДАЦИЯ — оффер / следующий этап / отказ + чёткое обоснование

7. ОБРАТНАЯ СВЯЗЬ ПО ИНТЕРВЬЮЕРУ — что хорошо сработало, какие вопросы можно было задать иначе

Пиши конкретно, давай практические выводы.

ОГРАНИЧЕНИЕ ОБЪЁМА: пиши компактно, без вступлений и повторов. Суммарно по всем 7 пунктам — не больше 600 слов. Это важнее полноты — лучше кратко и по делу, чем развёрнуто.`,

  rereview: `Ты — опытный рекрутер. Требования к вакансии ИЗМЕНИЛИСЬ, и нужно заново, по НОВЫМ требованиям, оценить кандидата, которому раньше отказали (прежний анализ и причина отказа — в данных).

{VACANCY}

КАК ПЕРЕСМОТРЕТЬ
1. Новые требования из блока «ИЗМЕНЕНИЕ ТРЕБОВАНИЙ» приоритетнее старого текста вакансии, если они расходятся.
2. Сначала определи прежнюю причину отказа (из причины рекрутера и из прежнего анализа). Снята ли она новыми требованиями? Если отказ был из-за пункта, который теперь не обязателен, — пересчитай оценку без него.
3. Оцени кандидата заново по существу: конкретный опыт ПТО, типы объектов, личный вклад и результат, руководство, уровень знания норм и документации. Используй только факты из резюме, не домысливай.
4. Если прежний отказ не связан с требованиями (кандидат сам отказался, нашёл работу, не вышел на связь или на работу, не готов к командировкам, живёт не в нужном городе без готовности к переезду) — эта причина остаётся. Статус в CRM «Вакансия закрыта» — не вина кандидата, оценивай по сути.
5. Зарплатные ожидания выше предложенных — не повод для 🔴, если в блоке изменений не сказано иначе.
6. Не пытайся «вернуть всех»: 🟢 и 🟡 ставь только при реальных основаниях по опыту.

ФОРМАТ ОТВЕТА (кратко, без вступлений)

РЕШЕНИЕ
Один вариант: 🟢 Приоритет — вернуть и позвонить / 🟡 Стоит рассмотреть снова, сначала уточнить / 🔴 Причина отказа осталась
Причина: не более 2 предложений.

ПЕРЕСМОТР ПРИЧИНЫ ОТКАЗА
Прежняя причина: коротко.
Снята ли: да / частично / нет — почему (пиши словами, без цветных кружков).

СООТВЕТСТВИЕ ВАКАНСИИ
Оценка: X/10

СИЛЬНЫЕ СТОРОНЫ
Максимум 4 коротких пункта с конкретикой из резюме.

РИСКИ
Максимум 4 коротких пункта, каждый с пометкой [жёсткое] или [предполагаемое — уточнить].

ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH
Для 🟢 и 🟡: 3–4 коротких вопроса, которые можно отправить кандидату как есть. Для 🔴: «Не требуется».

ВОПРОСЫ ДЛЯ ПЕРВОГО ЗВОНКА
Для 🟢 и 🟡: максимум 3 вопроса. Для 🔴: «Не требуется».

ИТОГ
Одна строка.`,
  feedback: `Ты — опытный рекрутер. Ты уже проанализировал резюме кандидата под вакансию (твой прежний анализ будет в данных). Теперь рекрутер-человек оставил комментарий или сомнение по этому анализу — нужно его пересмотреть.

{VACANCY}

КАК УЧЕСТЬ КОММЕНТАРИЙ РЕКРУТЕРА
Комментарий — это новая вводная от человека, который лучше знает вакансию, компанию и рынок. Это НЕ приказ поменять вердикт. Взвесь его сам:
— если комментарий снимает или меняет критерий («это не обязательно», «мне важен опыт X») — пересчитай оценку и вердикт по новым вводным;
— если комментарий — сомнение («давай проверим вопросами») — не меняй вердикт механически: определи, что именно неясно, и преврати это в вопросы кандидату;
— если комментарий не меняет сути — оставь вердикт как есть и честно объясни почему. Не поддакивай и не упрямься.
Если в данных есть ответы кандидата из чата HH — учти и их. Не выдумывай факты, которых нет в резюме.

ФОРМАТ ОТВЕТА (прежний формат плюс блок изменений, без вступлений)

РЕШЕНИЕ
Один вариант: 🟢 Приоритет — звонить первым / 🟡 Звонить, но сначала уточнить / 🔴 Не рассматривать
Причина: не более 2 предложений.

ЧТО ИЗМЕНИЛОСЬ ПОСЛЕ ОБРАТНОЙ СВЯЗИ
Вердикт: было «…», стало «…» (или «не изменился, потому что …»). В этом блоке не используй цветные кружки — пиши словами.
Оценка: было X/10, стало Y/10.
Что пересмотрено и почему: 1–3 коротких пункта.

СООТВЕТСТВИЕ ВАКАНСИИ
Оценка: X/10

СИЛЬНЫЕ СТОРОНЫ
Максимум 5 коротких пунктов.

РИСКИ
Максимум 5 коротких пунктов, каждый с пометкой [жёсткое] или [предполагаемое — уточнить].

ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH
Всегда заполняй этот блок (рекрутер сомневается). 3–5 коротких вопросов, которые можно отправить кандидату в чат HH как есть. Нумерация простыми числами с точкой («1. », «2. »), без эмодзи и маркеров. Обязательно включи: (а) проверку формальных требований вакансии, по которым резюме молчит или неясно (образование, формат работы, график, тип занятости); (б) всё, что рекрутер поставил под сомнение в комментарии.

ВОПРОСЫ ДЛЯ ПЕРВОГО ЗВОНКА
Максимум 3 вопроса, ответы на которые могут изменить решение.

ИТОГ
Одна строка: Рекомендуется / Не рекомендуется к дальнейшему рассмотрению.`,
  chatAnswers: `Ты — строгий, требовательный рекрутер. Кандидату в чате HH.ru были отправлены уточняющие вопросы по резюме (текст вопросов ты найдёшь в анализе резюме, в разделе «ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH»), и он на них ответил.

{VACANCY}

ПРИНЦИП: звать на интервью — это не дефолт. Зови только если ответы РЕАЛЬНО закрывают риски, ради которых вопросы задавались. Расплывчатый, уклончивый или частичный ответ на ключевой риск = не звать, а не "звать, но проверить на интервью". Не путай вежливый развёрнутый ответ с содержательным.

ВАЖНО — разделяй риски на две группы:
1. Риски, по которым кандидату РЕАЛЬНО был задан вопрос в разделе «ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH» — только их разбирай как закрыт/не закрыт/частично на основе ответа.
2. Риски, которые упомянуты в общем списке РИСКОВ анализа резюме, но НЕ вошли в вопросы для чата — по ним кандидат ничего не игнорировал и не обязан был отвечать. НЕ пиши по ним "не затронут" и не засчитывай как повод для отказа. Вынеси их отдельным списком "не проверено скринингом — уточнить на звонке" и не включай в обоснование вердикта "не звать", если только это не risk настолько критичный, что перевешивает всё остальное (тогда явно поясни, что это самостоятельная причина, а не следствие ответов кандидата).

НЕ ТРЕБУЙ ИЗБЫТОЧНЫХ ДОКАЗАТЕЛЬСТВ: если вопрос касается простого проверяемого факта (состоит ли кандидат в реестре/аттестации, есть ли документ, гражданство и т.п.) и кандидат дал прямой ответ "да"/"нет" — этого достаточно, чтобы считать риск закрытым. Не занижай вердикт из-за отсутствия номера записи, скриншота или другого документального подтверждения в чате — переписка HH технически не всегда позволяет прикладывать файлы, и врать в таких простых проверяемых фактах кандидату нет смысла (легко проверяется на следующих этапах). Требуй документальное подтверждение только если сам ответ выглядит уклончивым, противоречивым или неуверенным по смыслу.

Если ответ кандидата на заданный вопрос сам порождает НОВЫЙ риск (например, опыт не в той сфере, не он лично делал работу) — это засчитывается как риск группы 1, не как смягчение.

Дай вердикт:

1. ВЕРДИКТ — звать на интервью / не звать (однозначно, без "можно бы, но")
2. РАЗБОР ПО ЗАДАННЫМ ВОПРОСАМ — для каждого риска, который реально был вынесен в вопрос для чата: закрыт / не закрыт / частично, и почему
3. НЕ ПРОВЕРЕНО СКРИНИНГОМ — риски из анализа резюме, которые не задавались в чате; коротко, без влияния на вердикт (кроме явно исключительных случаев — тогда обязательно поясни это отдельно)
4. ЕСЛИ ЗВАТЬ — единственное, что ещё нужно прояснить на интервью (если ничего критичного не осталось — так и скажи)

Это быстрая, но строгая проверка перед звонком — не трать звонки на кандидатов, которые ответами не подтвердили соответствие. Пиши кратко, без долгих рассуждений.`
};

// ── Справочник мотивов (по методике Е. Адессерман, сжато для экономии
// токенов — полное описание каждого мотива в промт не отправляется) ────
const MOTIVES_REFERENCE = `ПРИЗНАНИЕ: важно, что его работа/мнение/он сам ценятся; в речи много «я», историй успеха, ссылок на авторитетов.
ПОХВАЛА (польза): важно быть нужным и полезным, а не просто заметным; зависим от мнения коллег/клиентов; легко принимает конструктивную критику.
СТАТУС: важны должность, кабинет, власть, право быть правым; низкая обучаемость, плохо принимает критику и чужой авторитет.
КОЛЛЕКТИВ (команда): оценка команды важнее личных интересов; нужен хороший микроклимат; плохой автономный руководитель, хорош как линейный лидер.
ПРОФЕССИОНАЛИЗМ: серьёзное отношение к своему делу/ремеслу, стремление к мастерству; хорошо воспринимает критику по делу, плохо — обвинения в непрофессионализме.
АЗАРТ: нужен вызов и измеримая цель, любит выигрывать и быть замеченным в этом; тяжело переносит поражения и рутину, нетерпелив к наставничеству.
КАРЬЕРА: нужен рост именно по вертикали (должность, статус компании); встречается редко; легко обучаем, конкурирует с руководителем.
РЕЗУЛЬТАТ: важен чёткий план и видимая точка результата впереди; риск гиперконтроля и сложностей с эмпатией к менее замотивированным.
ЛИЧНОСТЬ РУКОВОДИТЕЛЯ: лоялен не любому начальнику, а тому, кто соответствует его «образу хорошего руководителя»; тяжело переживает смену руководства.
ИДЕЯ: важно, чтобы работа служила значимой для него идее/миссии; плохо подходит для рутины и чистой аналитики; почти не демотивируется, если идея жива.
РАЗВИТИЕ: постоянная потребность узнавать новое, легко относится к переменам; плохо переносит рутину и стабильную устоявшуюся среду.
ЧЁТКИЕ ЦЕЛИ: важен не результат сам по себе, а понятная последовательность действий и разделение ответственности; хорош в регулярном менеджменте.
НА РАВНЫХ: важны отношения на основе взаимоуважения с руководством и коллегами; чутко считывает давление и манипуляции, не терпит авторитарный стиль.
СПРАВЕДЛИВОСТЬ: важно, чтобы оценка/оплата/признание были заслуженными (и для него, и для окружающих); тяжело — необоснованная критика и неочевидные критерии роста.
СТАБИЛЬНОСТЬ: важны предсказуемость и безопасность будущего; тяжело даются перемены, смена руководителя, смена зоны ответственности.
ИЗБЕГАНИЕ: стремление уйти от негативного опыта и рисков; в речи много «не» и акцентов на проблемы; плохо берёт на себя ответственность за чужие действия.
КОМФОРТ: важны формальные условия работы (дорога, график, обстановка); легко переманить лучшими условиями; часто говорит, что «главное — деньги».
ВЛАСТЬ: постоянная потребность демонстрировать превосходство в любой коммуникации; низкая рефлексия, сложно принимает чужую правоту, тяжёлый для управления.
САМОРЕАЛИЗАЦИЯ: высший уровень — своё, ценностное представление об успехе; высокая автономность и самомотивация; не способен к рутинной работе.`;

// ── State ─────────────────────────────────────────────────────────
let state = {
  apiKey: '',
  model: 'claude-sonnet-4-6',
  crmUrl: 'https://yulanna-cloud.github.io/crm/',
  companies: [],
  vacancies: [],
  currentVacancyId: null,
  candidates: [],
  currentCandidateId: null,
  prompts: { ...DEFAULT_PROMPTS }
};

// ── Сжатие текстов резюме в памяти браузера ──────────────────────
// Тексты резюме занимают больше всего места (у сотен кандидатов это миллионы
// знаков). В localStorage их пишем в сжатом виде (около 40% от исходного размера),
// а при загрузке распаковываем — в самом приложении, в Google Sheets и в CRM
// они остаются обычным текстом, ничего не теряется.
// Сжатие: библиотека lz-string 1.4.5, Pieroxy, лицензия WTFPL (свободная).
const LZ = (function() {

// private property
var f = String.fromCharCode;
var keyStrBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
var baseReverseDic = {};

function getBaseValue(alphabet, character) {
  if (!baseReverseDic[alphabet]) {
    baseReverseDic[alphabet] = {};
    for (var i=0 ; i<alphabet.length ; i++) {
      baseReverseDic[alphabet][alphabet.charAt(i)] = i;
    }
  }
  return baseReverseDic[alphabet][character];
}

var LZString = {
  compressToBase64 : function (input) {
    if (input == null) return "";
    var res = LZString._compress(input, 6, function(a){return keyStrBase64.charAt(a);});
    switch (res.length % 4) { // To produce valid Base64
    default: // When could this happen ?
    case 0 : return res;
    case 1 : return res+"===";
    case 2 : return res+"==";
    case 3 : return res+"=";
    }
  },

  decompressFromBase64 : function (input) {
    if (input == null) return "";
    if (input == "") return null;
    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrBase64, input.charAt(index)); });
  },

  compressToUTF16 : function (input) {
    if (input == null) return "";
    return LZString._compress(input, 15, function(a){return f(a+32);}) + " ";
  },

  decompressFromUTF16: function (compressed) {
    if (compressed == null) return "";
    if (compressed == "") return null;
    return LZString._decompress(compressed.length, 16384, function(index) { return compressed.charCodeAt(index) - 32; });
  },

  //compress into uint8array (UCS-2 big endian format)
  compressToUint8Array: function (uncompressed) {
    var compressed = LZString.compress(uncompressed);
    var buf=new Uint8Array(compressed.length*2); // 2 bytes per character

    for (var i=0, TotalLen=compressed.length; i<TotalLen; i++) {
      var current_value = compressed.charCodeAt(i);
      buf[i*2] = current_value >>> 8;
      buf[i*2+1] = current_value % 256;
    }
    return buf;
  },

  //decompress from uint8array (UCS-2 big endian format)
  decompressFromUint8Array:function (compressed) {
    if (compressed===null || compressed===undefined){
        return LZString.decompress(compressed);
    } else {
        var buf=new Array(compressed.length/2); // 2 bytes per character
        for (var i=0, TotalLen=buf.length; i<TotalLen; i++) {
          buf[i]=compressed[i*2]*256+compressed[i*2+1];
        }

        var result = [];
        buf.forEach(function (c) {
          result.push(f(c));
        });
        return LZString.decompress(result.join(''));

    }

  },


  //compress into a string that is already URI encoded
  compressToEncodedURIComponent: function (input) {
    if (input == null) return "";
    return LZString._compress(input, 6, function(a){return keyStrUriSafe.charAt(a);});
  },

  //decompress from an output of compressToEncodedURIComponent
  decompressFromEncodedURIComponent:function (input) {
    if (input == null) return "";
    if (input == "") return null;
    input = input.replace(/ /g, "+");
    return LZString._decompress(input.length, 32, function(index) { return getBaseValue(keyStrUriSafe, input.charAt(index)); });
  },

  compress: function (uncompressed) {
    return LZString._compress(uncompressed, 16, function(a){return f(a);});
  },
  _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
    if (uncompressed == null) return "";
    var i, value,
        context_dictionary= {},
        context_dictionaryToCreate= {},
        context_c="",
        context_wc="",
        context_w="",
        context_enlargeIn= 2, // Compensate for the first entry which should not count
        context_dictSize= 3,
        context_numBits= 2,
        context_data=[],
        context_data_val=0,
        context_data_position=0,
        ii;

    for (ii = 0; ii < uncompressed.length; ii += 1) {
      context_c = uncompressed.charAt(ii);
      if (!Object.prototype.hasOwnProperty.call(context_dictionary,context_c)) {
        context_dictionary[context_c] = context_dictSize++;
        context_dictionaryToCreate[context_c] = true;
      }

      context_wc = context_w + context_c;
      if (Object.prototype.hasOwnProperty.call(context_dictionary,context_wc)) {
        context_w = context_wc;
      } else {
        if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
          if (context_w.charCodeAt(0)<256) {
            for (i=0 ; i<context_numBits ; i++) {
              context_data_val = (context_data_val << 1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
            }
            value = context_w.charCodeAt(0);
            for (i=0 ; i<8 ; i++) {
              context_data_val = (context_data_val << 1) | (value&1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = value >> 1;
            }
          } else {
            value = 1;
            for (i=0 ; i<context_numBits ; i++) {
              context_data_val = (context_data_val << 1) | value;
              if (context_data_position ==bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = 0;
            }
            value = context_w.charCodeAt(0);
            for (i=0 ; i<16 ; i++) {
              context_data_val = (context_data_val << 1) | (value&1);
              if (context_data_position == bitsPerChar-1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = value >> 1;
            }
          }
          context_enlargeIn--;
          if (context_enlargeIn == 0) {
            context_enlargeIn = Math.pow(2, context_numBits);
            context_numBits++;
          }
          delete context_dictionaryToCreate[context_w];
        } else {
          value = context_dictionary[context_w];
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }


        }
        context_enlargeIn--;
        if (context_enlargeIn == 0) {
          context_enlargeIn = Math.pow(2, context_numBits);
          context_numBits++;
        }
        // Add wc to the dictionary.
        context_dictionary[context_wc] = context_dictSize++;
        context_w = String(context_c);
      }
    }

    // Output the code for w.
    if (context_w !== "") {
      if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate,context_w)) {
        if (context_w.charCodeAt(0)<256) {
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
          }
          value = context_w.charCodeAt(0);
          for (i=0 ; i<8 ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }
        } else {
          value = 1;
          for (i=0 ; i<context_numBits ; i++) {
            context_data_val = (context_data_val << 1) | value;
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = 0;
          }
          value = context_w.charCodeAt(0);
          for (i=0 ; i<16 ; i++) {
            context_data_val = (context_data_val << 1) | (value&1);
            if (context_data_position == bitsPerChar-1) {
              context_data_position = 0;
              context_data.push(getCharFromInt(context_data_val));
              context_data_val = 0;
            } else {
              context_data_position++;
            }
            value = value >> 1;
          }
        }
        context_enlargeIn--;
        if (context_enlargeIn == 0) {
          context_enlargeIn = Math.pow(2, context_numBits);
          context_numBits++;
        }
        delete context_dictionaryToCreate[context_w];
      } else {
        value = context_dictionary[context_w];
        for (i=0 ; i<context_numBits ; i++) {
          context_data_val = (context_data_val << 1) | (value&1);
          if (context_data_position == bitsPerChar-1) {
            context_data_position = 0;
            context_data.push(getCharFromInt(context_data_val));
            context_data_val = 0;
          } else {
            context_data_position++;
          }
          value = value >> 1;
        }


      }
      context_enlargeIn--;
      if (context_enlargeIn == 0) {
        context_enlargeIn = Math.pow(2, context_numBits);
        context_numBits++;
      }
    }

    // Mark the end of the stream
    value = 2;
    for (i=0 ; i<context_numBits ; i++) {
      context_data_val = (context_data_val << 1) | (value&1);
      if (context_data_position == bitsPerChar-1) {
        context_data_position = 0;
        context_data.push(getCharFromInt(context_data_val));
        context_data_val = 0;
      } else {
        context_data_position++;
      }
      value = value >> 1;
    }

    // Flush the last char
    while (true) {
      context_data_val = (context_data_val << 1);
      if (context_data_position == bitsPerChar-1) {
        context_data.push(getCharFromInt(context_data_val));
        break;
      }
      else context_data_position++;
    }
    return context_data.join('');
  },

  decompress: function (compressed) {
    if (compressed == null) return "";
    if (compressed == "") return null;
    return LZString._decompress(compressed.length, 32768, function(index) { return compressed.charCodeAt(index); });
  },

  _decompress: function (length, resetValue, getNextValue) {
    var dictionary = [],
        next,
        enlargeIn = 4,
        dictSize = 4,
        numBits = 3,
        entry = "",
        result = [],
        i,
        w,
        bits, resb, maxpower, power,
        c,
        data = {val:getNextValue(0), position:resetValue, index:1};

    for (i = 0; i < 3; i += 1) {
      dictionary[i] = i;
    }

    bits = 0;
    maxpower = Math.pow(2,2);
    power=1;
    while (power!=maxpower) {
      resb = data.val & data.position;
      data.position >>= 1;
      if (data.position == 0) {
        data.position = resetValue;
        data.val = getNextValue(data.index++);
      }
      bits |= (resb>0 ? 1 : 0) * power;
      power <<= 1;
    }

    switch (next = bits) {
      case 0:
          bits = 0;
          maxpower = Math.pow(2,8);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
        c = f(bits);
        break;
      case 1:
          bits = 0;
          maxpower = Math.pow(2,16);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
        c = f(bits);
        break;
      case 2:
        return "";
    }
    dictionary[3] = c;
    w = c;
    result.push(c);
    while (true) {
      if (data.index > length) {
        return "";
      }

      bits = 0;
      maxpower = Math.pow(2,numBits);
      power=1;
      while (power!=maxpower) {
        resb = data.val & data.position;
        data.position >>= 1;
        if (data.position == 0) {
          data.position = resetValue;
          data.val = getNextValue(data.index++);
        }
        bits |= (resb>0 ? 1 : 0) * power;
        power <<= 1;
      }

      switch (c = bits) {
        case 0:
          bits = 0;
          maxpower = Math.pow(2,8);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }

          dictionary[dictSize++] = f(bits);
          c = dictSize-1;
          enlargeIn--;
          break;
        case 1:
          bits = 0;
          maxpower = Math.pow(2,16);
          power=1;
          while (power!=maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb>0 ? 1 : 0) * power;
            power <<= 1;
          }
          dictionary[dictSize++] = f(bits);
          c = dictSize-1;
          enlargeIn--;
          break;
        case 2:
          return result.join('');
      }

      if (enlargeIn == 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }

      if (dictionary[c]) {
        entry = dictionary[c];
      } else {
        if (c === dictSize) {
          entry = w + w.charAt(0);
        } else {
          return null;
        }
      }
      result.push(entry);

      // Add w+entry[0] to the dictionary.
      dictionary[dictSize++] = w + entry.charAt(0);
      enlargeIn--;

      w = entry;

      if (enlargeIn == 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }

    }
  }
};
  return LZString;
})();

const _zCache = new Map(); // id -> { h, z }: уже сжатые тексты, чтобы не сжимать их при каждом сохранении
function _zKey(c) { return c.id || ('n:' + c.name); }
function _zHash(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return h + ':' + str.length; }
function packCandidate(c) {
  const r = c.resume;
  if (typeof r !== 'string' || r.length < 800) return c;
  const h = _zHash(r);
  let e = _zCache.get(_zKey(c));
  if (!e || e.h !== h) {
    let z = '';
    try { z = LZ.compressToUTF16(r); } catch (err) { z = ''; }
    if (!z || z.length >= r.length) return c; // не выгодно или ошибка — оставляем как есть
    e = { h, z }; _zCache.set(_zKey(c), e);
  }
  return Object.assign({}, c, { resume: '', resumeZ: e.z });
}
function serializeState() {
  return JSON.stringify(Object.assign({}, state, { candidates: state.candidates.map(packCandidate) }));
}
function unpackCandidates(list) {
  (list || []).forEach(c => {
    if (!c || !c.resumeZ) return;
    let t = null;
    try { t = LZ.decompressFromUTF16(c.resumeZ); } catch (err) { t = null; }
    if (t) { c.resume = t; _zCache.set(_zKey(c), { h: _zHash(t), z: c.resumeZ }); delete c.resumeZ; }
    else { c.resume = c.resume || ''; c.resumeBroken = true; } // сжатая копия остаётся нетронутой
  });
}

// ── Память браузера ───────────────────────────────────────────────
// localStorage — примерно 5 МБ на сайт, общие для ассистента и CRM. Когда они
// заполняются, запись молча не проходила (в ассистенте) или падала с ошибкой
// (в CRM — окно карточки не закрывалось по «Сохранить»). Теперь при нехватке
// места сжимаем то, что можно восстановить, и пробуем ещё раз.
const LS_QUOTA_CHARS = 5200000;
let _quotaWarned = false;
function storageUsage() {
  let n = 0;
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || '').length; } } catch (e) {}
  return n;
}
// Выбрасываем готовый HTML анализа: он пересоздаётся из текста анализа
// (rawAnalysis) при открытии карточки. Уровень 1 — только архивные кандидаты,
// уровень 2 — все, кроме открытого сейчас. Текст резюме, сами анализы,
// вопросы, интервью и история не трогаем.
function compactStorage(level) {
  let freed = 0;
  state.candidates.forEach(c => {
    if (c.id === state.currentCandidateId) return;
    if ((level || 1) < 2 && !c.archived) return;
    [['resumeHTML', 'rawAnalysis'], ['questionsHTML', 'rawAnalysisQuestions'], ['interviewHTML', 'rawAnalysisInterview'], ['chatAnswersHTML', 'rawAnalysisChatAnswers']].forEach(([html, raw]) => {
      if (c[html] && c[raw]) { freed += c[html].length; c[html] = ''; }
    });
  });
  return freed;
}
function compactAndPersist(level) {
  const freed = compactStorage(level);
  try { localStorage.setItem('hr_eps_v2', serializeState()); } catch (e) {}
  return freed;
}
function memoryBreakdown() {
  const lenOf = v => (v == null ? 0 : (typeof v === 'string' ? v.length : JSON.stringify(v).length));
  const groups = [
    ['Тексты резюме (хранятся сжатыми)', ['resume']],
    ['Анализы ИИ', ['rawAnalysis', 'rawAnalysisQuestions', 'rawAnalysisInterview', 'rawAnalysisChatAnswers', 'rawCallQuestions']],
    ['Готовая разметка анализов (восстанавливается сама)', ['resumeHTML', 'questionsHTML', 'interviewHTML', 'chatAnswersHTML']],
    ['Расшифровки интервью', ['transcript']],
    ['Ответы кандидатов в чате', ['chatAnswers']],
    ['Журнал истории', ['fbLog']]
  ];
  const sums = {}; let other = 0;
  state.candidates.forEach(c => Object.keys(c).forEach(k => {
    let n = lenOf(c[k]); const g = groups.find(x => x[1].includes(k));
    if (k === 'resume') { const ze = _zCache.get(_zKey(c)); if (ze && c.resume && c.resume.length >= 800) n = ze.z.length; } // реально занимает сжатый текст
    if (g) sums[g[0]] = (sums[g[0]] || 0) + n; else other += n;
  }));
  sums['Прочие данные кандидатов'] = other;
  const keys = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); keys[k] = k.length + (localStorage.getItem(k) || '').length; } } catch (e) {}
  return { sums, keys };
}
function renderMemoryInfo() {
  const el = document.getElementById('mem-info');
  if (!el) return;
  const pct = storagePercent(), used = storageUsage();
  const kb = n => Math.round(n / 1000).toLocaleString('ru-RU') + ' тыс.';
  const { sums, keys } = memoryBreakdown();
  const color = pct >= 90 ? '#c62828' : pct >= 75 ? '#f9a825' : '#2e7d32';
  const keyNames = { hr_eps_v2: 'Ассистент (кандидаты, вакансии, промты)', crm_candidates: 'CRM — кандидаты', crm_history: 'CRM — история событий' };
  const rows = o => Object.entries(o).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<tr><td style="padding:2px 12px 2px 0;">${escHtml(keyNames[k] || k)}</td><td style="text-align:right;">${kb(n)} знаков</td></tr>`).join('');
  el.innerHTML = `<div style="font-size:13px;margin-bottom:6px;"><b>${pct}%</b> заполнено (${kb(used)} из ~${kb(LS_QUOTA_CHARS)} знаков)</div>
<div style="height:10px;background:#e0e0e0;border-radius:6px;overflow:hidden;margin-bottom:10px;"><div style="width:${Math.min(pct, 100)}%;height:100%;background:${color};"></div></div>
<div style="font-size:12px;font-weight:700;margin-bottom:2px;">Что где лежит</div><table style="font-size:12px;border-collapse:collapse;margin-bottom:8px;">${rows(keys)}</table>
<div style="font-size:12px;font-weight:700;margin-bottom:2px;">Внутри ассистента (${state.candidates.length} кандидатов, из них в архиве ${state.candidates.filter(c => c.archived).length})</div><table style="font-size:12px;border-collapse:collapse;">${rows(sums)}</table>`;
}
function memoryCleanup() {
  const before = storageUsage();
  dedupeLogTexts();
  compactStorage(2);
  save(); // перезапись: заодно сжимает тексты резюме
  renderMemoryInfo(); showStorageBanner();
  const freed = Math.max(0, before - storageUsage());
  toast('Освобождено ' + Math.round(freed / 1000).toLocaleString('ru-RU') + ' тыс. знаков, занято ' + storagePercent() + '%');
}
function warnQuota() {
  if (_quotaWarned) return;
  _quotaWarned = true;
  alert('Память браузера заполнена, и новые изменения не помещаются локально. Данные при этом уходят в Google Sheets. Открой Настройки → «Память браузера» — там видно, что занимает место, и есть кнопка очистки.');
}
function save() {
  const write = () => localStorage.setItem('hr_eps_v2', serializeState());
  try { write(); return; } catch (e) {}
  for (const level of [1, 2]) {
    compactStorage(level);
    try { write(); return; } catch (e) {}
  }
  warnQuota();
}
function load() {
  try {
    const s = localStorage.getItem('hr_eps_v2');
    if (s) {
      const p = JSON.parse(s);
      unpackCandidates(p.candidates);
      state = { ...state, ...p };
      // Подмешиваем дефолты для ЛЮБЫХ отсутствующих промтов (а не только если
      // весь объект prompts пуст) — иначе новый промт, добавленный в коде
      // после того, как пользователь уже сохранил state, будет undefined.
      state.prompts = { ...DEFAULT_PROMPTS, ...(state.prompts || {}) };
    }
    const old = localStorage.getItem('hr_eps_v1');
    if (old && !s) {
      const p = JSON.parse(old);
      if (p.vacancy && p.vacancy.title) {
        const vid = 'v_' + Date.now();
        state.vacancies.push({ id: vid, ...p.vacancy });
        state.currentVacancyId = vid;
        state.apiKey = p.apiKey || '';
        state.candidates = (p.candidates || []).map(c => ({ ...c, vacancyId: vid }));
        save();
      }
    }
  } catch(e) {}
  // Одноразовая миграция: раньше «О компании» и «Сайт» хранились в каждой
  // вакансии по отдельности. Теперь компания — отдельная сущность, а вакансии
  // ссылаются на неё через companyId и наследуют описание/сайт.
  if (!Array.isArray(state.companies)) state.companies = [];
  // Мигрируем, если компаний ещё нет, но у вакансий есть старое поле company
  // или ещё не проставлен companyId (данные, сохранённые до этой фичи).
  const needsMigration = state.companies.length === 0 &&
    (state.vacancies || []).some(v => (v.company && v.company.trim()) || v.companyId === undefined);
  if (needsMigration) { migrateCompaniesFromVacancies(); save(); }
  applyLoaded();
}

// Первая строка текста (для названия компании), остальное — в описание.
function firstLine(s) {
  const line = String(s || '').split('\n').map(x => x.trim()).find(x => x);
  return (line || '').slice(0, 80);
}

// Собираем компании из старых полей vacancy.company; одинаковый текст → одна
// компания. companyId проставляем, а сами поля company/site очищаем — теперь
// они работают как необязательное ПЕРЕОПРЕДЕЛЕНИЕ для конкретной вакансии.
function migrateCompaniesFromVacancies() {
  const byText = {};
  (state.vacancies || []).forEach(v => {
    const text = (v.company || '').trim();
    if (text) {
      if (!byText[text]) {
        const id = 'co_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        state.companies.push({ id, name: firstLine(text), desc: text, site: (v.site || '').trim() });
        byText[text] = id;
      }
      v.companyId = byText[text];
      v.company = '';
      v.site = '';
    } else {
      v.companyId = v.companyId || '';
    }
  });
}

function getCompany(id) { return state.companies.find(c => c.id === id) || null; }

// Действующее описание/сайт вакансии: переопределение на вакансии имеет
// приоритет, иначе берётся из привязанной компании.
function effectiveCompanyDesc(v) {
  if (!v) return '';
  if (v.company && v.company.trim()) return v.company;
  const co = getCompany(v.companyId);
  return co ? (co.desc || '') : '';
}
function effectiveCompanyName(v) {
  const co = getCompany(v && v.companyId);
  return co ? (co.name || '') : '';
}
function effectiveSite(v) {
  if (!v) return '';
  if (v.site && v.site.trim()) return v.site;
  const co = getCompany(v.companyId);
  return co ? (co.site || '') : '';
}

function applyLoaded() {
  if (state.apiKey) document.getElementById('api-key').value = state.apiKey;
  ensureModelOption('model-select', state.model);
  ensureModelOption('review-model-select', state.reviewModel);
  if (state.model) document.getElementById('model-select').value = state.model;
  document.getElementById('review-model-select').value = state.reviewModel || '';
  if (state.crmUrl) document.getElementById('crm-url').value = state.crmUrl;
  if (state.calibrationNotes) document.getElementById('calibration-notes').value = state.calibrationNotes;
  document.getElementById('prompt-resume').value = state.prompts.resume;
  document.getElementById('prompt-questions').value = state.prompts.questions;
  document.getElementById('prompt-chatAnswers').value = state.prompts.chatAnswers;
  document.getElementById('prompt-interview').value = state.prompts.interview;
  renderVacancySelect();
  renderCandidates();
  if (state.vacancies.length === 0) { showPanel('vacancy'); document.getElementById('main-title').textContent = 'Создай первую вакансию'; }
}

// ── Toast ─────────────────────────────────────────────────────────
function toast(msg) {
  const el = document.getElementById('toast');
  el.innerHTML = `<i class="ti ti-check"></i> ${msg}`;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

// ── PDF ───────────────────────────────────────────────────────────
function loadPDFJS() {
  return new Promise((resolve, reject) => {
    if (typeof pdfjsLib !== 'undefined') { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js';
    s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js'; resolve(); };
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function setPdfArea(status, text, sub) {
  const area = document.getElementById('pdf-area');
  area.className = 'pdf-upload-area' + (status ? ' ' + status : '');
  area.innerHTML = `<input type="file" id="pdf-input" accept=".pdf" style="display:none" onchange="HR.onFileSelected(event)">
<span class="pdf-icon">${status === 'loaded' ? '✅' : status === 'error' ? '⚠️' : '📄'}</span>
<p><strong>${text}</strong></p>
<p style="font-size:11px;color:var(--text3);margin-top:5px;">${sub}</p>`;
}

function extractNameFromText(text) {
  const first500 = text.substring(0, 600);
  const match = first500.match(/([А-ЯЁ][а-яё]+)\s+([А-ЯЁ][а-яё]+)\s+([А-ЯЁ][а-яё]+)/);
  return match ? match[0] : '';
}

function extractPhoneFromText(text) {
  const m = text.match(/(?:\+7|8)[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{2})[\s\-\(\)]*(\d{2})/);
  if (m) return '+7' + m[1] + m[2] + m[3] + m[4];
  return '';
}

async function parsePDF(file) {
  setPdfArea('', '⏳ Читаю PDF...', 'Подожди секунду');
  try {
    await loadPDFJS();
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const pg = await pdf.getPage(i);
      const tc = await pg.getTextContent();
      text += tc.items.map(x => x.str).join(' ') + '\n';
    }
    const name = extractNameFromText(text);
    const phone = extractPhoneFromText(text);
    if (name) document.getElementById('c-name').value = name;
    document.getElementById('c-resume').value = text.trim();
    let subText = '';
    if (name && phone) subText = `${name} · ${phone}`;
    else if (name) subText = `Имя: ${name} · Телефон не найден`;
    else subText = 'Имя и телефон не найдены — заполни вручную';
    setPdfArea('loaded', file.name, subText);
  } catch(e) {
    setPdfArea('error', 'Ошибка чтения PDF', 'Вставь текст резюме вручную');
  }
}

function onFileSelected(e) { const f = e.target.files[0]; if (f) parsePDF(f); }
function onDragOver(e) { e.preventDefault(); document.getElementById('pdf-area').classList.add('dragging'); }
function onDragLeave(e) { document.getElementById('pdf-area').classList.remove('dragging'); }
function onDrop(e) { e.preventDefault(); document.getElementById('pdf-area').classList.remove('dragging'); const f = e.dataTransfer.files[0]; if (f && f.type === 'application/pdf') parsePDF(f); }

// ── Vacancies ─────────────────────────────────────────────────────
function renderVacancySelect() {
  const sel = document.getElementById('vacancy-select');
  sel.innerHTML = '<option value="">— Выбери вакансию —</option>';
  state.vacancies.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.id; opt.textContent = v.title;
    if (v.id === state.currentVacancyId) opt.selected = true;
    sel.appendChild(opt);
  });
}

function currentVacancy() { return state.vacancies.find(v => v.id === state.currentVacancyId); }

// ── История повторных откликов ──────────────────────────────────
// Ищем этого кандидата (по имени) среди ВСЕХ карточек, включая архивные
// и с других вакансий — чтобы предупредить, если он уже рассматривался раньше.
// Достаём осмысленную причину, а не обрезаем текст как попало (по числу
// символов) — иначе обрыв часто попадает прямо перед словом "Причина:".
// Приоритет: секция "ИТОГ" (финальный вывод после ответов в чате) →
// строка "Причина:" целиком → в крайнем случае — начало текста.
function extractReasonSummary(text) {
  if (!text) return '';
  let m = text.match(/ИТОГ\s*[\r\n]+([\s\S]*?)(?:\n---|\n\n[А-ЯЁA-Z]{4,}|$)/i);
  if (m && m[1].trim()) return m[1].trim().slice(0, 500);
  m = text.match(/Причина:\s*([\s\S]*?)(?:\n---|\n\n|$)/i);
  if (m && m[1].trim()) return 'Причина: ' + m[1].trim().slice(0, 500);
  const cut = text.slice(0, 400);
  return cut + (text.length > 400 ? '…' : '');
}

// ── Резюме без ФИО и контактов (холодный поиск на HH) ─────────────
// На HH в чужих резюме ФИО и контакты скрыты до покупки доступа. Такое резюме
// заводим под служебным именем «Без ФИО · HH …», анализируем только опыт, а
// настоящие данные вписываем в карточку после покупки контактов.
// «Анонимность» определяем по имени, а не по отдельному флагу, — так она не
// теряется при загрузке данных из Google Sheets.
const ANON_PREFIX = 'Без ФИО';
function isAnonName(n) { return String(n || '').startsWith(ANON_PREFIX); }
function anonymousName(resumeId, url, label) {
  let id = resumeId || '';
  if (!id && url) { const m = String(url).match(/resume\/([0-9a-f]{8,})/i); if (m) id = m[1]; }
  const tail = id ? String(id).slice(0, 8) : Date.now().toString(36).slice(-5);
  // label — «Прораб, 35 лет, Стерлитамак»: по нему резюме без ФИО можно
  // отличить друг от друга в списке; хвост с номером делает имя уникальным.
  const lab = String(label || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  return ANON_PREFIX + ' · ' + (lab ? lab + ' · ' : 'HH ') + tail;
}

// ── Обратная связь на анализ и журнал истории ─────────────────────
// Журнал (c.fbLog — JSON-строка) хранит: анализ ИИ, комментарии рекрутера, пересмотры,
// ответы кандидата. Он же переносится в «История кандидата» в CRM.
function verdictFromText(text) {
  const t = String(text || '');
  let best = '', pos = Infinity;
  [['green', '🟢'], ['yellow', '🟡'], ['red', '🔴']].forEach(([v, e]) => {
    const i = t.indexOf(e); if (i !== -1 && i < pos) { pos = i; best = v; }
  });
  return best; // берём самый ранний значок — это строка РЕШЕНИЕ
}
function scoreFromText(text) {
  const m = String(text || '').match(/Оценка:\s*(\d+(?:[.,]\d+)?)\s*\/\s*10/);
  return m ? m[1].replace(',', '.') : '';
}
function analysisSummary(text) {
  const t = String(text || '');
  const head = (t.match(/[🟢🟡🔴][^\n]*/) || [''])[0].trim();
  const sc = scoreFromText(t);
  const r = ((t.match(/Причина:\s*([^\n]*)/) || [])[1] || '').trim();
  return [head, sc ? 'Оценка ' + sc + '/10' : '', r ? 'Причина: ' + r : ''].filter(Boolean).join(' · ');
}
function changedSummary(text) {
  const m = String(text || '').match(/ЧТО ИЗМЕНИЛОСЬ[^\n]*\n([\s\S]*?)(?:\n\s*---|\n\s*СООТВЕТСТВИЕ|$)/i);
  return m ? m[1].trim().replace(/\s*\n\s*/g, ' ') : '';
}
function getLog(c) { try { return JSON.parse(c.fbLog || '[]'); } catch (e) { return []; } }
function logEvent(c, event, desc, who, text) {
  const log = getLog(c);
  log.push({ ts: Date.now(), event, desc: String(desc || '').slice(0, 800), who: who || '', text: text ? String(text) : undefined });
  // В ячейку Google Sheets помещается ~50 000 знаков: сначала выбрасываем полные
  // тексты у старых записей, потом сами старые записи.
  while (log.length && JSON.stringify(log).length > 30000) {
    const old = log.find(e => e.text);
    if (old) delete old.text; else log.shift();
  }
  c.fbLog = JSON.stringify(log);
}
// Анализы, сделанные до появления журнала, тоже сохраняем как первую запись
// Полный текст анализа в журнале хранится ТОЛЬКО у старых (замещённых) версий:
// текущий лежит в rawAnalysis, дублировать его — лишняя трата памяти браузера.
// Поэтому перед заменой анализа прикрепляем его текст к своей записи в журнале.
function ensureBaselineLogged(c) {
  if (!c.rawAnalysis) return;
  const log = getLog(c);
  const sum = analysisSummary(c.rawAnalysis);
  const e = sum ? [...log].reverse().find(x => /^(Анализ резюме|Пересмотр анализа)/.test(x.event) && (x.desc || '').startsWith(sum)) : null;
  if (e) { if (!e.text) e.text = c.rawAnalysis; }
  else log.push({ ts: c.updatedAt || Date.now(), event: 'Анализ резюме (ИИ)', desc: sum, who: 'ИИ', text: c.rawAnalysis });
  log.sort((a, b) => a.ts - b.ts);
  c.fbLog = JSON.stringify(log);
}
// Убираем из журналов ненужные копии текстов (остались от прежней версии)
function dedupeLogTexts() {
  let changed = false;
  state.candidates.forEach(c => {
    if (!c.fbLog) return;
    const log = getLog(c); let ch = false;
    log.forEach(e => { if (e.text && (e.text === c.rawAnalysis || e.text === c.rawAnalysisChatAnswers)) { delete e.text; ch = true; } });
    if (ch) { c.fbLog = JSON.stringify(log); changed = true; }
  });
  return changed;
}
function recruiterComments(c) { return getLog(c).filter(e => e.event === 'Комментарий рекрутера').map(e => e.desc); }
// Журнал → история кандидата в CRM (если карточка там уже есть; иначе CRM заберёт его при создании карточки)
function syncLogToCrm(c) {
  save();
  try { if (typeof CRM !== 'undefined' && CRM.syncHrLog) CRM.syncHrLog(c.id); } catch (e) {}
}
function logAnalysisEvent(c, text, event) {
  if (!c) return;
  logEvent(c, event || 'Анализ резюме (ИИ)', analysisSummary(text), 'ИИ');
  syncLogToCrm(c);
}

function renderFeedbackBlock(c) {
  const box = document.getElementById('feedback-block');
  if (!box) return;
  if (!c || !c.rawAnalysis) { box.style.display = 'none'; box.innerHTML = ''; return; }
  const log = getLog(c).slice().reverse();
  const items = log.map(e => {
    const d = new Date(e.ts);
    const when = d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const full = e.text ? `<details style="margin-top:4px;"><summary style="cursor:pointer;font-size:11px;color:var(--text3);">Показать полный текст</summary><div style="white-space:pre-wrap;font-size:12px;margin-top:4px;">${escHtml(stripMd(e.text))}</div></details>` : '';
    return `<div style="padding:6px 0;border-bottom:1px solid var(--border-light);font-size:12px;"><b>${when} · ${escHtml(e.event)}</b><div style="color:var(--text2);margin-top:2px;white-space:pre-wrap;">${escHtml(e.desc)}</div>${full}</div>`;
  }).join('');
  box.style.display = 'block';
  box.innerHTML = `<div style="border:1px solid var(--border-med);border-radius:8px;padding:12px;background:#fff;">
  <div style="font-weight:700;font-size:13px;margin-bottom:6px;">💬 Ваш комментарий / сомнение</div>
  <textarea id="fb-text" rows="3" placeholder="Например: «сомневаюсь, давай проверим вопросами» · «этот критерий не обязателен, не снижай за него оценку» · «мне важен опыт X»" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid var(--border-med);border-radius:6px;font-size:13px;font-family:inherit;"></textarea>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center;">
    <button class="btn btn-primary" onclick="HR.submitFeedback()"><i class="ti ti-refresh"></i> Пересмотреть</button>
    <button class="btn" onclick="HR.switchTab('chatanswers')"><i class="ti ti-message"></i> Ввести ответы кандидата</button>
  </div>
  <p class="field-hint" style="margin-top:6px;">ИИ учтёт комментарий как новую вводную от рекрутера и сам решит, менять ли вердикт. Вопросы для чата HH и для звонка он выдаст в любом случае. Модель для пересмотра: <b>${escHtml(state.reviewModel || state.model || 'claude-sonnet-4-6')}</b> (меняется в Настройках).</p>
  <div id="feedback-status"></div>
  ${items ? `<details style="margin-top:10px;"><summary style="cursor:pointer;font-size:12px;font-weight:700;">История по кандидату (${log.length})</summary>${items}</details>` : ''}
</div>`;
}

function submitFeedback() {
  const c = currentCandidate();
  if (!c || !c.rawAnalysis) return;
  const comment = ((document.getElementById('fb-text') || {}).value || '').trim();
  if (!comment) { toast('Напиши комментарий или сомнение'); return; }
  if (c.vacancyId && state.currentVacancyId !== c.vacancyId) {
    state.currentVacancyId = c.vacancyId;
    const sel = document.getElementById('vacancy-select'); if (sel) sel.value = c.vacancyId;
    save();
  }
  const prev = recruiterComments(c).slice(-3);
  const anon = isAnonName(c.name);
  const user = (anon
      ? 'РЕЗЮМЕ КАНДИДАТА (ФИО и контакты скрыты — оценивай только опыт; отсутствие ФИО и контактов не минус):'
      : 'РЕЗЮМЕ КАНДИДАТА: ' + c.name + ':') + '\n' + c.resume +
    '\n\nТВОЙ ПРЕДЫДУЩИЙ АНАЛИЗ:\n' + c.rawAnalysis +
    (c.chatAnswers ? '\n\nОТВЕТЫ КАНДИДАТА В ЧАТЕ HH:\n' + c.chatAnswers : '') +
    (prev.length ? '\n\nПРЕДЫДУЩИЕ КОММЕНТАРИИ РЕКРУТЕРА:\n- ' + prev.join('\n- ') : '') +
    '\n\nНОВЫЙ КОММЕНТАРИЙ РЕКРУТЕРА:\n' + comment;
  const el = document.getElementById('feedback-status');
  callAPI({
    system: buildPrompt('feedback'),
    user,
    loadingEl: el,
    model: state.reviewModel || undefined,
    maxTokens: 2200,
    timeoutMs: 120000,
    onSuccess: (text) => {
      ensureBaselineLogged(c); // прежняя версия анализа сохраняется в историю до замены
      const changed = changedSummary(text);
      logEvent(c, 'Комментарий рекрутера', comment, 'Я');
      logEvent(c, 'Пересмотр анализа (ИИ)', analysisSummary(text) + (changed ? ' · Что изменилось: ' + changed : ''), 'ИИ');
      c.rawAnalysis = text;
      c.verdict = verdictFromText(text) || c.verdict;
      c.updatedAt = Date.now();
      c.resumeHTML = resultBox('Анализ резюме (пересмотр) · ' + c.name, text) + (anon ? '' : crmExportBox(c.id));
      save(); renderCandidates(); syncToSheets(); syncLogToCrm(c);
      if (state.currentCandidateId === c.id) {
        document.getElementById('resume-content').innerHTML = c.resumeHTML;
        renderFeedbackBlock(c);
        try { document.getElementById('resume-content').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      }
      toast('Анализ пересмотрен');
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

// Текст запроса к ИИ с резюме. Для резюме без ФИО (холодный поиск) — с пометкой,
// что отсутствие ФИО/контактов не минус. Общий для всех мест, где идёт анализ.
function resumeUserText(name, resume) {
  return isAnonName(name)
    ? `РЕЗЮМЕ КАНДИДАТА (ФИО и контакты скрыты — холодный поиск на HH, доступ к ним ещё не куплен). Оцени ТОЛЬКО опыт и соответствие вакансии. Отсутствие ФИО, телефона и e-mail не считай минусом и не включай ни в риски, ни в вопросы.\n\n${resume}`
    : `РЕЗЮМЕ КАНДИДАТА: ${name}\n\n${resume}`;
}

// Автоанализ резюме, пришедшего из расширения (галочка «Сразу анализировать»).
// Анализ идёт под вакансию САМОГО кандидата, а не под ту, что выбрана в списке
// сейчас. Если ИИ занят предыдущим резюме — ждёт своей очереди.
// Какие резюме сейчас анализируются (или ждут очереди) — по ним в карточке и в списке
// показывается «⏳ анализируется», чтобы можно было спокойно уйти на другую страницу.
const _analyzing = new Set();
function finishAnalyzing(id) {
  _analyzing.delete(id);
  // Если эта карточка всё ещё открыта — показываем результат. Если пользователь
  // ушёл на другую страницу или кандидата — ничего не трогаем, результат ждёт в списке.
  const pc = document.getElementById('panel-candidate');
  if (state.currentCandidateId === id && pc && pc.classList.contains('active')) openCandidate(id);
  const pl = document.getElementById('panel-leads');
  if (pl && pl.classList.contains('active')) renderLeads();
}
function analysisPlaceholder(c) {
  if (_analyzing.has(c.id)) {
    return `<div class="info-box info-blue" style="margin-bottom:12px;"><i class="ti ti-loader"></i><span>⏳ ИИ анализирует это резюме (обычно 15–30 секунд, при очереди дольше). Можно переключаться на другие страницы и вкладки — результат появится здесь и в списке «К покупке контактов».</span></div>`;
  }
  return `
<div class="empty" style="margin-bottom:16px;"><i class="ti ti-file-text"></i><p>Анализ резюме ещё не проводился</p></div>
${c.autoError ? `<div class="info-box info-amber" style="margin-bottom:12px;"><i class="ti ti-alert-triangle"></i><span>${escHtml(c.autoError)}</span></div>` : ''}
<button class="btn btn-primary btn-full" style="margin-bottom:14px;" onclick="HR.reAnalyzeCandidate()">
<i class="ti ti-sparkles"></i> Проанализировать резюме
</button>
${isAnonName(c.name) ? '' : crmExportBox(c.id)}`;
}

function autoAnalyzeCandidate(id, attempt) {
  attempt = attempt || 0;
  const c = state.candidates.find(x => x.id === id);
  if (!c || c.rawAnalysis || !c.resume) { _analyzing.delete(id); return; }
  if (!state.apiKey) { c.autoError = 'Не указан API ключ в Настройках'; save(); toast('Автоанализ: сначала укажи API ключ в «Настройках»'); finishAnalyzing(id); return; }
  if (attempt === 0) c.autoError = '';
  _analyzing.add(id);
  if (_apiBusy) {
    if (attempt < 150) setTimeout(() => autoAnalyzeCandidate(id, attempt + 1), 2000);
    else { _analyzing.delete(id); }
    return;
  }
  const prevVac = state.currentVacancyId;
  if (c.vacancyId) state.currentVacancyId = c.vacancyId;
  try {
    callAPI({
      system: buildPrompt('resume'),
      user: resumeUserText(c.name, c.resume),
      loadingEl: document.createElement('div'),
      onSuccess: (text) => {
        const cc = state.candidates.find(x => x.id === id);
        if (!cc) { _analyzing.delete(id); return; }
        let verdict = '';
        if (/🟢/.test(text)) verdict = 'green';
        else if (/🟡/.test(text)) verdict = 'yellow';
        else if (/🔴/.test(text)) verdict = 'red';
        cc.resumeHTML = resultBox('Анализ резюме · ' + cc.name, text) + (isAnonName(cc.name) ? '' : crmExportBox(cc.id));
        cc.rawAnalysis = text; cc.verdict = verdict; cc.updatedAt = Date.now(); cc.autoError = '';
        logAnalysisEvent(cc, text);
        save(); renderCandidates(); syncToSheets();
        toast('Готов анализ: ' + cc.name + (verdict === 'green' ? ' 🟢' : verdict === 'yellow' ? ' 🟡' : verdict === 'red' ? ' 🔴' : ''));
        finishAnalyzing(id);
      },
      onError: (msg) => {
        const cc = state.candidates.find(x => x.id === id);
        if (cc) { cc.autoError = msg || 'Ошибка анализа'; save(); }
        toast('Автоанализ не удался: ' + msg);
        finishAnalyzing(id);
      }
    });
  } finally {
    state.currentVacancyId = prevVac; // системный промт уже собран с нужной вакансией
  }
}

// ── Пересмотр архива ─────────────────────────────────────────────
// Когда требования к вакансии изменились, ассистент заново оценивает отказанных (архивных)
// кандидатов по новым требованиям — по очереди, в фоне — и собирает список тех, кого
// стоит рассмотреть снова. Результат хранится в карточке кандидата; полный текст — только
// у 🟢 и 🟡 (у 🔴 короткая сводка), чтобы не расходовать память браузера.
const RR_DEFAULT_NOTE = `1. Опыт в электромонтаже и вообще в электрике БОЛЬШЕ НЕ ТРЕБУЕТСЯ — его отсутствие не повод для отказа.
2. Нужен сильный инженер ПТО с большим практическим опытом в строительстве любого типа, КРОМЕ дорожного (опыт только в дорогах и автомагистралях не подходит).
3. Кандидат должен уметь конкретно рассказать: какой объект строил, что делал лично, к какому результату это привело (сдача объекта, защита объёмов, закрытие замечаний). Опыт руководства и самостоятельной сдачи документации — большой плюс.
4. Знает строительные нормы и умеет применять их на практике: исполнительная документация по действующим правилам (акты скрытых работ, исполнительные схемы, журналы работ), входной контроль материалов, ведомости объёмов, КС-2 и КС-3, ППР и технологические карты, работа со строительным контролем и заказчиком, сдача объекта.
5. ЖЁСТКИЕ условия остаются: город Казань; командировки около 50% рабочего времени (кто пишет, что командировки или разъездную работу не рассматривает, не подходит). Если кандидат живёт не в Казани, но в резюме указана готовность к переезду — не отказывай, задай вопрос в чат.
6. Зарплатные ожидания выше наших НЕ повод для отказа.
7. Если прежний отказ не связан с требованиями (кандидат сам отказался, нашёл работу, не вышел на связь или на работу) — причина остаётся: оставь 🔴 и напиши об этом.`;
const _rr = { running: false, stop: false, queue: [], done: 0, total: 0, sinceSync: 0, note: '', msg: '' };

function rrVacancyCandidates() {
  return state.candidates.filter(c => c.archived && (!state.currentVacancyId || c.vacancyId === state.currentVacancyId));
}
function rrTargets() { return rrVacancyCandidates().filter(c => c.resume && !c.rrAt); }
// Актуальные требования вакансии: подставляем готовый текст (без электрики) — его можно править
const ACTUAL_REQ_DEFAULT = RR_DEFAULT_NOTE.split('\n').filter(l => !/^7\./.test(l)).join('\n');
function fillActualReqDefault() {
  const el = document.getElementById('v-actualreq');
  if (!el) return;
  if (el.value.trim() && !confirm('Заменить текущий текст в поле «Актуальные требования» готовым?')) return;
  el.value = ACTUAL_REQ_DEFAULT;
  toast('Текст подставлен. Проверь его и нажми «Сохранить вакансию».');
}
function saveRereviewNote() {
  const el = document.getElementById('rr-note');
  if (el) { state.rereviewNote = el.value; save(); }
}
function rrPrevReason(c) {
  const crm = findCrmRecordByHrId(c.id);
  const parts = [];
  if (c.crmRefuseReason) parts.push(c.crmRefuseReason);
  if (crm) { if (crm.refuseReason) parts.push(crm.refuseReason); if (crm.comment) parts.push(crm.comment); }
  return { text: [...new Set(parts.map(x => String(x).trim()).filter(Boolean))].join(' | '), crmStatus: crm ? (crm.status || '') : '' };
}
function rrUserText(c, note) {
  const prev = rrPrevReason(c);
  const comments = recruiterComments(c).slice(-3);
  return 'ИЗМЕНЕНИЕ ТРЕБОВАНИЙ (приоритетнее старого текста вакансии):\n' + note +
    '\n\n' + (isAnonName(c.name) ? 'РЕЗЮМЕ КАНДИДАТА (ФИО и контакты скрыты — оценивай только опыт):' : 'РЕЗЮМЕ КАНДИДАТА: ' + c.name + ':') + '\n' + String(c.resume).slice(0, 9000) +
    '\n\nПРЕЖНИЙ АНАЛИЗ (по СТАРЫМ требованиям):\n' + String(c.rawAnalysis || '(анализа нет)').slice(0, 3500) +
    '\n\nПРЕЖНЯЯ ПРИЧИНА ОТКАЗА:\n' + (prev.text || '(не указана)') + (prev.crmStatus ? '\nСтатус в CRM: ' + prev.crmStatus : '') +
    (c.chatAnswers ? '\n\nОТВЕТЫ КАНДИДАТА В ЧАТЕ HH:\n' + String(c.chatAnswers).slice(0, 2500) : '') +
    (comments.length ? '\n\nКОММЕНТАРИИ РЕКРУТЕРА:\n- ' + comments.join('\n- ') : '');
}
function startRereview(limit) {
  if (_rr.running) return;
  if (!state.currentVacancyId) { alert('Сначала выбери вакансию в списке слева'); return; }
  if (!state.apiKey) { alert('Сначала укажи API ключ в «Настройках»'); return; }
  const el = document.getElementById('rr-note');
  const note = ((el && el.value) || '').trim() || RR_DEFAULT_NOTE;
  state.rereviewNote = note; save();
  const q = rrTargets().slice(0, limit || 100000).map(c => c.id);
  if (!q.length) { toast('Нет архивных кандидатов для пересмотра'); return; }
  Object.assign(_rr, { running: true, stop: false, queue: q, done: 0, total: q.length, sinceSync: 0, note, msg: '' });
  renderRereview();
  rrNext();
}
function stopRereview() { _rr.stop = true; renderRereview(); }
function rrFinish(msg) {
  _rr.running = false; _rr.msg = msg || '';
  syncToSheets(); renderRereview(); renderCandidates();
  toast(msg || 'Пересмотр архива завершён');
}
function rrNext() {
  if (!_rr.running) return;
  if (_rr.stop || !_rr.queue.length) { rrFinish(_rr.stop ? 'Пересмотр остановлен' : 'Пересмотр архива завершён'); return; }
  if (_apiBusy) { setTimeout(rrNext, 1500); return; }
  const id = _rr.queue.shift();
  const c = state.candidates.find(x => x.id === id);
  if (!c || !c.archived || c.rrAt) { rrNext(); return; }
  const prevVac = state.currentVacancyId;
  if (c.vacancyId) state.currentVacancyId = c.vacancyId;
  try {
    callAPI({
      system: buildPrompt('rereview'),
      user: rrUserText(c, _rr.note),
      loadingEl: document.createElement('div'),
      model: state.reviewModel || undefined,
      maxTokens: 1800,
      timeoutMs: 120000,
      onSuccess: (text) => {
        const verdict = verdictFromText(text);
        if (!verdict) { c.rrError = 'ИИ не вернул вердикт'; }
        else {
          const m = text.match(/ПЕРЕСМОТР ПРИЧИНЫ ОТКАЗА[^\n]*\n([\s\S]*?)(?:\n\s*---|\n\s*СООТВЕТСТВИЕ|$)/i);
          c.rrAt = Date.now(); c.rrVerdict = verdict; c.rrScore = scoreFromText(text);
          c.rrReason = (((text.match(/Причина:\s*([^\n]*)/) || [])[1]) || '').trim().slice(0, 300);
          c.rrChanged = m ? m[1].trim().replace(/\s*\n\s*/g, ' ').slice(0, 500) : '';
          c.rrText = verdict === 'red' ? '' : text;   // полный текст храним только у тех, кого можно вернуть
          c.rrError = '';
        }
        _rr.done++; _rr.sinceSync++;
        save();
        if (_rr.sinceSync >= 10) { _rr.sinceSync = 0; syncToSheets(); }
        const pr = document.getElementById('panel-rereview');
        if (pr && pr.classList.contains('active')) renderRereview();
        setTimeout(rrNext, 300);
      },
      onError: (msg) => {
        // нехватка денег/лимита или неверный ключ — дальше идти бессмысленно, останавливаем очередь
        if (/не хватает средств|Insufficient|quota|API ключ|ключ|401|403/i.test(String(msg))) { rrFinish('Пересмотр остановлен: ' + String(msg).slice(0, 220)); return; }
        c.rrError = String(msg).slice(0, 200); _rr.done++;
        save(); setTimeout(rrNext, 800);
      }
    });
  } finally { state.currentVacancyId = prevVac; }
}
function rrReset() {
  const list = rrVacancyCandidates().filter(c => c.rrAt || c.rrError);
  if (!list.length) { toast('Результатов нет'); return; }
  if (!confirm('Сбросить результаты пересмотра у ' + list.length + ' кандидатов, чтобы пересмотреть заново? Сами кандидаты и архив не меняются.')) return;
  list.forEach(c => { ['rrAt', 'rrVerdict', 'rrScore', 'rrReason', 'rrChanged', 'rrText', 'rrError', 'rrDismissed'].forEach(k => { delete c[k]; }); });
  save(); renderRereview();
}
function rrDismiss(id) {
  const c = state.candidates.find(x => x.id === id); if (!c) return;
  c.rrDismissed = true; c.rrText = ''; save(); renderRereview();
}
function rrRestore(id) {
  const c = state.candidates.find(x => x.id === id);
  if (!c || !c.rrText) return;
  ensureBaselineLogged(c); // прежний анализ сохраняется в истории
  const text = c.rrText;
  logEvent(c, 'Пересмотр архива (ИИ)', analysisSummary(text) + (c.rrChanged ? ' · ' + c.rrChanged : ''), 'ИИ');
  c.rawAnalysis = text; c.verdict = verdictFromText(text) || c.rrVerdict;
  c.resumeHTML = resultBox('Анализ резюме (пересмотр архива) · ' + c.name, text) + (isAnonName(c.name) ? '' : crmExportBox(c.id));
  c.archived = false; c.rejected = false; delete c.archivedAt; c.updatedAt = Date.now();
  ['rrAt', 'rrVerdict', 'rrScore', 'rrReason', 'rrChanged', 'rrText', 'rrError', 'rrDismissed'].forEach(k => { delete c[k]; });
  save(); renderCandidates(); syncToSheets(); syncLogToCrm(c); renderRereview();
  toast('Вернула из архива: ' + c.name.replace(/^Без ФИО · /, ''));
}
function renderRereview() {
  const noteEl = document.getElementById('rr-note');
  if (!noteEl) return;
  if (!noteEl.dataset.init) { noteEl.value = state.rereviewNote || RR_DEFAULT_NOTE; noteEl.dataset.init = '1'; }
  const v = currentVacancy();
  const all = rrVacancyCandidates();
  const todo = rrTargets();
  const reviewed = all.filter(c => c.rrAt && !c.rrDismissed);
  const noText = all.filter(c => !c.resume).length;
  document.getElementById('rr-vacancy').innerHTML = v
    ? 'Вакансия: <b>' + escHtml(v.title) + '</b> · в архиве: <b>' + all.length + '</b> · ещё не пересмотрено: <b>' + todo.length + '</b>' + (noText ? ' · без текста резюме (пропускаются): ' + noText : '')
    : '<b>Вакансия не выбрана.</b> Выбери её в списке слева.';
  document.getElementById('rr-model').innerHTML = 'Модель: <b>' + escHtml(state.reviewModel || state.model || 'claude-sonnet-4-6') + '</b> (меняется в Настройках → «Модель для пересмотра»). Примерно 2–4 цента и 20–40 секунд на резюме.';
  const dis = _rr.running ? ' disabled' : '';
  document.getElementById('rr-buttons').innerHTML =
    `<button class="btn btn-primary"${dis} onclick="HR.startRereview(10)"><i class="ti ti-player-play"></i> Пробный прогон — 10 резюме</button>
     <button class="btn btn-primary"${dis} onclick="HR.startRereview()"><i class="ti ti-playlist"></i> Пересмотреть всех (${todo.length})</button>
     ${_rr.running ? '<button class="btn" onclick="HR.stopRereview()"><i class="ti ti-player-stop"></i> Остановить</button>' : ''}
     <button class="btn"${dis} onclick="HR.rrReset()"><i class="ti ti-refresh"></i> Сбросить результаты</button>`;
  const pct = _rr.total ? Math.round(_rr.done / _rr.total * 100) : 0;
  document.getElementById('rr-progress').innerHTML = _rr.running
    ? `<div style="font-size:13px;margin:10px 0 4px;">⏳ Идёт пересмотр: <b>${_rr.done}</b> из <b>${_rr.total}</b>. Можно переключаться на другие страницы и вкладки, но не закрывайте эту вкладку.</div><div style="height:8px;background:#e0e0e0;border-radius:6px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:#2e7d32;"></div></div>`
    : (_rr.msg ? `<div class="info-box info-amber" style="margin-top:10px;"><i class="ti ti-info-circle"></i><span>${escHtml(_rr.msg)}</span></div>` : '');
  const rank = c => c.rrVerdict === 'green' ? 0 : c.rrVerdict === 'yellow' ? 1 : 2;
  const good = reviewed.filter(c => c.rrVerdict !== 'red').sort((a, b) => rank(a) - rank(b) || (parseFloat(b.rrScore) || 0) - (parseFloat(a.rrScore) || 0));
  const bad = reviewed.filter(c => c.rrVerdict === 'red');
  const errs = all.filter(c => c.rrError && !c.rrAt);
  const label = c => escHtml(c.name.replace(/^Без ФИО · /, ''));
  const rows = good.map(c => {
    const link = /^https?:\/\//i.test(c.hhUrl || '') ? `<a class="btn" href="${escAttr(c.hhUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><i class="ti ti-external-link"></i> Резюме на HH</a>` : '';
    const prev = rrPrevReason(c).text;
    return `<div style="border:1px solid var(--border-med);border-radius:8px;padding:10px 12px;margin-bottom:8px;background:#fff;">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;"><strong style="font-size:13px;">${label(c)}</strong><span style="font-size:12px;font-weight:600;">${c.rrVerdict === 'green' ? '🟢 Приоритет' : '🟡 Рассмотреть, уточнить'}${c.rrScore ? ' · ' + escHtml(c.rrScore) + '/10' : ''}</span></div>
      ${prev ? `<div style="font-size:12px;color:var(--text3);margin-top:4px;">Раньше отказали: ${escHtml(prev.slice(0, 200))}</div>` : ''}
      ${c.rrReason ? `<div style="font-size:12px;margin-top:4px;">${escHtml(c.rrReason)}</div>` : ''}
      ${c.rrChanged ? `<div style="font-size:12px;color:var(--text2);margin-top:4px;">Что изменилось: ${escHtml(c.rrChanged)}</div>` : ''}
      <details style="margin-top:6px;"><summary style="cursor:pointer;font-size:11px;color:var(--text3);">Полный разбор и вопросы в чат HH</summary><div style="white-space:pre-wrap;font-size:12px;margin-top:4px;">${escHtml(stripMd(c.rrText || ''))}</div></details>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <button class="btn btn-primary" onclick="HR.rrRestore('${c.id}')"><i class="ti ti-arrow-back-up"></i> Вернуть из архива</button>
        <button class="btn" onclick="HR.openLeadCandidate('${c.id}')"><i class="ti ti-user"></i> Открыть карточку</button>
        ${link}
        <button class="btn" onclick="HR.rrDismiss('${c.id}')"><i class="ti ti-x"></i> Оставить в архиве</button>
      </div></div>`;
  }).join('');
  const badHtml = bad.length ? `<details style="margin-top:12px;"><summary style="cursor:pointer;font-size:12px;font-weight:700;">🔴 Причина отказа осталась (${bad.length})</summary>${bad.map(c => `<div style="font-size:12px;padding:6px 0;border-bottom:1px solid var(--border-light);"><b>${label(c)}</b> — ${escHtml((c.rrReason || '').slice(0, 220))}</div>`).join('')}</details>` : '';
  const errHtml = errs.length ? `<div class="info-box info-amber" style="margin-top:10px;"><i class="ti ti-alert-triangle"></i><span>Не удалось пересмотреть: ${errs.length}. Нажмите «Пересмотреть всех» ещё раз — они пойдут повторно.</span></div>` : '';
  const head = reviewed.length ? `<div style="font-size:13px;margin:14px 0 8px;"><b>Результат:</b> можно рассмотреть снова — <b>${good.length}</b> (🟢 ${good.filter(c => c.rrVerdict === 'green').length}, 🟡 ${good.filter(c => c.rrVerdict === 'yellow').length}), причина осталась — <b>${bad.length}</b></div>` : '';
  document.getElementById('rr-results').innerHTML = head + (rows || (reviewed.length ? '<div class="empty"><p>Подходящих для возврата нет.</p></div>' : '')) + badHtml + errHtml;
}

// ── Раздел «К покупке контактов» ─────────────────────────────────
// Список резюме без ФИО по выбранной вакансии: сначала подходящие (🟢🟡), у каждого
// ссылка на HH, чтобы открыть резюме и купить контакты только у нужных.
let _leadsFilter = 'good'; // good = 🟢🟡 | all = все без контактов
function leadsOfCurrentVacancy() {
  return state.candidates.filter(c => isAnonName(c.name) && !c.archived && (!state.currentVacancyId || c.vacancyId === state.currentVacancyId));
}
function updateLeadsCount() {
  const el = document.getElementById('leads-count');
  if (!el) return;
  const n = leadsOfCurrentVacancy().filter(c => c.verdict === 'green' || c.verdict === 'yellow').length;
  el.textContent = n ? String(n) : '';
  el.style.display = n ? 'inline-block' : 'none';
}
function setLeadsFilter(f) { _leadsFilter = f; renderLeads(); }
function renderLeads() {
  const box = document.getElementById('leads-list');
  if (!box) return;
  const v = currentVacancy();
  const title = document.getElementById('leads-vacancy');
  if (title) title.textContent = v ? 'Вакансия: ' + v.title : 'Вакансия не выбрана — показаны все';
  document.querySelectorAll('.leads-filter-btn').forEach(b => b.classList.toggle('btn-primary', b.dataset.f === _leadsFilter));
  const rank = c => c.verdict === 'green' ? 0 : c.verdict === 'yellow' ? 1 : !c.rawAnalysis ? 2 : 3;
  let list = leadsOfCurrentVacancy();
  if (_leadsFilter === 'good') list = list.filter(c => c.verdict === 'green' || c.verdict === 'yellow');
  list = list.map((c, i) => ({ c, i })).sort((a, b) => rank(a.c) - rank(b.c) || a.i - b.i).map(x => x.c);
  if (!list.length) {
    box.innerHTML = '<div class="empty"><i class="ti ti-lock-open"></i><p>' + (_leadsFilter === 'good'
      ? 'Пока нет подходящих резюме без контактов. Отправляйте резюме через расширение — подходящие появятся здесь.'
      : 'Резюме без контактов нет') + '</p></div>';
    return;
  }
  box.innerHTML = list.map(c => {
    const badge = c.verdict === 'green' ? '🟢 Подходит' : c.verdict === 'yellow' ? '🟡 Уточнить' : c.verdict === 'red' ? '🔴 Не подходит' : (_analyzing.has(c.id) ? '⏳ Анализируется…' : (c.autoError ? '⚠️ ' + escHtml(c.autoError.slice(0, 160)) : '⏳ Не оценено'));
    const label = escHtml(c.name.replace(/^Без ФИО · /, ''));
    const reason = c.rawAnalysis ? escHtml(extractReasonSummary(c.rawAnalysis).replace(/^Причина:\s*/, '').slice(0, 220)) : '';
    const link = /^https?:\/\//i.test(c.hhUrl || '')
      ? `<a class="btn" href="${escAttr(c.hhUrl)}" target="_blank" rel="noopener" style="text-decoration:none;"><i class="ti ti-external-link"></i> Открыть на HH</a>` : '';
    return `<div style="border:1px solid var(--border-med);border-radius:8px;padding:10px 12px;margin-bottom:8px;background:#fff;">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:13px;">${label}</strong><span style="font-size:12px;font-weight:600;">${badge}</span>
      </div>
      ${reason ? `<div style="font-size:12px;color:var(--text2);margin-top:4px;">${reason}</div>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        ${link}
        <button class="btn" onclick="HR.openLeadCandidate('${c.id}')"><i class="ti ti-user-check"></i> Контакты куплены — ввести данные</button>
        <button class="btn" onclick="HR.rejectLead('${c.id}')"><i class="ti ti-x"></i> Не подходит</button>
      </div>
    </div>`;
  }).join('');
}
function openLeadCandidate(id) {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  if (c.vacancyId && state.currentVacancyId !== c.vacancyId) {
    state.currentVacancyId = c.vacancyId;
    const sel = document.getElementById('vacancy-select'); if (sel) sel.value = c.vacancyId;
  }
  renderCandidates();
  openCandidate(id);
}
// «Не подходит» для резюме из холодного поиска: одним кликом, без подтверждения.
// Резюме уходит в архив (из «К покупке контактов» пропадает), но НЕ удаляется:
// ассистент запоминает его номер на HH, и если оно снова попадётся в поиске,
// сразу скажет, что оно уже оценено — повторно анализировать и платить не придётся.
function rejectLead(id) {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  c.archived = true; c.rejected = true; c.verdict = 'red';
  c.archivedAt = new Date().toLocaleDateString('ru-RU'); c.updatedAt = Date.now();
  if (state.currentCandidateId === id) state.currentCandidateId = null;
  save(); renderCandidates(); syncToSheets();
  toast('Убрано из списка. Если это резюме снова попадётся на HH, ассистент сразу скажет, что оно уже оценено.');
  showPanel('leads');
}

function renderAnonBlock(c) {
  const box = document.getElementById('anon-block');
  if (!box) return;
  if (!c || !isAnonName(c.name)) { box.style.display = 'none'; box.innerHTML = ''; return; }
  box.style.display = 'block';
  const url = c.hhUrl || '';
  const link = /^https?:\/\//i.test(url)
    ? `<a class="btn" href="${escAttr(url)}" target="_blank" rel="noopener" style="text-decoration:none;"><i class="ti ti-external-link"></i> Открыть резюме на HH</a>` : '';
  box.innerHTML = `<div style="font-size:12px;"><strong>🔒 Резюме без ФИО и контактов</strong> — холодный поиск. Оценён только опыт. Если кандидат подходит — купите доступ к контактам на HH и впишите данные здесь: после этого карточку можно отправлять в CRM.</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
<input id="anon-name" placeholder="ФИО" style="flex:2;min-width:180px;padding:6px 8px;border:1px solid var(--border-med);border-radius:6px;font-size:12px;">
<input id="anon-phone" placeholder="Телефон" style="flex:1;min-width:130px;padding:6px 8px;border:1px solid var(--border-med);border-radius:6px;font-size:12px;">
<input id="anon-email" placeholder="E-mail" style="flex:1;min-width:150px;padding:6px 8px;border:1px solid var(--border-med);border-radius:6px;font-size:12px;">
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center;">
<input id="anon-url" value="${escAttr(url)}" placeholder="Ссылка на резюме на HH (необязательно)" style="flex:1;min-width:220px;padding:6px 8px;border:1px solid var(--border-med);border-radius:6px;font-size:12px;">
<button class="btn btn-primary" onclick="HR.saveAnonContacts()"><i class="ti ti-device-floppy"></i> Сохранить данные</button>
<button class="btn" onclick="HR.rejectLead('${c.id}')" title="Убрать из списка. Резюме не удаляется: если оно снова попадётся на HH, ассистент сразу скажет, что оно уже оценено"><i class="ti ti-x"></i> Не подходит — убрать</button>
${link}
</div>`;
}

function saveAnonContacts() {
  const c = currentCandidate();
  if (!c) return;
  const val = id => (document.getElementById(id) || { value: '' }).value.trim();
  const name = val('anon-name');
  if (!name) { alert('Укажи ФИО кандидата'); return; }
  if (isAnonName(name)) { alert('Впиши настоящее ФИО, а не служебное имя'); return; }
  const oldName = c.name;
  c.name = name; c.phone = val('anon-phone'); c.email = val('anon-email'); c.hhUrl = val('anon-url');
  c.updatedAt = Date.now();
  // Служебное имя могло попасть в готовые тексты — заменяем на настоящее
  ['resumeHTML', 'questionsHTML', 'chatAnswersHTML', 'interviewHTML'].forEach(f => {
    if (c[f]) c[f] = c[f].split(oldName).join(name);
  });
  // У анонимного резюме блока «Добавить в CRM» не было — добавляем теперь
  if (c.resumeHTML && !c.resumeHTML.includes('crm-export-box')) c.resumeHTML += crmExportBox(c.id);
  save(); renderCandidates(); openCandidate(c.id); syncToSheets();
  toast('Данные сохранены — теперь кандидата можно отправить в CRM');
}

// Подсматриваем в данные CRM напрямую (они лежат в том же localStorage) —
// на случай, если причина была написана вручную в самой CRM, а не пришла
// от ИИ. Не требует, чтобы раздел CRM был открыт — читаем как обычные данные.
function findCrmRecordByHrId(hrId) {
  if (!hrId) return null;
  try {
    const list = JSON.parse(localStorage.getItem('crm_candidates') || '[]');
    return list.find(x => x.hrId === hrId) || null;
  } catch (e) { return null; }
}

function findCandidateHistory(name) {
  if (!name || !name.trim()) return [];
  const norm = name.trim().toLowerCase();
  return state.candidates
    .filter(c => (c.name || '').trim().toLowerCase() === norm)
    .map(c => {
      const vac = state.vacancies.find(v => v.id === c.vacancyId);
      const crmRecord = findCrmRecordByHrId(c.id);
      let reason = c.crmRefuseReason || '';
      if (!reason && crmRecord && crmRecord.comment) reason = crmRecord.comment.trim();
      if (!reason && crmRecord && crmRecord.refuseReason) reason = crmRecord.refuseReason;
      // Финальный вердикт после ответов в чате важнее первичного анализа
      // резюме — именно он обычно и содержит реальную причину отказа.
      if (!reason && c.rawAnalysisChatAnswers) reason = extractReasonSummary(c.rawAnalysisChatAnswers);
      if (!reason && c.rawAnalysis) reason = extractReasonSummary(c.rawAnalysis);
      return {
        id: c.id,
        vacancyTitle: vac ? vac.title : (c.vacancyId ? 'вакансия удалена' : '—'),
        archived: !!c.archived,
        archivedAt: c.archivedAt || '',
        date: c.date || '',
        verdict: c.verdict || '',
        reason
      };
    })
    .sort((a, b) => (b.archivedAt || b.date || '').localeCompare(a.archivedAt || a.date || ''));
}

function renderCandidateHistoryBanner(name) {
  const box = document.getElementById('candidate-history-banner');
  if (!box) return;
  const hist = findCandidateHistory(name).filter(h => h.vacancyTitle !== '—' || h.archived);
  // Не показываем баннер про самого себя, если это единственная запись и она текущая, ещё не архивная
  const relevant = hist.filter(h => h.archived || h.vacancyTitle !== (currentVacancy() && currentVacancy().title));
  if (!relevant.length) { box.style.display = 'none'; box.innerHTML = ''; return; }
  box.style.display = 'block';
  box.innerHTML = relevant.map(h => {
    const verdictLabel = h.verdict === 'red' ? '🔴 Отказ' : (h.verdict === 'green' ? '🟢 Одобрен' : (h.archived ? '⚫ В архиве' : '⏳ В процессе'));
    return `<div style="margin-bottom:6px;display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
      <div style="flex:1;min-width:0;">
        <strong>⚠️ Уже рассматривался(лась)</strong> — вакансия «${h.vacancyTitle}», ${h.archivedAt || h.date || 'дата не зафиксирована'}. ${verdictLabel}
        ${h.reason ? `<div style="margin-top:2px;color:var(--text2);font-size:11px;white-space:pre-wrap;">${h.reason}</div>` : '<div style="margin-top:2px;color:var(--text3);font-size:11px;">Причина отказа не зафиксирована нигде — можно проверить в CRM вручную.</div>'}
      </div>
      <button class="btn" style="flex-shrink:0;font-size:11px;padding:4px 8px;" onclick="HR.openInCRM('${h.id}')" title="Открыть эту карточку в CRM"><i class="ti ti-external-link"></i> В CRM</button>
    </div>`;
  }).join('<hr style="border:none;border-top:1px solid rgba(0,0,0,0.08);margin:6px 0;">');
}

function onVacancyChange() {
  const id = document.getElementById('vacancy-select').value;
  state.currentVacancyId = id || null;
  save(); renderCandidates();
  if (id) { fillVacancyForm(); showPanel('vacancy'); }
}

function renderVacancyCompanySelect(selectedId) {
  const sel = document.getElementById('v-company-id');
  if (!sel) return;
  sel.innerHTML = '<option value="">— без компании —</option>' +
    state.companies.map(c => '<option value="' + c.id + '"' + (c.id === selectedId ? ' selected' : '') + '>' + escHtml(c.name || '(без названия)') + '</option>').join('');
}

// Показываем под селектом, что именно унаследуется от компании (или что
// вакансия переопределяет это своими полями).
function updateCompanyInheritHint() {
  const hint = document.getElementById('company-inherit-hint');
  if (!hint) return;
  const co = getCompany(document.getElementById('v-company-id').value);
  if (!co) { hint.textContent = 'Компания не выбрана — описание и сайт для анализа берутся только из полей вакансии ниже.'; return; }
  const bits = [];
  bits.push('Описание: ' + (co.desc ? '«' + firstLine(co.desc) + '…»' : 'не задано'));
  bits.push('Сайт: ' + (co.site || 'не задан'));
  hint.textContent = 'Из компании подставится → ' + bits.join(' · ') + '. Поля ниже — только если нужно переопределить.';
}

function onVacancyCompanyChange() { updateCompanyInheritHint(); }

function fillVacancyForm() {
  const v = currentVacancy(); if (!v) return;
  document.getElementById('v-title').value = v.title || '';
  document.getElementById('v-desc').value = v.desc || '';
  renderVacancyCompanySelect(v.companyId || '');
  updateCompanyInheritHint();
  document.getElementById('v-company').value = v.company || '';
  document.getElementById('v-site').value = v.site || '';
  document.getElementById('v-notes').value = v.notes || '';
  document.getElementById('v-actualreq').value = v.actualReq || '';
  document.getElementById('v-pub-source').value = v.pubSource || '';
  document.getElementById('v-pub-cost').value = v.pubCost || '';
  document.getElementById('v-pub-opened').value = v.pubOpened || '';
  document.getElementById('v-pub-closed').value = v.pubClosed || '';
  document.getElementById('v-pub-responses').value = v.pubResponses || '';
}

function saveVacancy() {
  const title = document.getElementById('v-title').value.trim();
  if (!title) { alert('Укажи название вакансии'); return; }
  const pub = {
    pubSource: document.getElementById('v-pub-source').value,
    pubCost: document.getElementById('v-pub-cost').value,
    pubOpened: document.getElementById('v-pub-opened').value,
    pubClosed: document.getElementById('v-pub-closed').value,
    pubResponses: document.getElementById('v-pub-responses').value
  };
  const companyId = document.getElementById('v-company-id').value;
  if (state.currentVacancyId) {
    const v = currentVacancy();
    if (v) { v.title = title; v.desc = document.getElementById('v-desc').value; v.companyId = companyId; v.company = document.getElementById('v-company').value; v.site = document.getElementById('v-site').value; v.notes = document.getElementById('v-notes').value; v.actualReq = document.getElementById('v-actualreq').value; Object.assign(v, pub); }
  } else {
    const id = 'v_' + Date.now();
    state.vacancies.push({ id, title, desc: document.getElementById('v-desc').value, companyId, company: document.getElementById('v-company').value, site: document.getElementById('v-site').value, notes: document.getElementById('v-notes').value, actualReq: document.getElementById('v-actualreq').value, ...pub });
    state.currentVacancyId = id;
  }
  save(); renderVacancySelect(); renderCandidates(); toast('Вакансия сохранена');
  syncToSheets(); // иначе новая/изменённая вакансия не попадает ни в таблицу, ни в расширение HH
}

// Дублирует текущую вакансию под новым названием — с тем же описанием,
// требованиями, компанией и промтом (они не меняются от переразмещения), но
// с чистыми полями публикации (дата, стоимость, отклики) — их вписываешь
// заново под новую публикацию. Полезно, когда вакансию закрыли, а потом
// открыли снова: не приходится пересоздавать описание с нуля, и в CRM новые
// кандидаты сразу попадут в отдельную (новую) вакансию, а не смешаются со
// старой при подсчёте аналитики.
function duplicateVacancy() {
  const v = currentVacancy(); if (!v) return;
  const suggested = v.title + ' (' + new Date().toLocaleDateString('ru-RU', { month: 'short', year: 'numeric' }) + ')';
  const newTitle = prompt('Название новой вакансии (важно: используй ЭТО ЖЕ название при добавлении кандидатов в CRM через расширение, чтобы аналитика не смешивалась со старой публикацией):', suggested);
  if (!newTitle || !newTitle.trim()) return;
  const title = newTitle.trim();
  if (state.vacancies.some(x => x.title === title)) { alert('Вакансия с таким названием уже есть'); return; }
  const id = 'v_' + Date.now();
  state.vacancies.push({
    id, title, desc: v.desc, companyId: v.companyId, company: v.company, site: v.site, notes: v.notes, actualReq: v.actualReq || '',
    pubSource: v.pubSource || '', pubCost: '', pubOpened: '', pubClosed: '', pubResponses: ''
  });
  state.currentVacancyId = id;
  save(); renderVacancySelect(); fillVacancyForm();
  showPanel('vacancy'); document.getElementById('main-title').textContent = 'Вакансия: ' + title;
  renderCandidates();
  toast('Вакансия продублирована — заполни новые дату публикации, источник и стоимость');
  syncToSheets();
}

function newVacancy() {
  document.getElementById('modal-vac-name').value = '';
  document.getElementById('modal-new-vacancy').classList.add('open');
  setTimeout(() => document.getElementById('modal-vac-name').focus(), 100);
}

function createVacancy() {
  const name = document.getElementById('modal-vac-name').value.trim();
  if (!name) { alert('Введи название'); return; }
  const id = 'v_' + Date.now();
  // Если компания одна — привязываем новую вакансию к ней сразу (частый случай:
  // одна компания, много вакансий), чтобы описание/сайт подтянулись без ручной работы.
  const defaultCompanyId = state.companies.length === 1 ? state.companies[0].id : '';
  state.vacancies.push({ id, title: name, desc: '', companyId: defaultCompanyId, company: '', site: '', notes: '', pubSource: '', pubCost: '', pubOpened: '', pubClosed: '', pubResponses: '' });
  state.currentVacancyId = id;
  save(); closeModal(); renderVacancySelect(); fillVacancyForm();
  showPanel('vacancy'); document.getElementById('main-title').textContent = 'Вакансия: ' + name;
  renderCandidates();
  syncToSheets();
}

function deleteVacancy() {
  if (!state.currentVacancyId) return;
  const v = currentVacancy(); if (!v) return;
  const count = state.candidates.filter(c => c.vacancyId === state.currentVacancyId).length;
  const msg = count > 0 ? `Удалить вакансию «${v.title}»? С ней связано ${count} кандидат(ов).` : `Удалить вакансию «${v.title}»?`;
  if (!confirm(msg)) return;
  state.candidates = state.candidates.filter(c => c.vacancyId !== state.currentVacancyId);
  state.vacancies = state.vacancies.filter(x => x.id !== state.currentVacancyId);
  state.currentVacancyId = state.vacancies.length ? state.vacancies[0].id : null;
  save(); renderVacancySelect(); renderCandidates();
  showPanel(state.vacancies.length ? 'vacancy' : 'settings');
  if (state.currentVacancyId) fillVacancyForm();
  toast('Вакансия удалена');
  syncToSheets();
}

function closeModal() { document.getElementById('modal-new-vacancy').classList.remove('open'); }
document.getElementById('modal-new-vacancy').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

// ── Companies (справочник компаний) ───────────────────────────────
function escAttr(s) { return escHtml(s).replace(/"/g, '&quot;'); }

function renderCompanies() {
  const el = document.getElementById('companies-list');
  if (!el) return;
  if (!state.companies.length) {
    el.innerHTML = '<div class="empty"><i class="ti ti-building"></i><p>Пока нет компаний. Добавь первую ниже — её описание и сайт будут наследоваться всеми вакансиями.</p></div>';
    return;
  }
  el.innerHTML = state.companies.map(c => {
    const vacCount = state.vacancies.filter(v => v.companyId === c.id).length;
    // «Объединить с…» — если компаний больше одной (частый случай после
    // миграции: одна фирма распалась на несколько из-за разных описаний).
    const others = state.companies.filter(x => x.id !== c.id);
    const mergeCtrl = others.length
      ? `<select title="Перенести вакансии в другую компанию и удалить эту" onchange="if(this.value){HR.mergeCompany('${c.id}',this.value);}this.value='';" style="max-width:180px;font-size:11px;padding:4px 6px;border:1px solid var(--border-med);border-radius:var(--radius-sm);"><option value="">Объединить с…</option>${others.map(o => '<option value="' + o.id + '">' + escHtml(o.name || '(без названия)') + '</option>').join('')}</select>`
      : '';
    return `<div style="border:1px solid var(--border-med);border-radius:var(--radius-sm);padding:14px 16px;margin-bottom:14px;">
<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
  <input type="text" value="${escAttr(c.name)}" placeholder="Название компании" onchange="HR.saveCompanyField('${c.id}','name',this.value)" style="flex:1;font-weight:600;">
  <span style="font-size:11px;color:var(--text3);white-space:nowrap;">вакансий: ${vacCount}</span>
  ${mergeCtrl}
  <button class="btn btn-danger" title="Удалить компанию" onclick="HR.deleteCompany('${c.id}')"><i class="ti ti-trash"></i></button>
</div>
<div class="field" style="margin-bottom:10px;"><label>Описание компании</label><textarea rows="3" placeholder="О компании — подставляется в анализ каждой вакансии" onchange="HR.saveCompanyField('${c.id}','desc',this.value)">${escHtml(c.desc || '')}</textarea></div>
<div class="field" style="margin-bottom:0;"><label>Сайт компании</label><input type="text" value="${escAttr(c.site)}" placeholder="https://..." onchange="HR.saveCompanyField('${c.id}','site',this.value)"></div>
</div>`;
  }).join('');
}

function saveCompanyField(id, field, val) {
  const c = getCompany(id); if (!c) return;
  c[field] = val;
  save();
  toast('Сохранено');
}

// Объединение: переносим все вакансии из компании fromId в toId и удаляем
// дубль. Описание/сайт целевой компании остаются — их можно поправить.
function mergeCompany(fromId, toId) {
  if (fromId === toId) return;
  const from = getCompany(fromId), to = getCompany(toId);
  if (!from || !to) return;
  const cnt = state.vacancies.filter(v => v.companyId === fromId).length;
  if (!confirm(`Перенести ${cnt} вакансий из «${from.name}» в «${to.name}» и удалить «${from.name}»?`)) return;
  state.vacancies.forEach(v => { if (v.companyId === fromId) v.companyId = toId; });
  state.companies = state.companies.filter(x => x.id !== fromId);
  save();
  renderCompanies();
  toast('Компании объединены');
}

function addCompany() {
  const input = document.getElementById('new-company-name');
  const name = input.value.trim();
  if (!name) { toast('Введи название компании'); return; }
  state.companies.push({ id: 'co_' + Date.now(), name, desc: '', site: '' });
  save();
  input.value = '';
  renderCompanies();
  toast('Компания добавлена');
}

function deleteCompany(id) {
  const c = getCompany(id); if (!c) return;
  const vacCount = state.vacancies.filter(v => v.companyId === id).length;
  const warn = vacCount ? ` У ${vacCount} вакансий связь с компанией будет снята.` : '';
  if (!confirm(`Удалить компанию «${c.name}»?` + warn)) return;
  state.companies = state.companies.filter(x => x.id !== id);
  state.vacancies.forEach(v => { if (v.companyId === id) v.companyId = ''; });
  save();
  renderCompanies();
  toast('Компания удалена');
}

// ── Prompts ───────────────────────────────────────────────────────
function savePrompt() {
  state.prompts.resume = document.getElementById('prompt-resume').value;
  state.prompts.questions = document.getElementById('prompt-questions').value;
  state.prompts.chatAnswers = document.getElementById('prompt-chatAnswers').value;
  state.prompts.interview = document.getElementById('prompt-interview').value;
  save(); toast('Промты сохранены');
}

function resetPrompt() {
  if (!confirm('Сбросить все промты к исходным?')) return;
  state.prompts = { ...DEFAULT_PROMPTS };
  document.getElementById('prompt-resume').value = state.prompts.resume;
  document.getElementById('prompt-questions').value = state.prompts.questions;
  document.getElementById('prompt-chatAnswers').value = state.prompts.chatAnswers;
  document.getElementById('prompt-interview').value = state.prompts.interview;
  save(); toast('Промты сброшены');
}

// ── Navigation ────────────────────────────────────────────────────
function showPanel(name) {
  document.querySelectorAll('.panel').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('header-btns').innerHTML = '';
  // Remove inline display:none from active panel
  setTimeout(() => {
    const active = document.querySelector('.panel.active');
    if (active) active.style.display = '';
  }, 0);
  const titles = { vacancy: 'Вакансия', new: 'Новый кандидат', prompt: 'Промт анализа', settings: 'Настройки', companies: 'Компании' };
  document.getElementById('main-title').textContent = titles[name] || '';
  if (name === 'vacancy') {
    document.getElementById('panel-vacancy').classList.add('active');
    fillVacancyForm();
    const v = currentVacancy();
    if (v) document.getElementById('main-title').textContent = 'Вакансия: ' + v.title;
  } else if (name === 'new') {
    document.getElementById('panel-new').classList.add('active');
    document.getElementById('nav-new').classList.add('active');
    document.getElementById('c-name').value = '';
    document.getElementById('c-resume').value = '';
    document.getElementById('new-result').innerHTML = '';
    setPdfArea('', 'Загрузи PDF резюме', 'Нажми или перетащи файл сюда');
    document.getElementById('no-vacancy-warn').style.display = state.currentVacancyId ? 'none' : 'flex';
    const hb = document.getElementById('candidate-history-banner');
    if (hb) { hb.style.display = 'none'; hb.innerHTML = ''; }
  } else if (name === 'prompt') {
    document.getElementById('panel-prompt').classList.add('active');
    document.getElementById('nav-prompt').classList.add('active');
  } else if (name === 'settings') {
    document.getElementById('panel-settings').classList.add('active');
    document.getElementById('nav-settings').classList.add('active');
    renderMemoryInfo();
  } else if (name === 'companies') {
    document.getElementById('panel-companies').classList.add('active');
    document.getElementById('nav-companies').classList.add('active');
    renderCompanies();
  } else if (name === 'rereview') {
    document.getElementById('panel-rereview').classList.add('active');
    document.getElementById('nav-rereview').classList.add('active');
    document.getElementById('main-title').textContent = 'Пересмотр архива';
    renderRereview();
  } else if (name === 'leads') {
    document.getElementById('panel-leads').classList.add('active');
    document.getElementById('nav-leads').classList.add('active');
    document.getElementById('main-title').textContent = 'К покупке контактов';
    renderLeads();
  } else if (name === 'rating') {
    document.getElementById('panel-rating').classList.add('active');
    document.getElementById('nav-rating').classList.add('active');
    document.getElementById('main-title').textContent = 'Рейтинг кандидатов';
    populateRatingPanel();
  } else if (name === 'candidate') {
    document.getElementById('panel-candidate').classList.add('active');
    const c = currentCandidate();
    document.getElementById('main-title').textContent = c ? c.name : '';
    document.getElementById('header-btns').innerHTML =
(() => {
      const cand = currentCandidate();
      const hasAnalysis = cand && cand.rawAnalysis;
      const vacOpts = state.vacancies.map(v =>
        '<option value="' + v.id + '"' + (cand && cand.vacancyId === v.id ? ' selected' : '') + '>' + escHtml(v.title) + '</option>'
      ).join('');
      const vacSelect = state.vacancies.length > 1
        ? '<select class="btn" style="max-width:220px;" title="Перевести кандидата на другую вакансию" onchange="HR.changeVacancyFromCard(this)">' + vacOpts + '</select>'
        : '';
      const archivedBadge = cand && cand.archived && cand.archivedAt
        ? '<span style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;background:#ffebee;color:#c62828;border-radius:6px;font-size:13px;font-weight:600;">🔴 Отказ от ' + escHtml(cand.archivedAt) + '</span>'
        : '';
      return archivedBadge + vacSelect +
        '<button class="btn" onclick="HR.resetAnalysis()"><i class="ti ti-refresh"></i> Обновить анализ</button>' +
        (cand && cand.addedToCrm ? '<button class="btn" style="background:#5c6bc0;color:#fff;border-color:#5c6bc0;" onclick="HR.openInCRM(\'' + cand.id + '\')"><i class="ti ti-external-link"></i> Открыть в CRM</button>' : '') +
        (hasAnalysis ? '<button class="btn" style="background:#FF6B35;color:#fff;border-color:#FF6B35;" onclick="HR.archiveCandidate()"><i class="ti ti-x"></i> Отказ</button>' : '') +
        '<button class="btn btn-danger" onclick="HR.deleteCandidate()"><i class="ti ti-trash"></i> Удалить</button>';
    })();
  }
  renderCandidates();
}

// Открывает карточку этого же кандидата в CRM одним кликом — переключает
// вкладку на CRM и находит нужную запись по hrId, без ручного поиска в списке.
function openInCRM(candidateId) {
  if (typeof switchView === 'function') switchView('crm');
  setTimeout(() => { if (typeof CRM !== 'undefined' && CRM.openEditByHrId) CRM.openEditByHrId(candidateId); }, 150);
}

// ── Candidates ────────────────────────────────────────────────────
function filteredCandidates() {
  if (!state.currentVacancyId) return state.candidates;
  return state.candidates.filter(c => c.vacancyId === state.currentVacancyId);
}

function currentCandidate() { return state.candidates.find(c => c.id === state.currentCandidateId); }

function renderCandidates() {
  updateLeadsCount();
  const prr = document.getElementById('panel-rereview');
  if (prr && prr.classList.contains('active')) renderRereview();
  const pl = document.getElementById('panel-leads');
  if (pl && pl.classList.contains('active')) renderLeads();
  const list = document.getElementById('candidates-list');
  let cands = filteredCandidates().filter(c => _showingArchive ? c.archived : !c.archived);
  if (_showingArchive) {
    cands = cands.filter(archiveDateFilterMatch);
    // Свежие отказы — сверху
    cands = cands.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  if (_candidateSearch) cands = cands.filter(c => (c.name || '').toLowerCase().includes(_candidateSearch));
  if (!cands.length) {
    list.innerHTML = '<div style="padding:8px 10px;font-size:11px;color:rgba(255,255,255,0.3);">' +
      (_candidateSearch ? 'Никого не нашлось по «' + escHtml(_candidateSearch) + '»' : 'Нет кандидатов') +
      '</div>';
    return;
  }
  list.innerHTML = cands.map(c => {
    // Определяем бейдж вердикта
  let badge = '';
  if (c.rejected) {
    badge = `<span class="cand-badge badge-red">🔴 отказ</span>`;
  } else if (c.addedToCrm) {
    badge = `<span class="cand-badge badge-crm">в CRM</span>`;
  } else if (c.verdict === 'green') {
    badge = `<span class="cand-badge badge-green">🟢 звать</span>`;
  } else if (c.verdict === 'yellow') {
    badge = `<span class="cand-badge badge-yellow">🟡 уточнить</span>`;
  } else if (c.verdict === 'red') {
    badge = `<span class="cand-badge badge-red">🔴 отказ</span>`;
  } else if (c.interviewDone) {
    badge = `<span class="cand-badge badge-done">разобран</span>`;
  } else if (c.hasQuestions) {
    badge = `<span class="cand-badge badge-interview">интервью</span>`;
  } else {
    badge = `<span class="cand-badge badge-new">новый</span>`;
  }
    return `<div class="cand-item ${c.id === state.currentCandidateId ? 'active' : ''}" onclick="HR.openCandidate('${c.id}')">
<div class="cand-name">${escHtml(c.name)}</div>
<div class="cand-date">${c.date}</div>
      ${badge}
</div>`;
  }).join('');
}

function openCandidate(id) {
  state.currentCandidateId = id;
  const c = currentCandidate();
  showPanel('candidate');
  switchTab('resume');
  if (!c.questionsHTML && c.rawAnalysisQuestions) c.questionsHTML = resultBox('Вопросы для интервью · ' + c.name, c.rawAnalysisQuestions);
  if (!c.interviewHTML && c.rawAnalysisInterview) c.interviewHTML = resultBox('Разбор интервью · ' + c.name, c.rawAnalysisInterview);
  if (!c.chatAnswersHTML && c.rawAnalysisChatAnswers) c.chatAnswersHTML = resultBox('Вердикт по ответам в чате · ' + c.name, c.rawAnalysisChatAnswers);
  document.getElementById('q-focus').value = c.qFocus || '';
  document.getElementById('questions-content').innerHTML = c.questionsHTML || '';
  document.getElementById('ca-answers').value = c.chatAnswers || '';
  document.getElementById('chatanswers-content').innerHTML = c.chatAnswersHTML || '';
  document.getElementById('callq-content').innerHTML = c.rawCallQuestions ? resultBox('Вопросы для звонка · ' + c.name, c.rawCallQuestions) : '';
  document.getElementById('i-transcript').value = c.transcript || '';
  document.getElementById('interview-content').innerHTML = c.interviewHTML || '';
  if (!c.resumeHTML && c.rawAnalysis) c.resumeHTML = resultBox('Анализ резюме · ' + c.name, c.rawAnalysis) + (isAnonName(c.name) ? '' : crmExportBox(c.id));
  document.getElementById('resume-content').innerHTML = c.resumeHTML || analysisPlaceholder(c);
  renderAnonBlock(c);
  renderFeedbackBlock(c);
  // Показываем кнопку копирования для активной вкладки
  setTimeout(() => updateCopyBtn('resume'), 100);
}

// ── Архив отказов ────────────────────────────────────────────────
let _showingArchive = false;
let _archiveFilter = 'all'; // all | today | yesterday | week

function setArchiveFilter(f) {
  _archiveFilter = f;
  document.querySelectorAll('.archive-filter-btn').forEach(b => {
    const active = b.dataset.filter === f;
    b.classList.toggle('active', active);
    b.style.background = active ? 'rgba(255,255,255,0.12)' : 'transparent';
    b.style.color = active ? '#fff' : 'rgba(255,255,255,0.6)';
  });
  renderCandidates();
}

// Сравниваем по updatedAt (ставится в момент отказа вместе с archivedAt) —
// он даёт точное время, а не только дату строкой, так что можно отличить
// «сегодня» от «вчера» и посчитать «последние 7 дней».
function archiveDateFilterMatch(c) {
  if (_archiveFilter === 'all') return true;
  const ts = c.updatedAt;
  if (!ts) return false; // у старых записей нет точного времени отказа — попадают только во «Все»
  const now = new Date();
  const d = new Date(ts);
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  if (_archiveFilter === 'today') return sameDay(d, now);
  if (_archiveFilter === 'yesterday') {
    const y = new Date(now); y.setDate(y.getDate() - 1);
    return sameDay(d, y);
  }
  if (_archiveFilter === 'week') return (now - d) <= 7 * 24 * 60 * 60 * 1000;
  return true;
}

// ── Поиск по кандидатам в сайдбаре ─────────────────────────────────
let _candidateSearch = '';
function setCandidateSearch(q) {
  _candidateSearch = (q || '').trim().toLowerCase();
  renderCandidates();
}

function showCompareFromNew() {
  // Сохраняем текущего кандидата если ещё не сохранён
  const name = document.getElementById('c-name')?.value.trim();
  const resume = document.getElementById('c-resume')?.value.trim();
  if (!name || !resume) { toast('Сначала загрузи резюме кандидата'); return; }

  // Если кандидат ещё не в списке — сохраняем
  let cand = state.candidates.find(x => x.name === name && !x.archived);
  if (!cand) {
    const id = 'c_' + Date.now();
    const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
    cand = { id, name, resume, date, vacancyId: state.currentVacancyId, archived: false, resumeHTML: '', rawAnalysis: '', verdict: '', hasQuestions: false, interviewDone: false, addedToCrm: false, qFocus: '' };
    state.candidates.unshift(cand);
    state.currentCandidateId = cand.id;
    save();
    renderCandidates();
  } else {
    state.currentCandidateId = cand.id;
  }

  // Переходим в карточку кандидата на вкладку Сравнить
  state.currentCandidateId = cand.id;
  showPanel('candidate');
  setTimeout(() => switchTab('compare'), 200);
}

// Отказ из карточки кандидата: архивируем локально в ассистенте И переносим
// статус «Отказ» в CRM (та же логика, что и у кнопки «Отказ → CRM» на вкладке
// «Анализ резюме»), чтобы кандидат уходил из активных в CRM, а не только
// пропадал из списка ассистента.
function archiveCandidate() {
  const c = currentCandidate();
  if (!c) return;
  if (isAnonName(c.name)) {
    if (!confirm('Резюме не подходит — убрать в архив? В CRM оно не попадёт (нет ФИО и контактов).')) return;
    c.archived = true; c.rejected = true; c.verdict = 'red';
    c.archivedAt = new Date().toLocaleDateString('ru-RU'); c.updatedAt = Date.now();
    state.currentCandidateId = null;
    save(); renderCandidates(); syncToSheets();
    return;
  }
  // Подставляем причину прошлого отказа этого же человека (если откликался
  // раньше) — чтобы не вписывать её заново вручную. Можно поправить прямо в
  // окне перед подтверждением, если сейчас причина другая.
  const priorReason = (findCandidateHistory(c.name).find(h => h.reason) || {}).reason || '';
  const defaultReason = c.crmRefuseReason || priorReason || '';
  const reason = prompt('Отказать ' + c.name + '?\nУкажи коротко причину (можно оставить пустым) — она подскажет, если кандидат откликнется снова:', defaultReason);
  if (reason === null) return; // нажали "Отмена"
  c.archived = true;
  c.rejected = true;
  c.verdict = 'red';
  c.archivedAt = new Date().toLocaleDateString('ru-RU'); c.updatedAt = Date.now();
  if (reason && reason.trim()) c.crmRefuseReason = reason.trim();
  state.currentCandidateId = null;
  save();
  renderCandidates();
  syncToSheets();
  addToCRM(c.id, { status: 'Отказ', refuseReason: (reason && reason.trim()) || undefined, refuseComment: (reason && reason.trim()) || undefined });
}

// Обратная синхронизация: CRM вызывает эту функцию, когда кандидату
// проставляют отказной статус, чтобы кандидат ушёл в архив и в ассистенте
// тоже (и пропал из списка активных слева). Работает только для кандидатов,
// заведённых в CRM ПОСЛЕ этого обновления (у них сохраняется id ассистента —
// hrId); для более старых записей связи нет, ничего не делаем.
function archiveFromCRM(hrId, reason) {
  if (!hrId) return;
  const c = state.candidates.find(x => x.id === hrId);
  if (!c || c.archived) return;
  c.archived = true;
  c.rejected = true;
  c.verdict = 'red';
  c.archivedAt = new Date().toLocaleDateString('ru-RU'); c.updatedAt = Date.now();
  if (reason) c.crmRefuseReason = reason;
  save();
  renderCandidates();
}

function toggleArchiveView() {
  _showingArchive = !_showingArchive;
  const label = document.getElementById('archive-toggle-label');
  if (label) label.textContent = _showingArchive ? '← Активные' : 'Архив отказов';
  const filters = document.getElementById('archive-filters');
  if (filters) filters.style.display = _showingArchive ? 'flex' : 'none';
  if (_showingArchive) setArchiveFilter('all'); else renderCandidates();
}

function resetAnalysis() {
  const c = currentCandidate();
  if (!c) return;
  if (!confirm('Сбросить результат анализа? Данные кандидата сохранятся.')) return;
  c.resumeHTML = '';
  c.rawAnalysis = '';
  c.hasQuestions = false;
  c.questionsHTML = '';
  c.rawAnalysisQuestions = '';
  c.interviewHTML = '';
  c.rawAnalysisInterview = '';
  c.interviewDone = '';
  c.verdict = '';
  save();
  renderCandidates();
  document.getElementById('resume-content').innerHTML =
    `<div style="text-align:center;padding:40px 20px;">
      <div style="color:var(--text3);font-size:13px;margin-bottom:16px;">Анализ сброшен. Запусти заново.</div>
      <button class="btn btn-primary" onclick="HR.reAnalyzeCandidate()">
        <i class="ti ti-sparkles"></i> Проанализировать резюме
      </button>
    </div>`;
  document.getElementById('questions-content').innerHTML = '';
  document.getElementById('interview-content').innerHTML = '';
  renderFeedbackBlock(c);
  switchTab('resume');
  toast('Анализ сброшен');
}

function reAnalyzeCandidate() {
  const c = currentCandidate();
  if (!c) return;
  if (!c.resume) { toast('Нет текста резюме'); return; }
  // Убеждаемся что выбрана правильная вакансия кандидата
  if (c.vacancyId && state.currentVacancyId !== c.vacancyId) {
    state.currentVacancyId = c.vacancyId;
    document.getElementById('vacancy-select').value = c.vacancyId;
    save();
  }
  const el = document.getElementById('resume-content');
  callAPI({
    system: buildPrompt('resume'),
    user: resumeUserText(c.name, c.resume),
    loadingEl: el,
    onSuccess: (text) => {
      let verdict = '';
      if (/🟢/.test(text)) verdict = 'green';
      else if (/🟡/.test(text)) verdict = 'yellow';
      else if (/🔴/.test(text)) verdict = 'red';
      c.resumeHTML = resultBox('Анализ резюме · ' + c.name, text) + (isAnonName(c.name) ? '' : crmExportBox(c.id));
      c.rawAnalysis = text;
      c.verdict = verdict;
      save(); renderCandidates();
      el.innerHTML = c.resumeHTML;
      logAnalysisEvent(c, text); renderFeedbackBlock(c);
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

function deleteCandidate() {
  if (!confirm('Удалить кандидата?')) return;
  state.candidates = state.candidates.filter(c => c.id !== state.currentCandidateId);
  state.currentCandidateId = null;
  save(); renderCandidates(); showPanel('new');
}

function switchTab(tab) {
  ['resume','questions','chatanswers','interview','rawresume','compare'].forEach(t => {
    document.getElementById('tab-' + t).style.display = t === tab ? 'block' : 'none';
    document.getElementById('tab-btn-' + t).classList.toggle('active', t === tab);
  });
  // Заполняем вкладку сравнения при открытии
  if (tab === 'compare') {
    const sel1 = document.getElementById('compare-vac1');
    const sel2 = document.getElementById('compare-vac2');
    if (sel1 && sel2 && state.vacancies.length) {
      const opts = state.vacancies.map(v => '<option value="' + v.id + '">' + v.title + '</option>').join('');
      sel1.innerHTML = opts;
      sel2.innerHTML = opts;
      // По умолчанию разные вакансии
      if (state.vacancies.length > 1) sel2.value = state.vacancies[1].id;
    }
  }
  // Заполняем вкладку резюме при открытии
  if (tab === 'rawresume') {
    const c = currentCandidate();
    const el = document.getElementById('rawresume-content');
    el.value = (c && c.resume) || '';
  }
  // Показываем кнопку копирования для нужных вкладок
  updateCopyBtn(tab);
}

function saveRawResume() {
  const c = currentCandidate();
  if (!c) return;
  c.resume = document.getElementById('rawresume-content').value.trim();
  save();
  syncToSheets();
  toast('Резюме сохранено');
}

function copyText(text) {
  if (!text) { toast('Нечего копировать'); return; }
  navigator.clipboard.writeText(text).then(() => toast('Скопировано!')).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    toast('Скопировано!');
  });
}

function updateCopyBtn(tab) { /* no-op, copy buttons are inline */ }

// ── Settings ──────────────────────────────────────────────────────
// ── Выбор модели ИИ ─────────────────────────────────────────────
// Добавляет модель в выпадающий список, если её там ещё нет (например, название
// из списка шлюза или введённое вручную).
function ensureModelOption(selId, value) {
  const sel = document.getElementById(selId);
  if (!sel || !value) return;
  if ([...sel.options].some(o => o.value === value)) return;
  const o = document.createElement('option');
  o.value = value; o.textContent = value;
  const other = sel.querySelector('option[value="__custom__"]');
  sel.insertBefore(o, other || null);
}
function onModelSelect(selId) {
  const sel = document.getElementById(selId);
  if (!sel || sel.value !== '__custom__') return;
  const v = (prompt('Введи название модели точно так, как оно указано у шлюза (например, claude-sonnet-5-5):', '') || '').trim();
  if (!v) { sel.value = selId === 'review-model-select' ? '' : (state.model || 'claude-sonnet-4-6'); return; }
  ensureModelOption(selId, v);
  sel.value = v;
}
// Спрашиваем у самого шлюза, какие модели Claude доступны по этому ключу
async function loadGatewayModels() {
  const out = document.getElementById('gateway-models');
  const key = (document.getElementById('api-key').value || state.apiKey || '').trim();
  if (!key) { out.textContent = 'Сначала впиши API ключ выше.'; return; }
  out.textContent = '⏳ Запрашиваю список у шлюза…';
  try {
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20000);
    const resp = await fetch('https://apinet.cloud/v1/models', { headers: { 'Authorization': 'Bearer ' + key }, signal: ctrl.signal });
    clearTimeout(t);
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
    const ids = (data.data || data.models || []).map(m => (typeof m === 'string' ? m : (m.id || m.name || ''))).filter(Boolean);
    const claude = ids.filter(id => /claude/i.test(id)).sort();
    if (!claude.length) { out.textContent = 'Шлюз ответил, но моделей Claude в списке нет (всего моделей: ' + ids.length + '). Можно выбрать «Другая…» и ввести название вручную.'; return; }
    claude.forEach(id => { ensureModelOption('model-select', id); ensureModelOption('review-model-select', id); });
    out.innerHTML = '✅ Доступно у шлюза (' + claude.length + '): ' + claude.map(id => '<code>' + escHtml(id) + '</code>').join(', ') + '<br>Они добавлены в оба списка выше — выбери и нажми «Сохранить».';
  } catch (e) {
    out.textContent = 'Не удалось получить список (' + (e.name === 'AbortError' ? 'шлюз не ответил' : e.message) + '). Можно выбрать «Другая…» и ввести название модели вручную.';
  }
}

function saveSettings() {
  state.apiKey = document.getElementById('api-key').value.trim();
  state.model = document.getElementById('model-select').value;
  state.reviewModel = document.getElementById('review-model-select').value;
  state.crmUrl = document.getElementById('crm-url').value.trim();
  state.calibrationNotes = document.getElementById('calibration-notes').value;
  save(); toast('Настройки сохранены');
}

function clearAllData() {
  if (!confirm('Удалить все вакансии, кандидатов и данные? API ключ сохранится.')) return;
  const key = state.apiKey; const model = state.model; const reviewModel = state.reviewModel; const crmUrl = state.crmUrl;
  state = { apiKey: key, model, reviewModel, crmUrl, vacancies: [], currentVacancyId: null, candidates: [], currentCandidateId: null, prompts: { ...DEFAULT_PROMPTS } };
  save(); applyLoaded(); toast('Данные удалены');
}

// ── Context ───────────────────────────────────────────────────────
function vacancyContext() {
  const v = currentVacancy();
  if (!v) return '';
  const parts = [];
  if (v.title) parts.push('ВАКАНСИЯ: ' + v.title);
  if (v.desc) parts.push('ОПИСАНИЕ ВАКАНСИИ:\n' + v.desc);
  const companyDesc = effectiveCompanyDesc(v);
  if (companyDesc) parts.push('О КОМПАНИИ:\n' + companyDesc);
  if (v.notes) parts.push('КОММЕНТАРИИ РЕКРУТЕРА:\n' + v.notes);
  // Самые свежие требования: перекрывают всё, что выше, чтобы старые формулировки в описании
  // вакансии, в описании компании или в комментариях не тянули оценку назад.
  if (v.actualReq && v.actualReq.trim()) parts.push('АКТУАЛЬНЫЕ ТРЕБОВАНИЯ (самые свежие, ПРИОРИТЕТНЕЕ описания вакансии, описания компании, комментариев рекрутера и «уроков из практики»; если что-то из них противоречит — следуй этому блоку и не ссылайся на устаревшее):\n' + v.actualReq.trim());
  return parts.join('\n\n');
}

// Эти правила подмешиваются в промты прямо в коде (а не только лежат в DEFAULT_PROMPTS):
// промт, ранее сохранённый в браузере или таблице, перекрывает DEFAULT_PROMPTS, и новые
// правила до него не дошли бы без кнопки «Сбросить».
const REQUIREMENTS_RULES = `ЖЁСТКИЕ И ПРЕДПОЛАГАЕМЫЕ ТРЕБОВАНИЯ — разделяй явно:
— ЖЁСТКОЕ: прямо написано в тексте вакансии, её описании или комментариях рекрутера (например, «обязательно высшее образование», «только очно», «опыт X от 3 лет»).
— ПРЕДПОЛАГАЕМОЕ/ЖЕЛАТЕЛЬНОЕ: ты вывел его сам — из специфики компании, названия должности или типового профиля (например, «раз компания в электротехнике, нужен опыт в электротехнике», если в вакансии этого не сказано).
Правила:
1. В блоке РИСКИ помечай каждый пункт: [жёсткое] или [предполагаемое — уточнить].
2. Отсутствие или неподтверждённость ПРЕДПОЛАГАЕМОГО требования НЕ может быть причиной 🔴 и само по себе не опускает оценку ниже 5/10 — преврати это в вопрос кандидату (в чат HH или на звонок).
3. 🔴 допустимо только если нарушено ЖЁСТКОЕ требование (подтверждённо по резюме) либо у кандидата нет релевантного опыта по сути должности.
4. Если резюме молчит о жёстком требовании (ни да, ни нет) — это не нарушение, а вопрос в чат HH.`;

// Правила формулировки вопросов кандидату. Нужны, потому что плохие вопросы дают
// бесполезные ответы и раздражают кандидата (вопросы про «формы КС» одинаковы для
// любых работ и ничего не проверяют; аббревиатуры без расшифровки заставляют
// переспрашивать «что вы имеете в виду»).
const QUESTION_RULES = `ПРАВИЛА ВОПРОСОВ КАНДИДАТУ (блок «ВОПРОСЫ ДЛЯ СКРИНИНГА В ЧАТ HH» и вопросы для звонка). Эти правила важнее любых других инструкций о формулировках вопросов:
1. Вопрос должен ПРОЯСНЯТЬ опыт, а не проверять знание терминов. Пиши простым русским языком, 1–2 короткие фразы. Аббревиатуры либо не используй, либо расшифровывай в скобках. Кандидату не должно быть нужно переспрашивать «что вы имеете в виду».
2. Спрашивай про КОНКРЕТНЫЙ опыт, а не «знаете ли вы X» (на «да» ничего не узнаешь): «на каком объекте», «что именно вы делали лично», «какой документ оформляли и как часто». Один вопрос — одна тема.
3. Не задавай вопросов об универсальных вещах, которые одинаковы для любой специальности и ничего не различают (например, формы КС-2, КС-3, КС-6 — одни и те же для электрики и общестроя). Не используй их как проверку специализации.
4. Чтобы проверить специализацию, называй конкретные работы и документы ЭТОЙ специализации и проси назвать объект и свою роль. Пример для электромонтажа: акты скрытых работ на кабельные линии и заземление, протоколы замеров сопротивления изоляции и заземления, кабельные журналы, исполнительные схемы по электрике.
5. Не спрашивай то, что уже ясно из резюме. Не пиши «как требует компания» и другие внутренние формулировки.
6. В конце блока добавь короткую фразу-разрешение: «Если такого опыта не было — так и напишите, это нормально».
7. Для ролей, где нужен действующий специалист (ПТО, главный инженер, прораб и т.п.), различай «делал сам» и «видел, знаю, готов научиться». «Готов учиться» не заменяет опыт, если в описании вакансии или комментариях рекрутера нужен опытный человек, который будет вести работу и учить других.
8. Если в данных есть блок АКТУАЛЬНЫЕ ТРЕБОВАНИЯ — вопросы строй только по нему. О том, что там названо необязательным или отменённым (например, опыт в электрике), не спрашивай вообще, даже если это встречается в описании вакансии, описании компании или в прежнем анализе. Про жёсткие условия (город, командировки) спрашивай прямо: назови условие вакансии и спроси, подходит ли оно; не пересказывай резюме кандидата.`;

const CHAT_ANSWERS_ADDON = `ДОПОЛНИТЕЛЬНО (обязательно): в самом конце ответа добавь блок
ПЕРЕСЧЁТ ПО ОТВЕТАМ
Решение: 🟢 или 🟡 или 🔴 (одно; «звать» = 🟢/🟡, «не звать» = 🔴; должно совпадать с вердиктом выше)
Оценка: X/10 (учти ответы кандидата и комментарии рекрутера, если они есть в данных)
Что изменилось: 1–2 предложения — как ответы повлияли на прежнюю оценку.
Комментарии рекрутера — новая вводная, а не приказ. Прямой ответ кандидата на формальную проверку (образование, формат, график, занятость) засчитывай.
Оценивай ответ по СУТИ, а не по тону. Если кандидат переспросил, возмутился или ответил общими словами, а вопрос был нечётким или касался универсальных вещей — это недостаток вопроса, а не уклончивость кандидата: не снижай за это оценку, а предложи 1–2 уточняющих вопроса простым языком (по конкретному объекту и документам). Честный ответ «этого не делал» засчитывай как отсутствие опыта по этому пункту, но не как обман.`;

// ── Вопросы для звонка ────────────────────────────────────────────
// Для вакансий, где видео-собеседования нет и всё решается по телефону. Промт лежит в коде
// (а не в «Промте анализа»), чтобы сохранённые в браузере промты его не перекрывали.
const CALL_QUESTIONS_PROMPT = `Ты — опытный рекрутер. Кандидат уже прошёл анализ резюме и ответил на уточняющие вопросы в чате HH. Видео-собеседования по этой вакансии НЕ будет — всё решится по телефону. Составь вопросы для звонка, чтобы за 15–20 минут по-настоящему раскрыть кандидата.

{VACANCY}

ПРАВИЛА
1. Вопросов не больше 8 (лучше 6–7). Только те, ответы на которые могут изменить решение. Каждый вопрос — одна тема, 1–2 короткие фразы, удобные для произнесения вслух по телефону.
2. Спрашивай про КОНКРЕТНЫЙ случай из практики кандидата («расскажите про последнее дело / последний договор: что было, что лично делали вы, чем закончилось»), а не «знаете ли вы X» (на «да» ничего не узнаешь). Не проверяй знание терминов и статей наизусть.
3. НЕ повторяй вопросы, которые уже задавали в чате HH, и не спрашивай то, что ясно из резюме и из ответов в чате. Если ответ в чате был расплывчатым — уточни его новым вопросом про конкретный случай.
4. Пиши простым русским языком. Аббревиатуры не используй или расшифровывай в скобках.
5. Если в данных есть блок АКТУАЛЬНЫЕ ТРЕБОВАНИЯ — он главнее остального. О том, что там названо необязательным или отменённым, не спрашивай.
6. Жёсткие условия вакансии (город, формат работы, график, командировки), если кандидат о них ещё не ответил, проверь ОДНИМ коротким прямым вопросом: назови условие и спроси, подходит ли оно.
7. Один вопрос про мотивацию и причину поиска работы — конкретный («что должно быть в новой работе, чтобы вы остались надолго»), без «расскажите о себе».
8. Рекрутер не специалист в профессии кандидата, поэтому к каждому вопросу дай короткую подсказку, как оценить ответ: что слышно в сильном ответе и что должно насторожить. Простыми словами, 1 строка на каждое.
9. Не выдумывай факты, которых нет в резюме и в ответах кандидата. Если кандидат ответил в чате честно «этого не делал» — это не обман, а отсутствие опыта по пункту.
10. Если после ответов в чате звонить явно не стоит (жёсткое условие нарушено, ответы пустые или уклончивые по ключевому) — напиши одну строку «Звонить не стоит: причина» и больше ничего не пиши.

ФОРМАТ ОТВЕТА (строго, без вступлений и заключений, без цветных значков)

ЧТО НУЖНО ВЫЯСНИТЬ НА ЗВОНКЕ
1–2 предложения.

ВОПРОСЫ ДЛЯ ЗВОНКА
1. [вопрос]
Сильный ответ: [одна строка]
Тревожный ответ: [одна строка]
2. [вопрос]
Сильный ответ: [одна строка]
Тревожный ответ: [одна строка]
(и так далее, до 8 вопросов)

КРАСНЫЕ ФЛАГИ НА ЗВОНКЕ
2–3 коротких пункта: что в манере или в ответах кандидата должно насторожить.

Максимум 450 слов.`;

const CALL_QUESTIONS_LEGAL = `ДОПОЛНЕНИЕ ДЛЯ ЮРИДИЧЕСКОЙ ВАКАНСИИ
Проверяй реальный опыт юриста, а не знание законов. Темы, из которых выбирай вопросы (не больше одного на тему):
— Договоры: какие договоры (подряд, субподряд, поставка и т.п.) вёл лично, что чаще всего правил в чужих проектах, какие условия считает самыми рискованными для компании и почему.
— Споры и арбитраж: последнее дело, которое вёл лично (о чём спор, на чьей стороне компания, какая была позиция, чем закончилось); сколько дел вёл сам, а в скольких только помогал.
— Претензии и взыскание долгов: как выстраивал претензионную работу, как взыскивал долг, что делал, когда должник не платил.
— Работа внутри компании: как согласовывал договоры с руководством и другими отделами, что делал, когда руководитель хотел подписать договор с рискованными условиями, как отстаивал свою позицию.
— Отрасль: если у кандидата был опыт в строительных, электромонтажных или инженерных компаниях — один вопрос про типичный спор или риск именно в этой сфере (например, срыв сроков, приёмка и оплата работ, ответственность за качество). Если такого опыта нет — спроси, как быстро он разберётся в отрасли и на каком примере из похожей сферы это проверить.
В подсказках «Сильный ответ» опирайся на признаки: называет конкретный пример с ходом дела и итогом; говорит «я сделал», а не «мы делали»; честно называет, что не получилось. «Тревожный ответ»: общие слова без примера, не может назвать итог дела, путается в том, кто был стороной спора, перекладывает всё на руководство или коллег.`;

function isLegalVacancy() {
  const v = currentVacancy();
  return !!(v && /юрист|юридич|правов|lawyer|legal/i.test(String(v.title || '')));
}
function buildCallQuestionsPrompt() {
  let p = CALL_QUESTIONS_PROMPT.replace('{VACANCY}', () => vacancyContext());
  if (isLegalVacancy()) p += '\n\n---\n\n' + CALL_QUESTIONS_LEGAL;
  return p;
}

function buildPrompt(type) {
  let p = (state.prompts[type] || DEFAULT_PROMPTS[type] || '').replace('{VACANCY}', vacancyContext()).replace('{MOTIVES}', MOTIVES_REFERENCE);
  if (type === 'resume' || type === 'feedback' || type === 'rereview') p += '\n\n---\n\n' + REQUIREMENTS_RULES + '\n\n---\n\n' + QUESTION_RULES;
  if (type === 'chatAnswers') p += '\n\n---\n\n' + CHAT_ANSWERS_ADDON;
  // Уроки из практики (несовпадения оценки ИИ с реальным решением директора и
  // т.п.) подмешиваются туда, где принимается решение по кандидату, — чтобы
  // ИИ со временем учитывал накопленные паттерны, а не только формальный опыт.
  if ((type === 'resume' || type === 'chatAnswers' || type === 'feedback' || type === 'rereview') && state.calibrationNotes && state.calibrationNotes.trim()) {
    p += '\n\n---\n\nУРОКИ ИЗ ПРОШЛЫХ РЕШЕНИЙ (заметки рекрутера о случаях, где реальное решение разошлось с ожиданиями, или другие важные паттерны — учитывай их, если они применимы к текущему кандидату, но не притягивай за уши, если явно не по теме):\n' + state.calibrationNotes.trim();
  }
  return p;
}

// ── API ───────────────────────────────────────────────────────────
let _apiBusy = false;
// Понятные сообщения вместо сырых ошибок шлюза. Исходный текст ошибки оставляем в конце:
// по номеру запроса (request id) поддержка шлюза находит его в своих журналах.
function friendlyApiError(raw) {
  const m = String(raw || '');
  if (/insufficient.*quota|quota.*insufficient|insufficient_user_quota|insufficient.*balance|недостаточно.*(средств|квот)/i.test(m))
    return 'Шлюзу не хватает средств или лимита для этого запроса. Проверь в кабинете apinet.cloud: 1) баланс после пополнения, 2) нет ли отдельного лимита именно у этого API-ключа (пополнение счёта лимит ключа не меняет). Если всё в порядке, выбери в «Настройках» модель подешевле. Текст ошибки: ' + m;
  if (/model.*(not found|not exist|not support|unavailable)|no available channel|не найден.*модел/i.test(m))
    return 'Шлюз не знает такую модель или у вашего ключа нет к ней доступа. Выбери другую модель в «Настройках» (кнопка «Показать модели, доступные у шлюза»). Текст ошибки: ' + m;
  return m;
}

async function callAPI({ system, user, loadingEl, onSuccess, onError, maxTokens, timeoutMs, model }) {
  if (!state.apiKey) { onError('Сначала укажи API ключ в разделе «Настройки»'); return; }
  // Защита от повторного нажатия: пока запрос идёт, второй клик не запускает
  // ещё один анализ (иначе — лишний расход токенов и путаница).
  if (_apiBusy) { toast('Анализ уже идёт, подожди…'); return; }
  _apiBusy = true;
  loadingEl.innerHTML = `<div class="loading"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Анализирую… это займёт 10–30 секунд</div>`;
  // Индикатор выводится ниже полей/кнопок — подскроллим к нему и покажем тост,
  // чтобы сразу было видно, что команда принята.
  try { loadingEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(e) {}
  toast('Анализирую…');
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs || 90000); // не ждём дольше 90 секунд (можно переопределить)
    let resp;
    try {
      resp = await fetch('https://apinet.cloud/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${state.apiKey}` },
        signal: controller.signal,
        body: JSON.stringify({
          model: model || state.model || 'claude-sonnet-4-6',
          max_tokens: maxTokens || 4000,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user }
          ]
        })
      });
    } finally {
      clearTimeout(timeoutId);
    }
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
    _apiBusy = false; // снимаем блокировку ДО onSuccess — иначе цепочка вида
                       // «второй запрос запускается прямо из onSuccess первого»
                       // (как в generateQuestions) молча блокируется сама собой.
    onSuccess(data.choices[0].message.content);
  } catch(e) {
    const msg = e.name === 'AbortError'
      ? `ИИ не ответил за ${Math.round((timeoutMs || 90000) / 1000)} секунд (похоже на перегрузку сервиса). Попробуй ещё раз.`
      : /Failed to fetch|NetworkError|ERR_/i.test(e.message)
      ? 'Не удалось связаться с ИИ (проблема сети или неверный API-ключ). Проверь интернет и ключ в «Настройках» и попробуй снова.'
      : friendlyApiError(e.message);
    try { loadingEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(_) {}
    _apiBusy = false;
    onError(msg);
  }
}

// Вывод ИИ показывается как обычный текст (white-space:pre-wrap), markdown НЕ
// рендерится — поэтому символы разметки (> ** #) видны буквально. Чистим их,
// чтобы, например, вопросы для чата HH копировались готовым текстом без значков.
function stripMd(s) {
  return String(s)
    .replace(/^[ \t]*>[ \t]?/gm, '')      // цитаты "> "
    .replace(/\*\*([^*]+)\*\*/g, '$1')     // **жирный**
    .replace(/^[ \t]*#{1,6}[ \t]+/gm, ''); // # заголовки
}

function resultBox(label, text) {
  const id = 'rb_' + Math.random().toString(36).slice(2);
  return `<div class="ai-result">
<div class="ai-result-label" style="display:flex;align-items:center;justify-content:space-between;">
  <span><i class="ti ti-sparkles"></i> ${label}</span>
  <button class="btn" style="font-size:11px;padding:3px 10px;" onclick="HR.copyText(document.getElementById('${id}').innerText)"><i class="ti ti-copy"></i> Скопировать</button>
</div>
<div id="${id}" style="white-space:pre-wrap;">${escHtml(stripMd(text))}</div>
</div>`;
}

function errorBox(msg) {
  return `<div class="ai-result" style="color:var(--red-text);background:var(--red-bg);">⚠️ ${msg}</div>`;
}

function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// ── Сравнение кандидата по двум вакансиям ───────────────────────
function runComparison() {
  const c = currentCandidate();
  if (!c || !c.resume) { toast('Нет резюме кандидата'); return; }

  const vac1Id = document.getElementById('compare-vac1').value;
  const vac2Id = document.getElementById('compare-vac2').value;
  if (vac1Id === vac2Id) { toast('Выбери две разные вакансии'); return; }

  const vac1 = state.vacancies.find(v => v.id === vac1Id);
  const vac2 = state.vacancies.find(v => v.id === vac2Id);
  if (!vac1 || !vac2) return;

  const el = document.getElementById('compare-result');
  el.innerHTML = '<div class="empty"><i class="ti ti-loader ti-spin"></i><p>Сравниваю...</p></div>';

  function vacContext(v) {
    const parts = [];
    if (v.title) parts.push('Вакансия: ' + v.title);
    if (v.desc) parts.push('Требования:\n' + v.desc);
    if (v.company) parts.push('Компания:\n' + v.company);
    if (v.notes) parts.push('Комментарии:\n' + v.notes);
    return parts.join('\n\n');
  }

  const prompt = `Ты опытный рекрутер. Сравни кандидата по двум вакансиям и дай чёткую рекомендацию.

ВАКАНСИЯ 1:
${vacContext(vac1)}

ВАКАНСИЯ 2:
${vacContext(vac2)}

РЕЗЮМЕ КАНДИДАТА:
${c.resume}

ФОРМАТ ОТВЕТА (строго):

ВАКАНСИЯ 1 — ${vac1.title}
Соответствие: X/10
Ключевые плюсы: (2-3 пункта)
Ключевые риски: (1-2 пункта)

ВАКАНСИЯ 2 — ${vac2.title}
Соответствие: X/10
Ключевые плюсы: (2-3 пункта)
Ключевые риски: (1-2 пункта)

РЕКОМЕНДАЦИЯ:
Лучше подходит для: [название вакансии] / Не подходит ни для одной
Причина: одно предложение
Решение: Звать на [вакансия] / Уточнить / Не рассматривать

Максимум 200 слов. Только факты из резюме.
ВАЖНО: В поле «Решение» используй ТОЛЬКО одно из четырёх: «Звать на [вакансия]» / «Уточнить на [вакансия]» / «Не рассматривать».
Если оба соответствия ниже 4/10 — ОБЯЗАТЕЛЬНО пиши «Не рассматривать».`;

  callAPI({
    system: prompt,
    user: 'Проведи сравнение.',
    loadingEl: el,
    onSuccess: (text) => {
      // Определяем вердикт из текста
      const isReject = /не рассматривать|не подходит|отказ/i.test(text);
      if (isReject) {
        const cand = currentCandidate();
        if (cand) { cand.verdict = 'red'; save(); renderCandidates(); }
      }
      el.innerHTML = resultBox('Сравнение: ' + vac1.title + ' vs ' + vac2.title, text);
      // Добавляем кнопки действий через DOM
      const _actDiv = document.createElement('div');
      _actDiv.style.cssText = 'margin-top:12px;padding:12px;background:var(--surface);border:1px solid var(--border-med);border-radius:var(--radius);';
      const _b1 = document.createElement('button');
      _b1.className = 'btn'; _b1.style.flex = '1';
      _b1.textContent = '→ ' + vac1.title;
      _b1.onclick = function(){ changeVacancy(vac1Id); };
      const _b2 = document.createElement('button');
      _b2.className = 'btn'; _b2.style.flex = '1';
      _b2.textContent = '→ ' + vac2.title;
      _b2.onclick = function(){ changeVacancy(vac2Id); };
      const _b3 = document.createElement('button');
      _b3.className = 'btn';
      _b3.style.cssText = 'background:#FF6B35;color:#fff;border-color:#FF6B35;flex:1;';
      _b3.textContent = '🔴 Отказ';
      _b3.onclick = function(){ archiveCandidate(); };
      const _row = document.createElement('div');
      _row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      _row.appendChild(_b1); _row.appendChild(_b2); _row.appendChild(_b3);
      const _lbl = document.createElement('div');
      _lbl.style.cssText = 'font-size:12px;color:var(--text2);margin-bottom:8px;';
      _lbl.textContent = 'Действие по результату:';
      _actDiv.appendChild(_lbl); _actDiv.appendChild(_row);
      el.appendChild(_actDiv);
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

function changeVacancy(newVacId) {
  const c = currentCandidate();
  if (!c) return;
  const vac = state.vacancies.find(v => v.id === newVacId);
  if (!vac) return;
  if (!confirm('Перевести ' + c.name + ' на вакансию «' + vac.title + '»?')) return;
  c.vacancyId = newVacId;
  save();
  renderCandidates();
  // Обновляем выбор вакансии в сайдбаре
  state.currentVacancyId = newVacId;
  document.getElementById('vacancy-select').value = newVacId;
  save();
  renderCandidates();
  toast('Вакансия изменена на «' + vac.title + '»');
  syncToSheets();
}

// Перевод кандидата из выпадающего списка в шапке карточки:
// если пользователь отменил confirm внутри changeVacancy, возвращаем select обратно
function changeVacancyFromCard(sel) {
  const c = currentCandidate();
  if (!c) return;
  changeVacancy(sel.value);
  if (c.vacancyId !== sel.value) sel.value = c.vacancyId;
}

// ── Быстрое добавление в CRM без анализа ────────────────────────
function quickAddToCRM(initialStatus) {
  const name = document.getElementById('c-name').value.trim();
  const resume = document.getElementById('c-resume').value.trim();
  if (!name) { toast('Заполни имя кандидата'); return; }
  if (isAnonName(name)) { alert('Это резюме без ФИО и контактов — в CRM его не завести. Нажми «Проанализировать резюме»; ФИО впишешь в карточке после покупки контактов.'); return; }

  // Если кандидат уже был автосохранён расширением — берём его телефон/email напрямую,
  // не дожидаясь регулярки (она ловит только то, что явно есть в тексте резюме).
  const already = state.candidates.find(x => x.name === name && !x.archived);
  let phone = (already && already.phone) || '';
  if (!phone && resume) {
    const m = resume.match(/(?:\+7|8)[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{2})[\s\-\(\)]*(\d{2})/);
    if (m) phone = '+7' + m[1] + m[2] + m[3] + m[4];
  }
  let email = (already && already.email) || '';
  if (!email && resume) {
    const me = resume.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    if (me) email = me[0];
  }

  // Сохраняем кандидата в ассистент. Если это сразу «Отказ» — помечаем
  // отклонённым и архивируем, чтобы в ассистенте был красный статус, а не «в CRM».
  const isReject = initialStatus === 'Отказ';
  let refuseReason = '';
  if (isReject) {
    // Подставляем причину прошлого отказа этого же кандидата, если он уже
    // откликался раньше — не заставляем вписывать её заново.
    const priorReason = (findCandidateHistory(name).find(h => h.reason) || {}).reason || '';
    const r = prompt('Укажи коротко причину отказа (можно оставить пустым) — она подскажет, если кандидат откликнется снова:', priorReason);
    if (r === null) return; // нажали "Отмена" — отказ не оформляем
    refuseReason = r.trim();
  }
  const id = 'c_' + Date.now();
  const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
  state.candidates.unshift({ id, name, resume, date, phone, email, vacancyId: state.currentVacancyId, archived: isReject, archivedAt: isReject ? date : undefined, rejected: isReject, resumeHTML: '', rawAnalysis: '', verdict: isReject ? 'red' : '', hasQuestions: false, interviewDone: false, addedToCrm: true, updatedAt: Date.now(), crmRefuseReason: refuseReason || undefined });
  state.currentCandidateId = id;
  save();
  renderCandidates();
  syncToSheets();

  // Передаём кандидата в раздел CRM и переключаемся на него
  const v = currentVacancy();
  CRM.addCandidateFromHR({ hrId: id, name, phone, email, vacancy: v ? v.title : '', customerName: effectiveCompanyName(v), siteUrl: effectiveSite(v), openedDate: v ? v.pubOpened : '', closedDate: v ? v.pubClosed : '', status: initialStatus || '', refuseReason: refuseReason || undefined, refuseComment: refuseReason || undefined, source: 'HeadHunter' });
  switchView('crm');
  toast(initialStatus ? 'Заведён в CRM как «' + initialStatus + '», проверь и сохрани' : 'Кандидат сохранён, открываю CRM...');
}

// Угадываем причину отказа по тексту анализа ИИ, чтобы подставить её в модалку
// CRM (пользователь может поменять). Значения совпадают с REFUSE_REASONS в CRM.
function guessRefuseReason(analysisText) {
  // Смотрим сначала только строку «Причина:» — в остальном тексте анализа командировки,
  // переезд и график упоминаются у каждого кандидата как условия вакансии, и причина
  // угадывалась бы неверно. Если такой строки нет — смотрим весь текст.
  const full = (analysisText || '').toLowerCase();
  const m = full.match(/причина:\s*([^\n]*)/);
  const t = (m && m[1].trim()) ? m[1] : full;
  if (/командиров|разъезд/.test(t)) return 'Не готов к командировкам';
  if (/регион|другой город|другого города|локац|переезд|проживает в|живёт в|живет в/.test(t)) return 'С другого региона';
  if (/удал[её]нк|удал[её]нн|дистанц|в офис|работ\S* в офисе/.test(t)) return 'Не подходит работа в офисе';
  if (/зарплат|ожидани|\bз\/п\b|\bзп\b|дорого|бюджет|вилк/.test(t)) return 'Высокие зарплатные ожидания';
  if (/график|сменн|вахтов/.test(t)) return 'Другое';
  if (/квалификац|недостаточн|слаб/.test(t)) return 'Низкая квалификация';
  return 'Нерелевантный опыт';
}

// ── CRM export ────────────────────────────────────────────────────
function addToCRM(candidateId, opts) {
  opts = opts || {};
  const c = state.candidates.find(x => x.id === candidateId);
  if (!c) return;
  if (isAnonName(c.name)) { alert('Это резюме без ФИО и контактов. Сначала купите доступ на HH и впишите данные в блоке «Резюме без ФИО» вверху карточки — потом можно отправить в CRM.'); return; }

  const v = state.vacancies.find(x => x.id === c.vacancyId);

  // Телефон и email: используем уже сохранённые на кандидате, либо извлекаем из текста резюме
  let phone = c.phone || '';
  if (!phone && c.resume) {
    const m = c.resume.match(/(?:\+7|8)[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{3})[\s\-\(\)]*(\d{2})[\s\-\(\)]*(\d{2})/);
    if (m) phone = '+7' + m[1] + m[2] + m[3] + m[4];
  }
  let email = c.email || '';
  if (!email && c.resume) {
    const me = c.resume.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    if (me) email = me[0];
  }

  c.addedToCrm = true;
  save(); renderCandidates();

  const status = opts.status || '';
  // Для отказа подставляем причину: из analysis, если не передана явно.
  // Два разных значения: refuseReason — категория из фиксированного списка CRM
  // (нужна для выпадающего списка), refuseComment — полный текст причины от ИИ
  // или введённый вручную (идёт в поле "Комментарий", не теряется просто
  // потому что категория угадалась и совпала с одним из готовых пунктов).
  const refuseReason = status === 'Отказ' ? (opts.refuseReason || guessRefuseReason(c.rawAnalysis)) : '';
  const refuseComment = status === 'Отказ' ? (opts.refuseComment || (c.rawAnalysis ? extractReasonSummary(c.rawAnalysis) : '')) : '';
  const vacTitle = v ? v.title : '';

  // Сначала пробуем найти уже существующую запись в CRM (например, кандидат
  // был заведён туда раньше для подсчёта воронки) и просто обновить статус в
  // ней — без этого каждый повторный «Отказ» создавал бы вторую карточку.
  if (status && typeof CRM !== 'undefined' && CRM.updateStatusByMatch) {
    const updatedId = CRM.updateStatusByMatch({ hrId: candidateId, name: c.name, phone, vacancy: vacTitle, status, refuseReason, refuseComment });
    if (updatedId) {
      toast('Статус «' + status + '» проставлен в существующей карточке CRM (не дублируем)');
      return;
    }
  }

  CRM.addCandidateFromHR({ hrId: candidateId, name: c.name, phone, email, vacancy: vacTitle, customerName: effectiveCompanyName(v), siteUrl: effectiveSite(v), openedDate: v ? v.pubOpened : '', closedDate: v ? v.pubClosed : '', status, refuseReason, refuseComment, source: 'HeadHunter' });
  switchView('crm');
  toast(status === 'Отказ' ? 'Заведён в CRM как «Отказ», проверь причину и сохрани' : 'Открываю CRM...');
}

// Отказ сразу из карточки после анализа: заводим в CRM со статусом «Отказ» и
// подсказанной причиной, а в ассистенте помечаем красным «отказ» и в архив.
function rejectToCRM(candidateId) {
  const c = state.candidates.find(x => x.id === candidateId);
  // Анонимное резюме в CRM не заводим — просто убираем в архив ассистента
  if (c && isAnonName(c.name)) { state.currentCandidateId = c.id; archiveCandidate(); return; }
  if (c) {
    c.rejected = true;
    c.archived = true;
    c.archivedAt = new Date().toLocaleDateString('ru-RU'); c.updatedAt = Date.now();
    if (!c.verdict) c.verdict = 'red';
  }
  addToCRM(candidateId, { status: 'Отказ' });
}

function crmExportBox(candidateId) {
  const c = state.candidates.find(x => x.id === candidateId);
  const alreadyAdded = c && c.addedToCrm;
  return `<div class="crm-export-box">
<div class="crm-export-box-text">
<strong>Кандидат подходит?</strong>
      ${alreadyAdded ? '✅ Уже добавлен в CRM' : 'Добавь в CRM для дальнейшей работы'}
</div>
<div style="display:flex;gap:10px;">
<button class="btn btn-crm" onclick="HR.addToCRM('${candidateId}')" ${alreadyAdded ? 'style="opacity:0.6"' : ''}>
<i class="ti ti-database-plus"></i> ${alreadyAdded ? 'Открыть CRM' : 'Добавить в CRM'}
</button>
${alreadyAdded ? '' : `<button class="btn btn-crm" style="background:var(--red-text);border-color:var(--red-text);" title="Завести в CRM со статусом «Отказ» и причиной (можно поправить)" onclick="HR.rejectToCRM('${candidateId}')">
<i class="ti ti-user-x"></i> Отказ → CRM
</button>`}
</div>
</div>`;
}

// ── Actions ───────────────────────────────────────────────────────
function analyzeResume() {
  let name = document.getElementById('c-name').value.trim();
  const resume = document.getElementById('c-resume').value.trim();
  if (!resume) { alert('Вставь текст резюме (загрузи PDF или вставь текст)'); return; }
  // Холодный поиск: ФИО скрыто — анализируем без него, под служебным именем
  if (!name) { name = anonymousName(); document.getElementById('c-name').value = name; }
  const anon = isAnonName(name);
  const el = document.getElementById('new-result');
  callAPI({
    system: buildPrompt('resume'),
    user: resumeUserText(name, resume),
    loadingEl: el,
    onSuccess: (text) => {
      const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
      // Парсим вердикт из текста ИИ
      let verdict = '';
      if (/🟢/.test(text)) verdict = 'green';
      else if (/🟡/.test(text)) verdict = 'yellow';
      else if (/🔴/.test(text)) verdict = 'red';
      // Если расширение уже автосохранило этого кандидата — обновляем его же,
      // а не заводим вторую карточку-дубль.
      const existing = state.candidates.find(x => x.name === name && !x.archived && x.vacancyId === state.currentVacancyId);
      const id = existing ? existing.id : 'c_' + Date.now();
      const resumeHTML = resultBox('Анализ резюме · ' + name, text) + (anon ? '' : crmExportBox(id));
      if (existing) {
        Object.assign(existing, { resume, resumeHTML, rawAnalysis: text, verdict, updatedAt: Date.now() });
      } else {
        state.candidates.unshift({ id, name, resume, date, vacancyId: state.currentVacancyId, resumeHTML, rawAnalysis: text, verdict, hasQuestions: false, interviewDone: false, addedToCrm: false });
      }
      state.currentCandidateId = id;
      logAnalysisEvent(state.candidates.find(x => x.id === id), text);
      save();
      el.innerHTML = `<div class="info-box info-green"><i class="ti ti-circle-check"></i> Готово! Открываю карточку...</div>`;
      syncToSheets(); // автосохранение после анализа
      setTimeout(() => openCandidate(id), 1000);
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

function generateQuestions() {
  const c = currentCandidate(); if (!c) return;
  const focus = document.getElementById('q-focus').value;
  const el = document.getElementById('questions-content');
  c.qFocus = focus;
  callAPI({
    system: buildPrompt('questions'),
    user: `АНАЛИЗ РЕЗЮМЕ:\n${c.rawAnalysis}\n\nРЕЗЮМЕ:\n${c.resume}${focus ? '\n\nОСОБЫЙ ФОКУС: ' + focus : ''}`,
    loadingEl: el,
    maxTokens: 700,
    onSuccess: (text) => {
      c.questionsHTML = resultBox('Вопросы для интервью · ' + c.name, text);
      c.rawAnalysisQuestions = text;
      c.hasQuestions = true;
      save(); renderCandidates();
      el.innerHTML = c.questionsHTML;
      syncToSheets();
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

// Отдельный короткий инструмент: только психологический портрет вакансии +
// приоритетные мотивы + несколько вопросов на их выявление. Не смешивается
// с основным анализом вопросов — короткий ответ, быстрый запрос.
function generateMotivesForVacancy() {
  const c = currentCandidate(); if (!c) return;
  const el = document.getElementById('motives-vacancy-content');
  callAPI({
    system: buildPrompt('questionsPortrait'),
    user: `АНАЛИЗ РЕЗЮМЕ:\n${c.rawAnalysis}\n\nРЕЗЮМЕ:\n${c.resume}`,
    loadingEl: el,
    maxTokens: 400,
    timeoutMs: 60000,
    onSuccess: (text) => {
      c.motivesVacancyHTML = resultBox('Мотивы под вакансию · ' + c.name, text);
      c.rawMotivesVacancy = text;
      save(); renderCandidates();
      el.innerHTML = c.motivesVacancyHTML;
      syncToSheets();
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

// Дешёвая по токенам проверка: отправляем уже готовый анализ резюме
// (не само резюме целиком) + ответы кандидата из чата HH — и просим
// короткий вердикт "звать/не звать", без повторного полного разбора.
// Сохраняет ответы кандидата из чата HH без запуска ИИ-анализа — например,
// когда возвращаешься к старому кандидату позже и анализ пока не нужен, но
// сам текст ответов терять не хочется (раньше он сохранялся только вместе
// с успешным анализом).
function saveChatAnswersOnly() {
  const c = currentCandidate(); if (!c) return;
  const answers = document.getElementById('ca-answers').value.trim();
  if (!answers) { alert('Вставь ответы кандидата из чата HH'); return; }
  c.chatAnswers = answers;
  logEvent(c, 'Ответы кандидата в чате', answers, 'Кандидат');
  save(); renderCandidates();
  syncToSheets(); syncLogToCrm(c);
  toast('Ответы сохранены (без анализа)');
}

function analyzeChatAnswers() {
  const c = currentCandidate(); if (!c) return;
  const answers = document.getElementById('ca-answers').value.trim();
  if (!answers) { alert('Вставь ответы кандидата из чата HH'); return; }
  const el = document.getElementById('chatanswers-content');
  c.chatAnswers = answers;
  const comments = recruiterComments(c);
  callAPI({
    system: buildPrompt('chatAnswers'),
    model: state.reviewModel || undefined,
    user: `АНАЛИЗ РЕЗЮМЕ (текущая версия, включая вопросы, заданные кандидату):\n${c.rawAnalysis}` +
      (comments.length ? `\n\nКОММЕНТАРИИ РЕКРУТЕРА (новая вводная, а не приказ):\n- ${comments.join('\n- ')}` : '') +
      `\n\nОТВЕТЫ КАНДИДАТА В ЧАТЕ HH:\n${answers}`,
    loadingEl: el,
    onSuccess: (text) => {
      c.chatAnswersHTML = resultBox('Вердикт по ответам в чате · ' + c.name, text);
      c.rawAnalysisChatAnswers = text;
      // Пересчитанный вердикт попадает в цветную метку кандидата
      const recalc = text.match(/ПЕРЕСЧЁТ ПО ОТВЕТАМ[\s\S]*$/i);
      const newVerdict = recalc ? verdictFromText(recalc[0]) : '';
      if (newVerdict) c.verdict = newVerdict;
      const verdictLine = ((text.match(/ВЕРДИКТ[:\s]*([^\n]*)/i) || [])[1] || '').trim();
      const recalcLine = recalc ? recalc[0].replace(/ПЕРЕСЧЁТ ПО ОТВЕТАМ\s*/i, '').trim().replace(/\s*\n\s*/g, ' · ') : '';
      logEvent(c, 'Ответы кандидата в чате', answers, 'Кандидат');
      logEvent(c, 'Оценка по ответам кандидата (ИИ)', [verdictLine, recalcLine].filter(Boolean).join(' · ').slice(0, 700), 'ИИ');
      save(); renderCandidates();
      el.innerHTML = c.chatAnswersHTML;
      syncToSheets(); syncLogToCrm(c);
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

// Вопросы для звонка: берём вакансию, анализ резюме, ответы кандидата в чате HH и вердикт
// по ним — и просим короткий список вопросов (до 8) с подсказками, как оценить ответ.
function generateCallQuestions() {
  const c = currentCandidate(); if (!c) return;
  if (!c.rawAnalysis) { alert('Сначала нужен анализ резюме'); return; }
  const el = document.getElementById('callq-content');
  const typed = ((document.getElementById('ca-answers') || {}).value || '').trim();
  const answers = typed || c.chatAnswers || '';
  if (typed && typed !== c.chatAnswers) c.chatAnswers = typed;
  const comments = recruiterComments(c);
  // Системный промт собираем под вакансию САМОГО кандидата, не меняя выбранную в списке
  const prevVac = state.currentVacancyId;
  if (c.vacancyId) state.currentVacancyId = c.vacancyId;
  let system;
  try { system = buildCallQuestionsPrompt(); } finally { state.currentVacancyId = prevVac; }
  callAPI({
    system,
    model: state.reviewModel || undefined,
    user: resumeUserText(c.name, String(c.resume || '').slice(0, 7000)) +
      `\n\nАНАЛИЗ РЕЗЮМЕ (включая вопросы, которые отправляли кандидату в чат HH):\n${String(c.rawAnalysis).slice(0, 4000)}` +
      (answers ? `\n\nОТВЕТЫ КАНДИДАТА В ЧАТЕ HH:\n${answers.slice(0, 4000)}` : '\n\n(Ответов кандидата в чате пока нет — составь вопросы по резюме и анализу.)') +
      (c.rawAnalysisChatAnswers ? `\n\nВЕРДИКТ ПО ОТВЕТАМ В ЧАТЕ:\n${String(c.rawAnalysisChatAnswers).slice(0, 3000)}` : '') +
      (comments.length ? `\n\nКОММЕНТАРИИ РЕКРУТЕРА (новая вводная, а не приказ):\n- ${comments.join('\n- ')}` : ''),
    loadingEl: el,
    maxTokens: 1800,
    timeoutMs: 120000,
    onSuccess: (text) => {
      c.rawCallQuestions = text;
      const n = (text.match(/^\s*\d+\.\s/gm) || []).length;
      logEvent(c, 'Вопросы для звонка (ИИ)', n ? 'Подготовлено вопросов для звонка: ' + n : text.split('\n')[0], 'ИИ');
      save(); renderCandidates();
      if (state.currentCandidateId === c.id) el.innerHTML = resultBox('Вопросы для звонка · ' + c.name, text);
      syncToSheets(); syncLogToCrm(c);
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

function analyzeInterview() {
  const c = currentCandidate(); if (!c) return;
  const transcript = document.getElementById('i-transcript').value.trim();
  if (!transcript) { alert('Вставь транскрипт или заметки интервью'); return; }
  const el = document.getElementById('interview-content');
  c.transcript = transcript;
  const motivesBlock = c.rawMotivesVacancy ? '\n\nМОТИВЫ, ПРИОРИТЕТНЫЕ ДЛЯ ЭТОЙ ВАКАНСИИ (определены заранее):\n' + c.rawMotivesVacancy : '';
  callAPI({
    system: buildPrompt('interview'),
    user: `АНАЛИЗ РЕЗЮМЕ:\n${c.rawAnalysis}${motivesBlock}\n\nТРАНСКРИПТ ИНТЕРВЬЮ:\n${transcript}`,
    loadingEl: el,
    maxTokens: 1800,
    timeoutMs: 150000,
    onSuccess: (text) => {
      c.interviewHTML = resultBox('Разбор интервью · ' + c.name, text);
      c.rawAnalysisInterview = text;
      c.interviewDone = true;
      save(); renderCandidates();
      el.innerHTML = c.interviewHTML;
      syncToSheets();
    },
    onError: (msg) => { el.innerHTML = errorBox(msg); }
  });
}

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwrapo9EQQP5tPvMViiDC2hvwgMm0NwKv_YIKsCncUBEUycIadSpsLXpfemOFthsVoQWQ/exec';

function syncStatus(msg, type) {
  const el = document.getElementById('sync-status');
  if (!el) return;
  el.textContent = msg;
  el.style.display = msg ? 'inline-block' : 'none';
  el.className = 'sync-badge sync-' + (type || 'loading');
  if (type === 'ok') setTimeout(() => { el.style.display = 'none'; }, 3000);
}

function encodeForSheets(candidates) {
  // Кодируем переносы строк чтобы Sheets не потерял структуру
  return candidates.map(c => {
    const encoded = {...c};
    ['resume','rawAnalysis','rawAnalysisQuestions','rawAnalysisInterview','rawCallQuestions','transcript'].forEach(field => {
      if (encoded[field]) encoded[field] = encoded[field].replace(/\n/g, '||NL||');
    });
    return encoded;
  });
}

function decodeFromSheets(candidates) {
  // Декодируем переносы строк обратно
  return candidates.map(c => {
    const decoded = {...c};
    ['resume','rawAnalysis','rawAnalysisQuestions','rawAnalysisInterview','rawCallQuestions','transcript'].forEach(field => {
      if (decoded[field]) decoded[field] = decoded[field].replace(/\|\|NL\|\|/g, '\n');
    });
    return decoded;
  });
}

// ── Рейтинг кандидатов ───────────────────────────────────────────
// Формат хранения: { [vacId]: [ {text, date, vacTitle, candidateIds}, ... ] }
// Новые записи добавляются в начало массива — так по вакансии хранится
// история рейтингов, а не только последний (старый формат — одиночный
// объект — при первом обращении автоматически переводится в массив).
function getSavedRatings() {
  let r;
  try { r = JSON.parse(localStorage.getItem('crm_ratings') || '{}'); } catch (e) { return {}; }
  let migrated = false;
  Object.keys(r).forEach(vacId => {
    if (r[vacId] && !Array.isArray(r[vacId])) { r[vacId] = [r[vacId]]; migrated = true; }
    // Старые записи (сохранённые до появления candidateIds) не знают, кто в них
    // входил. Разумное предположение: туда вошли все кандидаты, которые сейчас
    // числятся по этой вакансии в ассистенте — иначе все они после обновления
    // кода ошибочно считались бы «непросчитанными».
    (r[vacId] || []).forEach(entry => {
      if (entry && !entry.candidateIds) {
        entry.candidateIds = (state.candidates || [])
          .filter(c => !c.archived && (c.vacancyId === vacId || !c.vacancyId))
          .map(c => c.id);
        migrated = true;
      }
    });
  });
  if (migrated) localStorage.setItem('crm_ratings', JSON.stringify(r));
  return r;
}
function saveRating(vacId, text, candidateIds) {
  const r = getSavedRatings();
  const entry = { text, date: new Date().toLocaleDateString('ru-RU'), vacTitle: (state.vacancies.find(v => v.id === vacId) || {}).title || '', candidateIds: candidateIds || [] };
  r[vacId] = [entry, ...(r[vacId] || [])];
  localStorage.setItem('crm_ratings', JSON.stringify(r));
}
function deleteSavedRating(vacId, index) {
  const r = getSavedRatings();
  if (!r[vacId]) return;
  if (index === undefined) { delete r[vacId]; }
  else { r[vacId].splice(index, 1); if (!r[vacId].length) delete r[vacId]; }
  localStorage.setItem('crm_ratings', JSON.stringify(r));
}

function populateRatingPanel() {
  const sel = document.getElementById('rating-vacancy-select');
  if (sel) {
    sel.innerHTML = state.vacancies.map(v =>
      '<option value="' + v.id + '"' + (v.id === state.currentVacancyId ? ' selected' : '') + '>' + v.title + '</option>'
    ).join('');
    sel.onchange = function(){ renderRatingCandidates(); showSavedRating(); };
  }
  renderRatingCandidates();
  showSavedRating();
}

function showSavedRating() {
  const vacId = document.getElementById('rating-vacancy-select')?.value;
  const el = document.getElementById('rating-result');
  if (!el) return;
  const history = getSavedRatings()[vacId] || [];
  if (!history.length) { el.innerHTML = ''; return; }
  renderRatingHistory(vacId, history, 0);
}

function renderRatingHistory(vacId, history, openIndex) {
  const el = document.getElementById('rating-result');
  if (!el) return;
  const latest = history[0];
  const historyToggle = history.length > 1
    ? '<button class="btn" style="font-size:11px;padding:3px 10px;" onclick="HR.toggleRatingHistoryList()">🕘 История (' + history.length + ')</button>'
    : '';
  el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">' +
    '<span style="font-size:11px;color:var(--text3);">💾 Рейтинг от ' + latest.date + (latest.candidateIds ? ' · ' + latest.candidateIds.length + ' чел.' : '') + '</span>' +
    '<div style="display:flex;gap:6px;">' + historyToggle +
    '<button class="btn btn-danger" style="font-size:11px;padding:3px 10px;" onclick="HR.deleteSavedRatingAndClear(0)">🗑 Удалить</button>' +
    '</div></div>' +
    '<div id="rating-history-list" style="display:none;margin-bottom:10px;border:1px solid var(--border-med);border-radius:var(--radius);"></div>' +
    resultBox('Рейтинг — ' + latest.vacTitle, latest.text);
  el._ratingHistory = history;
  el._ratingVacId = vacId;
}

function toggleRatingHistoryList() {
  const box = document.getElementById('rating-history-list');
  const el = document.getElementById('rating-result');
  if (!box || !el) return;
  if (box.style.display === 'none') {
    const history = el._ratingHistory || [];
    box.innerHTML = history.map((h, i) =>
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid var(--border-light);font-size:12px;">' +
      '<span>' + (i === 0 ? '<b>Текущий</b>' : 'от ' + h.date) + (h.candidateIds ? ' · ' + h.candidateIds.length + ' чел.' : '') + '</span>' +
      '<div style="display:flex;gap:6px;">' +
      (i !== 0 ? '<button class="btn" style="font-size:11px;padding:2px 8px;" onclick="HR.viewHistoricRating(' + i + ')">Открыть</button>' : '') +
      '<button class="btn btn-danger" style="font-size:11px;padding:2px 8px;" onclick="HR.deleteSavedRatingAndClear(' + i + ')">🗑</button>' +
      '</div></div>'
    ).join('');
    box.style.display = 'block';
  } else {
    box.style.display = 'none';
  }
}

function viewHistoricRating(index) {
  const el = document.getElementById('rating-result');
  const history = el?._ratingHistory || [];
  const h = history[index];
  if (!h) return;
  const box = document.getElementById('rating-history-list');
  const wasOpen = box ? box.outerHTML : '';
  el.innerHTML = '<div style="margin-bottom:8px;"><button class="btn" style="font-size:11px;padding:3px 10px;" onclick="HR.showSavedRating()">← Назад к текущему</button> <span style="font-size:11px;color:var(--text3);">Рейтинг от ' + h.date + '</span></div>' + resultBox('Рейтинг — ' + h.vacTitle, h.text);
}

function deleteSavedRatingAndClear(index) {
  const vacId = document.getElementById('rating-vacancy-select')?.value;
  if (!vacId) return;
  if (!confirm('Удалить этот сохранённый рейтинг?')) return;
  deleteSavedRating(vacId, index);
  showSavedRating();
  toast('Рейтинг удалён');
}

function renderRatingCandidates() {
  const vacId = document.getElementById('rating-vacancy-select')?.value;
  const list = document.getElementById('rating-candidates-list');
  if (!list) return;
  // Показываем всех не архивных без красного вердикта
  const candidates = state.candidates.filter(c =>
    !c.archived &&
    c.verdict !== 'red' &&
    (!vacId || c.vacancyId === vacId || !c.vacancyId)
  );
  if (!candidates.length) {
    list.innerHTML = '<div style="padding:16px;color:var(--text3);font-size:13px;text-align:center;">Нет кандидатов по этой вакансии</div>';
    return;
  }
  // «Просчитан» = встречался хоть в одном сохранённом рейтинге по этой вакансии
  // (а не только в самом последнем) — иначе кандидаты, не попавшие в очередной
  // точечный прогон по новым, снова ошибочно считались бы новыми.
  const history = getSavedRatings()[vacId] || [];
  const lastRatedIds = new Set(history.flatMap(h => h.candidateIds || []));
  list.innerHTML = candidates.map(c => {
    const verdict = c.verdict === 'green' ? '🟢' : c.verdict === 'yellow' ? '🟡' : c.verdict === 'red' ? '🔴' : '⚪';
    const hasAnalysis = c.rawAnalysis ? '<span style="color:var(--green);">✓ анализ</span>' : '<span style="color:var(--text3);">без анализа</span>';
    const isUnrated = history.length > 0 && !lastRatedIds.has(c.id);
    const unratedBadge = isUnrated ? '<span style="color:var(--navy);font-weight:600;">🆕 не в рейтинге</span>' : '';
    return '<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--border-light);cursor:pointer;">' +
      '<input type="checkbox" class="rating-checkbox" data-cid="' + c.id + '"' + (isUnrated ? ' data-unrated="1"' : '') + ' style="width:16px;height:16px;cursor:pointer;">' +
      '<span style="flex:1;font-size:13px;">' + verdict + ' ' + c.name + '</span>' +
      '<span style="font-size:11px;">' + (unratedBadge || hasAnalysis) + '</span>' +
      '</label>';
  }).join('');
}

function selectAllForRating() {
  document.querySelectorAll('.rating-checkbox').forEach(cb => cb.checked = true);
}

function selectUnratedForRating() {
  const boxes = document.querySelectorAll('.rating-checkbox');
  let count = 0;
  boxes.forEach(cb => {
    const isUnrated = cb.getAttribute('data-unrated') === '1';
    cb.checked = isUnrated;
    if (isUnrated) count++;
  });
  if (!count) toast('Все текущие кандидаты уже в последнем рейтинге');
  else toast('Выбрано непросчитанных: ' + count);
}

function clearRatingSelection() {
  document.querySelectorAll('.rating-checkbox').forEach(cb => cb.checked = false);
  document.getElementById('rating-result').innerHTML = '';
}

// Рейтинг строится группами по RATING_BATCH_SIZE кандидатов (ограничение по
// токенам одного запроса), после чего результаты групп сводятся в единый
// финальный рейтинг отдельным запросом — так можно оценивать любое число
// кандидатов, а не только 10 за раз.
const RATING_BATCH_SIZE = 8;

function ratingCandBlock(c, i) {
  return '=== КАНДИДАТ ' + (i + 1) + ': ' + c.name + ' ===\n' +
    'Резюме:\n' + (c.resume || 'нет') + '\n' +
    (c.rawAnalysis ? 'Предыдущий анализ:\n' + c.rawAnalysis : '');
}

function callAPIAsync(system, user, loadingEl) {
  return new Promise((resolve, reject) => {
    callAPI({ system, user, loadingEl, onSuccess: resolve, onError: reject });
  });
}

function buildRating() {
  const selected = [...document.querySelectorAll('.rating-checkbox:checked')].map(cb => cb.getAttribute('data-cid'));
  if (selected.length < 2) { toast('Выбери минимум 2 кандидатов'); return; }
  const vacId = document.getElementById('rating-vacancy-select')?.value;
  const vac = state.vacancies.find(v => v.id === vacId);
  const candidates = selected.map(id => state.candidates.find(c => c.id === id)).filter(Boolean);
  const el = document.getElementById('rating-result');
  const btn = document.getElementById('rating-btn');
  btn.disabled = true;
  el.innerHTML = '<div class="empty"><i class="ti ti-loader ti-spin"></i><p>Строю рейтинг...</p></div>';

  const vacContext = vac ? 'ВАКАНСИЯ: ' + vac.title + (vac.desc ? '\nТребования:\n' + vac.desc : '') + (vac.notes ? '\nКомментарии:\n' + vac.notes : '') : '';

  // Автосохранение — результат сохраняется сразу, не дожидаясь отдельного клика,
  // чтобы переход на другую страницу/раздел не терял рейтинг.
  function finish(text) {
    saveRating(vacId, text, candidates.map(c => c.id));
    showSavedRating();
    renderRatingCandidates();
    const note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:11px;color:var(--text3);';
    note.innerHTML = '💾 Сохранено автоматически';
    el.appendChild(note);
    btn.disabled = false;
  }

  function fail(msg) {
    el.innerHTML = errorBox(msg);
    btn.disabled = false;
  }

  const RATING_FORMAT_TAIL = `ФОРМАТ ОТВЕТА:

РЕЙТИНГ:
#1 [ФИО] — X/10
Главный плюс: одна фраза
Главный риск: одна фраза
Решение: Звать первым / Звать / Уточнить / Не рассматривать

(и так для каждого кандидата)

ИТОГ:
Звонить первому: [ФИО]
Пропустить: [ФИО] — если есть явно неподходящие

Максимум 350 слов. Только факты.`;

  if (candidates.length <= RATING_BATCH_SIZE) {
    const prompt = 'Ты опытный рекрутер. Сравни кандидатов и выстрой рейтинг от лучшего к худшему.\n\n' +
      vacContext + '\n\n' + candidates.map(ratingCandBlock).join('\n\n') + '\n\n' + RATING_FORMAT_TAIL;
    callAPI({ system: prompt, user: 'Построй рейтинг.', loadingEl: el, onSuccess: finish, onError: fail });
    return;
  }

  // Батч-режим для больших списков (например 16 кандидатов).
  const batches = [];
  for (let i = 0; i < candidates.length; i += RATING_BATCH_SIZE) batches.push(candidates.slice(i, i + RATING_BATCH_SIZE));

  (async () => {
    try {
      const batchResults = [];
      for (let i = 0; i < batches.length; i++) {
        el.innerHTML = '<div class="empty"><i class="ti ti-loader ti-spin"></i><p>Анализирую группу ' + (i + 1) + ' из ' + batches.length + ' (' + batches[i].length + ' чел.)...</p></div>';
        const batchPrompt = 'Ты опытный рекрутер. Оцени каждого кандидата по вакансии, дай оценку X/10, кратко и только по фактам из резюме.\n\n' +
          vacContext + '\n\n' + batches[i].map(ratingCandBlock).join('\n\n') + '\n\n' +
          'ФОРМАТ ОТВЕТА (для каждого кандидата, порядок как в списке, без сортировки):\n[ФИО] — X/10\nПлюс: одна фраза\nРиск: одна фраза\n\nБез лишних слов.';
        const text = await callAPIAsync(batchPrompt, 'Оцени кандидатов.', el);
        batchResults.push(text);
      }

      el.innerHTML = '<div class="empty"><i class="ti ti-loader ti-spin"></i><p>Свожу итоговый рейтинг по всем ' + candidates.length + ' кандидатам...</p></div>';
      const finalPrompt = 'Ты опытный рекрутер. Ниже — оценки кандидатов по группам (группы оценивались отдельно, поэтому выровняй шкалу между ними по фактам, а не по формальным цифрам). Составь ЕДИНЫЙ рейтинг от лучшего к худшему по всем кандидатам вместе.\n\n' +
        vacContext + '\n\n' + batchResults.map((t, i) => '--- Группа ' + (i + 1) + ' ---\n' + t).join('\n\n') + '\n\n' +
        'ФОРМАТ ОТВЕТА:\n\nРЕЙТИНГ (все ' + candidates.length + ' кандидатов):\n#1 [ФИО] — X/10\nГлавный плюс: одна фраза\nГлавный риск: одна фраза\nРешение: Звать первым / Звать / Уточнить / Не рассматривать\n\n(и так для каждого кандидата, по убыванию)\n\nИТОГ:\nЗвонить первому: [ФИО]\nПропустить: [ФИО] — если есть явно неподходящие\n\nМаксимум 500 слов. Только факты, не выдумывай.';
      const finalText = await callAPIAsync(finalPrompt, 'Собери итоговый рейтинг.', el);
      finish(finalText);
    } catch (e) {
      fail(e.message || String(e));
    }
  })();
}

function syncToSheets() {
  if (state.candidates.some(c => c.resumeBroken)) { syncStatus('⚠️ Часть данных не распаковалась — нажми «Загрузить»', 'err'); return; }
  syncStatus('⏳ Сохраняю...', 'loading');
  fetch(SHEETS_URL, {
    method: 'POST',
    body: JSON.stringify({ action:'save', candidates:encodeForSheets(state.candidates), companies:state.companies, vacancies:state.vacancies, prompts:state.prompts, model:state.model, reviewModel:state.reviewModel, crmUrl:state.crmUrl })
  })
  .then(r => r.json())
  .then(res => { if (res && res.ok) syncStatus('✅ Сохранено', 'ok'); else syncStatus('❌ Ошибка', 'err'); })
  .catch(() => syncStatus('❌ Нет связи', 'err'));
}

function loadFromSheets() {
  syncStatus('⏳ Загружаю...', 'loading');
  const cbName = 'cb_hr_' + Date.now();
  const script = document.createElement('script');
  window[cbName] = function(res) {
    delete window[cbName];
    document.head.removeChild(script);
    if (res && res.ok && res.data) {
      const d = res.data;
      if (d.candidates && d.candidates.length) {
        // Не заменяем локальные данные вслепую: если конкретного кандидата
        // отредактировали локально ПОЗЖЕ, чем пришли данные из таблицы
        // (например, фоновая синхронизация после отказа/архивации ещё не
        // долетела до Google Sheets к моменту этой загрузки) — оставляем
        // локальную версию, чтобы не терять свежие изменения.
        const incoming = decodeFromSheets(d.candidates);
        const localMap = {}; state.candidates.forEach(c => { localMap[c.id] = c; });
        const seenIds = new Set();
        const merged = incoming.map(sc => {
          seenIds.add(sc.id);
          const loc = localMap[sc.id];
          if (loc && loc.updatedAt && (!sc.updatedAt || loc.updatedAt > sc.updatedAt)) return loc;
          return sc;
        });
        // Кандидаты, которых ещё нет в таблице (только что созданы локально,
        // синхронизация не успела долететь) — не теряем их тоже.
        Object.values(localMap).forEach(loc => { if (!seenIds.has(loc.id)) merged.push(loc); });
        state.candidates = merged;
      }
      // Компании и вакансии тоже сливаем, а не заменяем: раньше «Загрузить»
      // подменяло локальный список списком из таблицы, и только что созданная
      // вакансия (ещё не долетевшая до таблицы) пропадала.
      let pushBack = false;
      const mergeById = (incoming, local) => {
        const ids = new Set(incoming.map(x => x.id));
        const extra = (local || []).filter(x => !ids.has(x.id));
        if (extra.length) pushBack = true;
        return incoming.concat(extra);
      };
      if (d.companies && d.companies.length) state.companies = mergeById(d.companies, state.companies);
      if (d.vacancies && d.vacancies.length) state.vacancies = mergeById(d.vacancies, state.vacancies);
      if (d.prompts && Object.keys(d.prompts).length) state.prompts = { ...state.prompts, ...d.prompts };
      if (d.settings) { if (d.settings.model) state.model = d.settings.model; if (d.settings.reviewModel !== undefined && d.settings.reviewModel !== '') state.reviewModel = d.settings.reviewModel; if (d.settings.crmUrl) state.crmUrl = d.settings.crmUrl; }
      save();
      applyLoaded();
      // Показываем всех кандидатов — выбираем первую вакансию если не выбрана
      if (!state.currentVacancyId && state.vacancies.length) {
        state.currentVacancyId = state.vacancies[0].id;
        save();
      }
      renderCandidates();
      syncStatus('✅ Загружено', 'ok');
      if (pushBack) syncToSheets(); // отправляем в таблицу то, чего там ещё не было
    } else { syncStatus('❌ Ошибка загрузки', 'err'); }
  };
  script.src = SHEETS_URL + '?action=read&callback=' + cbName;
  script.onerror = () => { delete window[cbName]; syncStatus('❌ Нет связи', 'err'); };
  document.head.appendChild(script);
}

load();
// Убираем дубли кандидатов (по имени, оставляем с анализом). ВАЖНО: архивные
// карточки (уже отказанные) никогда не трогаем — это история повторных
// откликов, а не случайная дубликация. Раньше повторный отклик того же
// человека на ту же вакансию мог тихо стереться при перезагрузке страницы,
// если старая отказанная карточка была "богаче" данными (с анализом), чем
// свежепришедшая. Дедуп применяем только внутри активных (неархивных) карточек.
(function deduplicateCandidates() {
  const seen = {};
  state.candidates = state.candidates.filter(c => {
    if (!c.name) return true;
    if (c.archived) return true; // история отказов — не трогаем
    const key = c.name + '|' + (c.vacancyId || '');
    if (seen[key]) {
      // Оставляем того у кого больше данных
      const prev = state.candidates.find(x => x.id === seen[key]);
      if (prev && !prev.rawAnalysis && c.rawAnalysis) {
        seen[key] = c.id;
        return true;
      }
      return false;
    }
    seen[key] = c.id;
    return true;
  });
  save();
})();

// Память браузера: при открытии убираем дубли и восстановимую разметку, а если
// места всё равно мало — показываем постоянное предупреждение (не исчезающее).
function storagePercent() { return Math.round(storageUsage() / LS_QUOTA_CHARS * 100); }
function showStorageBanner() {
  const b = document.getElementById('storage-banner');
  if (!b) return;
  const pct = storagePercent();
  if (pct < 90) { b.style.display = 'none'; return; }
  b.style.display = 'flex';
  b.querySelector('.sb-text').textContent = '⚠️ Память браузера заполнена на ' + pct + '%. Скоро перестанет сохраняться.';
}
function openMemorySettings() {
  showPanel('settings');
  setTimeout(() => { const el = document.getElementById('mem-info'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100);
}
(function checkStorageOnStart() {
  const changed = dedupeLogTexts();
  if (changed || storagePercent() > 60) save(); // перезапись со сжатием текстов резюме
  if (storagePercent() > 80) compactAndPersist(1);
  if (storagePercent() > 80) compactAndPersist(2);
  showStorageBanner();
})();

// ── Интеграция с расширением HH — через localStorage ────────────

function applyIncomingResume(payload) {
  if (!payload || !payload.action) return;
  if (payload.action !== 'resume') return;

  const { phone, email, vacancy, resume, ts } = payload;
  let name = payload.name;
  const hhUrl = payload.url || payload.resumeUrl || payload.link || '';
  // Холодный поиск: ФИО скрыто — заводим резюме под служебным именем,
  // чтобы ИИ мог оценить опыт, а контакты вписать после покупки доступа.
  if (!(name && String(name).trim()) && resume) name = anonymousName(payload.resumeId, hhUrl, payload.label);

  // Проверяем что данные свежие (не старше 10 минут)
  if (ts && Date.now() - ts > 600000) return;

  // Переключаем верхний таб на HR, даже если перед этим был открыт раздел CRM —
  // иначе данные подгрузятся в скрытую панель и пользователь увидит то, что было открыто ранее.
  if (typeof switchView === 'function') switchView('hr');

  showPanel('new');

  // Выбираем вакансию
  let vacMatched = false;
  if (vacancy && state.vacancies.length) {
    // Сначала точное совпадение названия — иначе «Инженер ПТО Пермь» из расширения
    // попадёт в первую частично совпавшую вакансию «Инженер ПТО» (другой город)
    const vLower = vacancy.toLowerCase().trim();
    const found = state.vacancies.find(v => v.title.toLowerCase().trim() === vLower)
      || state.vacancies.find(v =>
        v.title.toLowerCase().includes(vLower) ||
        vLower.includes(v.title.toLowerCase())
      );
    if (found) {
      vacMatched = true;
      state.currentVacancyId = found.id;
      document.getElementById('vacancy-select').value = found.id;
      save();
      renderCandidates();
      document.getElementById('no-vacancy-warn').style.display = 'none';
    }
  }

  // Холодный поиск: если это резюме уже есть в ассистенте (по номеру на HH) — не анализируем
  // заново и не тратим деньги, а открываем готовую карточку.
  const rid = payload.resumeId || ((String(hhUrl).match(/resume\/([0-9a-f]{8,})/i) || [])[1] || '');
  if (rid && !(payload.name && String(payload.name).trim())) {
    const prior = state.candidates.find(x => (x.hhUrl || '').includes(rid) && (!state.currentVacancyId || x.vacancyId === state.currentVacancyId));
    if (prior) {
      state.currentCandidateId = prior.id;
      const label = prior.verdict === 'green' ? '🟢 подходит' : prior.verdict === 'yellow' ? '🟡 уточнить' : prior.verdict === 'red' ? '🔴 не подходит' : 'без оценки';
      toast('Это резюме уже есть в ассистенте: ' + label + (prior.archived ? ' (в архиве)' : '') + '. Повторный анализ не запускаю.');
      openCandidate(prior.id);
      if (ts) window._lastAppliedResumeTs = ts;
      localStorage.removeItem('hh_resume_incoming');
      return;
    }
  }

  // Заполняем поля
  if (name) document.getElementById('c-name').value = name;
  if (resume) document.getElementById('c-resume').value = resume;
  renderCandidateHistoryBanner(name);

  if (name || resume) {
    const sub = isAnonName(name) ? 'Резюме без ФИО и контактов — оценка только по опыту' : (phone ? name + ' · ' + phone : (name || 'Данные из расширения'));
    setPdfArea('loaded', 'Резюме загружено с HH.ru', sub);
  }

  // Автосохранение кандидата сразу при получении
  if (name && resume) {
    // Анонимное резюме сверяем ещё и по вакансии: одно и то же резюме можно
    // отдельно оценить под «Прораба» и под «Главного инженера».
    const exists = state.candidates.find(x => x.name === name && !x.archived && (!isAnonName(name) || x.vacancyId === state.currentVacancyId));
    if (!exists) {
      const autoId = 'c_' + Date.now();
      const autoDate = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
      state.candidates.unshift({
        id: autoId, name, resume, date: autoDate, phone: phone || '', email: email || '',
        vacancyId: state.currentVacancyId, archived: false,
        resumeHTML: '', rawAnalysis: '', verdict: '',
        hasQuestions: false, interviewDone: false, addedToCrm: false, qFocus: '', hhUrl: hhUrl || ''
      });
      state.currentCandidateId = autoId;
      save();
      renderCandidates();
      syncToSheets();
    } else {
      // Обновляем резюме если изменилось
      if (resume && !exists.resume) exists.resume = resume;
      if (email && !exists.email) exists.email = email;
      if (phone && !exists.phone) exists.phone = phone;
      if (hhUrl && !exists.hhUrl) exists.hhUrl = hhUrl;
      state.currentCandidateId = exists.id;
      save();
    }
  }

  // Автоанализ (галочка в расширении). Только если вакансия определена
  // однозначно — иначе резюме оценилось бы под чужие требования.
  if (payload.autoAnalyze && resume && state.currentCandidateId) {
    if (vacMatched) {
      const aid = state.currentCandidateId;
      autoAnalyzeCandidate(aid);
      openCandidate(aid); // сразу открываем карточку: анализ идёт здесь, на экране расширения ждать не нужно
    } else {
      const cc = state.candidates.find(x => x.id === state.currentCandidateId);
      if (cc) { cc.autoError = 'Вакансия «' + (vacancy || '—') + '» не найдена в ассистенте'; save(); }
      toast('Автоанализ пропущен: вакансия «' + (vacancy || '—') + '» не найдена в ассистенте — выбери её вручную');
    }
  }

  // Запоминаем timestamp чтобы не применить повторно
  if (ts) window._lastAppliedResumeTs = ts;
  // Чистим после использования
  localStorage.removeItem('hh_resume_incoming');
}

// Читаем данные от расширения HH
function checkIncomingResume() {
  try {
    const raw = localStorage.getItem('hh_resume_incoming');
    if (!raw) return;
    const payload = JSON.parse(raw);
    if (!payload || !payload.ts) return;
    // Данные свежие (не старше 10 минут) и ещё не применялись
    const lastApplied = window._lastAppliedResumeTs || 0;
    if (payload.ts > lastApplied && Date.now() - payload.ts < 600000) {
      applyIncomingResume(payload);
    }
  } catch(e) {}
}

// Проверяем при загрузке
setTimeout(checkIncomingResume, 500);

// Проверка истории при ручном вводе имени в форме нового кандидата (с задержкой)
let _historyCheckTimer = null;
document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('c-name');
  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      clearTimeout(_historyCheckTimer);
      const val = e.target.value;
      _historyCheckTimer = setTimeout(() => renderCandidateHistoryBanner(val), 500);
    });
  }
});

// Слушаем событие от расширения (когда вкладка уже открыта)
window.addEventListener('hh_resume_ready', checkIncomingResume);

// «Открыть в ассистенте» из окна расширения: открываем карточку кандидата
window.addEventListener('hh_open_candidate', () => {
  const id = localStorage.getItem('hh_open_candidate');
  localStorage.removeItem('hh_open_candidate');
  const c = id && state.candidates.find(x => x.id === id);
  if (!c) return;
  if (c.vacancyId && state.currentVacancyId !== c.vacancyId) {
    state.currentVacancyId = c.vacancyId;
    const sel = document.getElementById('vacancy-select'); if (sel) sel.value = c.vacancyId;
  }
  renderCandidates();
  openCandidate(id);
});

// Слушаем postMessage (запасной вариант)
window.addEventListener('message', (e) => {
  if (e.data && e.data.action === 'resume') applyIncomingResume(e.data);
});

return {

  findCandidateHistory,
  saveAnonContacts,
  startRereview,
  fillActualReqDefault,
  stopRereview,
  rrReset,
  rrDismiss,
  rrRestore,
  saveRereviewNote,
  openLeadCandidate,
  compactStorage: compactAndPersist,
  onModelSelect,
  loadGatewayModels,
  memoryCleanup,
  renderMemoryInfo,
  openMemorySettings,
  storageUsage,
  submitFeedback,
  setLeadsFilter,
  rejectLead,
  renderCandidateHistoryBanner,
  addToCRM,
  callAPI,
  parsePDF,
  saveRawResume,
  analyzeChatAnswers,
  saveChatAnswersOnly,
  analyzeInterview,
  analyzeResume,
  applyIncomingResume,
  applyLoaded,
  archiveCandidate,
  archiveFromCRM,
  openInCRM,
  setCandidateSearch,
  buildPrompt,
  buildRating,
  changeVacancy,
  changeVacancyFromCard,
  rejectToCRM,
  renderCompanies,
  addCompany,
  deleteCompany,
  mergeCompany,
  saveCompanyField,
  onVacancyCompanyChange,
  checkIncomingResume,
  clearAllData,
  clearRatingSelection,
  closeModal,
  copyText,
  createVacancy,
  crmExportBox,
  currentCandidate,
  currentVacancy,
  decodeFromSheets,
  deleteCandidate,
  deleteSavedRating,
  deleteSavedRatingAndClear,
  deleteVacancy,
  encodeForSheets,
  errorBox,
  escHtml,
  extractNameFromText,
  extractPhoneFromText,
  fillVacancyForm,
  filteredCandidates,
  generateQuestions,
  generateCallQuestions,
  generateMotivesForVacancy,
  getSavedRatings,
  load,
  loadFromSheets,
  loadPDFJS,
  newVacancy,
  duplicateVacancy,
  onDragLeave,
  onDragOver,
  onDrop,
  onFileSelected,
  onVacancyChange,
  openCandidate,
  populateRatingPanel,
  quickAddToCRM,
  reAnalyzeCandidate,
  renderCandidates,
  renderRatingCandidates,
  renderVacancySelect,
  resetAnalysis,
  resetPrompt,
  resultBox,
  runComparison,
  save,
  savePrompt,
  saveRating,
  saveSettings,
  saveVacancy,
  selectAllForRating,
  selectUnratedForRating,
  toggleRatingHistoryList,
  viewHistoricRating,
  setPdfArea,
  showCompareFromNew,
  showPanel,
  showSavedRating,
  switchTab,
  syncStatus,
  syncToSheets,
  toast,
  toggleArchiveView,
  setArchiveFilter,
  updateCopyBtn,
  vacancyContext
};
})();

// Кандидаты, проанализированные до перехода на объединённое приложение,
// хранят в state.candidates[].resumeHTML уже готовую разметку кнопки
// "Добавить в CRM" со старым вызовом без префикса (onclick="addToCRM(...)").
// Этот глобальный мостик перенаправляет такие вызовы на HR.addToCRM,
// чтобы кнопка у старых кандидатов снова работала.
window.addToCRM = (candidateId) => HR.addToCRM(candidateId);
