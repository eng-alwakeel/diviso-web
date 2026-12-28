export interface BlogArticle {
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  keywords: string[];
  keywordsEn: string[];
  category: 'guides' | 'tips' | 'news' | 'comparisons';
  readTime: number;
  publishDate: string;
  /** Day the content last changed (YYYY-MM-DD). Set it on every content edit; feeds sitemap `<lastmod>` and JSON-LD `dateModified`. */
  updatedDate?: string;
  ogImage?: string;
  content: string;
  contentEn: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "split-energy-bill-flatmates-uk",
    title: "كيف تُقسَّم فاتورة الغاز والكهرباء بين شركاء السكن في بريطانيا؟ رسم ثابت + نصيب استهلاك",
    titleEn: "Splitting the Gas and Electricity Bill With Flatmates When One Works From Home (UK)",
    description: "فاتورة الغاز والكهرباء بين شركاء السكن تتكون من جزئين: رسم ثابت يُقسّم بالتساوي، واستهلاك فعلي يُقسّم حسب نسبة كل شخص. دليل عملي بمثال بالنسب لشريكين أحدهما يعمل من المنزل.",
    descriptionEn: "A UK energy bill has two parts: a fixed standing charge split equally, and usage cost split by each person's share. A practical guide with a percentage worked example for two flatmates when one works from home.",
    keywords: ["تقسيم فاتورة الكهرباء بين شركاء السكن", "تقسيم فاتورة الغاز في الشقة المشتركة", "من يدفع أكثر إذا يعمل من المنزل", "الرسم الثابت في فاتورة الطاقة كيف يقسم", "تقسيم فواتير بريطانيا بين الشركاء", "فاتورة الكهرباء والعمل من المنزل"],
    keywordsEn: ["splitting energy bill with flatmates UK", "gas and electricity bill flatshare", "standing charge split flatmates", "who pays more if working from home bills", "splitting utility bills UK flatshare", "energy bill split working from home"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-12-24",
    content: `
## الإجابة المختصرة

فاتورة الغاز والكهرباء بين شركاء السكن في بريطانيا، خصوصاً لما واحد يعمل من المنزل، تُقسّم بعدل بتقسيمها لجزئين منفصلين: **الرسم الثابت** (standing charge) الذي لا يتغير بكمية الاستخدام يُقسّم بالتساوي بين الجميع، و**تكلفة الاستهلاك الفعلي** (الوحدات المستهلكة) تُقسّم حسب نسبة استخدام كل شخص. من يعمل من المنزل طول النهار يستهلك كهرباء وتدفئة أكثر من زميله الذي يخرج للعمل أغلب اليوم، فنصيبه من جزء الاستهلاك فقط يكون أعلى، بينما الرسم الثابت يبقى متساوياً للجميع.

## لماذا لا تُقسَّم فاتورة الطاقة بالتساوي ببساطة؟

- فاتورة الطاقة في بريطانيا تتكون من جزئين منفصلين: رسم ثابت يومي يُفرض بغض النظر عن كمية الاستهلاك، وتكلفة الوحدات المستهلكة فعلياً
- الرسم الثابت لا يتغير سواء استهلك الشخص كهرباء كثيرة أو قليلة، فتقسيمه بالتساوي بين الجميع منطقي
- تكلفة الاستهلاك تختلف بوضوح بين من يبقى في المنزل طول النهار (يستخدم تدفئة وأجهزة أكثر) ومن يخرج للعمل أغلب الوقت

## مثال عملي: شريكان، أحدهما يعمل من المنزل

شريكا سكن (أ يعمل من المنزل طول أيام الأسبوع، ب يخرج للعمل أغلب الأيام). فاتورة الشهر تتكون من:

- **الرسم الثابت** = 20% من إجمالي الفاتورة، يُقسّم بالتساوي: **10% لكل شخص**
- **تكلفة الاستهلاك** = 80% من إجمالي الفاتورة، موزعة حسب نسبة استخدام كل شخص: أ يستهلك 65% من الوحدات، ب يستهلك 35%

**نصيب كل شخص من جزء الاستهلاك وحده**:
- أ = 65% × 80% = **52%** من إجمالي الفاتورة
- ب = 35% × 80% = **28%** من إجمالي الفاتورة

**نصيب كل شخص الكامل** (الرسم الثابت + الاستهلاك):
- أ = 10% + 52% = **62%**
- ب = 10% + 28% = **38%**
(المجموع = 100%)

لو قُسّمت الفاتورة بالتساوي بينهما بدل هذا الحساب، كل واحد يدفع 50% من الإجمالي — أي أن ب كان سيدفع 50% بدلاً من نصيبه الفعلي 38%، زيادة تقارب 32% عن نصيبه الحقيقي، بينما أ كان سيدفع 50% فقط بدلاً من 62% المستحقة عليه فعلياً.

## كيف تحددون نسبة الاستهلاك بدون عداد منفصل لكل غرفة؟

### الخطوة 1: اتفقوا على نسبة تقديرية قبل وصول أول فاتورة
بناءً على عدد ساعات الوجود الفعلي في المنزل (ساعات العمل من المنزل مقابل ساعات الغياب للعمل بالخارج)، لا بعد وصول الفاتورة والجدال حول رقمها.

### الخطوة 2: وثّقوا الاتفاق كتابياً منذ البداية
نسبة متفق عليها كتابياً تمنع الجدال لاحقاً حول "كم كانت النسبة المتفق عليها فعلاً".

### الخطوة 3: راجعوا النسبة كل بضعة أشهر
خصوصاً مع تغيّر الفصل، لأن استهلاك التدفئة يختلف بشكل كبير بين الشتاء والصيف لمن يبقى في المنزل أغلب اليوم.

## عاملوا الغاز والكهرباء كمصروفين منفصلين

لو كانت الفاتورتان منفصلتين (عداد غاز وعداد كهرباء مستقلان)، الأعدل تسجيلهما كمصروفين منفصلين، كل منهما بنفس منطق التقسيم (رسم ثابت بالتساوي + استهلاك بالنسبة) لكن بنسبته الخاصة. نمط الاستهلاك يختلف بين الاثنين: التدفئة بالغاز ترتفع بشكل أكبر في الشتاء لمن يبقى بالمنزل، بينما الكهرباء (أجهزة، إضاءة، إنترنت) أكثر ثباتاً على مدار السنة.

## ماذا عن فصل الشتاء؟

في أشهر الشتاء، يرتفع استهلاك التدفئة بشكل كبير لمن يبقى في المنزل خلال النهار مقارنة بمن يخرج للعمل، لذا الفرق بين نصيب الشخصين يتسع في الشتاء مقارنة بالصيف. الأفضل مراجعة النسبة المتفق عليها موسمياً بدل تثبيتها طوال السنة دون تغيير.

## أخطاء شائعة عند تقسيم فاتورة الطاقة بين شركاء السكن

- **تقسيم الفاتورة بالتساوي بالكامل**، متجاهلين فرق الاستخدام الفعلي بين من يعمل من المنزل ومن يخرج للعمل
- **تقسيم الرسم الثابت حسب نسبة الاستهلاك** بدل تقسيمه بالتساوي، رغم أنه لا يتغير بكمية الاستخدام
- **تثبيت نسبة الاستهلاك طوال السنة** دون مراجعتها مع تغيّر الفصل
- **معاملة الغاز والكهرباء كفاتورة واحدة بنسبة واحدة** رغم اختلاف نمط استهلاك كل منهما

## كيف يساعد Diviso في هذا الموقف؟

- ✅ تحدد مين يشارك في كل مصروف، فتقسمون الرسم الثابت بالتساوي والاستهلاك بالنسب بشكل منفصل
- ✅ تسجيل فاتورة الطاقة كمصروف واحد بقسمة «نسبة %»، بإدخال نصيب كل شخص الكامل (الجزء الثابت + جزء الاستهلاك)، وتسجيل الغاز والكهرباء كمصروفين منفصلين لو كانا بعدادين مستقلين
- ✅ كل واحد يشوف كم له وكم عليه، ومين يحوّل لمين

## أسئلة شائعة

### كيف نقسم فاتورة الغاز والكهرباء إذا واحد يشتغل من البيت؟
تُقسّم الفاتورة لجزئين: الرسم الثابت يُقسّم بالتساوي بين الجميع، وتكلفة الاستهلاك الفعلي تُقسّم حسب نسبة استخدام كل شخص — فمن يبقى في المنزل أكثر يتحمّل نسبة أعلى من جزء الاستهلاك فقط، لا من الفاتورة كاملة.

### هل الرسم الثابت يُقسّم حسب الاستهلاك أم بالتساوي؟
الرسم الثابت لا يتغير بكمية الاستهلاك، لذا الأعدل تقسيمه بالتساوي بين جميع السكان بغض النظر عن استخدام كل شخص الفعلي.

### كيف نحدد نسبة استخدام كل شخص بدون عداد منفصل؟
اتفقوا على نسبة تقديرية بناءً على عدد ساعات الوجود الفعلي في المنزل، ووثّقوها كتابياً، وراجعوها كل بضعة أشهر خصوصاً مع تغيّر الفصل.

## الخلاصة

فاتورة الطاقة بين شركاء السكن في بريطانيا لما واحد يعمل من المنزل تحتاج تقسيماً من جزئين: رسم ثابت متساوٍ للجميع، واستهلاك فعلي بنسبة كل شخص — لا قسمة واحدة بالتساوي على كل شيء، ومراجعة النسبة موسمياً مع تغيّر الاستهلاك.

**سوّ مجموعتك وارمِ الرابط بالقروب.**
    `,
    contentEn: `
## The Short Answer

Splitting a gas and electricity bill between flatmates in the UK, especially when one person works from home, is fairest when you split it into two separate parts: the **standing charge** (a fixed daily fee that doesn't change with usage) split equally among everyone, and the **actual usage cost** (the units consumed) split by each person's share of usage. Someone who works from home all day uses more heating and electricity than a flatmate who's out at work most of the day, so their share of the usage portion alone should be higher, while the standing charge stays equal for everyone.

## Why Doesn't an Equal Split Work for an Energy Bill?

- A UK energy bill is made up of two separate parts: a daily standing charge that applies regardless of how much is used, and the cost of the units actually consumed
- The standing charge doesn't change whether someone uses a lot of electricity or very little, so splitting it equally among everyone makes sense
- Usage cost clearly differs between someone who stays home all day (using more heating and appliances) and someone who's out at work most of the time

## A Worked Example: Two Flatmates, One Working From Home

Two flatmates share a flat (A works from home all week, B is out at work most days). This month's bill breaks down as:

- **The standing charge** = 20% of the total bill, split equally: **10% each**
- **Usage cost** = 80% of the total bill, split by each person's share of usage: A uses 65% of the units, B uses 35%

**Each person's share of the usage portion alone**:
- A = 65% × 80% = **52%** of the total bill
- B = 35% × 80% = **28%** of the total bill

**Each person's full share** (standing charge plus usage):
- A = 10% + 52% = **62%**
- B = 10% + 28% = **38%**
(Total = 100%)

If the bill were split equally instead of this calculation, each person would pay 50% of the total — meaning B would pay 50% instead of their actual 38% share, about 32% more than their real amount, while A would pay only 50% instead of the 62% they actually owe.

## How Do You Work Out a Usage Split Without a Separate Meter Per Room?

### Step 1: Agree on an Estimated Ratio Before the First Bill Arrives
Base it on actual hours spent at home (hours working from home versus hours away at work), not after the bill arrives and you're arguing over the number.

### Step 2: Put the Agreement in Writing From the Start
A ratio agreed in writing prevents a later argument over "what the agreed ratio actually was."

### Step 3: Review the Ratio Every Few Months
Especially as the season changes, since heating usage differs significantly between winter and summer for whoever stays home most of the day.

## Treat Gas and Electricity as Two Separate Bills

If the two bills are separate (independent gas and electricity meters), it's fairer to log them as two separate expenses, each using the same split logic (an equal standing charge plus usage by percentage) but with its own ratio. Usage patterns differ between the two: gas heating rises much more sharply in winter for whoever stays home, while electricity (appliances, lighting, internet) stays more constant throughout the year.

## What About Winter?

During winter months, heating usage rises significantly for whoever stays home during the day compared to whoever's out at work, so the gap between the two shares widens in winter compared to summer. It's better to review the agreed ratio seasonally rather than fixing it for the whole year without any change.

## Common Mistakes When Splitting an Energy Bill Between Flatmates

- **Splitting the whole bill equally**, ignoring the real usage difference between someone working from home and someone who's out at work
- **Splitting the standing charge by usage share** instead of equally, even though it doesn't change with how much is used
- **Fixing the usage ratio for the whole year** without reviewing it as the season changes
- **Treating gas and electricity as one bill with one ratio**, despite their different usage patterns

## How Diviso Helps With This

- ✅ Lets you decide who's included in each expense, so you can split the standing charge equally and the usage separately by percentage
- ✅ Logs the energy bill as one expense with the "Percent %" split, entering each person's full share (the fixed part plus the usage part), and logs gas and electricity as two separate expenses if they're on independent meters
- ✅ Everyone sees what they're owed and what they owe, and who should pay whom

## Frequently Asked Questions

### How do we split a gas and electricity bill if one of us works from home?
Split the bill into two parts: the standing charge split equally among everyone, and the actual usage cost split by each person's share of usage — so whoever stays home more only carries a higher share of the usage portion, not the whole bill.

### Is the standing charge split by usage or equally?
The standing charge doesn't change with how much is used, so it's fairer to split it equally among everyone in the flat regardless of each person's actual usage.

### How do we work out each person's usage share without a separate meter?
Agree on an estimated ratio based on actual hours spent at home, put it in writing, and review it every few months, especially as the season changes.

## Conclusion

An energy bill between flatmates in the UK when one works from home needs a two-part split: an equal standing charge for everyone, and actual usage split by each person's share — not one single equal split for everything, and a ratio reviewed seasonally as usage changes.

**Set up your group and drop the link in the chat.**
    `
  },
  {
    slug: "split-shared-online-grocery-cart-roommates",
    title: "سلة بقالة أونلاين واحدة للسكن المشترك: كيف تقسمونها حسب طلب كل واحد؟",
    titleEn: "One Shared Online Grocery Cart for Roommates: How to Split It by What Each Person Ordered",
    description: "عند طلب سلة بقالة أو توصيل واحدة للسكن المشترك، نصيب كل شخص يشمل قيمة أصنافه الفعلية وحصته من رسوم التوصيل الثابتة، لا الإجمالي بالتساوي. دليل عملي بمثال بالنسب لثلاثة زملاء يطلبون سلة واحدة.",
    descriptionEn: "When roommates order one shared grocery or delivery cart, each person's fair share includes the value of what they actually ordered plus a share of the flat delivery fee — not an equal split of the total. A practical guide with a percentage worked example for three roommates sharing one cart.",
    keywords: ["تقسيم سلة بقالة أونلاين بين الزملاء", "طلب توصيل مشترك للسكن", "من يدفع رسوم التوصيل في الشقة المشتركة", "تقسيم طلب التوصيل حسب كل شخص", "سلة طلبات واحدة للسكن المشترك", "تقسيم فاتورة البقالة الأونلاين بين السكان"],
    keywordsEn: ["splitting a shared online grocery cart", "roommates one delivery order", "who pays delivery fee shared house", "splitting a grocery delivery order by item", "shared grocery cart roommates", "split online grocery bill roommates"],
    category: "tips",
    readTime: 8,
    publishDate: "2026-12-17",
    updatedDate: "2026-12-26",
    content: `
## الإجابة المختصرة

سلة الطلب المشتركة للسكن (بقالة أونلاين أو توصيل) تُقسّم بعدل عندما يدفع كل شخص **قيمة ما طلبه فعلياً من السلة**، ثم تُضاف حصته من **رسوم التوصيل والخدمة الثابتة** مقسّمة بالتساوي بين كل من شارك في الطلب — لا بالتساوي على إجمالي الفاتورة كاملة. الفرق الجوهري: رسوم التوصيل رسم ثابت لا يتغير بعدد الأصناف، بينما قيمة أصناف كل شخص تختلف باختلاف ما طلبه.

## لماذا لا تُقسّم فاتورة البقالة الأونلاين بالتساوي؟

- **كل شخص يطلب أصنافاً وكميات مختلفة**: شخص يطلب احتياجات أسبوع كامل، وآخر يطلب صنفين فقط، فقسمة الإجمالي على عدد الأشخاص تُحمّل الطالب القليل تكلفة الطالب الكثير
- **رسوم التوصيل والخدمة ثابتة**: لا تتغير سواء طلب الشخص صنفاً واحداً أو عشرة، فتُقسّم بالتساوي بين المشاركين بدل احتسابها على كل أصنافهم بالتناسب
- **بعض الأصناف مشتركة**: منظفات المطبخ أو القهوة التي يستخدمها الجميع لا يجب احتسابها على من أضافها للسلة فقط

## مثال عملي: 3 زملاء يطلبون سلة بقالة واحدة

ثلاثة زملاء سكن أضافوا أصنافهم لسلة توصيل واحدة. قيمة أصناف كل شخص (بدون الرسوم) كانت:

- **الشخص أ**: أصنافه تمثل 45% من إجمالي قيمة الأصناف
- **الشخص ب**: أصنافه تمثل 35%
- **الشخص ج**: أصنافه تمثل 20%

بالإضافة لذلك، فُرضت **رسوم توصيل وخدمة ثابتة** لكامل الطلب تساوي 10% من إجمالي قيمة الأصناف — رسم موحد لا يتغير بعدد أصناف كل شخص، فتُقسّم بالتساوي بين الثلاثة (نحو 3.33% لكل شخص من إجمالي قيمة الأصناف).

**إجمالي الفاتورة** = 100% (أصناف) + 10% (رسوم ثابتة) = 110%.

**نصيب كل شخص من الإجمالي**:
- الشخص أ = 45% (أصنافه) + 3.33% (ثلث الرسم) = 48.33 من 110 ≈ **43.9%**
- الشخص ب = 35% + 3.33% = 38.33 من 110 ≈ **34.8%**
- الشخص ج = 20% + 3.33% = 23.33 من 110 ≈ **21.2%**

لو قُسّمت الفاتورة بالتساوي على الثلاثة بدل هذا الحساب، كل شخص يدفع 33.3% من الإجمالي — أي أن الشخص ج كان سيدفع 33.3% بدلاً من نصيبه الفعلي 21.2%، زيادة تقارب 57% عن نصيبه الحقيقي، بينما الشخص أ كان سيدفع 33.3% فقط بدلاً من 43.9% المستحقة عليه فعلياً. هذا الفرق هو بالضبط ما تصححه القسمة حسب ما طلب كل واحد.

## ماذا عن الأصناف المشتركة التي يستخدمها الجميع؟

لو ضمّت السلة أصنافاً للمطبخ المشترك (صابون أطباق، قهوة، منظفات عامة)، الأعدل فصلها عن أصناف كل شخص الشخصية منذ البداية، وتقسيمها بالتساوي بين كل من يستخدم المطبخ المشترك — لا احتسابها على من أضافها للسلة فقط لأنه صادف أنه من طلبها.

## خطوات عملية قبل الطلب وبعده

### الخطوة 1: سجّلوا من طلب أي صنف أثناء تجهيز السلة
أسهل طريقة تجنب النزاع لاحقاً: كل شخص يرسل قائمة أصنافه قبل إضافتها للسلة الواحدة، بدل محاولة تذكّر ذلك بعد وصول الطلب.

### الخطوة 2: افصلوا الأصناف المشتركة عن الشخصية من البداية
حددوا مسبقاً أي الأصناف للمطبخ المشترك وأيها شخصي، حتى لا يصبح هذا موضع جدل عند الحساب.

### الخطوة 3: احسبوا نصيب كل شخص فور وصول الفاتورة النهائية
لا تنتظروا حتى الطلب التالي؛ احسبوا قيمة أصناف كل شخص وحصته من رسوم التوصيل مباشرة بعد تأكيد الطلب.

## أخطاء شائعة عند تقسيم سلة التوصيل المشتركة

- **قسمة الفاتورة بالتساوي** رغم أن كميات طلب كل شخص متفاوتة بشكل كبير
- **تجاهل فصل الأصناف المشتركة عن الشخصية** مما يجعل من طلبها يتحمّلها وحده
- **تأجيل التحصيل لحين الطلب التالي**، فتتراكم الحصص ويصعب تتبعها

## كيف يساعد Diviso في هذا الموقف؟

- ✅ تحدد مين يشارك في كل مصروف، فتفصلون الأصناف المشتركة عن الشخصية بسهولة
- ✅ تسجيل الطلب كمصروف واحد بقسمة «مبالغ»، بإدخال نصيب كل شخص (قيمة أصنافه + حصته من رسوم التوصيل)
- ✅ كل واحد يشوف كم له وكم عليه، ومين يحوّل لمين

## أسئلة شائعة

### كيف نقسم سلة البقالة الأونلاين بين الزملاء؟
كل شخص يدفع قيمة الأصناف التي طلبها فعلياً، بالإضافة لحصته من رسوم التوصيل والخدمة الثابتة مقسّمة بالتساوي بين كل من شارك في الطلب، لا بالتساوي على إجمالي الفاتورة.

### من يدفع رسوم التوصيل في الطلب المشترك؟
رسوم التوصيل والخدمة الثابتة تُقسّم بالتساوي بين كل من شارك في السلة، لأنها لا تتغير بعدد أو قيمة أصناف كل شخص.

### كيف نتعامل مع الأصناف المشتركة داخل نفس السلة؟
تُفصل عن أصناف كل شخص الشخصية وتُقسّم بالتساوي بين كل من يستخدم المطبخ المشترك، بغض النظر عمّن أضافها فعلياً للسلة.

## الخلاصة

سلة البقالة الأونلاين المشتركة للسكن تحتاج حساباً أدق من "اقسموا الفاتورة على عدد الأشخاص": احسبوا قيمة أصناف كل شخص على حدة، وزّعوا رسوم التوصيل الثابتة بالتساوي، وافصلوا الأصناف المشتركة من البداية.

**سوّ مجموعتك وارمِ الرابط بالقروب.**
    `,
    contentEn: `
## The Short Answer

A shared household delivery cart (online groceries or a delivery order) is split fairly when each person pays **the value of what they actually ordered**, plus a share of the **flat delivery and service fees** split equally among everyone who ordered — not an equal split of the total bill. The key difference: delivery fees are a flat charge that doesn't change with the number of items, while each person's item total differs based on what they actually ordered.

## Why an Equal Split Doesn't Work for a Shared Online Grocery Cart

- **Everyone orders different items and quantities**: one person orders a full week's groceries while another orders just two items, so dividing the total by headcount makes the light orderer subsidize the heavy one
- **Delivery and service fees are flat**: they don't change whether someone ordered one item or ten, so they should be split equally among participants instead of proportionally added to each person's items
- **Some items are shared**: kitchen staples like dish soap or coffee that everyone uses shouldn't be charged only to whoever happened to add them to the cart

## A Worked Example: 3 Roommates Ordering One Shared Grocery Cart

Three roommates added their items to one shared delivery cart. Each person's item value (before fees) was:

- **Person A**: their items represent 45% of the total item value
- **Person B**: their items represent 35%
- **Person C**: their items represent 20%

On top of that, a **flat delivery and service fee** for the whole order equal to 10% of the total item value was charged — a uniform fee that doesn't change based on how many items each person ordered, so it's split equally among the three (about 3.33% each, of the total item value).

**Total bill** = 100% (items) + 10% (flat fee) = 110%.

**Each person's share of the total**:
- Person A = 45% (their items) + 3.33% (a third of the fee) = 48.33 of 110 ≈ **43.9%**
- Person B = 35% + 3.33% = 38.33 of 110 ≈ **34.8%**
- Person C = 20% + 3.33% = 23.33 of 110 ≈ **21.2%**

If the bill were instead split equally among the three, each person would pay 33.3% of the total — meaning Person C would have paid 33.3% instead of their actual 21.2% share, about 57% more than their real amount, while Person A would have paid only 33.3% instead of the 43.9% they actually owe. That gap is exactly what splitting by what each person ordered corrects.

## What About Shared Items Everyone Uses?

If the cart includes items for the shared kitchen (dish soap, coffee, general cleaning supplies), it's fairer to separate them from each person's personal items from the start, and split them equally among everyone who uses the shared kitchen — not charge them to whoever happened to add them to the cart.

## A Practical Path Before and After Ordering

### Step 1: Log Who Ordered What While Building the Cart
The easiest way to avoid a later dispute: each person sends their item list before it's added to the shared cart, instead of trying to recall it after the order arrives.

### Step 2: Separate Shared Items From Personal Items Upfront
Agree in advance on which items are for the shared kitchen and which are personal, so it isn't up for debate when it's time to calculate shares.

### Step 3: Calculate Each Person's Share the Moment the Final Bill Arrives
Don't wait for the next order; calculate each person's item value plus their share of the delivery fee right after the order is confirmed.

## Common Mistakes When Splitting a Shared Delivery Cart

- **Splitting the bill equally** even though order quantities differ significantly between roommates
- **Ignoring the separation of shared items from personal ones**, leaving whoever added them to bear the cost alone
- **Delaying collection until the next order**, which lets shares pile up and makes them harder to track

## How Diviso Helps With This

- ✅ Lets you decide who's included in each expense, so separating shared items from personal ones is easy
- ✅ Logs the order as one expense with the "Amounts" split, where you enter each person's share (their items plus their part of the delivery fee)
- ✅ Everyone sees what they're owed and what they owe, and who should pay whom

## Frequently Asked Questions

### How do we split a shared online grocery cart between roommates?
Each person pays the value of the items they actually ordered, plus their share of the flat delivery and service fees split equally among everyone who ordered — not an equal split of the total bill.

### Who pays the delivery fee on a shared order?
The flat delivery and service fee is split equally among everyone who shared the cart, since it doesn't change based on how many or how valuable each person's items are.

### How do we handle shared items inside the same cart?
They're separated from each person's personal items and split equally among everyone who uses the shared kitchen, regardless of who actually added them to the cart.

## Conclusion

A shared household online grocery cart needs a more precise calculation than "just divide the bill by headcount": calculate each person's item value individually, split the flat delivery fee equally, and separate shared items from the start.

**Set up your group in Diviso and drop the link in your group chat.**
    `
  },
  {
    slug: "split-group-flight-booking-one-card",
    title: "شخص حجز طيران المجموعة ببطاقته: كيف تُسترد الحصص والرسوم؟",
    titleEn: "One Person Booked the Group's Flights on Their Card: How Do You Recover Shares and Fees?",
    description: "عند حجز طيران المجموعة ببطاقة شخص واحد، نصيب كل فرد يشمل سعر تذكرته وحصته من رسوم الحجز، لا سعر التذكرة فقط. دليل عملي بمثال بالنسب لتوزيع الرسوم الثابتة وأسعار التذاكر المختلفة.",
    descriptionEn: "When one person books a group's flights on their own card, each person's share includes their ticket price plus a share of the booking fees — not just the ticket price alone. A practical guide with a percentage worked example for splitting flat fees and differently priced tickets.",
    keywords: ["تقسيم حجز طيران المجموعة", "من يرد المبلغ لحامل البطاقة", "رسوم حجز الطيران كيف تقسم", "استرداد نصيب تذكرة الطيران من المجموعة", "حجز تذاكر جماعية ببطاقة واحدة", "تقسيط حجز الطيران بين الأصدقاء"],
    keywordsEn: ["splitting a group flight booking cost", "who pays back the card holder for flights", "how to split airline booking fees", "recovering a flight ticket share from the group", "booking group flights on one card", "splitting flight installments between friends"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-12-08",
    updatedDate: "2026-12-11",
    content: `
## الإجابة المختصرة

عند حجز طيران المجموعة ببطاقة شخص واحد، نصيب كل فرد يجب أن يشمل **سعر تذكرته + حصته من أي رسوم إضافية** (رسوم حجز، رسوم تحويل عملة، رسوم تقسيط إن وُجدت) — لا سعر التذكرة فقط. الفرق الجوهري هنا أن رسوم الحجز غالباً **رسم ثابت لكامل الحجز**، فتُقسّم بالتساوي بين المشاركين، بينما أسعار التذاكر نفسها قد تختلف من شخص لآخر فتُحسب كل تذكرة على حدة.

## لماذا تختلف حصة كل شخص عن سعر تذكرته فقط؟

- **رسوم خدمة الحجز**: غالباً رسم ثابت يُفرض مرة واحدة على كامل عملية الحجز، لا على كل تذكرة بشكل نسبي
- **رسوم تحويل العملة**: إذا كانت بطاقة حامل الحجز بعملة مختلفة عن عملة شركة الطيران، تُضاف نسبة تحويل على الإجمالي
- **رسوم التقسيط**: لو دُفع الحجز بالتقسيط (بطاقة ائتمان أو تطبيق تقسيط)، قد تُضاف رسوم تقسيط منفصلة
- **اختلاف سعر التذكرة نفسها**: مواعيد حجز مختلفة أو اختيار مقعد مختلف يجعلان تذكرة كل شخص بسعر مختلف قليلاً

## مثال عملي: 4 أشخاص يحجزون رحلة جماعية ببطاقة واحدة

شخص واحد (الشخص د) حجز 4 تذاكر ببطاقته. أسعار التذاكر الفردية تختلف قليلاً:

- **الشخص أ**: تذكرته تمثل 30% من إجمالي سعر التذاكر
- **الشخص ب**: تذكرته تمثل 25%
- **الشخص ج**: تذكرته تمثل 25%
- **الشخص د** (حامل البطاقة): تذكرته تمثل 20%

بالإضافة لذلك، فُرض **رسم خدمة حجز ثابت** لكامل العملية يساوي 8% من إجمالي سعر التذاكر — هذا الرسم لا يتغير بتغير سعر كل تذكرة، فيُقسّم بالتساوي بين الأربعة (2% لكل شخص من إجمالي سعر التذاكر).

**إجمالي التكلفة** = 100% (تذاكر) + 8% (رسم ثابت) = 108%.

**نصيب كل شخص من الإجمالي**:
- الشخص أ = 30% (تذكرته) + 2% (ربع الرسم) = 32 من 108 ≈ **29.6%**
- الشخص ب = 25% + 2% = 27 من 108 ≈ **25.0%**
- الشخص ج = 25% + 2% = 27 من 108 ≈ **25.0%**
- الشخص د = 20% + 2% = 22 من 108 ≈ **20.4%**

لاحظوا أن حصة الرسم الثابت واحدة لكل شخص (2% من إجمالي سعر التذاكر)، بينما حصة التذكرة نفسها تختلف — هذا ما يجعل "القسمة بالتساوي على الإجمالي كله" غير دقيقة هنا.

## كيف تتعاملون مع التغيير أو الإلغاء بعد الحجز؟

### إذا انسحب شخص بعد الحجز
غالباً رسوم الإلغاء أو التغيير تُفرض على تذكرة ذلك الشخص فقط، فيتحمّلها هو، لا المجموعة كاملة — إلا إذا كان الاتفاق المسبق مختلفاً.

### إذا تغيّر موعد الرحلة لكل المجموعة
رسوم التغيير الجماعي (لو فُرضت دفعة واحدة على الحجز كامل) تُقسّم بنفس منطق رسم الحجز الأصلي: بالتساوي بين كل من بقي في الحجز.

## خطوات عملية لتحصيل النصيب من المجموعة

### الخطوة 1: احسبوا نصيب كل شخص فور تأكيد الحجز
لا تنتظروا حتى موعد الرحلة؛ احسبوا سعر كل تذكرة + حصتها من الرسوم الثابتة مباشرة بعد الحجز.

### الخطوة 2: حدد موعداً واضحاً للتحصيل
خصوصاً لو كان الحجز بالتقسيط، يجب تحصيل نصيب كل شخص قبل موعد كل دفعة، لا بعده.

### الخطوة 3: سجّلوا من دفع ومتى
توثيق الدفعات لحظة حدوثها يمنع النزاع لاحقاً حول من سدّد نصيبه بالفعل.

## أخطاء شائعة عند حجز طيران المجموعة ببطاقة واحدة

- **قسمة الرسوم الثابتة بالتناسب مع سعر التذكرة** بدلاً من تقسيمها بالتساوي، رغم أنها رسم موحد لكل الحجز
- **الانتظار حتى موعد السفر لتحصيل النصيب**، مما يصعّب المتابعة لو تأخر أحدهم
- **عدم توضيح من يتحمل رسوم الإلغاء أو التغيير مسبقاً**، فيصبح موضع خلاف لاحقاً

## كيف يساعد Diviso في هذا الموقف؟

- ✅ تسجيل الحجز كمصروف واحد بقسمة «مبالغ» أو «نسبة %»، مع إدخال نصيب كل شخص (تذكرته + حصته من الرسم الثابت)
- ✅ عرض نصيب كل شخص بوضوح فور الحجز، لا بعد السفر
- ✅ واجهة عربية أصلية وريال سعودي

## أسئلة شائعة

### هل تُقسَّم رسوم الحجز بالتساوي أم حسب سعر التذكرة؟
رسوم الخدمة الثابتة التي تُفرض مرة واحدة على كامل الحجز تُقسّم بالتساوي بين المشاركين، أما سعر كل تذكرة فيُحسب على حدة حسب سعره الفعلي.

### من يدفع رسوم الإلغاء إذا انسحب أحد المشاركين؟
عادة يتحمّل الشخص المنسحب رسوم إلغاء أو تغيير تذكرته فقط، لا المجموعة كاملة، إلا لو اتُّفق على ترتيب مختلف قبل الحجز.

### متى يجب تحصيل النصيب من المجموعة؟
الأفضل تحصيل نصيب كل شخص فور تأكيد الحجز، وقبل موعد كل دفعة لو كان الحجز بالتقسيط، لا بعد السفر.

## الخلاصة

حجز طيران المجموعة ببطاقة واحدة يحتاج حساباً أدق من "اقسموا المبلغ على عدد الأشخاص": احسبوا سعر كل تذكرة على حدة، وزّعوا الرسوم الثابتة بالتساوي، وحصّلوا النصيب فور الحجز لا بعد السفر.

**سوّ مجموعتك في Diviso الآن وأضف أول مصروف.**
    `,
    contentEn: `
## The Short Answer

When one person books a group's flights on their own card, each person's share should include **their ticket price plus a share of any extra fees** (booking fees, currency conversion fees, installment fees if applicable) — not just the ticket price alone. The key difference here is that booking fees are often **a flat charge for the whole booking**, split equally among participants, while the ticket prices themselves can differ from person to person and are calculated individually.

## Why Does Each Person's Share Differ From Their Ticket Price Alone?

- **Booking service fees**: usually a flat charge applied once to the entire booking, not proportionally to each ticket
- **Currency conversion fees**: if the booking card's currency differs from the airline's, a conversion percentage is added to the total
- **Installment fees**: if the booking was paid in installments (a credit card plan or a BNPL app), separate installment fees may apply
- **Different ticket prices themselves**: different booking times or seat selections mean each person's ticket can cost a slightly different amount

## A Worked Example: 4 People Booking a Group Trip on One Card

One person (Person D) booked 4 tickets on their card. The individual ticket prices differ slightly:

- **Person A**: their ticket represents 30% of the total ticket price
- **Person B**: their ticket represents 25%
- **Person C**: their ticket represents 25%
- **Person D** (the card holder): their ticket represents 20%

On top of that, a **flat booking service fee** for the whole transaction equal to 8% of the total ticket price was charged — this fee doesn't change based on each ticket's price, so it's split equally among the four (2% each, of the total ticket price).

**Total cost** = 100% (tickets) + 8% (flat fee) = 108%.

**Each person's share of the total**:
- Person A = 30% (their ticket) + 2% (a quarter of the fee) = 32 of 108 ≈ **29.6%**
- Person B = 25% + 2% = 27 of 108 ≈ **25.0%**
- Person C = 25% + 2% = 27 of 108 ≈ **25.0%**
- Person D = 20% + 2% = 22 of 108 ≈ **20.4%**

Notice that the flat fee's share is the same for everyone (2% of the total ticket price), while each person's ticket share differs — which is exactly why splitting the whole total equally isn't accurate here.

## How Do You Handle a Change or Cancellation After Booking?

### If One Person Drops Out After Booking
Cancellation or change fees are usually charged on that person's own ticket only, so they bear it alone, not the whole group — unless a different arrangement was agreed beforehand.

### If the Trip Date Changes for the Whole Group
A group-wide change fee (if charged once on the entire booking) is split using the same logic as the original booking fee: equally among whoever remains on the booking.

## A Practical Path for Collecting Shares From the Group

### Step 1: Calculate Each Person's Share the Moment the Booking Is Confirmed
Don't wait until the trip date; calculate each ticket's price plus its share of the flat fees right after booking.

### Step 2: Set a Clear Collection Deadline
Especially if the booking was paid in installments, each person's share should be collected before every due date, not after.

### Step 3: Log Who Paid and When
Documenting payments as they happen prevents later disputes over who actually settled their share.

## Common Mistakes When Booking Group Flights on One Card

- **Splitting the flat fee proportionally to ticket price** instead of equally, even though it's a single uniform charge for the whole booking
- **Waiting until the trip date to collect shares**, which makes following up harder if someone falls behind
- **Not clarifying upfront who bears cancellation or change fees**, which turns into a dispute later

## How Diviso Helps With This

- ✅ Logs the booking as one expense with the "Amounts" or "Percent %" split, where you enter each person's share (their ticket plus their part of the flat fee)
- ✅ Clearly shows each person's share right after booking, not after the trip
- ✅ A native Arabic interface and Saudi Riyal

## Frequently Asked Questions

### Is the booking fee split equally or by ticket price?
A flat service fee charged once for the whole booking is split equally among participants, while each ticket's price is calculated individually based on its actual cost.

### Who pays the cancellation fee if a participant drops out?
Usually the person who drops out bears their own ticket's cancellation or change fee alone, not the whole group, unless a different arrangement was agreed before booking.

### When should shares be collected from the group?
Ideally right after the booking is confirmed, and before each due date if the booking is paid in installments — not after the trip.

## Conclusion

Booking group flights on one card needs a more precise calculation than "just divide the total by headcount": calculate each ticket individually, split flat fees equally, and collect shares right after booking, not after the trip.

**Create your group in Diviso now and add your first expense.**
    `
  },
  {
    slug: "split-shared-drinking-water-gallons-roommates",
    title: "قوارير الماء (5 جالون) في السكن المشترك: صندوق شهري أم بالدور؟",
    titleEn: "Shared Drinking Water Jugs in a Shared House: A Monthly Fund or Taking Turns?",
    description: "في السكن المشترك، شراء قوارير الماء يُدار بطريقتين: صندوق شهري ثابت يُستخدم عند الحاجة، أو شراء بالتناوب بين الزملاء. أيهما أعدل يعتمد على مدى تقارب استهلاك كل شخص. دليل عملي بمثال لأربعة زملاء.",
    descriptionEn: "In a shared house, buying drinking water jugs is usually managed one of two ways: a fixed monthly fund used as needed, or taking turns buying. Which is fairer depends on how similar each roommate's actual consumption is. A practical guide with a 4-roommate example.",
    keywords: ["قوارير الماء في السكن المشترك", "تقسيم قوارير الماء بين الزملاء", "صندوق الماء الشهري للشقة", "شراء قوارير الماء بالتناوب", "تقسيم فاتورة الماء المعدني بين السكان", "من يشتري قارورة الماء في الشقة"],
    keywordsEn: ["splitting water jug costs roommates", "shared water cooler bottle cost roommates", "monthly water fund shared house", "taking turns buying water jugs", "who buys the water bottle apartment", "split 5 gallon water cost roommates"],
    category: "tips",
    readTime: 9,
    publishDate: "2026-11-22",
    content: `
## الإجابة المختصرة

أفضل طريقة لإدارة شراء قوارير الماء في السكن المشترك تعتمد على **مدى تقارب استهلاك الزملاء**: نظام **"الصندوق الشهري"** (مساهمة ثابتة شهرية تُستخدم عند الحاجة) يناسب المجموعات ذات الاستهلاك المتقارب أو غير المنتظم، بينما نظام **"الدور"** (كل شخص يشتري قارورة بالتناوب) يناسب فقط من يستهلكون كميات متقاربة تقريباً — وإلا يصبح غير عادل مع الوقت.

## الطريقة الأولى: صندوق شهري ثابت

كل شخص يساهم بحصة متساوية (أو متناسبة مع استهلاكه) في صندوق مشترك شهري. أي زميل متوفر وقت انتهاء القارورة يشتري الجديدة من هذا الصندوق ويسجل المصروف، بدل أن ينتظر دوره أو يدفع من جيبه الخاص.

## الطريقة الثانية: الشراء بالتناوب (الدور)

لا يوجد صندوق منفصل؛ كل مرة تنتهي القارورة، يشتري الشخص التالي في ترتيب معروف للجميع قارورة جديدة على حسابه، ثم يأتي دور من بعده في المرة القادمة.

## مثال عملي: 4 زملاء سكن ونظام الدور

4 زملاء يتشاركون موزّع ماء، باستهلاك شهري إجمالي يمثل **100% من الكمية المستخدمة**، موزّع بينهم بشكل غير متساوٍ:

- **الزميل أ**: يعمل من المنزل، يستهلك **40%** من الكمية الشهرية
- **الزميل ب**: يستهلك **25%**
- **الزميل ج**: يستهلك **20%**
- **الزميل د**: يسافر كثيراً، يستهلك **15%** فقط

لو استخدموا **نظام الدور** لشهر كامل (كل واحد يشتري بالتناوب، أي كل شخص يدفع 25% من إجمالي التكلفة بغض النظر عن استهلاكه الفعلي)، فإن الفرق بين ما استهلكه كل شخص وما دفعه فعلياً يكون:

- الزميل أ: استهلك 40% لكن دفع 25% → **استهلك أكثر مما دفع بنسبة 15%**
- الزميل ب: استهلك 25% ودفع 25% → **متوازن تماماً**
- الزميل ج: استهلك 20% لكن دفع 25% → **دفع أكثر مما استهلك بنسبة 5%**
- الزميل د: استهلك 15% لكن دفع 25% → **دفع أكثر مما استهلك بنسبة 10%**

هذا يوضح أن نظام الدور البسيط يصبح غير عادل بوضوح كلما اختلف الاستهلاك الفعلي بين الزملاء — الزميل د يدفع ضعف نصيبه الحقيقي تقريباً، بينما الزميل أ يستفيد أكثر مما يدفع.

## متى تتسوّى الحسبة؟

### مراجعة شهرية ثابتة
حددوا يوماً ثابتاً من كل شهر لمراجعة من اشترى كم، ومقارنتها بالاستهلاك التقريبي لكل شخص.

### عند تغيّر واضح في جدول أحد الزملاء
لو بدأ أحدهم العمل من المنزل أو سافر لفترة طويلة، هذا وقت مناسب لإعادة النظر في طريقة التقسيم بدل الانتظار لمراجعة شهرية فقط.

### عند ملاحظة فرق واضح بين من يشتري أكثر ومن يستهلك أكثر
إذا تكرر أن نفس الشخص يشتري أغلب القوارير دون أن يكون الأكثر استهلاكاً، فهذا مؤشر للتحول من الدور إلى الصندوق الشهري.

## من يشتري القارورة الجديدة؟

### في نظام الصندوق
أي شخص متوفر وقت الحاجة يشتري القارورة ويسجل المصروف، والمبلغ يُخصم من الصندوق المشترك لا من جيبه الخاص.

### في نظام الدور
الشخص التالي في ترتيب معروف ومكتوب للجميع، لتجنب النزاع حول "دور من فعلاً".

## أخطاء شائعة عند تقسيم تكلفة قوارير الماء

- **الاستمرار بنظام الدور المتساوي رغم فرق واضح في الاستهلاك بين الزملاء**
- **عدم تسجيل من اشترى آخر قارورة**، فيضيع ترتيب الدور ويتكرر النقاش حوله
- **تأخير مراجعة الحسبة لفترة طويلة**، فتتراكم الفروقات الصغيرة حتى تصبح مبلغاً يصعب تذكّر تفاصيله

## كيف يساعد Diviso في هذا الموقف؟

- ✅ تسجيل كل قارورة وشرائها لحظة الشراء، ومن دفعها
- ✅ عرض نصيب كل شخص بوضوح، سواء بالتساوي أو حسب نسبة استهلاكه
- ✅ واجهة عربية أصلية وريال سعودي

## أسئلة شائعة

### هل نظام الدور عادل دائماً في شراء قوارير الماء؟
لا، نظام الدور عادل فقط عندما يكون استهلاك جميع الزملاء متقارباً تقريباً. إذا اختلف الاستهلاك بوضوح، فالأعدل التحول لصندوق شهري يراعي نسبة استهلاك كل شخص الفعلية.

### كل كم مدة يجب مراجعة حسبة قوارير الماء؟
الأفضل مراجعة شهرية ثابتة في موعد معروف، بالإضافة لمراجعة فورية عند أي تغيّر واضح في جدول أو استهلاك أحد الزملاء.

### ما الفرق بين نظام الصندوق ونظام الدور؟
نظام الصندوق يعتمد على مساهمة ثابتة شهرية تُستخدم عند الحاجة من أي شخص متوفر، بينما نظام الدور يعتمد على شراء كل شخص قارورة على حسابه بالتناوب دون صندوق منفصل.

## الخلاصة

اختيار طريقة شراء قوارير الماء في السكن المشترك يعتمد على مدى تقارب استهلاك الزملاء: الدور المتساوي يناسب الاستهلاك المتقارب فقط، بينما الصندوق الشهري مع تسجيل الاستهلاك الفعلي يناسب الفروقات الواضحة بين الزملاء.

**سجّل كل قارورة ماء ومن اشتراها في Diviso، ودع التطبيق يوضح نصيب كل شخص بدقة.**
    `,
    contentEn: `
## The Short Answer

The best way to manage buying drinking water jugs in a shared house depends on **how similar roommates' actual consumption is**: a **"monthly fund" system** (a fixed monthly contribution used as needed) suits groups with similar or irregular consumption, while a **"taking turns" system** (each person buys a jug in rotation) only works fairly for roommates who drink roughly the same amount — otherwise it becomes unfair over time.

## Method 1: A Fixed Monthly Fund

Each person contributes an equal (or usage-proportional) share to a shared monthly fund. Whoever is available when a jug runs out buys the new one from that fund and logs the expense, instead of waiting for their turn or paying out of pocket.

## Method 2: Taking Turns (Rotation)

There's no separate fund; each time a jug runs out, the next person in a known order buys a new one on their own, then it's the next person's turn the following time.

## A Worked Example: 4 Roommates and a Rotation System

4 roommates share a water dispenser, with total monthly consumption representing **100% of the amount used**, split unevenly between them:

- **Roommate A**: works from home, drinks **40%** of the monthly amount
- **Roommate B**: drinks **25%**
- **Roommate C**: drinks **20%**
- **Roommate D**: travels frequently, drinks only **15%**

If they used a **rotation system** for a full month (each person buys in turn, meaning each pays 25% of the total cost regardless of actual consumption), the gap between what each person consumed and what they actually paid looks like this:

- Roommate A: consumed 40% but paid 25% → **consumed 15% more than they paid for**
- Roommate B: consumed 25% and paid 25% → **exactly balanced**
- Roommate C: consumed 20% but paid 25% → **paid 5% more than they consumed**
- Roommate D: consumed 15% but paid 25% → **paid 10% more than they consumed**

This shows that a simple rotation system becomes clearly unfair once actual consumption differs between roommates — Roommate D ends up paying nearly double their real share, while Roommate A benefits more than they pay for.

## When Should You Settle Up?

### A Fixed Monthly Review
Pick a fixed day each month to review who bought how much, and compare it to each person's approximate consumption.

### When a Roommate's Schedule Clearly Changes
If someone starts working from home or travels for an extended period, that's a good time to revisit the splitting method rather than waiting for the next monthly review.

### When You Notice a Clear Gap Between Who Buys and Who Drinks More
If the same person keeps buying most of the jugs without being the highest consumer, that's a sign to switch from rotation to a monthly fund.

## Who Buys the New Jug?

### Under the Fund System
Whoever is available when it's needed buys the jug and logs the expense, with the amount deducted from the shared fund rather than their own pocket.

### Under the Rotation System
The next person in a clear, written order everyone knows, to avoid arguments over whose turn it actually is.

## Common Mistakes When Splitting Water Jug Costs

- **Sticking with an equal rotation despite a clear consumption gap between roommates**
- **Not logging who bought the last jug**, which loses track of whose turn it is and causes repeated disputes
- **Delaying the review for too long**, letting small differences pile up into an amount nobody remembers the details of

## How Diviso Helps With This

- ✅ Logs each jug purchase the moment it happens, and who paid for it
- ✅ Clearly shows each person's share, whether split equally or by consumption percentage
- ✅ A native Arabic interface and Saudi Riyal

## Frequently Asked Questions

### Is a rotation system always fair for buying water jugs?
No, a rotation system is only fair when all roommates' consumption is roughly similar. If consumption clearly differs, it's fairer to switch to a monthly fund that accounts for each person's actual usage percentage.

### How often should you review the water jug costs?
Ideally a fixed monthly review on a set date, plus an immediate review whenever a roommate's schedule or consumption clearly changes.

### What's the difference between a fund system and a rotation system?
A fund system relies on a fixed monthly contribution used as needed by whoever is available, while a rotation system relies on each person buying a jug on their own in turn, with no separate fund.

## Conclusion

Choosing how to buy drinking water jugs in a shared house depends on how similar roommates' consumption actually is: an equal rotation only works for similar consumption, while a monthly fund that tracks actual usage fits clear differences between roommates.

**Log every water jug and who bought it in Diviso, and let the app show each person's exact share.**
    `
  },
  {
    slug: "ask-friend-to-pay-back-money-politely",
    title: "أسلوب طلب الفلوس من صديقك بدون إحراج: 5 رسائل جاهزة ومتى ترسلها",
    titleEn: "How to Ask a Friend for Money Back Politely: 5 Ready Messages and When to Send Them",
    description: "تبي فلوسك من صديق بدون ما تخرب العلاقة؟ 5 رسائل جاهزة حسب الموقف، ومتى ترسلها، وكيف تذكر المبلغ بلطف بدل تذكير عام.",
    descriptionEn: "Want your money back without making it awkward? 5 ready messages for different situations, when to send them, and how to name the amount politely instead of a vague reminder.",
    keywords: ["كيف تطالب صديقك بفلوسك", "تذكير صديق بالدين بدون إحراج", "عبارات لتذكير صديقك بالفلوس", "متى تطلب فلوسك من صديقك", "كيف اطلب حقي من صاحبي بأدب", "تسجيل الدين مع الأصدقاء"],
    keywordsEn: ["how to ask a friend to pay you back", "polite way to remind a friend about money owed", "scripts to ask a friend for money back", "when to ask a friend to pay back a loan", "reminder message for money a friend owes you", "how to avoid awkwardness asking for money back"],
    category: "tips",
    readTime: 8,
    publishDate: "2026-11-15",
    updatedDate: "2026-12-22",
    content: `
## الإجابة المختصرة

أسلوب طلب الفلوس بدون إحراج هو إرسال رسالة محددة تذكر المبلغ وتاريخه بوضوح، بدل تذكير عام مفتوح. هذا يعتمد على الجمع بين **توقيتين محددين** (قريب من وقت المصروف نفسه، أو قبل مناسبة جديدة تحتاج دفعة إضافية) و**عبارة واضحة تذكر المبلغ والسياق بالتحديد**، بدلاً من تذكير عام يترك الباب مفتوحاً للتأجيل. الإحراج يحصل عادة بسبب غياب هذين العنصرين معاً، لا بسبب طلب الفلوس نفسه.

## كيف تطلب فلوسك من شخص بدون إحراج؟ (رسالة واتساب جاهزة)

### رسالة لشخص اطلبه فلوس
"السلام عليكم، حبيت أذكّرك بمبلغ [المبلغ] الخاص بـ[السبب] بتاريخ [التاريخ]، تقدر ترسله لي وقت ما يصير عندك مجال؟ وتسلم."

### رسالة عامة لتذكير سريع
"بس تذكير بسيط بمبلغ [المبلغ] من [السبب]، أرسله لي إذا تقدر، ولك الشكر."

## لماذا يصعب طلب الفلوس من الأصدقاء؟

- **عدم وجود مبلغ محدد مسجل**: لو المبلغ غير واضح من البداية، يصعب طلبه بثقة لاحقاً
- **الخوف من إفساد العلاقة**: كثيرون يفضّلون السكوت على خسارة مبلغ بدلاً من المخاطرة بصداقة
- **الانتظار فترة طويلة قبل الطلب**: كل أسبوع يمر يجعل التذكير يبدو أصعب وأكثر إحراجاً

## التوقيت المناسب: متى تطلب فلوسك؟

### خلال 24 إلى 48 ساعة من المصروف نفسه
التذكير القريب من وقت المصروف يبدو جزءاً طبيعياً من تسوية الحساب، لا "طلباً" منفصلاً يحتاج مناسبة خاصة.

### قبل مناسبة جديدة تحتاج دفعة إضافية
لو هناك طلعة أو مناسبة قادمة، التذكير بالمبلغ القديم في سياق التحضير للجديد يبدو عملياً، لا شخصياً.

### تذكير لطيف دوري لمبلغ متراكم من عدة مرات
لو تراكمت عدة مبالغ صغيرة على مدى فترة، حدد موعداً شهرياً ثابتاً (مثل أول كل شهر) لتسوية الكل دفعة واحدة، بدلاً من تذكير متكرر بعد كل مصروف منفرد.

## 5 عبارات جاهزة حسب الموقف

### 1. تذكير سريع بعد المصروف مباشرة
"دفعت عنك [البند] اليوم، ونصيبك [المبلغ]. حوّله لي وقت ما يناسبك."

### 2. تذكير بعد مرور وقت
"باقي نصيبك من [المناسبة]، [المبلغ]. تقدر تحوّله لي هاليومين؟"

### 3. تذكير قبل مناسبة جديدة
"قبل ما نرتب لـ[المناسبة الجديدة]، خلنا نقفل حساب [المصروف القديم]: نصيبك [المبلغ]."

### 4. تذكير لمبلغ متراكم من عدة مرات
"جمعت حساب آخر كم طلعة، وطلع نصيبك [المبلغ]. حوّله مرة وحدة ونبدأ من جديد."

### 5. تذكير مباشر لكن بأدب لمن تأخر طويلاً
"أذكّرك بنصيبك من [البند]، [المبلغ]. ما وصلني التحويل للحين، متى يناسبك؟"

## سجّلها قبل ما تطلبها

قبل إرسال أي رسالة من الرسائل أعلاه، سجّل المصروف في Diviso فور حدوثه بالمبلغ ومين دفعه. كل واحد يشوف كم له وكم عليه، ومين يحوّل لمين، فتصبح رسالتك تذكيراً برصيد واضح أمامك، لا طلباً تعتمد فيه على الذاكرة.

**سوّ مجموعتك وارمِ الرابط بالقروب:** <a href="https://www.diviso.app/download?ct=blog_ask_friend_to_pay_back_money_polite" target="_blank" rel="noopener noreferrer">جرّب Diviso الآن</a>.

## لماذا يساعد تسجيل المبلغ وقت المصروف نفسه؟

غياب التسجيل الفوري هو السبب الأكبر للخلاف حول المبلغ الدقيق لاحقاً: من دفع، وكم كان نصيب كل شخص بالضبط. على سبيل المثال، لو دفع شخص فاتورة كاملة ونصيب كل واحد من الأربعة كان **25% من الإجمالي**، فإن تسجيل هذه النسبة لحظة الدفع يمنع أي نقاش لاحق عن المبلغ الصحيح.

## أخطاء شائعة عند طلب الفلوس من صديق

- **الانتظار طويلاً قبل التذكير الأول**، مما يجعل كل تذكير لاحق يبدو أصعب
- **تذكير عام بدون ذكر مبلغ أو سياق محدد**، مما يسهّل تأجيله من الطرف الآخر
- **تكرار التذكير بنفس الصيغة كل مرة**، مما يبدو ضغطاً متكرراً بدلاً من رسالة واضحة
- **عدم وجود سجل واضح للمبلغ**، فيصبح الطلب نفسه موضع شك بدلاً من مجرد تسوية حساب

## كيف يساعد Diviso في هذا الموقف؟

- ✅ تسجيل المصروف فور حدوثه، بالمبلغ ومن دفعه ونصيب كل شخص
- ✅ عرض رصيد واضح يوضح من يدين لمن، بدون الحاجة لتذكّر المبالغ من الذاكرة
- ✅ واجهة عربية أصلية وريال سعودي

## أسئلة شائعة

### متى الوقت الأنسب لتذكير صديقي بالفلوس؟
خلال 24 إلى 48 ساعة من المصروف نفسه، أو قبل مناسبة جديدة تحتاج دفعة إضافية، لأن التذكير في هذين السياقين يبدو تسوية حساب طبيعية لا طلباً منفصلاً.

### هل أذكر المبلغ بالضبط أم أترك الأمر عاماً؟
اذكر المبلغ أو النسبة والسياق بالتحديد (أي مصروف ومتى)، لأن التذكير العام يسهّل تأجيله من الطرف الآخر مقارنة برسالة محددة.

### ماذا أفعل إذا تجاهل صديقي التذكير المتكرر؟
انتقل لتذكير مباشر لكن بأدب يذكر المبلغ بوضوح دون تكرار الصيغة نفسها عدة مرات، مع إبقاء سجل واضح للمبلغ يسهّل المتابعة.

### رسالة لشخص اطلبه فلوس
اذكر المبلغ والسبب والتاريخ بوضوح، واطلب التحويل في وقت يناسبه بدل تحديد موعد ضيق، مثل: "حبيت أذكّرك بمبلغ [المبلغ] الخاص بـ[السبب] بتاريخ [التاريخ]، تقدر ترسله لي وقت ما يصير عندك مجال؟"

### كيف تطلب فلوسك من شخص؟
اختر توقيتاً قريباً من المصروف نفسه أو قبل مناسبة جديدة، وأرسل رسالة محددة تذكر المبلغ والسياق بدل تذكير عام مفتوح.

## الخلاصة

طلب فلوسك من صديق لا يحتاج أن يكون محرجاً: اختر التوقيت المناسب (قريباً من المصروف أو قبل مناسبة جديدة)، استخدم عبارة محددة تذكر المبلغ والسياق، واحتفظ بسجل واضح يمنع أي نقاش لاحق عن المبلغ الصحيح.

**سجّل كل مصروف ومين دفعه في Diviso، وخلّ الرصيد يذكّر صاحبك بدالك.**
    `,
    contentEn: `
## The Short Answer

The direct way to ask for your money back without awkwardness is a specific message naming the amount and a clear date, instead of a vague open-ended reminder. This comes down to combining **two specific timings** (close to when the expense itself happened, or right before a new occasion that needs another payment) with **a clear script that names the amount and context specifically**, instead of a vague reminder that leaves room to put it off. The awkwardness usually comes from missing both of these elements together, not from asking for the money itself.

## How Do You Ask Someone for Your Money Back? (Ready WhatsApp Text)

### A message to ask someone for money
"Hey, just a quick reminder about [the amount] for [the reason] from [the date] — could you send it over whenever's easy for you? Thanks a lot."

### A general quick reminder
"Just a simple reminder about [the amount] from [the reason]. Send it whenever you can, really appreciate it."

## Why Is It Hard to Ask Friends for Money Back?

- **No specific amount was ever recorded**: if the amount wasn't clear from the start, it's harder to ask for it confidently later
- **Fear of damaging the friendship**: many people would rather stay quiet about a lost amount than risk the relationship
- **Waiting too long before asking**: every week that passes makes the reminder feel harder and more awkward

## The Right Timing: When Should You Ask for Your Money Back?

### Within 24 to 48 Hours of the Expense Itself
A reminder close to when the expense happened feels like a natural part of settling up, not a separate "request" that needs a special occasion.

### Before a New Occasion That Needs an Additional Payment
If there's an upcoming outing or event, mentioning the old amount as part of preparing for the new one feels practical, not personal.

### A Periodic Gentle Reminder for an Amount That's Built Up Over Several Times
If several small amounts have built up over a period, set a fixed monthly date (like the start of each month) to settle everything at once, rather than reminding after every single expense.

## 5 Ready Scripts for Different Situations

### 1. A Quick Reminder Right After the Expense
"I covered [the item] for you today. Your share is [amount], send it over whenever suits you."

### 2. A Reminder After Some Time Has Passed
"Your share from [the occasion] is still open: [amount]. Could you send it in the next couple of days?"

### 3. A Reminder Before a New Occasion
"Before we plan [the new occasion], let's close out [the old expense]. Your share is [amount]."

### 4. A Reminder for an Amount That's Built Up Over Several Times
"I added up our last few outings and your share comes to [amount]. One transfer and we're even."

### 5. A Direct But Polite Reminder for Someone Who's Taken a While
"A reminder about your share of [the item], [amount]. I haven't received it yet. When works for you?"

## Log It Before You Ask

Before sending any of the messages above, log the expense in Diviso the moment it happens, with the amount and who paid it. Everyone sees what they're owed and what they owe, and who should transfer to whom, turning your message into a reminder about a clear balance already in front of you, not a request you're relying on memory for.

**Set up your group and drop the link in the chat:** <a href="https://www.diviso.app/download?ct=blog_ask_friend_to_pay_back_money_polite" target="_blank" rel="noopener noreferrer">Try Diviso now</a>.

## Why Does Logging the Amount at the Time of the Expense Help?

The lack of an immediate record is the biggest cause of later disagreement over the exact amount: who paid, and exactly what each person's share was. For example, if one person covered a full bill and each of the four people's share was **25% of the total**, logging that percentage at the moment of payment prevents any later argument over the correct amount.

## Common Mistakes When Asking a Friend for Money Back

- **Waiting too long before the first reminder**, which makes every later reminder feel harder
- **Sending a vague reminder with no specific amount or context**, making it easier for the other person to put off
- **Repeating the exact same wording every time**, which starts to feel like repeated pressure instead of a clear message
- **Having no clear record of the amount**, which turns the request itself into something to question rather than a simple settle-up

## How Diviso Helps With This

- ✅ Logs the expense the moment it happens, with the amount, who paid, and each person's share
- ✅ Shows a clear balance of who owes whom, without needing to recall amounts from memory
- ✅ A native Arabic interface and Saudi Riyal

## Frequently Asked Questions

### When's the best time to remind a friend about money they owe me?
Within 24 to 48 hours of the expense itself, or right before a new occasion that needs another payment, since a reminder in either context feels like a natural settle-up rather than a separate request.

### Should I mention the exact amount, or keep it general?
Mention the exact amount (or share) and the specific context (which expense and when), since a vague reminder makes it easier for the other person to put off compared to a specific message.

### What if my friend keeps ignoring repeated reminders?
Move to a direct but polite reminder that clearly states the amount, without repeating the same wording multiple times, while keeping a clear record of the amount to make following up easier.

### A message to ask someone for money
State the amount, the reason, and the date clearly, and ask them to send it whenever suits them instead of setting a tight deadline, like: "Just a reminder about [the amount] for [the reason] from [the date] — could you send it whenever's easy for you?"

### How do you ask someone for your money back?
Pick a timing close to the expense itself or right before a new occasion, and send a specific message naming the amount and context instead of a vague open-ended reminder.

## Conclusion

Asking a friend to pay you back doesn't have to be awkward: pick the right timing (close to the expense or before a new occasion), use a specific script that names the amount and context, and keep a clear record that prevents any later argument over the correct amount.

**Log every expense and who paid it in Diviso, and let the balance do the reminding for you.**
    `
  },
  {
    slug: "bill-split-calculation-worked-examples",
    title: "كيف تحسب تقسيم الفاتورة يدوياً؟ 3 طرق بمعادلات وأمثلة رقمية",
    titleEn: "How to Calculate a Bill Split Manually: 3 Methods With Formulas and Worked Examples",
    description: "تقسيم الفاتورة يدوياً يعتمد على 3 معادلات أساسية: التقسيم بالتساوي، التقسيم حسب نصيب كل شخص من الطلبات، والتقسيم مع إضافة الضريبة ورسوم الخدمة بالتناسب لا بالتساوي. دليل عملي بثلاث أمثلة رقمية خطوة بخطوة.",
    descriptionEn: "Manually splitting a bill comes down to 3 core formulas: an equal split, a per-order proportional split, and a split that adds VAT and a service charge proportionally rather than equally. A practical guide with three step-by-step worked examples.",
    keywords: ["كيف تحسب تقسيم الفاتورة", "معادلة تقسيم الفاتورة", "تقسيم الفاتورة مع الضريبة والخدمة", "طريقة حساب تقسيم الحساب بين الأصدقاء", "تقسيم الفاتورة يدوياً", "حساب نصيب كل شخص من الفاتورة"],
    keywordsEn: ["how to calculate bill split", "bill splitting formula", "split bill with tax and service charge", "how to calculate each person's share of a bill", "manual bill split calculation", "proportional bill splitting method"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-11-12",
    content: `
## الإجابة المختصرة

حساب تقسيم الفاتورة يدوياً يعتمد على **3 معادلات أساسية** فقط: التقسيم بالتساوي (الإجمالي ÷ عدد الأشخاص)، التقسيم حسب نصيب كل شخص من الطلبات الفعلية (حصة كل بند كنسبة من الإجمالي)، والتقسيم مع إضافة الضريبة ورسوم الخدمة — والخطأ الأكثر شيوعاً هنا هو توزيعها بالتساوي بدلاً من توزيعها **بالتناسب** مع نصيب كل شخص من الطلبات الأصلية. فيما يلي الثلاث معادلات بأمثلة رقمية كاملة.

## الطريقة الأولى: التقسيم بالتساوي

**المعادلة:** نصيب الفرد = إجمالي الفاتورة ÷ عدد الأشخاص.

هذه أبسط طريقة، وتُستخدم عادة عندما تكون الطلبات متقاربة في القيمة أو عندما لا يريد أحد حساب كل بند بدقة.

### مثال رقمي
مجموعة من 4 أشخاص تطلب فاتورة إجمالها يمثّل **100% من قيمة المصروف**. بالتقسيم بالتساوي، يدفع كل شخص **25% من الإجمالي**، بغض النظر عن قيمة ما طلبه كل فرد.

## الطريقة الثانية: التقسيم حسب نصيب كل شخص من الطلبات (بالبند)

**المعادلة:** نصيب الشخص = (قيمة بنوده الخاصة ÷ إجمالي الفاتورة) × 100.

هذه الطريقة أعدل عندما تختلف الطلبات بوضوح بين الأعضاء، لكنها تتطلب معرفة قيمة كل بند على حدة قبل التقسيم.

### مثال رقمي
نفس المجموعة من 4 أشخاص، لكن طلباتهم تختلف: الشخص الأول بنسبة **40% من إجمالي الطلبات**، الثاني **30%**، الثالث **20%**، والرابع **10%**. هنا يدفع كل شخص النسبة المطابقة لقيمة طلبه فقط، لا حصة متساوية تتجاهل الفرق الفعلي بين الطلبات.

## الطريقة الثالثة: التقسيم مع الضريبة ورسوم الخدمة

**المعادلة:** يُحسب إجمالي الضريبة ورسوم الخدمة كنسبة من إجمالي الطلبات، ثم يُوزَّع هذا المبلغ الإضافي على كل شخص **بنفس نسبة طلبه الأصلية**، لا بالتساوي بين الجميع.

### لماذا لا تُقسَّم الضريبة والخدمة بالتساوي؟
لأنها مرتبطة أصلاً بقيمة الطلبات: من طلب أكثر، تكون ضريبته ورسوم خدمته أعلى أيضاً. تقسيمها بالتساوي يعني أن من طلب أقل يدفع جزءاً من ضريبة وخدمة طلبات غيره.

### مثال رقمي خطوة بخطوة
بالاستمرار على المثال السابق (النسب 40%، 30%، 20%، 10% من إجمالي الطلبات):

- **الخطوة 1**: ضريبة القيمة المضافة في السعودية نسبة ثابتة قدرها 15% تُضاف على إجمالي الطلبات.
- **الخطوة 2**: افترضوا رسم خدمة اختياري بنسبة 10% من إجمالي الطلبات (يختلف هذا الرقم من مطعم لآخر، فتحققوا من رقمه الفعلي في كل فاتورة).
- **الخطوة 3**: إجمالي الإضافات (ضريبة + خدمة) يساوي 25% من إجمالي الطلبات في هذا المثال.
- **الخطوة 4**: يُوزَّع هذا المبلغ الإضافي بنفس نسب الطلبات الأصلية: الشخص الأول يتحمل 40% من الإضافات، الثاني 30%، الثالث 20%، والرابع 10% — تماماً كنسبة طلب كل واحد منهم.

## أخطاء شائعة عند حساب تقسيم الفاتورة يدوياً

- **توزيع الضريبة ورسوم الخدمة بالتساوي** بدلاً من توزيعها بنفس نسبة الطلبات الفعلية
- **تجاهل رسم الخدمة الاختياري** عند الحساب، وهو ما يسبب اختلاف المبلغ النهائي عن المتوقع
- **الاعتماد على تقدير تقريبي للنسب** بدلاً من حساب قيمة كل بند بدقة قبل القسمة
- **عدم الاتفاق على طريقة التقسيم (بالتساوي أم بالبند) قبل تقديم الطلبات**

## كيف يسهّل Diviso هذا الحساب؟

- ✅ تسجيل كل بند بنصيبه الفعلي بدلاً من الحساب اليدوي
- ✅ عرض نصيب كل شخص بوضوح بعد حساب الإضافات
- ✅ واجهة عربية أصلية وريال سعودي

## أسئلة شائعة

### هل تُحسب الضريبة ورسوم الخدمة على نصيب كل شخص أم على الإجمالي أولاً؟
تُحسب كنسبة من إجمالي الطلبات أولاً، ثم يُوزَّع مبلغها الإضافي على كل شخص بنفس نسبة طلبه الأصلية، لا بالتساوي.

### ما الفرق بين التقسيم بالتساوي والتقسيم بالبند؟
التقسيم بالتساوي يقسّم الإجمالي على عدد الأشخاص بغض النظر عن طلب كل واحد، بينما التقسيم بالبند يحسب نصيب كل شخص حسب قيمة طلباته الفعلية فقط.

### هل رسم الخدمة ثابت في كل المطاعم؟
لا، يختلف رسم الخدمة الاختياري من مطعم لآخر، فتحققوا من النسبة الفعلية المكتوبة في كل فاتورة قبل الحساب.

## الخلاصة

تقسيم الفاتورة يدوياً يعتمد على 3 معادلات واضحة: التساوي، التقسيم بالبند، وتوزيع الضريبة والخدمة بالتناسب مع الطلبات. معرفة أي معادلة تناسب مجموعتكم توفر عليكم حسابات متكررة ونقاشاً عند كل فاتورة.

**سوّ مجموعتك في Diviso الآن وأضف أول مصروف.**
    `,
    contentEn: `
## The Short Answer

Manually calculating a bill split comes down to **3 core formulas**: an equal split (total ÷ number of people), a per-order proportional split (each person's share of the actual items as a percentage of the total), and a split that adds VAT and a service charge — and the most common mistake here is splitting those two equally instead of **proportionally** to each person's original order. Below are all three formulas with full numeric worked examples.

## Method 1: The Equal Split

**Formula:** Each person's share = total bill ÷ number of people.

This is the simplest method, typically used when orders are similar in value or when nobody wants to calculate each item precisely.

### Worked Example
A group of 4 people orders a bill whose total represents **100% of the expense**. Splitting it equally, each person pays **25% of the total**, regardless of what each individual actually ordered.

## Method 2: The Per-Order Proportional Split

**Formula:** A person's share = (value of their own items ÷ total bill) × 100.

This method is fairer when orders clearly differ between members, but it requires knowing the value of each item before splitting.

### Worked Example
The same group of 4 people, but their orders differ: the first person's order is **40% of the total order value**, the second's is **30%**, the third's is **20%**, and the fourth's is **10%**. Here, each person pays exactly the percentage matching their own order, not an equal share that ignores the actual difference between orders.

## Method 3: Splitting With VAT and a Service Charge

**Formula:** Total VAT and service charge is calculated as a percentage of the order subtotal, then that added amount is distributed to each person **in the same ratio as their original order** — not equally across everyone.

### Why Shouldn't Tax and Service Be Split Equally?
Because they're inherently tied to the value of what was ordered: whoever ordered more also generates more tax and service charge. Splitting them equally means whoever ordered less ends up covering part of someone else's tax and service.

### Step-by-Step Worked Example
Continuing the previous example (ratios of 40%, 30%, 20%, 10% of the order subtotal):

- **Step 1**: Saudi Arabia's VAT is a fixed rate of 15%, added on top of the order subtotal.
- **Step 2**: Assume an optional service charge of 10% of the order subtotal (this figure varies by restaurant, so check the actual rate on each bill).
- **Step 3**: Total additions (VAT + service) equal 25% of the order subtotal in this example.
- **Step 4**: That added amount is distributed using the same original order ratios: the first person covers 40% of the additions, the second 30%, the third 20%, and the fourth 10% — exactly matching each person's order share.

## Common Mistakes When Calculating a Bill Split Manually

- **Splitting VAT and the service charge equally** instead of in the same ratio as actual orders
- **Ignoring the optional service charge** in the calculation, which makes the final amount differ from what was expected
- **Relying on a rough percentage estimate** instead of calculating each item's exact value before dividing
- **Not agreeing on the splitting method (equal vs. per-order) before placing orders**

## How Diviso Makes This Calculation Easier

- ✅ Logs each item with its actual share instead of manual calculation
- ✅ Clearly shows each person's share after additions are calculated
- ✅ A native Arabic interface and Saudi Riyal

## Frequently Asked Questions

### Is VAT and the service charge calculated on each person's share, or on the total first?
It's calculated as a percentage of the order subtotal first, then that added amount is distributed to each person in the same ratio as their original order, not equally.

### What's the difference between an equal split and a per-order split?
An equal split divides the total by the number of people regardless of what each person ordered, while a per-order split calculates each person's share based solely on the actual value of what they ordered.

### Is the service charge the same at every restaurant?
No, the optional service charge varies by restaurant, so check the actual rate printed on each bill before calculating.

## Conclusion

Manually splitting a bill comes down to 3 clear formulas: equal, per-order, and distributing tax and service proportionally to orders. Knowing which formula fits your group saves you repeated calculations and arguments over every bill.

**Create your group in Diviso now and add your first expense.**
    `
  },
  {
    slug: "tricount-alternative-arabic",
    title: "تبحث عن بديل لـ Tricount يدعم العربية والريال؟ إليك ما يجب التحقق منه",
    titleEn: "Looking for a Tricount Alternative That Supports Arabic and the Riyal? Here's What to Check",
    description: "Tricount مصمم أساساً حول مناسبة واحدة محددة (رحلة، مناسبة) تُسوّى بالكامل عند انتهائها. دليل عملي لاختيار بديل يحافظ على نفس آلية العمل مع واجهة عربية RTL والريال السعودي.",
    descriptionEn: "Tricount is built around a single, defined event (a trip, an occasion) that gets fully settled once it ends. A practical guide to choosing an alternative that keeps the same workflow with a native Arabic RTL interface and the riyal directly.",
    keywords: ["بديل tricount يدعم العربية", "بديل tricount بالريال", "تطبيق عربي بديل tricount", "tricount alternative arabic", "تطبيق تقسيم مصاريف الرحلة بالعربي", "بديل لتطبيق تريكاونت"],
    keywordsEn: ["tricount alternative arabic", "tricount alternative saudi riyal", "arabic app like tricount", "tricount alternative for trips arabic", "app similar to tricount arabic interface"],
    category: "comparisons",
    readTime: 8,
    publishDate: "2026-11-08",
    content: `
## الإجابة المختصرة

Tricount تطبيق مصمم أساساً حول **مناسبة واحدة محددة بتاريخ بداية ونهاية** (رحلة، مناسبة قصيرة): يُضاف فيه المشاركون، تُسجَّل المصاريف خلال فترة المناسبة، ثم تُحسب تسوية نهائية عند إغلاقها. من يبحث عن بديل يحافظ على نفس آلية "المناسبة الواحدة" مع واجهة عربية والريال مباشرة، عليه التحقق من 3 نقاط محددة قبل الانتقال.

## لماذا يبحث بعض المستخدمين عن بديل عربي؟

من يخطط لرحلة مع مجموعة ناطقة بالعربية يهتم عادة بأمرين: واجهة عربية مريحة لكل أعضاء المجموعة، وتسجيل المصاريف بالريال من أول خطوة.

## المعايير الثلاثة لاختيار بديل عربي لـ Tricount

### المعيار الأول: الحفاظ على نفس آلية "المناسبة الواحدة"
البديل الجيد يجب أن يسمح بإنشاء مجموعة لمناسبة محددة، تسجيل المصاريف خلالها بسهولة، ثم تسوية نهائية واضحة عند انتهائها — دون أن يفرض عليكم نمط "المجموعة الدائمة" إن لم تكونوا بحاجة له.

### المعيار الثاني: واجهة عربية أصلية بتصميم RTL كامل
ليس كافياً أن تظهر بعض الكلمات بالعربية؛ الفرق الحقيقي أن تُبنى كل عناصر الواجهة (القوائم، ترتيب الحقول، الأزرار) من الأساس لتناسب اتجاه القراءة من اليمين لليسار.

### المعيار الثالث: الريال كعملة أساسية مباشرة
تسجيل المصروف بالريال يجب أن يكون الخيار الافتراضي المباشر، لا خطوة إضافية ضمن قائمة عملات طويلة مصممة حول عملة أخرى.

## كيف يغطي Diviso هذه الاحتياجات الثلاثة؟

- ✅ يدعم إنشاء مجموعة لمناسبة واحدة محددة (رحلة، مناسبة) مع تسوية واضحة عند انتهائها، تماماً مثل آلية Tricount
- ✅ واجهة عربية أصلية مصممة بـ RTL كامل من الأساس، إلى جانب إمكانية الاستخدام بالإنجليزية
- ✅ الريال السعودي

## خطوات عملية للانتقال من Tricount إلى بديل عربي

### الخطوة 1: ابدأوا مجموعة جديدة للمناسبة القادمة
بدلاً من محاولة نقل سجل تاريخي من Tricount، ابدأوا بمجموعة جديدة في البديل العربي من أول مناسبة قادمة، لتجربة الواجهة والعملة مباشرة في استخدام حقيقي.

### الخطوة 2: أضيفوا المشاركين وتحققوا من ظهور الواجهة بالعربية لكل عضو
تأكدوا أن كل فرد في المجموعة يرى الواجهة باللغة التي تناسبه (عربية أو إنجليزية) دون إعداد معقد.

### الخطوة 3: سجّلوا أول مصروف بالريال وتحققوا من مدى مباشرة الخطوة
إن احتجتم تحويل عملة إضافية لرحلة خارج السعودية، تحققوا من سهولة إضافتها دون التأثير على العملة الأساسية.

### الخطوة 4: عند انتهاء المناسبة، راجعوا التسوية النهائية
تحققوا أن التسوية تعرض بوضوح من يدين لمن، بأقل عدد ممكن من التحويلات.

## أخطاء شائعة عند البحث عن بديل لـ Tricount

- **افتراض أن أي تطبيق يدعم "لغة عربية" في الإعدادات يعني واجهة عربية أصلية كاملة**
- **توقع نقل تلقائي للسجل التاريخي من Tricount دون التحقق من ذلك فعلياً أولاً**
- **اختيار بديل مصمم أساساً حول "مجموعة دائمة" بينما حاجتكم الفعلية مناسبة واحدة محددة**

## أسئلة شائعة

### هل يوجد بديل عربي يطابق Tricount تماماً في آلية العمل؟
التشابه الأقرب هو في دعم إنشاء مجموعة لمناسبة واحدة محددة مع تسوية نهائية عند انتهائها؛ أما تفاصيل الواجهة والميزات فتختلف من تطبيق لآخر، لذا يُفضَّل تجربة الاستخدام الفعلي قبل الاعتماد الكامل.

### هل يمكن نقل بيانات رحلة سابقة من Tricount مباشرة؟
الأضمن هو بدء مجموعة جديدة للمناسبة القادمة بدلاً من افتراض وجود نقل تلقائي للبيانات القديمة، للتأكد من دقة الأرقام منذ البداية.

## الخلاصة

من يبحث عن بديل لـ Tricount يحافظ على نفس آلية "مناسبة واحدة، تسوية نهائية" مع واجهة عربية أصلية وريال مباشر، يجب أن يتحقق من هذه المعايير الثلاثة تحديداً قبل الانتقال، لا الاعتماد على الشهرة وحدها.

**جرب Diviso الآن وقسّم مصاريف رحلتك أو مناسبتك القادمة بواجهة عربية أصلية وريال سعودي مباشر.**
    `,
    contentEn: `
## Quick Answer

Tricount is an app built primarily around **a single, defined event with a start and end date** (a trip, a short occasion): participants are added, expenses are logged during the event, then a final settlement is calculated once it's closed. Anyone looking for an alternative that keeps the same "single event" workflow with a native Arabic interface and the riyal directly should check 3 specific points before switching.

## Why Do Some Users Look for an Arabic Alternative?

Anyone planning a trip with an Arabic-speaking group usually cares about two things: an Arabic interface that's comfortable for every member, and logging expenses in riyal from the very first step.

## The Three Criteria for Choosing an Arabic Alternative to Tricount

### Criterion 1: Keeping the Same "Single Event" Workflow
A good alternative should let you create a group for a specific event, log expenses easily during it, then get a clear final settlement once it ends — without forcing an "ongoing group" pattern on you if that's not what you need.

### Criterion 2: A Native Arabic Interface With Full RTL Design
It isn't enough for some words to appear in Arabic; the real difference is whether every interface element (menus, field order, buttons) is built from the ground up to fit a right-to-left reading direction.

### Criterion 3: The Riyal as a Direct Primary Currency
Logging an expense in riyal should be the direct default option, not an extra step within a long currency list built around a different currency.

## How Diviso Covers These Three Needs

- ✅ Supports creating a group for a single, defined event (a trip, an occasion) with a clear settlement once it ends, much like Tricount's workflow
- ✅ A native Arabic interface built with full RTL from the ground up, alongside the option to use it in English
- ✅ Saudi riyal

## A Practical Path for Switching From Tricount to an Arabic Alternative

### Step 1: Start a New Group for Your Next Event
Rather than trying to migrate a historical record from Tricount, start a fresh group in the Arabic alternative for your next upcoming event, to test the interface and currency directly in real use.

### Step 2: Add Participants and Check That the Interface Displays in Arabic for Each Member
Make sure every person in the group sees the interface in the language that suits them (Arabic or English) without complicated setup.

### Step 3: Log Your First Expense in Riyal and Check How Direct the Step Is
If you need an additional currency for a trip outside Saudi Arabia, check how easily it can be added without affecting the primary currency.

### Step 4: Review the Final Settlement When the Event Ends
Check that the settlement clearly shows who owes whom, with as few transfers as possible.

## Common Mistakes When Looking for a Tricount Alternative

- **Assuming any app that lists "Arabic" as a language option means a fully native Arabic interface**
- **Expecting an automatic transfer of your historical record from Tricount without actually checking that first**
- **Choosing an alternative built primarily around an "ongoing group" when your actual need is a single, defined event**

## Frequently Asked Questions

### Is there an Arabic alternative that matches Tricount's workflow exactly?
The closest similarity is in supporting a group for a single, defined event with a final settlement once it ends; interface details and features vary between apps, so it's best to try actual usage before fully committing.

### Can a previous trip's data be transferred directly from Tricount?
The safer approach is to start a new group for your next event rather than assuming an automatic transfer of old data exists, to make sure the numbers are accurate from the start.

## Conclusion

Anyone looking for a Tricount alternative that keeps the same "single event, final settlement" workflow with a native Arabic interface and the riyal directly should check these three specific criteria before switching, rather than relying on popularity alone.

**Try Diviso now and split your next trip or event's expenses with a native Arabic interface and direct Saudi Riyal support.**
    `
  },
  {
    slug: "splitwise-vs-tricount-vs-diviso",
    title: "Splitwise أم Tricount أم Diviso؟ مقارنة محايدة حسب طبيعة استخدامك",
    titleEn: "Splitwise vs Tricount vs Diviso: A Neutral Comparison by How You Actually Use It",
    description: "لا يوجد تطبيق واحد \"هو الأفضل\" بين Splitwise و Tricount و Diviso — كل تطبيق صُمم حول طريقة استخدام مختلفة. مقارنة محايدة تركز على فرق التصميم الجوهري: مجموعة دائمة تتراكم أرصدتها بمرور الوقت، أم مناسبة واحدة تُسوّى دفعة واحدة عند انتهائها.",
    descriptionEn: "There isn't one app that's simply \"the best\" among Splitwise, Tricount, and Diviso — each was designed around a different usage pattern. A neutral comparison focused on the core design difference: an ongoing group whose balances build up over time, versus a single event settled all at once when it ends.",
    keywords: ["splitwise مقابل tricount", "مقارنة splitwise و tricount و diviso", "سبليتويز مقابل تريكاونت", "بديل splitwise للعربية", "tricount مقابل diviso", "أي تطبيق تقسيم مصاريف أفضل لمجموعتي"],
    keywordsEn: ["splitwise vs tricount", "splitwise vs tricount vs diviso", "tricount vs diviso", "splitwise alternative arabic", "which expense splitting app for groups", "compare bill splitting apps"],
    category: "comparisons",
    readTime: 9,
    publishDate: "2026-11-05",
    content: `
## الإجابة المختصرة

لا يوجد تطبيق واحد "هو الأفضل" بين Splitwise و Tricount و Diviso بشكل مطلق؛ الفرق الحقيقي بينها هو **طبيعة الاستخدام المصمَّمة حوله كل تطبيق**. Splitwise مبني حول مجموعات دائمة تتراكم أرصدتها على مدى أسابيع أو أشهر (رفقاء سكن، عائلة). Tricount مبني حول مناسبة واحدة محددة بتاريخ بداية وتاريخ نهاية تُسوّى بالكامل عند انتهائها (رحلة، مناسبة). Diviso يجمع بين الاستخدامين بواجهة عربية أصلية مع أرصدة واضحة توضح مين يحوّل لمين. هذه مقارنة محايدة حسب 4 معايير فقط: طبيعة المجموعة، آلية التسوية، دعم العملات، ودعم اللغة العربية.

## المعيار الأول: طبيعة المجموعة التي صُمم التطبيق حولها

### Splitwise
مصمم أساساً حول **مجموعة مستمرة** يتكرر فيها تسجيل المصاريف على مدى طويل: رفقاء سكن يسجلون الإيجار والفواتير شهرياً، أو عائلة تتابع مصاريف مشتركة باستمرار. الأرصدة تتراكم بين الأعضاء دون حاجة لتسوية فورية بعد كل مصروف.

### Tricount
مصمم أساساً حول **مناسبة واحدة محددة زمنياً**: رحلة بتاريخ بداية ونهاية، أو مناسبة قصيرة. التركيز على إضافة المشاركين، تسجيل المصاريف خلال فترة المناسبة، ثم تسوية كاملة عند انتهائها.

### Diviso
يدعم كلا النمطين (المجموعة المستمرة والمناسبة الواحدة) ضمن واجهة واحدة، مع التركيز على السهولة في كل الحالتين دون الحاجة لإعداد منفصل لكل نوع مجموعة.

## المعيار الثاني: آلية تسوية الديون بين الأعضاء

- **Splitwise**: يعرض رصيداً إجمالياً بين كل شخصين، ويُراكم هذا الرصيد مع كل مصروف جديد حتى تُسجَّل تسوية يدوية.
- **Tricount**: يحسب التسوية النهائية لحظة إغلاق المناسبة، مع تبسيط عدد التحويلات المطلوبة بين المشاركين.
- **Diviso**: يعرض الرصيد المحدث بعد كل مصروف، مع إمكانية تسجيل تسوية في أي وقت دون انتظار إغلاق رسمي للمجموعة.

## المعيار الثالث: دعم العملات المتعددة

Splitwise و Tricount يدعمان التعامل مع أكثر من عملة لمجموعات تضم أعضاء من دول مختلفة. Diviso يعتمد الريال السعودي.

## المعيار الرابع: اللغة والواجهة

- **Diviso**: واجهة عربية أصلية مصممة بـ RTL من الأساس، إلى جانب إمكانية الاستخدام بالإنجليزية.
- لمعرفة اللغات المتاحة في Splitwise و Tricount، راجع صفحتهما في متجر التطبيقات.

## Splitwise مقابل Tricount: السؤال الأكثر شيوعاً

الفرق الجوهري هنا ليس في الميزات بقدر ما هو في **افتراض نوع المجموعة**: من يبحث عن تطبيق لرفقاء سكن دائمين يسجلون فواتير متكررة شهرياً يجد Splitwise أقرب لطبيعة استخدامه، بينما من يخطط لرحلة واحدة بتاريخ نهاية واضح يجد Tricount أقرب لتدفق العمل الذي يحتاجه (إنشاء المناسبة، التسجيل خلالها، التسوية النهائية).

## أين يناسب Diviso كل الحالتين؟

بما أن Diviso لا يفرض تصنيفاً مسبقاً بين "مجموعة دائمة" و"مناسبة واحدة"، يمكن استخدامه لكلا النمطين بواجهة واحدة، بواجهة عربية أصلية والريال السعودي.

## أي تطبيق يناسب كل حالة؟

- **رفقاء سكن أو عائلة بمصاريف متكررة شهرياً**: Splitwise أو Diviso.
- **رحلة أو مناسبة واحدة بتاريخ بداية ونهاية واضحين**: Tricount أو Diviso.
- **من يحتاج واجهة عربية أصلية بالريال مباشرة في كل الحالات**: Diviso.

## أسئلة شائعة

### هل Diviso بديل مباشر لـ Splitwise؟
يمكن استخدامه كبديل لمن يبحث عن نفس فكرة تتبع الأرصدة بين مجموعة مستمرة، بواجهة عربية أصلية والريال السعودي.

### هل Diviso يدعم اللغة العربية؟
نعم، Diviso مبني بالعربية من الأساس بتصميم RTL كامل، ويمكن استخدامه بالإنجليزية أيضاً.

### أي تطبيق أنسب لمجموعة رحلة واحدة قصيرة؟
Tricount مصمم أساساً حول هذا النوع من الاستخدام (مناسبة واحدة بتاريخ بداية ونهاية)، ويمكن لـ Diviso تغطية نفس الحالة أيضاً مع واجهة عربية أصلية.

## الخلاصة

لا يوجد فائز مطلق بين Splitwise و Tricount و Diviso؛ الاختيار يعتمد على طبيعة مجموعتك (دائمة أم لمناسبة واحدة) ولغتك المفضلة وعملتك الأساسية. من يحتاج الجمع بين الاستخدامين بواجهة عربية أصلية والريال مباشرة يجد في Diviso خياراً يغطي الحالتين معاً.

**سوّ مجموعتك في Diviso الآن وأضف أول مصروف.**
    `,
    contentEn: `
## Quick Answer

There isn't one app that's simply "the best" among Splitwise, Tricount, and Diviso across the board; the real difference is **the usage pattern each app was designed around**. Splitwise is built around ongoing groups whose balances accumulate over weeks or months (roommates, family). Tricount is built around a single event with a start and end date that gets fully settled once it's over (a trip, an occasion). Diviso combines both patterns with a native Arabic interface and clear balances showing who pays whom. This is a neutral comparison across 4 specific criteria: group type, settlement mechanics, currency support, and Arabic-language support.

## Criterion 1: What Kind of Group Was the App Designed Around?

### Splitwise
Built primarily around an **ongoing group** where expenses are logged repeatedly over a long period: roommates logging rent and bills monthly, or a family tracking shared expenses continuously. Balances accumulate between members without needing an immediate settlement after every expense.

### Tricount
Built primarily around a **single, time-bound event**: a trip with a start and end date, or a short occasion. The focus is on adding participants, logging expenses during the event, then fully settling once it ends.

### Diviso
Supports both patterns (ongoing group and single event) within one interface, focusing on simplicity in either case without requiring separate setup for each group type.

## Criterion 2: How Debts Get Settled Between Members

- **Splitwise**: shows a running balance between each pair of people, which accumulates with every new expense until a manual settlement is logged.
- **Tricount**: calculates the final settlement the moment the event is closed, simplifying the number of transfers participants need to make.
- **Diviso**: shows the updated balance after every expense, with the option to log a settlement at any time without waiting for a formal group closure.

## Criterion 3: Multi-Currency Support

Splitwise and Tricount support handling more than one currency for groups with members from different countries. Diviso uses the Saudi riyal.

## Criterion 4: Language and Interface

- **Diviso**: a native Arabic interface designed with RTL from the ground up, alongside the option to use it in English.
- For the languages available in Splitwise and Tricount, check their App Store pages.

## Splitwise vs Tricount: The Most Common Question

The core difference here isn't really about features — it's about **what kind of group the app assumes**. Someone looking for an app for permanent roommates logging recurring monthly bills will find Splitwise closer to their actual usage, while someone planning a single trip with a clear end date will find Tricount's workflow (create the event, log expenses during it, final settlement) closer to what they need.

## Where Diviso Fits Both Cases

Since Diviso doesn't force a choice upfront between an "ongoing group" and a "single event," it can be used for either pattern within one interface, with a native Arabic interface and the Saudi riyal.

## Which App Fits Which Case?

- **Roommates or family with recurring monthly expenses**: Splitwise or Diviso.
- **A single trip or event with a clear start and end date**: Tricount or Diviso.
- **Anyone who needs a native Arabic interface with the riyal directly, in every case**: Diviso.

## Frequently Asked Questions

### Is Diviso a direct alternative to Splitwise?
It can be used as an alternative for anyone looking for the same balance-tracking concept across an ongoing group, with a native Arabic interface and the Saudi riyal.

### Does Diviso support Arabic?
Yes, Diviso is built Arabic-first with a full RTL design, and it can be used in English too.

### Which app is best for a single short trip group?
Tricount is built primarily around this exact use case (a single event with a start and end date), and Diviso can cover the same case too, with a native Arabic interface.

## Conclusion

There's no absolute winner among Splitwise, Tricount, and Diviso; the right choice depends on your group's nature (ongoing or single-event), your preferred language, and your primary currency. Anyone who needs both usage patterns covered with a native Arabic interface and the riyal directly will find Diviso an option that handles both cases at once.

**Create your group in Diviso now and add your first expense.**
    `
  },
  {
    slug: "bill-splitting-apps-arabic-compared",
    title: "أي تطبيق تقسيم فاتورة يدعم العربية والريال بشكل كامل؟ مقارنة محايدة",
    titleEn: "Which Bill-Splitting App Fully Supports Arabic and the Saudi Riyal? A Neutral Comparison",
    description: "عند البحث عن تطبيق تقسيم فاتورة، أغلب التطبيقات المعروفة بُنيت أساساً باللغة الإنجليزية لسوق غربي. هذه مقارنة محايدة بين أشهر التطبيقات حسب 3 معايير فقط: دعم العربية الأصلي، التعامل المباشر بالريال السعودي، وتوفر تطبيق آيفون مخصص.",
    descriptionEn: "When searching for a bill-splitting app, most well-known options were built English-first for a Western market. This is a neutral comparison of the most common apps against 3 specific criteria: native Arabic support, direct Saudi Riyal handling, and a dedicated iPhone app.",
    keywords: ["تطبيق تقسيم الفاتورة", "تطبيق تقسيم فاتورة يدعم العربية", "تطبيق تقسيم مصاريف بالريال السعودي", "مقارنة تطبيقات تقسيم الفاتورة", "تطبيق تقسيم حساب للآيفون"],
    keywordsEn: ["bill splitting app arabic support", "expense splitting app saudi riyal", "bill splitting apps compared", "iphone app to split bills", "arabic bill splitting app", "expense tracker app arabic interface"],
    category: "comparisons",
    readTime: 8,
    publishDate: "2026-11-01",
    content: `
## الإجابة المختصرة

عند البحث عن "تطبيق تقسيم الفاتورة"، أغلب التطبيقات المعروفة في هذا المجال بُنيت أساساً بواجهة إنجليزية لسوق غربي، وتختلف فيما بينها بوضوح في **3 معايير محددة**: هل تدعم اللغة العربية بواجهة أصلية (لا ترجمة لاحقة فقط)؟ هل تتعامل مع الريال السعودي كعملة أساسية مباشرة؟ وهل توجد لها نسخة مخصصة لآيفون، أم أنها تعتمد على المتصفح فقط؟ هذه المقارنة محايدة، وتعتمد على هذه المعايير الثلاثة فقط دون تقييمات رقمية مفترضة.

## معايير المقارنة الثلاثة

- **دعم العربية الأصلي**: هل الواجهة مصممة من الأساس لتعرض النص من اليمين لليسار (RTL) بشكل طبيعي، أم أنها واجهة إنجليزية مع ترجمة نصية لاحقة فقط؟
- **التعامل بالريال السعودي**: هل يمكن تسجيل المصاريف بالريال مباشرة كعملة أساسية، أم يتطلب ذلك إعدادات عملة متعددة إضافية؟
- **تطبيق آيفون مخصص**: هل يوجد تطبيق مستقل على App Store، أم أن الاستخدام يعتمد على صفحة ويب فقط؟

## مقارنة أشهر تطبيقات تقسيم الفاتورة

### Splitwise
- **دعم العربية**: لمعرفة اللغات المتاحة، راجع صفحة التطبيق في متجر التطبيقات
- **الريال السعودي**: يمكن إضافته كعملة ضمن دعم العملات المتعددة
- **آيفون**: يتوفر تطبيق مخصص على App Store

### Tricount
- **دعم العربية**: لمعرفة اللغات المتاحة، راجع صفحة التطبيق في متجر التطبيقات
- **الريال السعودي**: يمكن استخدامه كعملة ضمن تعدد العملات
- **آيفون**: يتوفر تطبيق مخصص على App Store

### Settle Up
- **دعم العربية**: واجهة إنجليزية أساساً، دون تركيز على السوق العربي
- **الريال السعودي**: مدعوم ضمن تعدد العملات العام
- **آيفون**: يتوفر تطبيق مخصص على App Store

### Diviso
- **دعم العربية**: واجهة عربية أصلية مصممة بـ RTL من الأساس، لا كترجمة لاحقة
- **الريال السعودي**: مدعوم
- **آيفون**: ديفيزو متوفر على [App Store](https://apps.apple.com/app/id6761329043) لأجهزة iPhone وiPad، وعلى [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) لأجهزة أندرويد

## ماذا يعني "دعم عربي أصلي" بالضبط؟

الفرق الجوهري بين التطبيق المترجم والتطبيق المصمم عربياً من الأساس هو **بنية الواجهة نفسها**، لا فقط النصوص المعروضة. التطبيق المترجم فقط ينقل الكلمات للعربية مع الاحتفاظ باتجاه العرض الإنجليزي (من اليسار لليمين)، بينما التطبيق المصمم عربياً من الأساس يبني كل عنصر في الواجهة (القوائم، الأزرار، ترتيب الحقول) بما يناسب اتجاه القراءة من اليمين لليسار بشكل طبيعي.

## هل "دعم الريال" يعني فقط إضافته كعملة ضمن القائمة؟

ليس بالضرورة. إضافة الريال كخيار ضمن قائمة عملات متعددة طويلة تختلف عن تصميم التطبيق بحيث يكون الريال هو العملة الافتراضية المتوقعة لغالبية المستخدمين، مع عرض الأرقام والتنسيقات بما يناسب الاستخدام المحلي المعتاد.

## خطوات عملية لاختيار تطبيق تقسيم فاتورة يناسبكم

### الخطوة 1: جرّبوا الواجهة بلغتكم المفضلة مباشرة قبل اتخاذ القرار
افتحوا التطبيق بالعربية وتحققوا إن كانت كل العناصر (لا فقط النصوص) تظهر باتجاه طبيعي.

### الخطوة 2: تحققوا من طريقة عرض العملة الافتراضية
سجّلوا مصروفاً تجريبياً بالريال وتحققوا من مدى سلاسة هذه الخطوة دون إعدادات إضافية معقدة.

### الخطوة 3: تحققوا من طريقة الوصول على آيفون
هل التطبيق متوفر كتطبيق مستقل على App Store، أم أن الاستخدام سيكون عبر المتصفح فقط؟ حدّدوا أي الطريقتين تناسب استخدامكم اليومي.

## أخطاء شائعة عند اختيار تطبيق تقسيم فاتورة

- **الافتراض أن وجود خيار "العربية" في قائمة اللغات يعني دعماً عربياً كاملاً**، دون التحقق من اتجاه الواجهة فعلياً
- **افتراض أن إضافة الريال كعملة ضمن قائمة طويلة يعادل التصميم حوله كعملة أساسية**
- **عدم التحقق من طريقة الوصول الفعلية على آيفون قبل الاعتماد على تطبيق معين**
- **مقارنة التطبيقات بناءً على شهرتها فقط، دون التحقق من هذه المعايير الثلاثة تحديداً**

## كيف يساعدكم Diviso في تقسيم الفاتورة بواجهة عربية وريال مباشر؟

- ✅ واجهة عربية أصلية بتصميم RTL كامل منذ الأساس
- ✅ تسجيل المصاريف بالريال السعودي
- ✅ متوفر على [App Store](https://apps.apple.com/app/id6761329043) لأجهزة iPhone وiPad، وعلى [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) لأجهزة أندرويد، وعبر المتصفح

## أسئلة شائعة

### هل كل تطبيقات تقسيم الفاتورة المشهورة تدعم اللغة العربية؟
لا، أغلبها بُني أساساً بواجهة إنجليزية ويوفر ترجمة نصية فقط دون تصميم عربي أصلي بواجهة RTL كاملة.

### هل يكفي أن يدعم التطبيق الريال كعملة ضمن قائمة عملات متعددة؟
ليس بالضرورة كافياً لتجربة استخدام طبيعية، فالفرق الحقيقي هو أن يكون الريال هو العملة الافتراضية المصممة حولها الواجهة والتنسيقات، لا مجرد خيار ضمن قائمة طويلة.

### كيف أتحقق بسرعة من دعم تطبيق معين للعربية بشكل حقيقي؟
افتحوا التطبيق بالعربية وتحققوا إن كانت كل عناصر الواجهة (لا فقط النصوص) تعرض باتجاه من اليمين لليسار بشكل طبيعي، لا مجرد كلمات عربية داخل تخطيط إنجليزي.

## الخلاصة

اختيار تطبيق تقسيم فاتورة لا يجب أن يعتمد على الشهرة فقط: تحققوا من دعم العربية الأصلي، والتعامل المباشر بالريال، وطريقة الوصول على آيفون، لتجدوا التطبيق الذي يناسب استخدامكم اليومي فعلاً.

**جرب Diviso الآن وقسّم فواتيرك بواجهة عربية أصلية وريال سعودي مباشر.**
    `,
    contentEn: `
## Quick Answer

When searching for a "bill-splitting app," most well-known options in this space were built English-first for a Western market, and they differ clearly on **3 specific criteria**: does the app support Arabic with a genuinely native interface (not just a later text translation)? Does it handle the Saudi Riyal as a primary currency directly? And does it have a dedicated iPhone app, or does it rely on a browser only? This comparison is neutral, and relies only on these three criteria, without invented numeric ratings.

## The Three Comparison Criteria

- **Native Arabic support**: is the interface designed from the ground up to display right-to-left (RTL) text naturally, or is it an English interface with a later text translation layered on top?
- **Saudi Riyal handling**: can expenses be logged in riyal directly as the primary currency, or does that require additional multi-currency setup?
- **Dedicated iPhone app**: is there a standalone app on the App Store, or does usage rely on a web page only?

## Comparing the Most Common Bill-Splitting Apps

### Splitwise
- **Arabic support**: check the app's App Store page for its available languages
- **Saudi Riyal**: can be added as a currency within multi-currency support
- **iPhone**: a dedicated app is available on the App Store

### Tricount
- **Arabic support**: check the app's App Store page for its available languages
- **Saudi Riyal**: usable as a currency within multi-currency support
- **iPhone**: a dedicated app is available on the App Store

### Settle Up
- **Arabic support**: English-first interface, without a specific focus on the Arabic-speaking market
- **Saudi Riyal**: supported within general multi-currency support
- **iPhone**: a dedicated app is available on the App Store

### Diviso
- **Arabic support**: a native Arabic interface designed with RTL from the ground up, not a later translation layer
- **Saudi Riyal**: supported
- **iPhone**: Diviso is available on the [App Store](https://apps.apple.com/app/id6761329043) for iPhone and iPad, and on [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) for Android

## What Does "Native Arabic Support" Actually Mean?

The fundamental difference between a translated app and one designed in Arabic from the start is **the structure of the interface itself**, not just the displayed text. A translated-only app carries the words over into Arabic while keeping the English left-to-right layout, while an app designed in Arabic from the ground up builds every interface element (menus, buttons, field order) to naturally fit a right-to-left reading direction.

## Does "Supporting the Riyal" Just Mean Adding It to a Currency List?

Not necessarily. Adding the riyal as one option within a long multi-currency list is different from designing the app so that the riyal is the default currency most users expect, with numbers and formats displayed the way local usage expects.

## A Practical System for Choosing the Right Bill-Splitting App

### Step 1: Try the Interface in Your Preferred Language Directly Before Deciding
Open the app in Arabic and check whether every element (not just the text) displays in a natural direction.

### Step 2: Check How the Default Currency Is Actually Displayed
Log a test expense in riyal and check how smoothly that step goes without extra, complicated setup.

### Step 3: Check How You'll Actually Access It on an iPhone
Is the app available as a standalone app on the App Store, or will usage be through a browser only? Decide which approach fits your daily use.

## Common Mistakes When Choosing a Bill-Splitting App

- **Assuming that having "Arabic" listed as a language option means full Arabic support**, without checking whether the interface direction is actually native
- **Assuming that adding the riyal as a currency within a long list is equivalent to designing around it as a primary currency**
- **Not checking how you'll actually access the app on an iPhone before committing to it**
- **Comparing apps based on popularity alone**, without checking these three specific criteria

## How Diviso Helps You Split Bills With a Native Arabic Interface and Direct Riyal Support

- ✅ A native Arabic interface designed with full RTL from the ground up
- ✅ Logs expenses in Saudi riyal
- ✅ Available on the [App Store](https://apps.apple.com/app/id6761329043) for iPhone and iPad, on [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) for Android, and on the web

## Frequently Asked Questions

### Do all well-known bill-splitting apps support Arabic?
No. Most were built English-first and only offer a text translation layer, without a genuinely native Arabic design with a full RTL interface.

### Is it enough for an app to support the riyal as one option in a multi-currency list?
Not necessarily enough for a natural everyday experience. The real difference is whether the riyal is the default currency the interface and formats are designed around, rather than just an option buried in a long list.

### How can I quickly check whether an app genuinely supports Arabic?
Open the app in Arabic and check whether every interface element (not just the text) displays in a natural right-to-left direction, rather than just Arabic words sitting inside an English layout.

## Conclusion

Choosing a bill-splitting app shouldn't rely on popularity alone: check for native Arabic support, direct riyal handling, and how you'll actually access it on an iPhone, to find the app that genuinely fits your daily use.

**Try Diviso now and split your bills with a native Arabic interface and direct Saudi Riyal support.**
    `
  },
  {
    slug: "how-to-split-rent-with-flatmates-uk",
    title: "كيف يُقسَّم الإيجار بين شركاء السكن؟ بالتساوي أم حسب حجم الغرفة أم الدخل",
    titleEn: "How to Split Rent With Flatmates Fairly (UK): Equal, Room Size or Income — Worked Example",
    description: "ثلاث طرق شائعة لتقسيم إيجار شقة مشتركة: بالتساوي، حسب حجم ومزايا كل غرفة، أو حسب دخل كل شخص. الطريقة الأعدل تعتمد على مدى اختلاف الغرف وظروف الساكنين. دليل عملي بمثال محسوب بالنسب.",
    descriptionEn: "Three fair ways to split rent with flatmates in the UK — equally, by room size, or by income — with a percentage worked example and a note on splitting bills.",
    keywords: ["تقسيم إيجار السكن المشترك", "تقسيم الإيجار حسب حجم الغرفة", "تقسيم الإيجار حسب الدخل", "كيف نقسم إيجار الشقة بين الشركاء", "إيجار عادل بين سكن مشترك", "فرق السعر بين غرف الشقة المشتركة"],
    keywordsEn: ["how to split rent with flatmates", "splitting rent by room size", "splitting rent by income", "fair way to divide rent in a shared house", "flatshare rent calculator method", "council tax flatshare who pays"],
    category: "guides",
    readTime: 8,
    publishDate: "2026-10-27",
    content: `
## الإجابة المختصرة

توجد **3 طرق شائعة** لتقسيم إيجار شقة أو منزل مشترك بين عدة سكان: **بالتساوي** (كل شخص يدفع نفس المبلغ)، **حسب حجم ومزايا الغرفة** (من يحصل على غرفة أكبر أو بحمام خاص يدفع أكثر)، أو **حسب دخل كل شخص** (من يكسب أكثر يدفع نسبة أعلى). الطريقة الأعدل تعتمد على مدى اختلاف الغرف فعلياً، ومدى رغبة الساكنين في اعتبار فروقات الدخل بينهم.

## الطريقة الأولى: التقسيم بالتساوي

تناسب الحالات التي تكون فيها **الغرف متقاربة في الحجم والمزايا تقريباً**، فلا يوجد فرق واضح يستدعي معالجة خاصة. هذه الطريقة الأبسط حسابياً، وتصلح أيضاً عندما يرغب الجميع في تجنب أي نقاش حول تقييم الفروقات الدقيقة بين الغرف.

## الطريقة الثانية: التقسيم حسب حجم ومزايا الغرفة

تناسب الحالات التي **تختلف فيها الغرف بوضوح** (مساحة أكبر، حمام خاص، بلكونة، إضاءة طبيعية أفضل). هنا، القسمة بالتساوي تصبح غير عادلة، لأن من يحصل على الغرفة الأصغر أو الأقل مزايا يدفع نفس مبلغ من يحصل على الغرفة الأفضل.

### مثال عملي (بالنسب)
شقة بـ3 غرف يتقاسمها 3 أشخاص. بعد الاتفاق على تقييم نسبي لكل غرفة بناءً على المساحة والمزايا:
- **الغرفة الكبرى (بحمام خاص)**: نسبتها = **40%** من الإيجار الإجمالي
- **الغرفة المتوسطة**: نسبتها = **35%**
- **الغرفة الأصغر**: نسبتها = **25%**

**التحقق**: 40% + 35% + 25% = **100%** من الإيجار الإجمالي، موزعة بما يعكس الفرق الفعلي بين الغرف.

## الطريقة الثالثة: التقسيم حسب الدخل

طريقة أقل شيوعاً، تُستخدم عندما يرى الساكنون أن **القدرة على الدفع أهم من مساحة الغرفة نفسها**. كل شخص يدفع نسبة من الإيجار تعادل نسبة دخله من إجمالي دخل كل الساكنين مجتمعين.

### مثال عملي (بالنسب)
3 أشخاص بدخول مختلفة يقتسمون الإيجار بنسبة دخل كل واحد منهم:
- الشخص الأول: دخله يمثّل **50%** من إجمالي دخل الثلاثة، فيدفع **50%** من الإيجار
- الشخص الثاني: دخله يمثّل **30%**، فيدفع **30%** من الإيجار
- الشخص الثالث: دخله يمثّل **20%**، فيدفع **20%** من الإيجار

هذه الطريقة تتطلب **موافقة صريحة ومسبقة من الجميع**، لأنها تعني الكشف عن تفاصيل الدخل الشخصي، وهو أمر لا يرتاح له كل الساكنين.

## كيف تختارون الطريقة الأنسب؟

- **الغرف متقاربة ولا أحد يرى فرقاً يستدعي معالجة خاصة؟** → التقسيم بالتساوي
- **الغرف مختلفة بوضوح في المساحة أو المزايا؟** → التقسيم حسب حجم الغرفة
- **يفضّل الجميع اعتبار فروقات الدخل، ولا مانع من مشاركة هذه المعلومة؟** → التقسيم حسب الدخل

## أخطاء شائعة عند تقسيم إيجار السكن المشترك

- **تجاهل فرق واضح بين الغرف وتقسيم الإيجار بالتساوي رغم ذلك**
- **اعتماد تقسيم حسب الدخل دون موافقة صريحة من الجميع على مبدأ مشاركة هذه المعلومة**
- **عدم الاتفاق على طريقة التقسيم كتابياً منذ بداية السكن المشترك**
- **خلط مصاريف أخرى (كالكهرباء أو الإنترنت) مع تقسيم الإيجار نفسه**، رغم أنها غالباً تحتاج طريقة تقسيم مختلفة

## كيف يساعدكم Diviso في تقسيم إيجار السكن المشترك؟

- ✅ قسمة الإيجار بالتساوي أو بالنسب التي تتفقون عليها
- ✅ تسجيل نسبة كل غرفة أو كل شخص بوضوح منذ بداية السكن المشترك
- ✅ سجل شفاف يوضح لكل ساكن كيف وصل إلى حصته بالضبط

## أسئلة شائعة

### ما أكثر طريقة شائعة لتقسيم إيجار سكن مشترك؟
التقسيم بالتساوي هو الأكثر شيوعاً عندما تكون الغرف متقاربة، لكن التقسيم حسب حجم الغرفة يصبح أعدل عندما تختلف الغرف بوضوح في المساحة أو المزايا.

### هل يصح تقسيم الإيجار حسب الدخل دون موافقة الجميع؟
لا، هذه الطريقة تتطلب موافقة صريحة ومسبقة من كل الساكنين، لأنها تعني مشاركة تفاصيل الدخل الشخصي، وهو أمر حساس لا يناسب كل مجموعة سكن مشترك.

### هل تُحسَب فواتير الكهرباء والإنترنت بنفس طريقة تقسيم الإيجار؟
ليس بالضرورة، فهذه المصاريف غالباً تحتاج طريقة تقسيم مستقلة (كالتقسيم حسب الاستخدام الفعلي)، ويُفضَّل فصل سجلها عن سجل الإيجار لتجنب الخلط بين القاعدتين.

## الخلاصة

تقسيم إيجار سكن مشترك لا يحتاج لطريقة واحدة تناسب كل الحالات: اختاروا بين التقسيم بالتساوي، حسب حجم الغرفة، أو حسب الدخل بما يعكس فعلاً اختلاف غرفكم وظروفكم.

**جرب Diviso الآن وقسّم إيجار سكنكم المشترك بعدل بأي طريقة تناسبكم.**
    `,
    contentEn: `
## Quick Answer

There are **3 common ways** flatmates split rent on a shared house or flat: **equally** (everyone pays the same amount), **by room size and features** (whoever gets the bigger room or an en-suite bathroom pays more), or **by income** (whoever earns more pays a higher share). Which method is fairest depends on how different the rooms actually are, and whether the flatmates want income differences factored in at all.

## Method One: Splitting Rent Equally

This fits situations where **the rooms are roughly similar in size and features**, so there's no clear difference that needs special handling. It's the simplest method to calculate, and it also works well when everyone would rather avoid a debate over fine differences between rooms.

## Method Two: Splitting Rent by Room Size and Features

This fits situations where **the rooms clearly differ** (bigger floor space, an en-suite bathroom, a balcony, better natural light). Here, an equal split becomes unfair, since whoever gets the smaller or less-equipped room pays the same amount as whoever gets the better room.

### A Worked Example (Using Percentages)
A 3-bedroom flat shared by 3 flatmates. After agreeing on a relative valuation for each room based on size and features:
- **The largest room (with an en-suite bathroom)**: valued at **40%** of the total rent
- **The medium room**: valued at **35%**
- **The smallest room**: valued at **25%**

**Check**: 40% + 35% + 25% = **100%** of the total rent, distributed to reflect the actual difference between the rooms.

## Method Three: Splitting Rent by Income

A less common method, used when flatmates feel **ability to pay matters more than the room's physical space itself**. Each person pays a percentage of the rent equal to their share of the combined income of everyone living there.

### A Worked Example (Using Percentages)
3 flatmates with different incomes split the rent proportional to each person's share of their combined income:
- Flatmate one: their income is **50%** of the combined total, so they pay **50%** of the rent
- Flatmate two: their income is **30%**, so they pay **30%** of the rent
- Flatmate three: their income is **20%**, so they pay **20%** of the rent

This method requires **explicit, upfront agreement from everyone**, since it means disclosing personal income details, which not every household is comfortable with.

## A UK Bills Note: Council Tax Isn't Part of the Rent Split

In the UK, council tax is a separate local charge from rent, and it follows its own rules rather than whatever method a household uses to split rent — for example, full-time students are typically exempt, and a single-occupant household may qualify for a discount. Because these rules depend on each flatmate's individual status, council tax should be worked out and tracked on its own, not folded into the rent-splitting calculation above.

## How Do You Choose the Right Method?

- **Are the rooms similar, with no difference worth addressing?** → Split equally
- **Do the rooms clearly differ in size or features?** → Split by room size
- **Does everyone want income differences factored in, and are they comfortable sharing that information?** → Split by income

## Common Mistakes When Splitting Shared Housing Rent

- **Ignoring a clear difference between rooms and splitting the rent equally anyway**
- **Adopting an income-based split without everyone's explicit agreement to share that information**
- **Not agreeing on the split method in writing from the start of the tenancy**
- **Mixing other costs (like electricity or internet) into the rent split itself**, even though they usually need a different splitting method

## How Diviso Helps Split Shared Housing Rent

- ✅ Splits the rent equally or by the percentages you agree on
- ✅ Logs each room's or person's agreed ratio clearly from the start of the tenancy
- ✅ A transparent record showing every flatmate exactly how their share was calculated

## Frequently Asked Questions

### What's the most common way to split rent in a shared house?
Splitting equally is the most common when the rooms are roughly similar, but splitting by room size becomes fairer once the rooms clearly differ in space or features.

### Is it okay to split rent by income without everyone's agreement?
No. This method requires explicit, upfront agreement from every flatmate, since it means sharing personal income details, which is sensitive and doesn't suit every shared household.

### Are electricity and internet bills calculated the same way as the rent split?
Not necessarily. These costs often need their own splitting method (like usage-based splitting), and it's best to keep their record separate from the rent record to avoid mixing up the two rules.

## Conclusion

Splitting rent in a shared house doesn't need one method that fits every situation: choose between an equal split, a room-size split, or an income-based split based on what actually reflects your rooms and circumstances.

**Try Diviso now and split your shared housing rent fairly, using whichever method fits your household.**
    `
  },
  {
    slug: "how-to-split-expenses-with-friends-guide",
    title: "كيف أقسم المصاريف مع أصدقائي؟ 3 طرق عادلة بمثال رحلة وسكن",
    titleEn: "How to Split Expenses With Friends: 3 Fair Methods With a Trip and Flat Example",
    description: "تقسيم المصروفات بالتساوي، أو بالنسبة، أو حسب الاستهلاك؟ متى تناسب كل طريقة، مع مثال بالأرقام لرحلة وسكن مشترك، ومين يحوّل لمين في النهاية.",
    descriptionEn: "Equal, proportional or by usage? When each method fits, with a worked trip and shared-flat example and who pays whom at the end.",
    keywords: ["كيف أقسم المصاريف مع أصدقائي", "طرق تقسيم المصاريف بين الأصدقاء", "تقسيم المصاريف بالتساوي أو بالنسبة", "أفضل طريقة لتقسيم الفلوس مع الأصدقاء", "تقسيم تكلفة مشتركة بين مجموعة", "كيف نحدد طريقة تقسيم المصروف"],
    keywordsEn: ["how to split expenses with friends", "ways to split costs with a group", "equal split vs proportional split", "best method to split shared expenses", "how to divide a shared cost fairly", "splitting bills with friends methods"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-10-25",
    updatedDate: "2026-12-22",
    content: `
## الإجابة المختصرة

تقسيم المصروفات مع الأصدقاء بعدل يعتمد على **3 طرق أساسية**: **التقسيم بالتساوي** (كل شخص يدفع نفس المبلغ)، **التقسيم بالنسبة** (كل شخص يدفع حسب حصته أو ملكيته أو عدد ضيوفه)، و**التقسيم حسب الاستهلاك الفعلي** (كل شخص يدفع مقابل ما استخدمه بالضبط). لا توجد طريقة واحدة "صحيحة دائماً" — الطريقة العادلة تعتمد على **طبيعة المصروف نفسه**: هل الجميع استفاد منه بالتساوي؟ هل حصص المشاركين فيه مختلفة أصلاً؟ أم أن الاستخدام الفعلي يختلف من شخص لآخر؟

## الطريقة الأولى: التقسيم بالتساوي

تُستخدم هذه الطريقة عندما **يستفيد كل المشاركين من المصروف بنفس القدر تقريباً**، بصرف النظر عن أي فروقات طفيفة في التفاصيل. مثالها الكلاسيكي: تقسيم فاتورة توصيل طعام طلبه الجميع، أو تقسيم تكلفة حارس حي يحمي كل المنازل بالتساوي.

**أمثلة تفصيلية**:
- <a href="/blog/split-food-delivery-order-cost-friends">تقسيم فاتورة طلب التوصيل بين الأصدقاء</a>
- <a href="/blog/split-neighborhood-security-guard-cost">تقسيم تكلفة حارس الحي بين الجيران</a>
- <a href="/blog/split-eid-al-adha-sacrifice-cost-family">تقسيم تكلفة الأضحية بين الإخوة</a>

## الطريقة الثانية: التقسيم بالنسبة (حصة، ملكية، أو عدد ضيوف)

تُستخدم عندما **تكون حصص المشاركين في المصروف مختلفة أصلاً من البداية** — كاختلاف نسبة الملكية في سيارة مشتركة، أو اختلاف مساحة الشقة في مبنى، أو اختلاف عدد الضيوف الذي دعاه كل جانب في مناسبة مشتركة. هنا، القسمة بالتساوي تكون غير عادلة لأنها تتجاهل هذا الاختلاف الأصلي.

**أمثلة تفصيلية**:
- <a href="/blog/split-shared-car-ownership-expenses">تقسيم مصاريف سيارة مشتركة بين شريكين بنسبة الملكية</a>
- <a href="/blog/split-apartment-building-maintenance-fees-by-unit-size">تقسيم رسوم صيانة العمارة حسب مساحة الشقة</a>
- <a href="/blog/split-airbnb-cost-by-room-type">تقسيم تكلفة شاليه أو إير بي إن بي حسب نوع الغرفة</a>
- <a href="/blog/split-henna-night-costs-bride-groom-families-guest-count">تقسيم تكلفة حفل الحناء بين عائلتين بنسبة عدد الضيوف</a>

## الطريقة الثالثة: التقسيم حسب الاستهلاك الفعلي

تُستخدم عندما **يختلف الاستخدام الفعلي لكل شخص من نفس الخدمة المشتركة**، كاختلاف استهلاك الكهرباء بين غرف الشقة، أو تجاوز خط جوال واحد لباقة البيانات بينما البقية لم يتجاوزوا. هنا، الأعدل أن يدفع كل شخص مقابل استخدامه الحقيقي، لا حصة متساوية أو نسبة ثابتة لا تعكس الفرق الفعلي.

**أمثلة تفصيلية**:
- <a href="/blog/split-electricity-water-bills-by-usage">تقسيم فاتورة الكهرباء والماء حسب الاستخدام الفعلي</a>
- <a href="/blog/split-family-mobile-plan-bill-data-overage">تقسيم فاتورة خط الجوال العائلي عند تجاوز البيانات</a>
- <a href="/blog/split-carpool-gas-costs">تقسيم تكلفة البنزين في نقل التكافل اليومي بالتكلفة لكل رحلة</a>

## مثال عملي مقارن: رحلة واحدة، ثلاث طرق تقسيم مختلفة

4 أصدقاء في رحلة واحدة، وتضمنت رحلتهم 3 أنواع مصاريف مختلفة تحتاج كل منها طريقة تقسيم مختلفة:

### المصروف الأول: سيارة أجرة مشتركة من المطار
استفاد الأربعة بالتساوي من نفس الرحلة، فتُقسَّم **بالتساوي**: **25% من التكلفة لكل شخص**.

### المصروف الثاني: غرف الفندق (غرفتان بأسعار مختلفة)
شخصان حجزا غرفة مزدوجة أرخص، وشخصان حجزا غرفة أكبر بسعر أعلى. تُقسَّم **بالنسبة** حسب سعر كل غرفة، فيدفع نزلاء الغرفة الأكبر حصة أعلى تعكس الفرق الفعلي بين الغرفتين، لا حصة متساوية تتجاهله.

### المصروف الثالث: تجوال بيانات الجوال خلال الرحلة
واحد فقط من الأربعة استخدم تجواراً دولياً بتكلفة إضافية. يُحسَب هذا المبلغ **حسب الاستهلاك الفعلي**، فيتحمّله ذلك الشخص بمفرده، دون تحميل بقية المجموعة أي جزء منه.

**الخلاصة من المثال**: نفس الرحلة الواحدة تحتاج لثلاث طرق تقسيم مختلفة حسب طبيعة كل مصروف على حدة، لا طريقة واحدة تُطبَّق على كل شيء.

## مثال سكن مشترك بالأرقام: مين يحوّل لمين؟

ثلاثة شركاء سكن (أ، ب، ج) يتقاسمون فاتورتين منفصلتين كل شهر: الإيجار، والإنترنت والتنظيف.

- **الإيجار** يمثّل 85% من إجمالي مصاريف الشهر، ويُقسّم حسب مساحة الغرفة بنسبة 40% / 30% / 30% لـ أ، ب، ج على التوالي → أ يتحمّل 34% من الإجمالي، ب 25.5%، ج 25.5%.
- **الإنترنت والتنظيف** يمثلان معاً 15% من إجمالي مصاريف الشهر، ويُقسّمان بالتساوي بين الثلاثة → 5% لكل شخص من الإجمالي.

**نصيب كل شخص من إجمالي الشهر** (الإيجار + الإنترنت والتنظيف معاً):
- أ = 34% + 5% = **39%**
- ب = 25.5% + 5% = **30.5%**
- ج = 25.5% + 5% = **30.5%**
(المجموع = 100%)

**من دفع فعلياً هذا الشهر؟** أ دفع الإيجار كاملاً (85%)، ب دفع الإنترنت والتنظيف كاملاً (15%)، وج لم يدفع شيئاً مباشرة.

**الرصيد النهائي لكل شخص** (ما دفعه فعلياً ناقص نصيبه):
- أ = 85% − 39% = **+46%** (له على المجموعة)
- ب = 15% − 30.5% = **−15.5%** (عليه للمجموعة)
- ج = 0% − 30.5% = **−30.5%** (عليه للمجموعة)

**من يحوّل لمين؟** ب يحوّل لـ أ 15.5% من إجمالي الشهر، وج يحوّل لـ أ 30.5% من إجمالي الشهر — بهذا يستلم أ إجمالي 46% التي يستحقها، دون أي تحويل إضافي بين ب وج.

ملاحظة: الإيجار والإنترنت والتنظيف مصروفان منفصلان، كل منهما له طريقة تقسيمه الخاصة (الإيجار بالنسبة، الإنترنت والتنظيف بالتساوي) ثم تُجمع الحصص لحساب الرصيد النهائي — لا يصح افتراض طريقة تقسيم واحدة لكل المصاريف المشتركة في نفس الشهر.

## كيف تختار الطريقة الصحيحة لكل مصروف؟

- **هل استفاد الجميع بنفس القدر تقريباً، بصرف النظر عن التفاصيل الصغيرة؟** → التقسيم بالتساوي
- **هل حصص المشاركين في هذا المصروف مختلفة أصلاً (ملكية، مساحة، عدد ضيوف)؟** → التقسيم بالنسبة
- **هل الاستخدام الفعلي لهذه الخدمة يختلف بوضوح من شخص لآخر؟** → التقسيم حسب الاستهلاك

## أخطاء شائعة عند اختيار طريقة التقسيم

- **تطبيق التقسيم بالتساوي على كل شيء بشكل تلقائي**، حتى في حالات تختلف فيها الحصص أو الاستهلاك فعلياً
- **تجاهل الفروقات الصغيرة بذريعة "لا تستحق الحساب"**، مع تراكمها على مدى فترة طويلة لتصبح فرقاً معتبراً
- **عدم الاتفاق على طريقة التقسيم مسبقاً**، فيحدث خلاف فقط عند وصول الفاتورة النهائية
- **استخدام طريقة واحدة لكل مصاريف رحلة أو مناسبة**، رغم اختلاف طبيعة كل مصروف فيها

## كيف يساعدكم Diviso في تطبيق طريقة التقسيم الصحيحة؟

- ✅ قسمة كل مصروف بالتساوي أو بالنسب، مع اختيار المشاركين فيه
- ✅ إمكانية استخدام طريقة تقسيم مختلفة لكل مصروف داخل نفس الرحلة أو المناسبة
- ✅ سجل شفاف يوضح لكل شخص كيف وصل إلى المبلغ المطلوب منه بالضبط لكل بند على حدة

## أسئلة شائعة

### ما أسهل طريقة لتقسيم المصاريف مع الأصدقاء؟
التقسيم بالتساوي هو الأسهل حسابياً، لكنه عادل فقط إذا استفاد الجميع من المصروف بنفس القدر تقريباً. إذا اختلفت الحصص أو الاستخدام الفعلي، طريقة أخرى (بالنسبة أو حسب الاستهلاك) تكون أعدل.

### متى يجب استخدام التقسيم بالنسبة بدل التساوي؟
عندما تكون حصص المشاركين في المصروف مختلفة أصلاً من البداية، كاختلاف نسبة الملكية أو مساحة السكن أو عدد الضيوف الذي دعاه كل جانب، فتجاهل هذا الاختلاف بالقسمة المتساوية يصبح غير عادل.

### هل يمكن استخدام أكثر من طريقة تقسيم في نفس الرحلة أو المناسبة؟
نعم، بل هذا هو الوضع الطبيعي في أغلب الحالات: كل مصروف داخل الرحلة أو المناسبة له طبيعته الخاصة، فيُطبَّق عليه طريقة التقسيم الأنسب له بشكل مستقل عن بقية المصاريف.

## الخلاصة

تقسيم المصاريف مع الأصدقاء بعدل لا يحتاج لطريقة واحدة تُطبَّق على كل شيء: حدّدوا طبيعة كل مصروف على حدة، واختاروا بين التقسيم بالتساوي، بالنسبة، أو حسب الاستهلاك الفعلي بما يناسبه.

**سوّ مجموعتك وارمِ الرابط بالقروب.**
    `,
    contentEn: `
## Quick Answer

There are **3 core methods** for splitting any shared expense with friends fairly: **an equal split** (everyone pays the same amount), **a proportional split** (everyone pays based on their share, ownership, or guest count), and **a usage-based split** (everyone pays for exactly what they used). There's no single method that's "always correct" — the fair method depends on **the nature of the expense itself**: did everyone benefit equally? Were the participants' stakes already different to begin with? Or does actual usage vary from person to person?

## Method One: The Equal Split

This method is used when **every participant benefits from the expense roughly equally**, regardless of minor differences in the details. The classic example: splitting a food delivery order everyone ordered from, or splitting the cost of a neighborhood guard who protects every home equally.

**Detailed examples**:
- <a href="/blog/split-food-delivery-order-cost-friends">Splitting a food delivery order cost between friends</a>
- <a href="/blog/split-neighborhood-security-guard-cost">Splitting a neighborhood security guard's cost between neighbors</a>
- <a href="/blog/split-eid-al-adha-sacrifice-cost-family">Splitting an Eid al-Adha sacrifice's cost between siblings</a>

## Method Two: The Proportional Split (by Share, Ownership, or Guest Count)

This method is used when **the participants' stakes in the expense were already different from the start** — like differing ownership percentages in a shared car, different unit sizes in a building, or a different number of guests each side invited to a shared event. Here, an equal split is unfair because it ignores that original difference.

**Detailed examples**:
- <a href="/blog/split-shared-car-ownership-expenses">Splitting a shared car's expenses between two owners by ownership percentage</a>
- <a href="/blog/split-apartment-building-maintenance-fees-by-unit-size">Splitting apartment building maintenance fees by unit size</a>
- <a href="/blog/split-airbnb-cost-by-room-type">Splitting a chalet or Airbnb's cost by room type</a>
- <a href="/blog/split-henna-night-costs-bride-groom-families-guest-count">Splitting henna night costs between two families by guest count</a>

## Method Three: The Usage-Based Split

This method is used when **actual usage of the same shared service clearly differs between people**, like differing electricity usage between rooms in an apartment, or one mobile line going over its data allowance while the rest didn't. Here, it's fairest for each person to pay for their real usage, rather than an equal or fixed-ratio share that doesn't reflect the actual difference.

**Detailed examples**:
- <a href="/blog/split-electricity-water-bills-by-usage">Splitting electricity and water bills by actual usage</a>
- <a href="/blog/split-family-mobile-plan-bill-data-overage">Splitting a family mobile plan bill when a line goes over its data</a>
- <a href="/blog/split-carpool-gas-costs">Splitting daily carpool gas costs by cost-per-trip</a>

## A Comparative Example: One Trip, Three Different Split Methods

4 friends go on one trip together, which includes 3 different types of expenses, each needing a different split method:

### Expense One: A Shared Airport Taxi
All four benefited equally from the same ride, so it's split **equally**: **25% of the cost per person**.

### Expense Two: Hotel Rooms (Two Rooms at Different Prices)
Two friends booked a cheaper double room, and two booked a pricier, bigger room. This is split **proportionally** based on each room's price, so the bigger room's occupants pay a higher share reflecting the actual difference between the two rooms, not an equal share that ignores it.

### Expense Three: Mobile Data Roaming During the Trip
Only one of the four used international roaming at an extra cost. This amount is calculated **by actual usage**, so that person alone bears it, without charging the rest of the group any part of it.

**The takeaway from this example**: the same single trip needs three different split methods depending on each expense's own nature, not one method applied to everything.

## A Shared Flat Example With Numbers: Who Pays Whom?

Three flatmates (A, B, C) split two separate monthly expenses: rent, and internet plus cleaning.

- **Rent** makes up 85% of the month's total expenses, split by room size at 40% / 30% / 30% for A, B, and C respectively → A carries 34% of the total, B 25.5%, C 25.5%.
- **Internet and cleaning** together make up 15% of the month's total, split equally among the three → 5% each of the total.

**Each person's share of the month's total** (rent plus internet and cleaning combined):
- A = 34% + 5% = **39%**
- B = 25.5% + 5% = **30.5%**
- C = 25.5% + 5% = **30.5%**
(Total = 100%)

**Who actually paid this month?** A paid the full rent (85%), B paid the full internet and cleaning bill (15%), and C paid nothing directly.

**Each person's final balance** (what they actually paid minus their share):
- A = 85% − 39% = **+46%** (owed by the group)
- B = 15% − 30.5% = **−15.5%** (owes the group)
- C = 0% − 30.5% = **−30.5%** (owes the group)

**Who pays whom?** B transfers 15.5% of the month's total to A, and C transfers 30.5% of the month's total to A — this way A receives the full 46% they're owed, with no extra transfer needed between B and C.

Note: rent and internet/cleaning are two separate expenses, each with its own split method (rent proportionally, internet and cleaning equally), and the shares are then combined to calculate the final balance — one split method shouldn't be assumed for every shared expense in the same month.

## How Do You Choose the Right Method for Each Expense?

- **Did everyone benefit roughly equally, regardless of small details?** → The equal split
- **Were the participants' stakes in this expense already different (ownership, unit size, guest count)?** → The proportional split
- **Does actual usage of this service clearly differ from person to person?** → The usage-based split

## Common Mistakes When Choosing a Split Method

- **Automatically applying an equal split to everything**, even in cases where stakes or actual usage genuinely differ
- **Ignoring small differences as "not worth calculating"**, letting them accumulate over a long period into a meaningful gap
- **Not agreeing on a split method in advance**, so a dispute only happens once the final bill arrives
- **Using one single method for an entire trip or event's expenses**, despite each individual expense having its own nature

## How Diviso Helps You Apply the Right Split Method

- ✅ Splits each expense equally or by percentages, with the participants you choose
- ✅ Lets you use a different split method for each expense within the same trip or event
- ✅ A transparent record showing every person exactly how their required amount was calculated for each item

## Frequently Asked Questions

### What's the easiest way to split expenses with friends?
An equal split is the easiest to calculate, but it's only fair if everyone benefited from the expense roughly equally. If stakes or actual usage differ, another method (proportional or usage-based) is fairer.

### When should you use a proportional split instead of an equal one?
When the participants' stakes in the expense were already different from the start, like differing ownership percentages, living space, or the number of guests each side invited — ignoring that difference with an equal split becomes unfair.

### Can you use more than one split method within the same trip or event?
Yes, and that's actually the normal situation in most cases: each expense within a trip or event has its own nature, so the most fitting split method is applied to it independently of the other expenses.

## Conclusion

Splitting expenses with friends fairly doesn't require one method applied to everything: determine each expense's nature on its own, and choose between an equal, proportional, or usage-based split as fits it best.

**Set up your group and drop the link in the chat.**
    `
  },
  {
    slug: "split-shared-furniture-cost-new-roommate-buy-in",
    title: "كم يدفع الشريك الجديد الذي ينضم بعد شراء الأثاث المشترك مباشرة؟",
    titleEn: "How Much Should a New Roommate Pay to Buy Into Furniture the Others Already Bought?",
    description: "عند انضمام شريك سكن جديد بعد شراء الشركاء الأصليين للأثاث المشترك بفترة قصيرة، لا يصح أن يدخل دون دفع أي شيء ولا أن يدفع مبلغاً عشوائياً. القاعدة الأعدل: يدفع حصته المتساوية من التكلفة الأصلية، ثم يُرَدّ هذا المبلغ على الشركاء القدامى بالتساوي. دليل عملي بمثال بالنسب.",
    descriptionEn: "When a new roommate joins shortly after the original roommates bought shared furniture, they shouldn't move in paying nothing, nor pay an arbitrary amount. The fairer rule: they pay their equal share of the original cost, which is then refunded to the original roommates equally. A practical guide with a ratio-based example.",
    keywords: ["كم يدفع الشريك الجديد في الأثاث المشترك", "شراء أثاث مشترك قبل انضمام شريك جديد", "تقسيم تكلفة الأثاث عند دخول شريك سكن جديد", "حصة الشريك الجديد من الأثاث", "استرداد جزء من تكلفة الأثاث للشركاء القدامى", "اشتراك شريك سكن جديد في مصاريف الشقة"],
    keywordsEn: ["how much should a new roommate pay for furniture", "buying into shared furniture as a new roommate", "splitting furniture cost when a new roommate joins", "new roommate's share of furniture already bought", "refunding original roommates for furniture", "new roommate furniture buy-in"],
    category: "tips",
    readTime: 7,
    publishDate: "2026-10-22",
    content: `
## الإجابة المختصرة

عند انضمام شريك سكن جديد بعد أيام أو أسابيع قليلة من شراء الشركاء الأصليين للأثاث المشترك، **لا يُفترض أن يدخل بدون دفع أي شيء، ولا أن يدفع مبلغاً تقديرياً عشوائياً**. القاعدة الأعدل: يدفع الشريك الجديد **حصته المتساوية من التكلفة الإجمالية الأصلية للأثاث** (كما لو كان حاضراً من البداية)، ثم يُعاد توزيع هذا المبلغ على الشركاء الأصليين بالتساوي كتعويض عن دفعهم الزائد في البداية، بحيث ينتهي الجميع (القدامى والجديد) بتحمّل نفس الحصة المتساوية من التكلفة الإجمالية.

## لماذا لا يصح أن يدخل الشريك الجديد بدون دفع أي شيء؟

- **الشركاء الأصليون دفعوا كامل تكلفة الأثاث بافتراض عدد أقل من المقيمين**، فتحمّلوا حصة أكبر من اللازم مقارنة بالعدد النهائي
- **الشريك الجديد سيستخدم نفس الأثاث بنفس القدر منذ يومه الأول**، فلا مبرر لاستفادته الكاملة دون أي مساهمة في تكلفته
- **ترك الأمر دون قاعدة واضحة يخلق شعوراً بالظلم لدى من دفع الحصة الأكبر في البداية**

## لماذا لا يصح أيضاً أن يدفع مبلغاً عشوائياً دون أساس واضح؟

مبلغ تقديري غير مرتبط بالتكلفة الفعلية الأصلية يترك الباب مفتوحاً للنقاش والتفاوت بين الحالات، بينما القاعدة المبنية على القسمة المتساوية الفعلية تعطي رقماً واحداً واضحاً لا مجال للجدل حوله.

## القاعدة الأساسية

**حصة الشريك الجديد (مبلغ الدخول) = التكلفة الإجمالية الأصلية للأثاث ÷ العدد الجديد الكامل للشركاء**
**هذا المبلغ المدفوع من الشريك الجديد يُعاد توزيعه بالتساوي على الشركاء الأصليين**، فيُخفَّض صافي ما دفعه كل واحد منهم إلى نفس الحصة المتساوية الجديدة.

## مثال عملي كامل (بالنسب)

3 شركاء سكن أصليين يشترون أثاثاً مشتركاً، ويتقاسمون التكلفة بالتساوي: كل واحد يدفع **1/3 من الإجمالي، أي 33.33%**.

بعد أسابيع قليلة، ينضم شريك رابع. العدد الجديد الكامل = 4 شركاء.

**حصة الشريك الجديد (مبلغ دخوله)** = 100% ÷ 4 = **25% من التكلفة الإجمالية الأصلية**

### إعادة توزيع مبلغ الدخول على الشركاء القدامى
المبلغ الذي دفعه الشريك الجديد (25%) يُقسَّم بالتساوي على الشركاء الثلاثة الأصليين كتعويض:
25% ÷ 3 = **8.33% يُرَدّ لكل شريك أصلي**

**صافي ما يتحمّله كل شريك أصلي بعد الاسترداد** = 33.33% − 8.33% = **25%**

**التحقق**: الآن كل الشركاء الأربعة (القدامى والجديد) يتحمّلون **25% لكل واحد بالضبط**، أي حصة متساوية تماماً بين الجميع، وهذا هو الهدف من القاعدة.

## ماذا لو مرّ وقت طويل نسبياً على شراء الأثاث قبل انضمام الشريك الجديد؟

هذه القاعدة (القسمة على التكلفة الأصلية الكاملة) تناسب الحالات التي ينضم فيها الشريك الجديد بعد فترة قصيرة من الشراء، حيث لا يزال الأثاث شبه جديد. أما إذا مرّ وقت أطول واستُخدم الأثاث فعلياً لفترة معتبرة، فالأعدل الاعتماد على **القيمة الحالية المتبقية للأثاث بعد الاستهلاك**، لا على تكلفته الأصلية كاملة، لأن قيمته الفعلية في تلك اللحظة أصبحت أقل من سعر شرائه.

## ماذا لو كان الشريك الجديد يملك أصلاً قطعة مماثلة لأحد عناصر الأثاث المشترك؟

في هذه الحالة، يُستثنى ذلك العنصر بعينه من إجمالي التكلفة المشتركة قبل حساب مبلغ الدخول، لأن الشريك الجديد لن يستخدم تلك القطعة تحديداً من الأثاث المشترك.

## خطوات عملية لتنظيم دخول شريك سكن جديد على أثاث موجود

### الخطوة 1: وثّقا التكلفة الإجمالية الأصلية لكل قطعة أثاث مشترك منذ البداية
بالإيصالات إن أمكن، لتسهيل الحساب عند انضمام أي شريك جديد لاحقاً.

### الخطوة 2: حدّدا بوضوح أي قطع لا يستفيد منها الشريك الجديد
واستثنياها من حساب مبلغ الدخول إن وُجدت.

### الخطوة 3: احسبا مبلغ الدخول وأعيدا توزيعه على الشركاء القدامى فور انضمام أي شريك جديد
لا تؤجلا هذه الخطوة، لتجنب تراكم النقاش حولها لاحقاً.

### الخطوة 4: اتفقا على نقطة التحوّل بين "التكلفة الأصلية" و"القيمة المتبقية بعد الاستهلاك"
حدّدا مسبقاً متى يُعتبر الأثاث "جديداً بما يكفي" لتطبيق هذه القاعدة، ومتى يصبح من الأفضل الاعتماد على تقييم الاستهلاك.

## أخطاء شائعة عند تحديد حصة الشريك الجديد من الأثاث

- **السماح للشريك الجديد بالدخول دون أي مساهمة في تكلفة الأثاث المشترك**
- **تحديد مبلغ دخول عشوائي غير مرتبط بالتكلفة الأصلية الفعلية**
- **عدم إعادة توزيع مبلغ الدخول على الشركاء القدامى**، فيبقى دفعهم الزائد دون تعويض
- **استخدام هذه القاعدة بعد مرور وقت طويل جداً على الشراء**، بدل الاعتماد على تقييم الاستهلاك الفعلي

## كيف يساعدكم Diviso في تنظيم دخول شريك سكن جديد على أثاث موجود؟

- ✅ تسجيل التكلفة الإجمالية الأصلية لكل قطعة أثاث مشترك منذ لحظة الشراء
- ✅ استثناء سهل لأي عنصر لا يستفيد منه الشريك الجديد من الحساب
- ✅ سجل شفاف يوضح لكل شريك (قديم أو جديد) كيف وصل إلى حصته بالضبط

## أسئلة شائعة

### هل يدفع الشريك الجديد نفس حصة الشركاء القدامى الأصلية؟
لا، يدفع حصته الجديدة المحسوبة على العدد الكامل الجديد للشركاء، وهي أقل من حصة القدامى الأصلية، لأن التكلفة الإجمالية الآن تُقسَّم على عدد أكبر.

### ماذا يحدث لمبلغ دخول الشريك الجديد؟
يُعاد توزيعه بالتساوي على الشركاء الأصليين كتعويض عن دفعهم حصة أكبر في البداية، حتى ينتهي الجميع بحصة متساوية من التكلفة الإجمالية.

### هل تنطبق هذه القاعدة إذا كان الأثاث مستخدماً منذ فترة طويلة؟
لا، هذه القاعدة تناسب الأثاث الحديث الشراء فقط. إذا مرّ وقت طويل، يُفضَّل الاعتماد على القيمة المتبقية للأثاث بعد الاستهلاك بدل تكلفته الأصلية الكاملة.

## الخلاصة

دخول شريك سكن جديد على أثاث مشترك موجود لا يحتاج لتخمين: احسبا حصته المتساوية من التكلفة الأصلية، وأعيدا توزيع هذا المبلغ على الشركاء القدامى، وستنتهي الجميع بحصة عادلة ومتساوية.

**جرب Diviso الآن ونظّم دخول أي شريك سكن جديد على أثاثكم المشترك بعدل.**
    `,
    contentEn: `
## Quick Answer

When a new roommate joins just days or a few weeks after the original roommates bought shared furniture, **they shouldn't move in paying nothing, nor pay an arbitrary estimated amount**. The fairer rule: the new roommate pays **their equal share of the original total furniture cost** (as if they'd been there from the start), and that payment is then redistributed equally among the original roommates to compensate them for having overpaid initially, so everyone (original roommates and the new one) ends up bearing the same equal share of the total cost.

## Why Shouldn't the New Roommate Move In Paying Nothing?

- **The original roommates paid the full furniture cost assuming a smaller number of residents**, so they each carried a larger share than they would have with the final headcount
- **The new roommate will use the same furniture just as much from day one**, so there's no justification for them benefiting fully without contributing to its cost
- **Leaving this without a clear rule creates a sense of unfairness** for whoever paid the larger initial share

## Why Shouldn't They Pay an Arbitrary Amount Either?

An estimated amount not tied to the actual original cost leaves room for argument and inconsistency between cases, while a rule based on actual equal division gives one clear number that isn't up for debate.

## The Core Rule

**The new roommate's share (buy-in amount) = the original total furniture cost ÷ the new total number of roommates**
**That amount paid by the new roommate is redistributed equally among the original roommates**, lowering each of their net costs down to the same new equal share.

## A Complete Worked Example (Using Ratios)

3 original roommates buy shared furniture, splitting the cost equally: each pays **1/3 of the total, or 33.33%**.

A few weeks later, a fourth roommate joins. The new total number of roommates = 4.

**The new roommate's share (buy-in amount)** = 100% ÷ 4 = **25% of the original total cost**

### Redistributing the Buy-In Amount to the Original Roommates
The amount the new roommate paid (25%) is split equally among the three original roommates as compensation:
25% ÷ 3 = **8.33% refunded to each original roommate**

**Each original roommate's net cost after the refund** = 33.33% − 8.33% = **25%**

**Check**: now all four roommates (original and new) each bear exactly **25%** — a perfectly equal share across everyone, which is exactly the goal of this rule.

## What If a Relatively Long Time Passed Before the New Roommate Joined?

This rule (dividing the full original cost) fits cases where the new roommate joins shortly after the purchase, while the furniture is still essentially new. But if a longer time has passed and the furniture has actually been used for a meaningful period, it's fairer to rely on **the furniture's current remaining value after depreciation**, not its full original cost, since its actual worth at that point is now lower than its purchase price.

## What If the New Roommate Already Owns a Similar Item to One of the Shared Furniture Pieces?

In that case, that specific item is excluded from the shared total before calculating the buy-in amount, since the new roommate won't be using that particular piece of shared furniture.

## A Practical System for Organizing a New Roommate's Entry Into Existing Furniture

### Step 1: Document the Original Total Cost of Each Shared Furniture Item From the Start
With receipts if possible, to make the calculation easy whenever a new roommate joins later.

### Step 2: Clearly Identify Any Items the New Roommate Won't Benefit From
And exclude them from the buy-in calculation if any exist.

### Step 3: Calculate the Buy-In Amount and Redistribute It to the Original Roommates as Soon as Anyone Joins
Don't delay this step, to avoid letting the discussion drag on later.

### Step 4: Agree on the Cutoff Between "Original Cost" and "Remaining Value After Depreciation"
Decide in advance when furniture is considered "new enough" for this rule, and when it's better to rely on a depreciation valuation instead.

## Common Mistakes When Determining a New Roommate's Furniture Share

- **Letting the new roommate move in without any contribution to the shared furniture's cost**
- **Setting an arbitrary buy-in amount not tied to the actual original cost**
- **Not redistributing the buy-in amount to the original roommates**, leaving their overpayment uncompensated
- **Using this rule after too much time has passed since the purchase**, instead of relying on an actual depreciation valuation

## How Diviso Helps Organize a New Roommate's Entry Into Existing Furniture

- ✅ Logs the original total cost of each shared furniture item from the moment of purchase
- ✅ Easily excludes any item the new roommate won't benefit from in the calculation
- ✅ A transparent record showing every roommate (original or new) exactly how their share was calculated

## Frequently Asked Questions

### Does the new roommate pay the same original share as the existing roommates?
No. They pay their new share calculated on the full new number of roommates, which is lower than the original roommates' initial share, since the total cost is now divided among more people.

### What happens to the new roommate's buy-in amount?
It's redistributed equally among the original roommates to compensate them for having paid a larger share initially, until everyone ends up with an equal share of the total cost.

### Does this rule apply if the furniture has already been used for a long time?
No. This rule fits newly purchased furniture only. If a long time has passed, it's better to rely on the furniture's remaining value after depreciation instead of its full original cost.

## Conclusion

A new roommate joining existing shared furniture doesn't require guesswork: calculate their equal share of the original cost, redistribute that amount to the original roommates, and everyone ends up with a fair, equal share.

**Try Diviso now and organize any new roommate's entry into your shared furniture fairly.**
    `
  },
  {
    slug: "split-refund-when-group-booking-cancelled-partial-refund",
    title: "كيف يُقسَّم المبلغ المسترد عند إلغاء حجز جماعي باسترداد جزئي فقط؟",
    titleEn: "How to Split a Partial Refund When a Group Booking Gets Cancelled",
    description: "عند إلغاء حجز جماعي (كقاعة أو شاليه) واسترداد جزء فقط من المبلغ، يجب أن يُوزَّع المسترد بنسبة مساهمة كل شخص الأصلية، لا بالتساوي. وإذا كان الإلغاء بسبب انسحاب شخص واحد، فهو من يتحمّل رسوم الإلغاء وحده. دليل عملي بمثال محسوب بالنسب.",
    descriptionEn: "When a group booking (like a hall or chalet) is cancelled and only part of the amount is refunded, the refund should be distributed proportional to each person's original contribution, not equally. If the cancellation was forced by one person's withdrawal, that person alone bears the cancellation fee. A practical guide with a ratio-based example.",
    keywords: ["تقسيم المبلغ المسترد بعد إلغاء الحجز", "استرداد جزئي من حجز جماعي", "من يتحمل رسوم إلغاء الحجز", "توزيع مبلغ الإلغاء بين المشاركين", "انسحاب عضو من حجز جماعي", "رسوم إلغاء القاعة أو الشاليه"],
    keywordsEn: ["splitting a refund after cancelling a group booking", "partial refund from a cancelled group reservation", "who pays the cancellation fee in a group booking", "distributing a cancellation refund fairly", "member withdrawing from a group reservation", "venue cancellation fee split"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-20",
    content: `
## الإجابة المختصرة

عند إلغاء حجز جماعي (كقاعة مناسبات أو شاليه) واسترداد جزء فقط من المبلغ المدفوع، **يجب توزيع المسترد بنسبة مساهمة كل شخص الأصلية في الدفع، لا بالتساوي بين كل المشاركين**، لأن المساهمات الأصلية غالباً لم تكن متساوية. أما إذا كان سبب الإلغاء انسحاب شخص واحد من المجموعة أدى لإلغاء الحجز بالكامل، فإن **ذلك الشخص يتحمّل رسوم الإلغاء بمفرده**، ويحصل بقية المشاركين على استرداد كامل مساهمتهم الأصلية.

## لماذا لا يصح توزيع المسترد بالتساوي بين كل المشاركين؟

- **المساهمات الأصلية في الحجز الجماعي غالباً غير متساوية** (بعض المشاركين دفعوا أكثر لتغطية غرف إضافية أو خدمات إضافية خاصة بهم)
- **توزيع المسترد بالتساوي يُحمِّل من ساهم بأقل مبلغاً أكبر من حصته الفعلية**، ويُعطي من ساهم بأكثر مبلغاً أقل من حقه
- **نسبة الاسترداد يحددها مزود الخدمة (كنسبة ثابتة من إجمالي المبلغ)، وهذه النسبة يجب أن تُطبَّق على مساهمة كل شخص بعينها**، لا على حصة متساوية مفترضة

## القاعدة الأساسية

**الحالة الأولى (إلغاء بقرار جماعي، دون انسحاب أحد)**: يُحسَب "معدل الاسترداد" = المبلغ المسترد الإجمالي ÷ إجمالي المبلغ المدفوع أصلاً. ثم يُطبَّق هذا المعدل على مساهمة كل شخص: **استرداد كل شخص = مساهمته الأصلية × معدل الاسترداد**.

**الحالة الثانية (انسحاب شخص واحد أدى للإلغاء)**: يحصل بقية المشاركين على **استرداد كامل مساهمتهم الأصلية**، ويتحمّل الشخص المنسحب **رسوم الإلغاء كاملة بمفرده**، فيكون استرداده = مساهمته الأصلية − رسوم الإلغاء بالكامل.

## مثال عملي كامل (بالنسب)

3 أصدقاء يحجزون شاليه معاً، وساهموا بنسب مختلفة من إجمالي تكلفة الحجز:
- **أحمد**: ساهم بـ**40%** من الإجمالي
- **خالد**: ساهم بـ**35%** من الإجمالي
- **سعيد**: ساهم بـ**25%** من الإجمالي

مزوّد الخدمة يطبّق رسوم إلغاء تعادل **20% من الإجمالي**، ويُرجِع **80% من الإجمالي** كاسترداد.

### الحالة الأولى: إلغاء بقرار جماعي
معدل الاسترداد = 80%، يُطبَّق على مساهمة كل شخص:
- أحمد: 40% × 80% = **32% من الإجمالي**
- خالد: 35% × 80% = **28% من الإجمالي**
- سعيد: 25% × 80% = **20% من الإجمالي**

**التحقق**: 32 + 28 + 20 = **80%**، يطابق إجمالي المبلغ المسترد فعلياً من مزوّد الخدمة.

### الحالة الثانية: انسحاب سعيد وحده أدى للإلغاء
- أحمد وخالد يحصلان على استرداد كامل مساهمتهما الأصلية: **40% و35%** على التوالي (إجمالي 75%)
- سعيد يتحمّل رسوم الإلغاء كاملة (20% من الإجمالي) بمفرده، فيكون استرداده = 25% (مساهمته) − 20% (الرسوم) = **5% فقط من الإجمالي**

**التحقق**: 40 + 35 + 5 = **80%**، يطابق أيضاً إجمالي المبلغ المسترد فعلياً، مع اختلاف من يتحمّل الرسوم بين الحالتين.

## ماذا لو تجاوزت رسوم الإلغاء مساهمة الشخص المنسحب؟

في هذه الحالة النادرة، يبقى الشخص المنسحب مديناً للمجموعة بالفرق المتبقي من رسوم الإلغاء بعد خصم كامل مساهمته الأصلية، لأن المبدأ الأساسي يبقى ثابتاً: هو من تسبب بالإلغاء، فيتحمّل رسومه كاملة بصرف النظر عن مقدار مساهمته الأصلية.

## كيف نحدد إن كان الإلغاء "بقرار جماعي" أم "بسبب انسحاب فرد"؟

المعيار العملي هو: **هل كان الحجز سيستمر لو لم ينسحب هذا الشخص؟** إذا كانت الإجابة نعم (أي أن بقية المجموعة كانت تريد المواصلة، ولكن الانسحاب جعل الاستمرار غير ممكن أو غير منطقي)، فالإلغاء بسبب ذلك الفرد. أما إذا قررت المجموعة كلها التراجع عن الحجز معاً لسبب مشترك (كتغيّر الظروف العامة)، فالإلغاء جماعي ويُوزَّع المسترد بالنسبة.

## خطوات عملية للتعامل مع استرداد حجز جماعي ملغى

### الخطوة 1: راجعوا سياسة الإلغاء والاسترداد قبل تأكيد أي حجز جماعي
لمعرفة نسبة الاسترداد المتوقعة مسبقاً، لا بعد وقوع الإلغاء.

### الخطوة 2: وثّقوا مساهمة كل شخص الأصلية بدقة فور جمعها
لتسهيل حساب نسبة الاسترداد العادلة لكل شخص عند أي إلغاء لاحق.

### الخطوة 3: حدّدوا بوضوح سبب الإلغاء قبل توزيع المسترد
هل هو قرار جماعي أم انسحاب فردي؟ هذا التحديد يغيّر طريقة التوزيع بالكامل.

### الخطوة 4: نفّذوا التوزيع فور استلام المبلغ المسترد من مزوّد الخدمة
لتجنّب تأخير التسوية وتراكم النقاش حولها.

## أخطاء شائعة عند توزيع استرداد حجز جماعي

- **توزيع المسترد بالتساوي على كل المشاركين بصرف النظر عن اختلاف مساهماتهم الأصلية**
- **تحميل المجموعة بالكامل رسوم إلغاء تسبب بها شخص واحد فقط**
- **عدم التحقق من إجمالي المسترد قبل التوزيع**، مما يؤدي لأرقام لا تطابق المبلغ الفعلي المستلم
- **تأخير توزيع المسترد لفترة طويلة**، مما يصعّب تذكر النسب الأصلية لكل مساهم

## كيف يساعدكم Diviso في تقسيم استرداد الحجوزات الجماعية؟

- ✅ تسجيل مساهمة كل شخص الأصلية بدقة منذ لحظة الحجز
- ✅ تسجيل الدفع وتأكيد الاستلام عند رد كل مبلغ
- ✅ سجل شفاف يوضح لكل مشارك كيف وصل إلى المبلغ المسترد له بالضبط

## أسئلة شائعة

### هل يُقسَّم المبلغ المسترد بالتساوي بين كل المشاركين؟
لا، يُقسَّم بنسبة مساهمة كل شخص الأصلية في الدفع، لأن المساهمات غالباً لم تكن متساوية من البداية.

### من يتحمّل رسوم الإلغاء إذا انسحب شخص واحد فقط من المجموعة؟
يتحمّلها ذلك الشخص بمفرده، بينما يحصل بقية المشاركين على استرداد كامل مساهمتهم الأصلية دون أي خصم.

### ماذا لو قررت المجموعة كلها الإلغاء معاً دون انسحاب أحد؟
في هذه الحالة يُوزَّع المبلغ المسترد بنسبة مساهمة كل شخص الأصلية، ويتحمّل الجميع رسوم الإلغاء معاً بنفس النسبة.

## الخلاصة

توزيع استرداد حجز جماعي ملغى لا يحتاج لتعقيد: حدّدوا أولاً إن كان الإلغاء جماعياً أم بسبب انسحاب فرد، ثم وزّعوا المسترد بنسبة المساهمات الأصلية أو حمّلوا المنسحب رسوم إلغائه بمفرده.

**جرب Diviso الآن وقسّم استرداد حجوزاتكم الجماعية بعدل بين كل المشاركين.**
    `,
    contentEn: `
## Quick Answer

When a group booking (like an event hall or a chalet) is cancelled and only part of the paid amount is refunded, **the refund should be distributed proportional to each person's original contribution, not equally among all participants**, since the original contributions were often uneven. But if the cancellation happened because one person's withdrawal forced the whole booking to be cancelled, **that person alone bears the cancellation fee**, while the rest of the group gets back their full original contribution.

## Why Isn't Splitting the Refund Equally Among Everyone Fair?

- **Original contributions to a group booking are often uneven** (some participants paid more to cover extra rooms or extra services specific to them)
- **Splitting the refund equally overcharges whoever contributed less** relative to their actual share, and undercharges whoever contributed more
- **The refund rate is set by the service provider (as a fixed percentage of the total amount), and that rate should be applied to each person's specific contribution**, not to an assumed equal share

## The Core Rule

**Case One (a collective decision to cancel, with no one withdrawing)**: calculate the "refund rate" = the total refunded amount ÷ the total amount originally paid. Then apply this rate to each person's contribution: **each person's refund = their original contribution × the refund rate**.

**Case Two (one person's withdrawal forced the cancellation)**: the rest of the participants get **a full refund of their original contribution**, while the withdrawing person **bears the entire cancellation fee alone**, making their refund = their original contribution − the full cancellation fee.

## A Complete Worked Example (Using Ratios)

3 friends book a chalet together, contributing different shares of the total booking cost:
- **Ahmad**: contributed **40%** of the total
- **Khalid**: contributed **35%** of the total
- **Saeed**: contributed **25%** of the total

The service provider applies a cancellation fee equal to **20% of the total**, refunding **80% of the total** back.

### Case One: A Collective Decision to Cancel
Refund rate = 80%, applied to each person's contribution:
- Ahmad: 40% × 80% = **32% of the total**
- Khalid: 35% × 80% = **28% of the total**
- Saeed: 25% × 80% = **20% of the total**

**Check**: 32 + 28 + 20 = **80%**, matching the total amount actually refunded by the service provider.

### Case Two: Saeed Alone Withdraws, Forcing the Cancellation
- Ahmad and Khalid get a full refund of their original contributions: **40% and 35%** respectively (75% total)
- Saeed bears the entire cancellation fee (20% of the total) alone, making his refund = 25% (his contribution) − 20% (the fee) = **only 5% of the total**

**Check**: 40 + 35 + 5 = **80%**, also matching the total amount actually refunded, with the difference being who bears the fee in each case.

## What If the Cancellation Fee Exceeds the Withdrawing Person's Contribution?

In this rare case, the withdrawing person remains in debt to the group for the remaining portion of the cancellation fee after their entire original contribution is deducted, since the core principle stays fixed: they caused the cancellation, so they bear its full fee regardless of how much they originally contributed.

## How Do We Determine If a Cancellation Was "a Collective Decision" or "Caused by One Person's Withdrawal"?

The practical test is: **would the booking have continued if this person hadn't withdrawn?** If the answer is yes (meaning the rest of the group wanted to continue, but the withdrawal made continuing impossible or impractical), then that individual caused the cancellation. If the entire group decided together to back out for a shared reason (like a change in general circumstances), the cancellation is collective and the refund is split by ratio.

## A Practical System for Handling a Cancelled Group Booking's Refund

### Step 1: Review the Cancellation and Refund Policy Before Confirming Any Group Booking
To know the expected refund rate in advance, not after the cancellation already happened.

### Step 2: Document Each Person's Original Contribution Accurately as It's Collected
To make calculating each person's fair refund rate easy whenever a later cancellation happens.

### Step 3: Clearly Determine the Cancellation's Cause Before Distributing the Refund
Was it a collective decision or an individual withdrawal? This determination completely changes how the distribution works.

### Step 4: Carry Out the Distribution as Soon as the Refund Is Received From the Provider
To avoid delaying the settlement and letting the discussion drag on.

## Common Mistakes When Distributing a Group Booking's Refund

- **Splitting the refund equally among all participants regardless of their different original contributions**
- **Making the whole group absorb a cancellation fee caused by only one person's withdrawal**
- **Not verifying the total refunded amount before distributing it**, leading to numbers that don't match what was actually received
- **Delaying the refund distribution for too long**, making it harder to remember each contributor's original ratio

## How Diviso Helps Split a Group Booking's Cancellation Refund

- ✅ Logs each person's original contribution accurately from the moment of booking
- ✅ Record each payment back and confirm receipt
- ✅ A transparent record showing every participant exactly how their refunded amount was calculated

## Frequently Asked Questions

### Is a cancellation refund split equally among all participants?
No. It's split proportional to each person's original contribution to the payment, since contributions were often uneven from the start.

### Who bears the cancellation fee if only one person withdraws from the group?
That person bears it alone, while the rest of the participants get a full refund of their original contribution with no deduction.

### What if the whole group decides to cancel together, with no one withdrawing?
In that case, the refunded amount is distributed proportional to each person's original contribution, and everyone shares the cancellation fee at the same rate.

## Conclusion

Distributing a cancelled group booking's refund doesn't have to be complicated: first determine whether the cancellation was collective or caused by one person's withdrawal, then either distribute the refund by original contribution ratios or make the withdrawing person bear their own cancellation fee alone.

**Try Diviso now and split your group booking refunds fairly between every participant.**
    `
  },
  {
    slug: "split-child-extracurricular-activity-cost-coparents-consent",
    title: "من يدفع نشاط الطفل الإضافي إذا سجّله أحد الوالدين المنفصلين دون موافقة الآخر؟",
    titleEn: "Who Pays for a Child's Extracurricular Activity When One Co-Parent Enrolled Them Without the Other's Agreement?",
    description: "عند انفصال الوالدين، تحديد من يدفع نشاط الطفل الإضافي يعتمد على سؤال واحد: هل اتفقا عليه مسبقاً؟ النشاط المتفق عليه يُقسَّم بالنسبة المعتمدة، والنشاط الذي سجّله أحدهما منفرداً يتحمّله بالكامل حتى موافقة الآخر، دون أثر رجعي. دليل عملي بمثال بالنسب.",
    descriptionEn: "When parents are separated, deciding who pays for a child's extracurricular activity comes down to one question: did they agree on it in advance? An agreed activity is split at the standard ratio, while one enrolled unilaterally is borne fully by that parent until the other agrees, with no retroactive effect. A practical guide with a ratio-based example.",
    keywords: ["من يدفع نشاط الطفل بعد الانفصال", "تسجيل الطفل في نشاط بدون موافقة الوالد الآخر", "تقسيم مصاريف الأنشطة بين الوالدين المنفصلين", "موافقة مسبقة على نشاط الطفل", "مصاريف الحضانة الإضافية", "من يتحمل تكلفة هواية الطفل"],
    keywordsEn: ["who pays for a child's extracurricular activity after divorce", "enrolling a child without the other parent's consent", "splitting child activity costs between separated parents", "prior agreement on a child's activity", "co-parenting discretionary expenses", "who pays for a child's hobby class"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-18",
    content: `
## الإجابة المختصرة

عندما ينفصل الوالدان ويحتاج الطفل لنشاط إضافي (كدروس رياضة أو هواية)، **تحديد من يدفع يعتمد أولاً على سؤال واحد: هل اتفق الوالدان مسبقاً على هذا النشاط؟** إذا كان الاتفاق مسبقاً، تُقسَّم تكلفته بنفس النسبة المعتمدة بينهما لمصاريف الطفل المعتادة. إذا سجّل أحد الوالدين الطفل في النشاط من جانبه فقط دون التشاور مع الآخر، فإنه يتحمّل تكلفة ذلك النشاط بالكامل بمفرده، إلا إذا وافق الوالد الآخر لاحقاً وبشكل صريح على المشاركة، وتبدأ مشاركته فقط من تاريخ موافقته لا بأثر رجعي.

## لماذا يعتمد التقسيم على الموافقة المسبقة لا على مجرد كونه "لصالح الطفل"؟

- أي نشاط إضافي قد يكون مفيداً للطفل، لكن الفائدة وحدها لا تجعل تكلفته التزاماً مشتركاً تلقائياً، لأن أحد الوالدين قد يرى أن الوقت أو التكلفة غير مناسبة حالياً
- فرض تكلفة نشاط لم يُتَّفق عليه على الوالد الآخر دون علمه يفتح الباب لخلافات متكررة حول كل قرار فردي يتخذه أحد الطرفين
- الاتفاق المسبق هو الفيصل العملي الوحيد الذي يمكن تطبيقه بوضوح دون الدخول في نقاش حول "فائدة" كل نشاط على حدة

## القاعدة الأساسية

**نشاط اتفق عليه الوالدان مسبقاً** → يُقسَّم بنفس النسبة المعتمدة بينهما لمصاريف الطفل الأخرى
**نشاط سجّله أحد الوالدين من جانبه فقط دون موافقة الآخر** → يتحمّله ذلك الوالد بالكامل بمفرده، حتى موافقة الوالد الآخر صريحاً، وتبدأ مشاركته فقط من تاريخ تلك الموافقة، لا بأثر رجعي عن الفترة التي سبقتها

## مثال عملي كامل (بالنسب)

والدان منفصلان متفقان على نسبة تقسيم **65% / 35%** لمصاريف طفلهما المعتادة والمتفق عليها.

### الحالة الأولى: نشاط اتفقا عليه معاً
اتفق الوالدان على تسجيل الطفل في درس أسبوعي للسباحة. تُقسَّم تكلفة هذا الدرس بنفس النسبة المعتمدة: **65% على الوالد الأول، 35% على الوالد الثاني**، في كل فصل يستمر فيه الدرس.

### الحالة الثانية: نشاط سجّله أحد الوالدين من جانبه فقط
سجّل الوالد الأول الطفل في نشاط هواية جديد دون التشاور مع الوالد الثاني. في هذه الحالة، **يتحمّل الوالد الأول 100% من تكلفة هذا النشاط بمفرده**، بصرف النظر عن نسبة الـ65/35 المعتمدة للمصاريف الأخرى.

لو وافق الوالد الثاني بعد مرور فصلين على المشاركة في هذا النشاط، تُطبَّق نسبة الـ65/35 **فقط على الفصول القادمة من تاريخ موافقته**، أما الفصلان السابقان فيبقيان بالكامل على الوالد الأول الذي سجّل الطفل من جانبه.

## ماذا عن المصاريف "الضرورية" التي لا تحتمل التأجيل؟

بعض المصاريف ليست اختيارية بطبيعتها (كالزي الموحد المدرسي المطلوب أو أدوات دراسية أساسية)، فهذه **تُقسَّم بنسبة الـ65/35 المعتمدة دون الحاجة لموافقة مسبقة على كل بند على حدة**، لأنها ليست "نشاطاً إضافياً" اختيارياً، بل مصروفاً ضرورياً متوقعاً ضمن تربية الطفل العادية.

## ماذا لو استفاد الوالد الآخر من النشاط بشكل غير مباشر (كاستلام الطفل بعد الدرس)؟

الاستفادة غير المباشرة أو وجود الطفل في حضانة الوالد الآخر وقت النشاط لا تنشئ التزاماً مالياً تلقائياً، لأن معيار المشاركة في التكلفة هو **الموافقة المسبقة على الالتزام المالي**، لا مجرد وجود الطفل في حضانة أيٍّ من الوالدين وقت ممارسة النشاط.

## خطوات عملية لتنظيم مصاريف الأنشطة الإضافية بين الوالدين المنفصلين

### الخطوة 1: اتفقا على قائمة الأنشطة الاختيارية قبل التسجيل في أي منها
ناقشا كل نشاط جديد واتفقا عليه كتابياً أو عبر رسالة واضحة قبل دفع أي رسوم.

### الخطوة 2: وثّقا نسبة التقسيم المعتمدة لمصاريف الطفل منذ البداية
لتطبيقها مباشرة على أي نشاط يحصل على اتفاق مسبق، دون نقاش جديد كل مرة.

### الخطوة 3: سجّلا تاريخ أي موافقة لاحقة على نشاط بدأ من جانب واحد
لتحديد بدقة من أي فصل أو شهر تبدأ المشاركة الفعلية في التكلفة.

### الخطوة 4: فصلا المصاريف الضرورية عن الأنشطة الاختيارية في سجلّكما
لتطبيق القاعدة الصحيحة على كل بند دون خلط الاثنين.

## أخطاء شائعة عند تقسيم مصاريف الأنشطة الإضافية

- **افتراض أن كل ما هو "لصالح الطفل" يُقسَّم تلقائياً بالنسبة المعتمدة**، حتى دون موافقة مسبقة عليه
- **مطالبة الوالد الآخر بحصته بأثر رجعي عن فترة لم يوافق عليها أصلاً**
- **الخلط بين المصاريف الضرورية والأنشطة الاختيارية** عند تطبيق قاعدة الموافقة المسبقة
- **عدم توثيق تاريخ الموافقة اللاحقة بدقة**، مما يصعّب تحديد نقطة بداية المشاركة في التكلفة

## كيف يساعدكم Diviso في تنظيم مصاريف أنشطة الطفل بين الوالدين المنفصلين؟

- ✅ قسمة كل نشاط متفق عليه بالنسبة المعتمدة بين الوالدين
- ✅ أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## أسئلة شائعة

### هل يجب على الوالد الآخر دفع حصته من نشاط لم يوافق عليه مسبقاً؟
لا، الوالد الذي سجّل الطفل من جانبه فقط دون موافقة مسبقة يتحمّل التكلفة بالكامل بمفرده، حتى يوافق الوالد الآخر صريحاً على المشاركة.

### إذا وافق الوالد الآخر لاحقاً، هل يدفع حصته عن الفترة السابقة أيضاً؟
لا، تبدأ مشاركته فقط من تاريخ موافقته الصريحة فصاعداً، ولا تُطبَّق بأثر رجعي على الفترة التي سبقت تلك الموافقة.

### هل تخضع المصاريف الضرورية (كالزي المدرسي) لقاعدة الموافقة المسبقة نفسها؟
لا، المصاريف الضرورية غير الاختيارية تُقسَّم مباشرة بالنسبة المعتمدة بين الوالدين، دون الحاجة لموافقة مسبقة على كل بند، لأنها ليست نشاطاً اختيارياً بل جزءاً من التربية المعتادة.

## الخلاصة

تقسيم مصاريف نشاط إضافي لطفل بين والدين منفصلين يعتمد على سؤال واحد واضح: هل كان هناك اتفاق مسبق؟ الإجابة تحدد إن كانت التكلفة مشتركة بالنسبة المعتمدة أم يتحملها الوالد الذي قرر بمفرده.

**جرب Diviso الآن ونظّم مصاريف أنشطة طفلكما بوضوح بين الوالدين.**
    `,
    contentEn: `
## Quick Answer

When separated or divorced parents need to decide who pays for a child's extracurricular activity (like a sport lesson or hobby class), **the deciding factor is one question: did both parents agree on this activity in advance?** If they agreed beforehand, the cost is split using whatever ratio they already use for the child's regular expenses. If one parent enrolled the child on their own without consulting the other, that parent bears the full cost of that activity alone, unless the other parent later explicitly agrees to share it — and their share only starts from the date of that agreement, not retroactively.

## Why Does the Split Depend on Prior Agreement Rather Than Just "Being Good for the Child"?

- Any extracurricular activity might be good for the child, but that benefit alone doesn't automatically make its cost a shared obligation, since one parent may reasonably feel the timing or cost isn't right at the moment
- Imposing the cost of an activity the other parent never agreed to opens the door to repeated disputes over every individual decision one side makes
- Prior agreement is the one practical, clear-cut test that can be applied consistently, without arguing over how "beneficial" each specific activity is

## The Core Rule

**An activity both parents agreed to in advance** → split using whatever ratio they already use for the child's other expenses
**An activity one parent enrolled the child in unilaterally, without the other's agreement** → that parent bears the full cost alone, until the other parent explicitly agrees to share it, with their share starting only from the date of that agreement, never retroactively for the period before it

## A Complete Worked Example (Using Ratios)

Two separated parents use a **65% / 35%** split for their child's regular, agreed-upon expenses.

### Case One: An Activity They Agreed On Together
Both parents agreed to enroll the child in a weekly swimming lesson. The cost of this lesson is split using the agreed ratio: **65% from Parent One, 35% from Parent Two**, for every term the lesson continues.

### Case Two: An Activity One Parent Enrolled the Child In Unilaterally
Parent One enrolled the child in a new hobby class without consulting Parent Two. In this case, **Parent One bears 100% of this activity's cost alone**, regardless of the 65/35 ratio used for other expenses.

If Parent Two agrees to share this activity's cost two terms later, the 65/35 ratio applies **only to the upcoming terms from the date of their agreement onward** — the two earlier terms remain entirely Parent One's responsibility, since they enrolled the child unilaterally.

## What About "Necessary" Expenses That Can't Wait for Agreement?

Some expenses aren't discretionary by nature (like a required school uniform or basic school supplies). These are **split using the agreed 65/35 ratio without needing separate prior agreement on each item**, since they aren't an optional "extracurricular activity" — they're a necessary expense expected as part of ordinary parenting.

## What If the Other Parent Indirectly Benefits From the Activity (Like Picking the Child Up Afterward)?

Indirect benefit, or the child simply being in the other parent's custody at the time of the activity, doesn't automatically create a financial obligation. The test for sharing the cost is **prior agreement to the financial commitment**, not merely which parent has the child in their custody when the activity happens.

## A Practical System for Organizing Extracurricular Expenses Between Separated Parents

### Step 1: Agree on the List of Discretionary Activities Before Enrolling in Any of Them
Discuss every new activity and agree on it in writing or through a clear message before any fee is paid.

### Step 2: Document the Agreed Split Ratio for the Child's Expenses From the Start
So it can be applied immediately to any activity that gets prior agreement, without renegotiating each time.

### Step 3: Record the Exact Date of Any Later Agreement to a Unilaterally Started Activity
To precisely determine from which term or month actual cost-sharing begins.

### Step 4: Keep Necessary Expenses Separate From Discretionary Activities in Your Record
So the right rule is applied to each item without mixing the two up.

## Common Mistakes When Splitting Extracurricular Activity Costs

- **Assuming anything "good for the child" is automatically split at the agreed ratio**, even without prior agreement on it
- **Asking the other parent to pay their share retroactively for a period they never agreed to**
- **Mixing up necessary expenses with discretionary activities** when applying the prior-agreement rule
- **Not precisely recording the date of a later agreement**, making it hard to pin down when cost-sharing actually begins

## How Diviso Helps Organize a Child's Activity Expenses Between Separated Parents

- ✅ Splits each agreed-upon activity at the agreed ratio between both parents
- ✅ Clear balances: who owes whom

## Frequently Asked Questions

### Does the other parent have to pay their share of an activity they never agreed to in advance?
No. The parent who enrolled the child unilaterally, without prior agreement, bears the full cost alone until the other parent explicitly agrees to share it.

### If the other parent agrees later, do they also pay for the earlier period?
No. Their share starts only from the date of their explicit agreement onward, and is never applied retroactively to the period before that agreement.

### Does a necessary expense, like a school uniform, follow the same prior-agreement rule?
No. Necessary, non-discretionary expenses are split directly at the agreed ratio between both parents, without needing prior agreement on each item, since they aren't an optional activity but part of ordinary parenting.

## Conclusion

Splitting the cost of a child's extracurricular activity between separated parents comes down to one clear question: was there prior agreement? The answer determines whether the cost is shared at the agreed ratio or falls entirely on the parent who decided alone.

**Try Diviso now and keep your child's activity expenses clear between both parents.**
    `
  },
  {
    slug: "rotating-savings-circle-jameya-member-leaves-early",
    title: "ماذا يحدث عند انسحاب عضو من \"الجمعية\" الدورية قبل انتهاء كل الأدوار؟",
    titleEn: "What Happens When a Member Leaves a Rotating Savings Circle (Jam'iyya) Early?",
    description: "في الجمعية الدورية، يختلف الحق العادل لعضو ينسحب مبكراً حسب استلامه دوره أم لا: من استلم دوره يبقى ملزماً بدفع كل حصصه المتبقية، ومن لم يستلم دوره يُرَدّ له فقط إجمالي ما دفعه دون زيادة. دليل عملي يوضح القاعدتين بمثال محسوب بالحصص.",
    descriptionEn: "In a rotating savings circle, a member leaving early has a different fair claim depending on whether they already received their payout: one who did still owes every remaining contribution, while one who hasn't gets back only the total they've already paid in. A practical guide with a worked example in shares.",
    keywords: ["انسحاب عضو من الجمعية", "جمعية التقسيط الدورية بين الموظفين", "ماذا يحدث لو تركت الجمعية", "تنظيم جمعية موظفين بالتناوب", "استرداد المبلغ من الجمعية", "من يستلم دوره في الجمعية أولاً"],
    keywordsEn: ["member leaving a rotating savings circle", "jameya payout rules", "rotating credit association member exit", "lending circle early withdrawal", "employee savings circle rotation order", "what happens if you leave a jameya early"],
    category: "guides",
    readTime: 8,
    publishDate: "2026-10-15",
    content: `
## الإجابة المختصرة

"الجمعية" (أو جمعية التقسيط الدورية) هي اتفاق بين مجموعة من الأشخاص على مساهمة كل واحد منهم **بحصة متساوية** في كل دورة (أسبوعية أو شهرية مثلاً)، تُجمع هذه الحصص ويحصل عليها **عضو واحد فقط** في كل دورة بالتناوب، حتى يستلم كل عضو دوره مرة واحدة على مدار الدورة الكاملة. عند انسحاب عضو قبل انتهاء كل الأدوار، يختلف حقه العادل حسب نقطة واحدة جوهرية: **هل استلم دوره (دفعته الكاملة) فعلاً أم لا؟** من استلم دوره يبقى ملزماً بدفع كل حصصه المتبقية حتى لو انسحب، ومن لم يستلم دوره بعد يُرَدّ له فقط إجمالي ما دفعه حتى لحظة انسحابه، دون أي زيادة.

## لماذا تختلف القاعدة بين من استلم دوره ومن لم يستلمه؟

- **من استلم دوره حصل فعلياً على دفعة كاملة مقدَّماً من بقية الأعضاء**، قبل أن يُنهي هو نفسه دفع كل حصصه عبر الدورات المتبقية، فانسحابه لا يُلغي هذا الدين المتبقي عليه
- **من لم يستلم دوره بعد لم يحصل على أي دفعة مقدَّمة**، فكل ما فعله هو دفع حصصه فقط، فمن العدل أن يُرَدّ له بالضبط ما دفعه، لا أكثر ولا أقل
- **لو تُرِك الأمر دون قاعدة واضحة**، قد ينسحب من استلم دوره بعد توقفه عن الدفع، تاركاً بقية الأعضاء يتحملون خسارة حصته المتبقية

## القاعدة الأساسية

**العضو الذي استلم دوره فعلاً**: يبقى ملزماً بدفع حصته في كل دورة متبقية حتى نهاية الدورة الكاملة، بصرف النظر عن انسحابه من الحضور أو التنظيم الفعلي للجمعية.
**العضو الذي لم يستلم دوره بعد**: يُرَدّ له إجمالي ما دفعه من حصص حتى لحظة انسحابه فقط، ويُعاد ترتيب دوره المتبقي (بإيجاد عضو بديل يتسلم موضعه، أو بإعادة توزيع الأدوار المتبقية بين الأعضاء الباقين).

## مثال عملي كامل (بالحصص لا بالعملة)

جمعية من **6 أعضاء**، تمتد على **6 أدوار متتالية**، يدفع فيها كل عضو **حصة واحدة** في كل دورة. في كل دورة، يحصل العضو المستحق لتلك الدورة على إجمالي الحصص المجمَّعة من كل الأعضاء الستة، أي **6 حصص**. على مدار الدورة الكاملة، كل عضو يدفع 6 حصص (حصة واحدة في كل دورة) ويستلم 6 حصص مرة واحدة فقط — فتتوازن حساباته في النهاية عند الصفر، والفرق الوحيد بين الأعضاء هو **توقيت** استلام دفعتهم الكاملة.

### الحالة الأولى: عضو استلم دوره ثم انسحب
العضو "أ" استلم دوره الكامل (6 حصص) في **الدورة الثانية**. دفع حصصه في الدورتين 1 و2 (أي حصتان فقط إلى تلك اللحظة)، فيكون قد استلم 6 حصص بينما دفع فقط حصتين — أي أنه **متقدّم بـ4 حصص** على بقية الأعضاء.

لو انسحب "أ" بعد الدورة الرابعة (دفع حصصه في الدورات 1، 2، 3، 4 = 4 حصص إجمالاً)، يكون الفرق المتبقي عليه = 6 (ما استلمه) − 4 (ما دفعه حتى الآن) = **2 حصتين متبقيتين (دورتا 5 و6)**. هاتان الحصتان **يبقى ملزماً بدفعهما** حتى بعد انسحابه، لأنه استلم دفعته الكاملة مقدَّماً.

### الحالة الثانية: عضو لم يستلم دوره بعد وانسحب
العضو "ب" من المفترض أن يستلم دوره في **الدورة السادسة (الأخيرة)**. انسحب بعد الدورة الثالثة، وقد دفع حصصه في الدورات 1، 2، 3 (أي 3 حصص إجمالاً)، دون أن يستلم أي دفعة بعد.

في هذه الحالة، **يُرَدّ لـ"ب" 3 حصص بالضبط** (ما دفعه فعلياً)، دون أي زيادة، ويُستبدَل موضعه في الدورة السادسة بعضو جديد يلتزم بدفع الحصص المتبقية من تلك اللحظة، أو تُعاد جدولة الأدوار المتبقية بين الأعضاء الحاليين.

## ماذا لو لم يوجد عضو بديل يحل محل من انسحب قبل استلام دوره؟

في هذه الحالة، يمكن للأعضاء الباقين توزيع حصة العضو المنسحب على بقية الدورات، أو تقليص عدد الدورات المتبقية إذا قبل الجميع بذلك، شرط أن يُرَدّ للعضو المنسحب ما دفعه بالكامل أولاً قبل أي إعادة ترتيب.

## خطوات عملية لتنظيم جمعية دورية دون خلافات لاحقة

### الخطوة 1: حدّدوا ترتيب الأدوار وقيمة الحصة قبل بدء أول دورة
وثّقوا من يستلم في كل دورة بالضبط، لتجنب أي نقاش لاحق حول الترتيب.

### الخطوة 2: سجّلوا كل دفعة فور حدوثها لكل عضو على حدة
لمعرفة بدقة من استلم دوره فعلاً ومن لا يزال في الانتظار في أي لحظة.

### الخطوة 3: اتفقوا مسبقاً على القاعدتين أعلاه كشرط للانضمام للجمعية
ليعرف كل عضو منذ البداية ماذا يحدث لو احتاج للانسحاب قبل انتهاء الدورة الكاملة.

### الخطوة 4: حدّدوا آلية إيجاد عضو بديل بسرعة عند أي انسحاب مبكر
لتقليل الفترة التي يتحمّل فيها الأعضاء الباقون حصة الفراغ الناتج عن الانسحاب.

## أخطاء شائعة عند التعامل مع انسحاب عضو من الجمعية

- **السماح لمن استلم دوره بالانسحاب دون سداد حصصه المتبقية**، مما يحمّل الباقين خسارة مباشرة
- **رد أكثر مما دفعه العضو الذي لم يستلم دوره بعد**، بدل الالتزام بالمبدأ الأساسي: رد ما دُفع فقط دون زيادة
- **عدم تسجيل الدفعات بدقة لكل عضو منذ البداية**، مما يصعّب حساب الفرق المستحق عند أي انسحاب
- **تأخير إيجاد عضو بديل لفترة طويلة**، مما يزيد العبء على الأعضاء الباقين

## كيف يساعدكم Diviso في تنظيم جمعية دورية بين الزملاء أو الأصدقاء؟

- ✅ تسجيل دفعة كل عضو في كل دورة، مع تأكيد الاستلام
- ✅ أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## أسئلة شائعة

### هل يحق لعضو استلم دوره أن ينسحب من الجمعية دون دفع حصصه المتبقية؟
لا، لأنه استلم دفعة كاملة مقدَّماً من بقية الأعضاء، فيبقى ملزماً بسداد كل حصصه المتبقية حتى نهاية الدورة الكاملة، بصرف النظر عن انسحابه من التنظيم الفعلي.

### كم يُرَدّ لعضو انسحب قبل استلام دوره؟
يُرَدّ له إجمالي ما دفعه من حصص حتى لحظة انسحابه فقط، دون أي زيادة أو مكاسب إضافية، لأنه لم يحصل على أي دفعة مقدَّمة بعد.

### ماذا يحدث لدور العضو المنسحب الذي لم يستلم دفعته بعد؟
يُستبدَل بعضو جديد يلتزم بالحصص المتبقية من تلك الدورة فصاعداً، أو تُعاد جدولة الأدوار المتبقية بين الأعضاء الحاليين باتفاق الجميع.

## الخلاصة

انسحاب عضو من جمعية دورية لا يحتاج لنقاش معقد: اسألوا سؤالاً واحداً فقط — هل استلم دوره أم لا؟ الإجابة تحدد بدقة إن كان ملزماً بالسداد أم يستحق استرداد ما دفعه فقط.

**جرب Diviso الآن ونظّم جمعيتك الدورية بشفافية كاملة بين كل الأعضاء.**
    `,
    contentEn: `
## Quick Answer

A "jam'iyya" (rotating savings circle, also called a lending circle or ROSCA) is an agreement among a group of people to each contribute **an equal share** every round (weekly or monthly, for example), with those shares pooled and given to **exactly one member** per round, taking turns until every member has received their payout once across the full cycle. When a member leaves before all rounds finish, their fair claim depends on one key fact: **have they already received their payout or not?** One who has already received it still owes every remaining contribution even after leaving, while one who hasn't yet receives back only the total they've paid in so far, with no extra.

## Why Does the Rule Differ Based on Whether They've Already Been Paid?

- **Someone who already received their payout effectively got an advance from the rest of the group**, before finishing paying their own share across the remaining rounds, so leaving doesn't erase that outstanding obligation
- **Someone who hasn't received a payout yet has gotten no advance at all** — all they've done is pay in their shares, so it's fair to give back exactly what they paid, no more and no less
- **Without a clear rule, someone who already received their payout could stop paying and walk away**, leaving the remaining members to absorb the loss of their unpaid shares

## The Core Rule

**A member who has already received their payout**: remains obligated to pay their share in every remaining round until the full cycle ends, regardless of whether they physically leave the group or its organizing.
**A member who hasn't received their payout yet**: gets back only the total of the shares they've paid up to the moment they leave, and their remaining turn is reassigned (either a replacement member takes their place, or the remaining rounds are redistributed among the current members).

## A Complete Worked Example (In Shares, Not Currency)

A circle of **6 members** runs over **6 consecutive rounds**, with each member paying **one share** per round. In every round, the member scheduled for that round receives the total shares pooled from all six members — **6 shares**. Across the full cycle, every member pays 6 shares total (one per round) and receives 6 shares exactly once — so everyone's account balances to zero by the end. The only difference between members is the **timing** of when they receive their full payout.

### Case One: A Member Who Already Received Their Payout, Then Leaves
Member "A" received their full payout (6 shares) in **round 2**. They had paid their shares in rounds 1 and 2 (2 shares total up to that point), meaning they received 6 shares while having paid only 2 — they're **4 shares ahead** of the rest of the group.

If "A" leaves after round 4 (having paid shares in rounds 1, 2, 3, and 4 — 4 shares total), the remaining gap is 6 (received) − 4 (paid so far) = **2 shares still outstanding (rounds 5 and 6)**. "A" **remains obligated to pay these 2 shares** even after leaving, since they received their full payout in advance.

### Case Two: A Member Who Hasn't Received Their Payout Yet, and Leaves
Member "B" is scheduled to receive their payout in **round 6 (the last round)**. They leave after round 3, having paid their shares in rounds 1, 2, and 3 (3 shares total), without having received any payout yet.

In this case, **"B" gets back exactly 3 shares** (what they actually paid), with no extra, and their slot in round 6 is either filled by a new member who takes over the remaining contributions from that point, or the remaining rounds are rescheduled among the current members.

## What If No Replacement Member Is Available to Take the Spot of Someone Who Left Before Receiving Their Payout?

In that case, the remaining members can distribute the departing member's remaining share obligation across the other rounds, or shorten the remaining number of rounds if everyone agrees, as long as the departing member is fully repaid what they contributed before any rescheduling happens.

## A Practical System for Organizing a Rotating Savings Circle Without Later Disputes

### Step 1: Set the Rotation Order and Share Amount Before the First Round Starts
Document exactly who receives the payout in each round, to avoid any later argument about the order.

### Step 2: Log Every Payment as It Happens, Per Member
To know precisely at any moment who has already received their payout and who's still waiting.

### Step 3: Agree on the Two Rules Above as a Condition of Joining
So every member knows from the start exactly what happens if they need to leave before the full cycle ends.

### Step 4: Set Up a Quick Way to Find a Replacement Member for Any Early Departure
To minimize how long the remaining members have to absorb the gap left by a departure.

## Common Mistakes When Handling a Member Leaving a Rotating Savings Circle

- **Letting someone who already received their payout leave without settling their remaining shares**, directly costing the rest of the group
- **Giving back more than what a member who hasn't been paid yet actually contributed**, instead of sticking to the core principle: refund only what was paid, nothing more
- **Not logging every member's payments accurately from the start**, making it hard to calculate the exact gap owed when someone leaves
- **Taking too long to find a replacement member**, increasing the burden on the remaining members

## How Diviso Helps Organize a Rotating Savings Circle Between Coworkers or Friends

- ✅ Logs every member's share payment per round, with receipt confirmed
- ✅ Clear balances: who owes whom

## Frequently Asked Questions

### Can a member who already received their payout leave the circle without paying their remaining shares?
No. Since they already received a full payout in advance from the rest of the group, they remain obligated to pay every remaining share until the full cycle ends, regardless of whether they physically leave the group's organizing.

### How much does a member get back if they leave before receiving their payout?
They get back only the total of the shares they've actually paid up to the moment they leave, with no extra amount or gain, since they haven't received any advance payout yet.

### What happens to the turn of a departing member who hasn't received their payout yet?
It's filled by a new member who takes over the remaining share contributions from that point onward, or the remaining rounds are rescheduled among the current members by mutual agreement.

## Conclusion

A member leaving a rotating savings circle doesn't need a complicated discussion: ask one single question — have they already received their payout or not? The answer determines exactly whether they still owe payments or are owed a refund of what they paid.

**Try Diviso now and run your rotating savings circle with full transparency between all its members.**
    `
  },
  {
    slug: "split-henna-night-costs-bride-groom-families-guest-count",
    title: "كيف تُقسَّم تكلفة حفل الحناء بين عائلة العروس وعائلة العريس؟",
    titleEn: "How Should the Bride's and Groom's Families Split Henna Night Costs?",
    description: "عند تنظيم حفل حناء مشترك بين عائلة العروس وعائلة العريس، القسمة بالتساوي بين الجانبين غير عادلة إذا اختلف عدد ضيوف كل جانب. الحل: تقسيم التكلفة المشتركة بنسبة عدد الضيوف الذي دعاه كل جانب، لا بالتساوي الكامل. دليل عملي بمثال حسابي.",
    descriptionEn: "When the bride's and groom's families co-host a henna night, splitting the shared cost equally between both sides isn't fair if one side invites far more guests. The fix: split the shared cost proportional to each side's share of total invited guests, not a flat 50/50. A practical guide with a worked example.",
    keywords: ["تقسيم تكلفة حفل الحناء", "من يدفع حفل الحناء العروس أم العريس", "توزيع تكلفة الحناء بين العائلتين", "تنظيم حفل حناء مشترك", "تقسيم مصاريف ليلة الحناء", "حفل الحناء بين عائلة العروس والعريس"],
    keywordsEn: ["splitting henna night costs", "who pays for the henna night bride or groom", "dividing henna party costs between families", "organizing a shared henna night", "henna night expense split", "bride and groom family henna costs"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-13",
    content: `
## الإجابة المختصرة

عند تنظيم حفل حناء مشترك تحضره عائلة العروس وعائلة العريس معاً، **القسمة بالتساوي الكامل (50/50) بين الجانبين غير عادلة** إذا دعا أحد الجانبين عدداً أكبر من الضيوف. القاعدة الأعدل: **تُقسَّم التكاليف المشتركة (كالقاعة والضيافة والترفيه) بنسبة عدد الضيوف الذي دعاه كل جانب من إجمالي عدد الحضور**، بينما يتحمّل كل جانب بمفرده أي تكلفة خاصة به فقط (كمصففة شعر العروس الخاصة أو ملابس خاصة بأحد الجانبين).

## لماذا لا تصح القسمة بالتساوي الكامل بين الجانبين؟

- **كل ضيف إضافي يزيد التكلفة الفعلية** (الضيافة، المقاعد، أحياناً مساحة القاعة المطلوبة)، فمن دعا ضيوفاً أكثر تسبّب في جزء أكبر من التكلفة الإجمالية
- **القسمة المتساوية تُحمِّل الجانب الأقل دعوة للضيوف جزءاً من تكلفة ضيوف الجانب الآخر**، وهذا لا يبدو منطقياً لأي من الطرفين عند المناقشة
- **الاتفاق المسبق على نسبة واضحة يمنع أي خلاف لاحق** عند مراجعة الفاتورة النهائية بعد الحفل

## القاعدة الأساسية

**حصة كل جانب من التكلفة المشتركة = (عدد الضيوف الذي دعاه ذلك الجانب ÷ إجمالي عدد الضيوف المدعوين) × التكلفة المشتركة الإجمالية**
**أي تكلفة خاصة بجانب واحد فقط (لا يستفيد منها الجانب الآخر) تُحمَّل بالكامل على ذلك الجانب، ولا تدخل ضمن التكلفة المشتركة التي تُقسَّم بالنسبة.**

## مثال عملي كامل (بالنسب بدل الأرقام المالية)

عائلتان تنظّمان حفل حناء مشترك بإجمالي 200 ضيف:

- **عائلة العروس**: دعت 120 ضيفاً، أي **60%** من إجمالي الحضور
- **عائلة العريس**: دعت 80 ضيفاً، أي **40%** من إجمالي الحضور

**التكاليف المشتركة** (القاعة، الضيافة العامة، الفرقة الموسيقية أو الترفيه المشترك) تُقسَّم بنفس هاتين النسبتين:
- **عائلة العروس تتحمّل 60%** من إجمالي التكلفة المشتركة
- **عائلة العريس تتحمّل 40%** من إجمالي التكلفة المشتركة

### ماذا عن التكاليف الخاصة بجانب واحد؟
لنفترض أن عائلة العروس استعانت بمصففة شعر خاصة لها فقط، وعائلة العريس استأجرت سيارة زفة خاصة بها فقط. هاتان التكلفتان **لا تدخلان ضمن التكلفة المشتركة المقسومة بالنسبة 60/40**، بل تتحمّل كل عائلة تكلفتها الخاصة بالكامل بمفردها.

## ماذا لو تغيّر عدد الضيوف الفعلي عن العدد المخطط له قبل الحفل؟

تُحسَب النسبة النهائية على أساس **عدد الضيوف الذي أكّد الحضور فعلياً قريباً من موعد الحفل**، لا العدد التقديري الأولي، لأن هذا الرقم الفعلي هو ما يحدد التكلفة الحقيقية للضيافة والمقاعد.

## ماذا لو كان أحد الجانبين يفضّل حفلاً أكبر من الآخر؟

إذا رغب جانب واحد في عنصر إضافي يرفع التكلفة الإجمالية (كديكور أفخم أو فرقة أكبر) دون أن يطلبه الجانب الآخر، فمن الأعدل اعتبار الفرق في التكلفة الناتج عن هذا الطلب **تكلفة خاصة بالجانب الذي طلبه**، وليس جزءاً من التكلفة المشتركة المقسومة بالنسبة.

## خطوات عملية لتنظيم تكلفة حفل الحناء بين العائلتين

### الخطوة 1: اتفقا على قائمة ضيوف كل جانب مبكراً
وحدّدا نسبة كل جانب من إجمالي الحضور بشكل تقريبي قبل البدء في التخطيط المالي.

### الخطوة 2: صنّفا كل بند من بنود التنظيم كـ "مشترك" أو "خاص بجانب واحد" منذ البداية
هذا التصنيف هو أساس كل الحساب اللاحق.

### الخطوة 3: راجعا قائمة الضيوف النهائية قريباً من موعد الحفل
لتحديث نسبة التقسيم إذا تغيّر عدد الحضور الفعلي عن التقدير الأولي.

### الخطوة 4: وثّقا كل بند وتكلفته بشكل منفصل فور حسم كل خدمة
بدل تجميع كل شيء في رقم واحد يصعب تفصيله لاحقاً عند التسوية.

## أخطاء شائعة عند تقسيم تكلفة حفل الحناء

- **القسمة بالتساوي الكامل (50/50) دون مراعاة فرق عدد الضيوف بين الجانبين**
- **عدم تصنيف البنود الخاصة بجانب واحد بشكل مستقل**، فتُحسب ضمن التكلفة المشتركة بالخطأ
- **الاعتماد على عدد الضيوف التقديري الأولي بدل العدد الفعلي المؤكد قريباً من الحفل**
- **تأخير الاتفاق على طريقة التقسيم حتى وصول الفاتورة النهائية**، مما يصعّب النقاش تحت ضغط الوقت

## كيف يساعدكم Diviso في تنظيم تكلفة حفل الحناء بين العائلتين؟

- ✅ اختيار المشاركين في كل بند: مشترك بين العائلتين أو خاص بجانب واحد
- ✅ قسمة التكلفة المشتركة بالنسب المتفق عليها حسب عدد ضيوف كل جانب
- ✅ سجل شفاف يوضح لكل عائلة كيف وصلت إلى المبلغ المطلوب منها بالضبط

## أسئلة شائعة

### هل يجب أن تدفع كل عائلة نصف تكلفة حفل الحناء بالتساوي؟
ليس بالضرورة، فالأعدل تقسيم التكاليف المشتركة بنسبة عدد الضيوف الذي دعاه كل جانب من إجمالي الحضور، لا بالتساوي الكامل، إلا إذا تساوى عدد ضيوف الجانبين بالفعل.

### كيف نتعامل مع تكلفة خاصة بجانب واحد فقط (كمصففة شعر العروس)؟
تتحمّلها تلك العائلة بمفردها بالكامل، ولا تُحسَب ضمن التكلفة المشتركة التي تُقسَّم بنسبة عدد الضيوف بين الجانبين.

### أي عدد ضيوف يُستخدَم في حساب النسبة، التقديري أم الفعلي؟
يُستخدَم عدد الضيوف الذي أكّد الحضور فعلياً قريباً من موعد الحفل، لأنه الأقرب للتكلفة الحقيقية للضيافة والمقاعد، لا العدد التقديري الأولي.

## الخلاصة

تقسيم تكلفة حفل الحناء بين عائلة العروس وعائلة العريس لا يحتاج لنصف-نصف تلقائي: اتفقا على نسبة كل جانب بناءً على عدد ضيوفه، وصنّفا التكاليف الخاصة من المشتركة منذ البداية، وستتجنبان أي خلاف بعد الحفل.

**جرب Diviso الآن ونظّم تقسيم تكلفة حفل الحناء بعدل بين عائلتي العروس والعريس.**
    `,
    contentEn: `
## Quick Answer

When the bride's and groom's families co-host a shared henna night, **splitting the cost fully equally (50/50) between the two sides isn't fair** if one side invites noticeably more guests than the other. The fairer rule: **split the shared costs (the venue, general catering, and entertainment) proportional to each side's share of the total number of invited guests**, while each side separately covers any cost specific only to itself (like the bride's private hairstylist or an item used only by one side).

## Why Isn't a Flat 50/50 Split Fair Between the Two Sides?

- **Every additional guest raises the actual cost** (catering, seating, sometimes the venue space required), so whichever side invited more guests caused a larger share of the total cost
- **An equal split makes the side that invited fewer guests cover part of the other side's guests' cost**, which doesn't seem reasonable to either side once discussed
- **Agreeing on a clear ratio in advance prevents any later dispute** when reviewing the final bill after the event

## The Core Rule

**Each side's share of the shared cost = (the number of guests that side invited ÷ the total number of invited guests) × the total shared cost**
**Any cost specific to only one side (that the other side doesn't benefit from) is borne entirely by that side and isn't included in the shared cost split by ratio.**

## A Complete Worked Example (Using Ratios Instead of Currency Figures)

Two families organize a shared henna night with 200 total guests:

- **The bride's family**: invited 120 guests, or **60%** of total attendance
- **The groom's family**: invited 80 guests, or **40%** of total attendance

**The shared costs** (the venue, general catering, and any shared band or entertainment) are split using these exact same ratios:
- **The bride's family covers 60%** of the total shared cost
- **The groom's family covers 40%** of the total shared cost

### What About Costs Specific to Only One Side?
Suppose the bride's family hired a private hairstylist for the bride only, and the groom's family rented a special procession car for its own side only. Neither of these costs **is included in the shared cost split at the 60/40 ratio** — each family covers its own specific cost entirely on its own.

## What If the Actual Guest Count Changes Before the Event?

The final ratio is calculated based on **the number of guests who actually confirmed attendance close to the event date**, not the initial estimated headcount, since that actual figure is what determines the real catering and seating cost.

## What If One Side Wants a Bigger Event Than the Other?

If one side wants an extra element that raises the total cost (like fancier decor or a bigger band) that the other side didn't ask for, it's fairer to treat the resulting cost difference as **a cost specific to the side that requested it**, rather than folding it into the shared cost split by ratio.

## A Practical System for Splitting Henna Night Costs Between Two Families

### Step 1: Agree on Each Side's Guest List Early
Determine each side's approximate share of total attendance before starting any financial planning.

### Step 2: Classify Every Item as "Shared" or "Specific to One Side" From the Start
This classification is the basis for every calculation that follows.

### Step 3: Review the Final Guest List Close to the Event Date
To update the split ratio if the actual attendance changes from the initial estimate.

### Step 4: Log Each Item and Its Cost Separately as Soon as a Service Is Booked
Instead of lumping everything into one number that's hard to break down later during settlement.

## Common Mistakes When Splitting Henna Night Costs

- **Splitting the cost fully equally (50/50) without accounting for the difference in guest count between the two sides**
- **Not classifying items specific to one side separately**, so they get mistakenly folded into the shared cost
- **Relying on the initial estimated guest count instead of the actual confirmed number close to the event**
- **Delaying the agreement on a split method until the final bill arrives**, making the discussion harder under time pressure

## How Diviso Helps Split Henna Night Costs Between Two Families

- ✅ Choose the participants for each item: shared by both families or specific to one side
- ✅ Splits the shared cost by the agreed percentages, based on each side's guest count
- ✅ A transparent record showing each family exactly how its required amount was calculated

## Frequently Asked Questions

### Should each family pay exactly half of the henna night cost?
Not necessarily. It's fairer to split the shared costs proportional to each side's share of total invited guests, rather than a flat 50/50, unless both sides happen to invite the same number of guests.

### How do we handle a cost specific to only one side, like the bride's hairstylist?
That family covers it entirely on its own, and it isn't included in the shared cost that gets split by each side's guest ratio.

### Which guest count is used to calculate the ratio — estimated or actual?
The number of guests who actually confirmed attendance close to the event date is used, since it's closest to the real catering and seating cost, not the initial estimated headcount.

## Conclusion

Splitting henna night costs between the bride's and groom's families doesn't have to default to an automatic half-and-half: agree on each side's ratio based on its guest count, and classify shared costs separately from side-specific ones from the start, and you'll avoid any dispute after the event.

**Try Diviso now and organize a fair henna night cost split between the bride's and groom's families.**
    `
  },
  {
    slug: "track-wedding-cash-gifts-nuqoot-reciprocate-later",
    title: "كيف تتبّع \"النقوط\" في الأعراس لتعرف بالضبط كم ترد لكل شخص؟",
    titleEn: "How to Track Wedding Cash Gifts So You Know Exactly How Much to Give Back",
    description: "النقوط في الأعراس تحمل توقعاً ضمنياً برد نفس المبلغ عندما يتزوج صاحبها لاحقاً، لكن مرور سنوات بين المناسبتين يجعل تذكر المبلغ الدقيق صعباً. الحل: دفتر مسجَّل بالاسم والمبلغ والمناسبة لكل نقطة، يُربط كل رد بنفس نوع المناسبة لا بالمبلغ الإجمالي. دليل عملي بمثال حسابي.",
    descriptionEn: "Wedding cash gifts (nuqoot) carry an implicit expectation that you'll give back the same amount when the giver later holds their own wedding, but years passing between the two events make the exact figure hard to remember. The fix: a dated ledger per giver, matching each reciprocation to the same occasion type rather than a lump total. A practical guide with a worked example.",
    keywords: ["تتبع النقوط في الأعراس", "كم ارد نقطة العرس", "تسجيل فلوس النقوط", "دفتر النقوط العائلي", "رد النقطة في الزواج", "كيف نحسب رد نقطة سابقة"],
    keywordsEn: ["tracking wedding cash gifts", "how much to give back at a wedding", "wedding gift reciprocation ledger", "nuqoot tracking app", "recording money gifts at weddings", "wedding money gift etiquette"],
    category: "tips",
    readTime: 7,
    publishDate: "2026-10-12",
    content: `
## الإجابة المختصرة

"النقوط" هي المال الذي يُقدَّم كهدية في الأعراس في كثير من المجتمعات، وتحمل توقعاً اجتماعياً ضمنياً بأن يُرَدّ على الأقل نفس المبلغ عندما يتزوج مُقدِّم النقطة نفسه أو أحد أبنائه لاحقاً. بما أن سنوات طويلة قد تفصل بين استلام النقطة ومناسبة ردّها، وقد تتكرر أعراس كثيرة بينهما، يصعب تذكر المبلغ الدقيق بلا تسجيل. الحل الأعدل: **دفتر مؤرَّخ يسجّل كل نقطة باسم مقدِّمها ومبلغها ونوع المناسبة**، ويُربط كل رد مستقبلي بنفس نوع المناسبة التي قُدِّمت فيها النقطة الأصلية، لا بمجموع كل ما قدّمه ذلك الشخص عبر السنين.

## لماذا لا تكفي الذاكرة لتتبع النقوط؟

- **قد تمر سنوات بين استلام نقطة ومناسبة ردّها**، فيصعب تذكر المبلغ الدقيق بعد هذا الوقت الطويل
- **الشخص الواحد قد يقدّم أكثر من نقطة عبر مناسبات مختلفة** (عرس ابنته، ثم عرس ابنه)، فيختلط الحساب إذا لم تُسجَّل كل نقطة بمناسبتها
- **الاعتماد على التقدير التقريبي يخلق إحراجاً اجتماعياً** إذا رُدَّ مبلغ أقل من المتوقع بسبب النسيان، لا بسبب نية التقصير

## لماذا يُربَط الرد بنوع المناسبة لا بالمجموع الكلي؟

العادة المتبعة في أغلب العائلات أن **كل نقطة تُقابل مناسبة مشابهة لها لاحقاً**، لا أن تُجمَع كل النقوط من شخص واحد في مبلغ واحد يُرَدّ دفعة واحدة. فإذا قدّم شخص نقطة في عرس ابنتك، يُرَدّ له مبلغ مماثل في عرس ابنته هو، بصرف النظر عن أي نقطة أخرى قدّمها في مناسبة مختلفة (كعرس ابنك مثلاً)، لأن كل مناسبة تُعامَل كالتزام مستقل له طرفه المقابل الخاص به.

## القاعدة الأساسية

**لكل نقطة تُستلَم: سجّل اسم مقدِّمها + المبلغ + تاريخها + نوع المناسبة (عرس ابن/عرس ابنة/زواج الشخص نفسه).**
**عند حلول مناسبة مشابهة لنفس مقدِّم النقطة لاحقاً، يُرَدّ المبلغ المسجَّل لتلك المناسبة المحدَّدة بالضبط، لا مجموع كل ما قدّمه ذلك الشخص عبر كل المناسبات.**

## مثال عملي كامل

عائلة تحتفظ بدفتر نقوط مسجَّل عبر السنين:

- **2018**: استلمت العائلة **400 ريال** من "العم خالد" بمناسبة زواج ابنتها
- **2020**: استلمت العائلة **600 ريال** من "العم خالد" نفسه، لكن بمناسبة زواج ابنها هذه المرة

**في 2022، تزوجت ابنة العم خالد.** بالرجوع للدفتر:
- المناسبة المشابهة (زواج ابنة) كانت في 2018 بمبلغ **400 ريال**
- مناسبة زواج الابن (600 ريال) لا تُحسب هنا لأنها مناسبة من نوع مختلف

**الرد المناسب لزواج ابنة العم خالد** = **400 ريال** (مطابقة لنوع المناسبة الأصلية، لا 600 ولا مجموع الاثنين 1,000)

**لاحقاً عندما يتزوج ابن العم خالد (إن وُجد)**، يُرَدّ له مبلغ مماثل لـ 600 ريال، وهو المبلغ المسجَّل بمناسبة زواج الابن تحديداً.

## ماذا لو لم تتذكروا نوع المناسبة الأصلية بالضبط؟

في هذه الحالة، أقرب تقدير معقول هو الرجوع لآخر نقطة مسجَّلة من نفس الشخص، أو الاتفاق العائلي على اعتماد مبلغ واحد متوسط إذا تعذّر التمييز بين المناسبات القديمة. لكن هذا يُظهر أهمية التسجيل الفوري لكل نقطة بدل الاعتماد على الذاكرة لاحقاً.

## هل يجب تعديل المبلغ المرجوع بسبب التضخم أو مرور الوقت؟

لا توجد قاعدة ثابتة، لكن كثيراً من العائلات تزيد المبلغ المرجوع بشكل رمزي (مثل التقريب للأعلى) إذا مرّت سنوات طويلة، مع بقاء المبلغ الأصلي المسجَّل هو الحد الأدنى المتوقع كأساس للمقارنة.

## خطوات عملية لتنظيم دفتر النقوط العائلي

### الخطوة 1: سجّلوا كل نقطة فور استلامها مباشرة
لا تنتظروا حتى تنتهي المناسبة أو تمر أيام، لتجنّب نسيان التفاصيل الدقيقة.

### الخطوة 2: دوّنوا نوع المناسبة بوضوح مع كل نقطة
"عرس ابن"، "عرس ابنة"، أو "زواج الشخص نفسه" — فهذا التصنيف هو مفتاح الرد الصحيح لاحقاً.

### الخطوة 3: راجعوا الدفتر قبل كل مناسبة قادمة تخص نفس الأشخاص
قبل عرس أي قريب أو صديق سبق وقدّم نقطة، ابحثوا في الدفتر عن المناسبة المشابهة المسجَّلة باسمه.

### الخطوة 4: سجّلوا أيضاً كل نقطة تُقدِّمها العائلة لغيرها
لتتبع الالتزامات في الاتجاهين، لا فقط ما استُلم.

## أخطاء شائعة عند تتبع النقوط

- **عدم تسجيل النقطة فور استلامها، والاعتماد على الذاكرة لاحقاً**
- **رد مجموع كل النقوط من شخص واحد دفعة واحدة بدل ربط كل رد بمناسبته المشابهة**
- **الخلط بين نقوط مناسبات مختلفة من نفس الشخص** (عرس ابن مقابل عرس ابنة)
- **تسجيل النقطة دون تاريخ أو نوع مناسبة واضح**، مما يصعّب الرجوع إليها بعد سنوات

## كيف يساعدكم Diviso في تتبع النقوط العائلية؟

- ✅ تسجيل كل نقطة بمبلغها ومن قدّمها في مكان واحد
- ✅ أرصدة واضحة: كم لك وكم عليك

## أسئلة شائعة

### هل يجب رد مجموع كل النقوط التي قدّمها شخص واحد عبر كل المناسبات دفعة واحدة؟
لا، العادة المتبعة أن تُربَط كل نقطة بمناسبتها المشابهة لاحقاً بشكل مستقل، لا أن تُجمَع كل نقوط شخص واحد في رد واحد شامل.

### ماذا لو لم أتذكر مبلغ نقطة قُدِّمت لي منذ سنوات؟
هذا يوضح أهمية تسجيل كل نقطة فور استلامها بالاسم والمبلغ والتاريخ ونوع المناسبة، بدل الاعتماد على الذاكرة التي تضعف مع مرور الوقت.

### هل يجب زيادة المبلغ المرجوع لمراعاة التضخم بعد سنوات طويلة؟
لا توجد قاعدة ملزمة، لكن زيادة رمزية مقبولة عرفياً في بعض العائلات، مع بقاء المبلغ الأصلي المسجَّل هو الأساس المرجعي للمقارنة.

## الخلاصة

تتبع النقوط في الأعراس لا يحتاج للاعتماد على الذاكرة: سجّلوا كل نقطة فور استلامها بالاسم والمبلغ والمناسبة، واربطوا كل رد مستقبلي بنفس نوع المناسبة الأصلية، وستتجنبون أي إحراج أو نسيان لاحقاً.

**جرب Diviso الآن وسجّل نقوط أعراسكم بدقة لترد كل مبلغ في وقته الصحيح.**
    `,
    contentEn: `
## Quick Answer

"Nuqoot" is cash money given as a gift at weddings in many Arab and other cultures, carrying an implicit social expectation that the recipient will give back at least the same amount when the giver later holds their own wedding or their child's. Since years can pass between receiving a gift and the occasion to reciprocate it, with many other weddings happening in between, the exact figure becomes hard to recall without a record. The fairer fix: **a dated ledger logging each gift's giver, amount, and occasion type**, with every future reciprocation matched to the same occasion type as the original gift, not to the total sum that person has ever given over the years.

## Why Isn't Memory Enough to Track These Gifts?

- **Years may pass between receiving a gift and the occasion to reciprocate it**, making the exact amount hard to remember after that much time
- **The same person may give more than one gift across different occasions** (their daughter's wedding, then their son's), so the math gets confused if each gift isn't logged with its own occasion
- **Relying on a rough estimate creates social awkwardness** if you give back less than expected simply because you forgot, not because you meant to shortchange anyone

## Why Match the Reciprocation to the Occasion Type Instead of a Lump Total?

The convention followed by most families is that **each gift is matched to a similar future occasion**, rather than lumping everything a single person has given into one total paid back at once. If someone gave a gift at your daughter's wedding, you give back a comparable amount at their own daughter's wedding, regardless of any other gift they gave at a different occasion (like your son's wedding), because each occasion is treated as its own independent obligation with its own matching counterpart.

## The Core Rule

**For every gift received: log the giver's name + the amount + the date + the occasion type (son's wedding / daughter's wedding / the person's own wedding).**
**When a similar occasion for that same giver comes up later, give back the amount recorded for that specific occasion, not the sum of everything that person has ever given across all occasions.**

## A Complete Worked Example

A family keeps a wedding gift ledger recorded over the years:

- **2018**: the family received **400 SAR** from "Uncle Khaled" on the occasion of their daughter's wedding
- **2020**: the family received **600 SAR** from the same Uncle Khaled, but this time on the occasion of their son's wedding

**In 2022, Uncle Khaled's own daughter gets married.** Checking the ledger:
- The matching occasion (a daughter's wedding) was in 2018, for **400 SAR**
- The son's wedding gift (600 SAR) isn't counted here, since it's a different occasion type

**The appropriate gift back for Uncle Khaled's daughter's wedding** = **400 SAR** (matching the original occasion type, not 600, and not the combined total of 1,000)

**Later, when Uncle Khaled's son gets married** (if he has one), the matching gift back would be the 600 SAR recorded specifically for the son's wedding occasion.

## What If You Don't Remember the Original Occasion Type Exactly?

In that case, the closest reasonable estimate is to use the most recently logged gift from that same person, or for the family to agree on a single averaged amount when older occasions can't be distinguished. But this itself shows why logging every gift immediately matters, rather than relying on memory later.

## Should the Amount Be Adjusted for Inflation or Time Passed?

There's no fixed rule, but many families round the amount up symbolically if many years have passed, while the originally recorded amount remains the baseline reference point for comparison.

## A Practical System for Organizing a Family Wedding Gift Ledger

### Step 1: Log Each Gift Immediately as It's Received
Don't wait until the occasion ends or days pass, to avoid forgetting the exact details.

### Step 2: Clearly Note the Occasion Type With Each Gift
"Son's wedding," "daughter's wedding," or "the person's own wedding" — this classification is the key to the correct reciprocation later.

### Step 3: Check the Ledger Before Any Upcoming Occasion Involving the Same People
Before any relative's or friend's wedding who previously gave a gift, look up the matching occasion recorded under their name.

### Step 4: Also Log Every Gift Your Own Family Gives to Others
To track obligations in both directions, not just what was received.

## Common Mistakes When Tracking Wedding Cash Gifts

- **Not logging the gift as soon as it's received, and relying on memory later**
- **Giving back the total sum of everything one person has ever given at once, instead of matching each reciprocation to its similar occasion**
- **Confusing gifts from different occasions given by the same person** (a son's wedding versus a daughter's wedding)
- **Logging a gift without a clear date or occasion type**, making it hard to reference years later

## How Diviso Helps Track Family Wedding Gifts

- ✅ Logs every gift's amount and who gave it in one place
- ✅ Clear balances: how much you're owed and how much you owe

## Frequently Asked Questions

### Should I give back the total sum of everything one person has ever given me, all at once?
No. The common convention is to match each gift to its own similar future occasion independently, rather than lumping all of one person's gifts into a single combined repayment.

### What if I don't remember the amount of a gift I received years ago?
This shows why logging every gift immediately with the name, amount, date, and occasion type matters, rather than relying on memory that fades over time.

### Should the amount given back be increased to account for inflation after many years?
There's no binding rule, but a symbolic increase is customarily accepted in some families, while the originally recorded amount remains the baseline reference for comparison.

## Conclusion

Tracking wedding cash gifts doesn't have to rely on memory: log every gift as soon as it's received with the name, amount, and occasion, and match every future reciprocation to that same original occasion type, and you'll avoid any awkwardness or forgetting later.

**Try Diviso now and track your family's wedding gifts accurately so you give back the right amount at the right time.**
    `
  },
  {
    slug: "split-trip-costs-friends-different-currencies-exchange-rate",
    title: "كيف تُقسَّم مصاريف الرحلة بين أصدقاء يدفعون بعملات مختلفة؟",
    titleEn: "How to Split Trip Costs Fairly When Friends Pay in Different Currencies",
    description: "عند مشاركة تكلفة رحلة بين أصدقاء من دول مختلفة يدفعون بعملات متفاوتة، الفروقات في سعر الصرف البنكي تخلق خلافاً حول من دفع فعلياً كم. الحل: الاتفاق على سعر صرف مرجعي ثابت لتسجيل كل الحصص، وتحميل أي خسارة ناتجة عن تحويل بنكي فردي على صاحبها فقط. دليل عملي بمثال حسابي.",
    descriptionEn: "When friends from different countries split a trip's cost but pay in different currencies, bank exchange-rate differences create disputes over who actually paid how much. The fix: agree on one fixed reference exchange rate to record every share, and let any loss from an individual's own bank conversion stay with that person. A practical guide with a worked example.",
    keywords: ["تقسيم مصاريف السفر بعملات مختلفة", "سعر الصرف في تقسيم تكلفة الرحلة", "دفع حصة الرحلة بعملة مختلفة", "فروقات سعر الصرف بين الأصدقاء", "تحويل عملات في تقسيم مصاريف السفر", "كيف نحسب الحصة عند اختلاف العملة"],
    keywordsEn: ["splitting trip costs in different currencies", "exchange rate when splitting travel expenses", "paying your share in a different currency", "currency conversion group expense split", "international friends splitting travel costs", "fixed exchange rate expense settlement"],
    category: "tips",
    readTime: 7,
    publishDate: "2026-10-11",
    content: `
## الإجابة المختصرة

عند مشاركة تكلفة رحلة بين أصدقاء من دول مختلفة يدفعون بعملات متفاوتة، **الاعتماد على سعر الصرف الفعلي الذي حصل عليه كل شخص من بنكه يخلق خلافاً**، لأن البنوك تطبّق أسعار صرف وعمولات مختلفة في نفس اليوم. الحل الأعدل: **الاتفاق على سعر صرف مرجعي ثابت واحد تُسجَّل به كل حصة في دفتر المصاريف**، بينما يتحمّل كل شخص بمفرده أي فرق ناتج عن سعر أو عمولة تحويله البنكي الخاص.

## لماذا يخلق الاعتماد على السعر البنكي الفعلي خلافاً؟

- **كل بنك يطبّق سعر صرف وعمولة مختلفة**، حتى في نفس اليوم وبين نفس العملتين
- **سعر الصرف يتغيّر بين لحظة حجز الرحلة ولحظة دفع كل شخص حصته**، فقد يدفع شخصان بالعملة نفسها في توقيتين مختلفين بمبلغ محلي مختلف لنفس القيمة المقصودة
- **تتبّع "من دفع فعلياً كم بالعملة المحلية" بدل القيمة المقصودة بالعملة الأساسية للرحلة يجعل الحسابات غير قابلة للمقارنة** بين الأعضاء

## القاعدة الأساسية

**تُسجَّل كل حصة في دفتر المصاريف بعملة واحدة مرجعية (عملة الرحلة الأساسية)، باستخدام سعر صرف ثابت متفق عليه مسبقاً، بصرف النظر عن السعر الفعلي الذي طبّقه بنك كل شخص.**
**أي فرق بين القيمة التي يُفترض أن يحوّلها الشخص بالسعر المرجعي والقيمة التي استلمتها المجموعة فعلياً بسبب عمولة أو سعر بنكه الخاص، يتحمّلها ذلك الشخص بمفرده.**

## مثال عملي كامل

4 أصدقاء يخططون لرحلة تكلفتها الإجمالية **4,000 ريال سعودي**. اثنان منهم يدفعان بالريال السعودي مباشرة، والآخران يعيشان في الولايات المتحدة ويدفعان بالدولار الأمريكي.

**حصة كل شخص** = 4,000 ÷ 4 = **1,000 ريال**

**سعر الصرف المرجعي المتفق عليه** = السعر الرسمي الثابت لربط الريال بالدولار، وهو **3.75 ريال لكل دولار أمريكي** (هذا السعر ثابت رسمياً ولا يتقلب كبقية العملات، ما يجعله مرجعاً عملياً ومستقراً لهذا النوع من الحسابات).

**القيمة المطلوبة بالدولار لكل شخص يدفع بالدولار** = 1,000 ÷ 3.75 = **266.67 دولاراً**

### ماذا يحدث عند التحويل الفعلي؟
أحد الأصدقاء في أمريكا حوّل 266.67 دولاراً، لكن بنكه طبّق سعر صرف فعلي أقل مع عمولة تحويل، فلم تصل للمجموعة سوى **973.35 ريال** بدل 1,000 ريال كاملة (أي بفارق **26.65 ريال**).

**القاعدة**: يُسجَّل في دفتر المصاريف أن حصته المطلوبة هي 1,000 ريال كاملة كما هو متفق، وعليه إضافة الفارق (26.65 ريال أو ما يعادلها بالدولار) بشكل مستقل لتغطية حصته كاملة، لأن هذا الفارق ناتج عن اختيار بنكه وعمولته الخاصة، لا عن خطأ في حساب المجموعة.

## لماذا لا يصح تحميل المجموعة فرق سعر صرف شخص واحد؟

- **اختيار البنك أو وسيلة التحويل قرار شخصي**، فتحمّل المجموعة لعمولته يُعفيه من مسؤولية هذا القرار دون سبب
- **كل شخص يملك خيار استخدام وسيلة تحويل أرخص** (كمنصات تحويل بسعر صرف أقرب للسعر الرسمي)، فتحميله مسؤولية فرقه الخاص يشجّع على اختيار أفضل وسيلة تحويل في المستقبل

## متى يصح أن تتقاسم المجموعة فرق سعر الصرف؟

إذا اتفقت المجموعة **مسبقاً وبوضوح** على تقاسم مخاطر تقلب سعر الصرف (مثلاً حين يكون الفارق المتوقع بسيطاً ولا يستدعي حسابات معقدة)، فمن الممكن قبول ذلك كاستثناء متفق عليه. لكن الافتراض الأساسي بلا اتفاق صريح هو أن كل شخص يتحمّل فرق تحويله الخاص.

## ماذا لو كانت العملتان كلاهما تتقلبان (لا ترتبطان بسعر ثابت)؟

في هذه الحالة، يُحدَّد سعر صرف مرجعي واحد **في لحظة تحديد التكلفة الإجمالية للرحلة** (مثل تاريخ الحجز)، ويُثبَّت هذا السعر في دفتر المصاريف طوال فترة التجميع، بدل تحديثه يومياً، لتجنّب نزاع مستمر حول أي سعر هو "الصحيح".

## خطوات عملية لتقسيم مصاريف رحلة متعددة العملات

### الخطوة 1: اتفقوا على العملة الأساسية للرحلة والسعر المرجعي قبل بدء التجميع
وثّقوا السعر المتفق عليه بوضوح لتجنب أي خلاف لاحق.

### الخطوة 2: سجّلوا حصة كل شخص بالعملة الأساسية فقط
بصرف النظر عن العملة التي سيدفع بها فعلياً.

### الخطوة 3: اطلبوا من كل شخص التأكد من وصول المبلغ الكامل المطلوب بالعملة الأساسية
وليس فقط إرسال المبلغ المحوَّل بسعره الفردي دون التحقق من المبلغ المستلم فعلياً.

### الخطوة 4: سجّلوا أي نقص ناتج عن عمولة تحويل كمسؤولية فردية صريحة
بدل تركه ضمن "الفروقات الصغيرة" التي تتراكم وتصعب تتبعها لاحقاً.

## أخطاء شائعة عند تقسيم مصاريف رحلة بعملات متعددة

- **الاعتماد على السعر البنكي الفعلي لكل شخص دون سعر مرجعي ثابت موحّد**
- **تحميل المجموعة فرق عمولة التحويل البنكي لشخص واحد دون اتفاق مسبق**
- **تحديث السعر المرجعي باستمرار بدل تثبيته منذ بداية التجميع**
- **عدم التحقق من وصول المبلغ الكامل المطلوب فعلياً قبل اعتبار الحصة مدفوعة بالكامل**

## أسئلة شائعة

### ما العملة التي يجب تسجيل الحصص بها عند السفر بمجموعة من دول مختلفة؟
يُسجَّل كل شيء بعملة أساسية واحدة متفق عليها مسبقاً (غالباً عملة وجهة الرحلة أو عملة أغلبية المجموعة)، باستخدام سعر صرف مرجعي ثابت، بدل تسجيل كل حصة بعملتها المحلية المتقلبة.

### من يتحمّل فرق عمولة التحويل البنكي؟
يتحمّله الشخص الذي اختار وسيلة التحويل تلك بمفرده، لأنه قرار شخصي بإمكانه تجنّبه باستخدام وسيلة تحويل أقرب للسعر الرسمي، إلا إذا اتفقت المجموعة صراحةً على تقاسم هذا الفرق.

### ماذا لو كانت العملتان كلاهما تتقلبان دون سعر ثابت رسمي؟
يُحدَّد سعر صرف مرجعي عند لحظة تحديد تكلفة الرحلة الإجمالية، ويُثبَّت طوال فترة تجميع المبالغ، لتجنب نزاع مستمر حول تحديث السعر يومياً.

## الخلاصة

تقسيم مصاريف رحلة بين أصدقاء بعملات مختلفة لا يحتاج لتعقيد: اتفقوا على سعر صرف مرجعي ثابت لتسجيل كل الحصص، واتركوا كل شخص يتحمّل فرق تحويله البنكي الخاص، وستنتهي الخلافات حول "من دفع فعلياً كم".

**جرب Diviso الآن وقسّم مصاريف رحلتكم بعدل بين الأصدقاء.**
    `,
    contentEn: `
## Quick Answer

When friends from different countries split a trip's cost but each pay in their own currency, **relying on the actual exchange rate each person's bank happened to apply creates disputes**, since banks charge different rates and fees even on the same day. The fairer fix: **agree on one fixed reference exchange rate to record every share in the expense ledger**, while each person individually absorbs any difference caused by their own bank's rate or conversion fee.

## Why Does Relying on the Actual Bank Rate Create Disputes?

- **Every bank applies a different exchange rate and fee**, even on the same day and between the same two currencies
- **The exchange rate shifts between the moment the trip is booked and the moment each person pays their share**, so two people paying in the same currency at different times may pay different local amounts for the same intended value
- **Tracking "how much each person actually paid in their local currency" instead of the intended value in the trip's base currency makes the numbers impossible to compare** fairly between members

## The Core Rule

**Every share is recorded in the expense ledger in one reference currency (the trip's base currency), using a fixed exchange rate agreed on in advance, regardless of the actual rate each person's bank applied.**
**Any gap between the amount a person was supposed to convert at the reference rate and the amount the group actually received, caused by their own bank's fee or rate, is that person's individual responsibility.**

## A Complete Worked Example

4 friends are planning a trip with a total cost of **4,000 SAR**. Two of them pay directly in Saudi riyals, and the other two live in the United States and pay in US dollars.

**Each person's share** = 4,000 ÷ 4 = **1,000 SAR**

**The agreed reference exchange rate** = the official fixed peg rate between the riyal and the dollar, which is **3.75 SAR per US dollar** (this rate is officially fixed and doesn't float like other currency pairs, making it a practical, stable reference for this kind of calculation).

**The dollar amount required from each dollar-paying person** = 1,000 ÷ 3.75 = **$266.67**

### What Happens When the Transfer Actually Goes Through?
One friend in the US transferred $266.67, but his bank applied a lower effective rate plus a transfer fee, so the group only received **973.35 SAR** instead of the full 1,000 SAR (a shortfall of **26.65 SAR**).

**The rule**: the ledger records his required share as the full 1,000 SAR as agreed, and he must separately add the difference (26.65 SAR or its dollar equivalent) to cover his share in full, since that gap came from his own bank's choice and fee, not from an error in the group's calculation.

## Why Shouldn't the Group Absorb One Person's Exchange Rate Difference?

- **Choosing a bank or transfer method is a personal decision**, so having the group absorb that fee excuses them from the consequences of that choice for no reason
- **Everyone has the option of using a cheaper transfer method** (like a currency exchange platform closer to the official rate), so making each person responsible for their own gap encourages better choices next time

## When Is It Fair for the Group to Share the Exchange Rate Difference?

If the group agrees **explicitly and in advance** to share exchange rate risk (for example, when the expected gap is small and not worth complicated calculations), accepting that as an agreed-upon exception is fine. But the default assumption, absent an explicit agreement, is that each person bears their own conversion gap.

## What If Both Currencies Float (Neither Is Fixed)?

In that case, set a single reference exchange rate **at the moment the trip's total cost is determined** (such as the booking date), and lock that rate in the ledger for the entire collection period instead of updating it daily, to avoid an ongoing dispute over which rate is "the right one."

## A Practical System for Splitting a Multi-Currency Trip's Costs

### Step 1: Agree on the Trip's Base Currency and Reference Rate Before Collecting Anything
Document the agreed rate clearly to avoid any later dispute.

### Step 2: Record Each Person's Share in the Base Currency Only
Regardless of which currency they'll actually pay in.

### Step 3: Have Each Person Confirm the Full Required Amount Actually Arrived in the Base Currency
Rather than just sending the converted amount at their own rate without verifying what was actually received.

### Step 4: Log Any Shortfall From a Conversion Fee as an Explicit Individual Responsibility
Instead of leaving it as part of "small differences" that pile up and become hard to track later.

## Common Mistakes When Splitting a Multi-Currency Trip's Costs

- **Relying on each person's actual bank rate instead of one unified fixed reference rate**
- **Having the group absorb one person's bank conversion fee difference without a prior agreement**
- **Continuously updating the reference rate instead of locking it in from the start of collection**
- **Not verifying the full required amount actually arrived before treating a share as fully paid**

## Frequently Asked Questions

### Which currency should shares be recorded in when a group travels from different countries?
Everything is recorded in one agreed-upon base currency (usually the trip destination's currency or the majority of the group's currency), using a fixed reference exchange rate, instead of recording each share in its own fluctuating local currency.

### Who bears the bank conversion fee difference?
The person who chose that transfer method bears it alone, since it's a personal decision they could have avoided by using a transfer method closer to the official rate, unless the group explicitly agreed to share that difference.

### What if both currencies float with no official fixed rate?
A reference exchange rate is set at the moment the trip's total cost is determined, and it's locked in for the entire collection period, to avoid an ongoing dispute over updating the rate daily.

## Conclusion

Splitting a trip's costs between friends paying in different currencies doesn't need to be complicated: agree on one fixed reference exchange rate to record every share, and let each person bear their own bank conversion difference, and the disputes over "who actually paid how much" disappear.

**Try Diviso now and split your group trip's costs fairly between friends.**
    `
  },
  {
    slug: "split-group-package-ticket-cost-adults-children",
    title: "كيف تُقسَّم تكلفة باقة التذاكر الجماعية بين الكبار والأطفال بسعر عادل؟",
    titleEn: "How to Split a Group Package Ticket Price Fairly Between Adults and Children",
    description: "عند حجز باقة تذاكر جماعية بسعر مخفض لحديقة ملاهي أو منتزه مائي تضم كباراً وأطفالاً، القسمة بالتساوي بين كل الأفراد غير عادلة لأن تذكرة الكبير أصلاً أغلى من تذكرة الطفل. الحل: توزيع سعر الباقة بنسبة السعر الفردي لكل تذكرة. دليل عملي بمثال حسابي.",
    descriptionEn: "When a family or group books a discounted package ticket for a water park or entertainment venue that mixes adults and children, splitting the price equally per person isn't fair since an adult ticket already costs more than a child's. The fix: allocate the package price proportional to each person's individual ticket rate. A practical guide with a worked example.",
    keywords: ["تقسيم تكلفة تذاكر الملاهي الجماعية", "كيف نقسم تذاكر المنتزه المائي بين العائلة", "تذاكر كبار وأطفال بسعر مخفض", "تقسيم تكلفة باقة التذاكر الجماعية", "خصم التذاكر الجماعية بين الكبار والأطفال", "سعر تذكرة الطفل مقابل الكبير في الباقة الجماعية"],
    keywordsEn: ["how to split group theme park ticket costs", "splitting water park tickets between adults and kids", "group package ticket pricing adult child", "family ticket bundle cost split", "entertainment venue group discount split", "adult vs child ticket price allocation"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-10",
    content: `
## الإجابة المختصرة

عند حجز باقة تذاكر جماعية مخفضة لمنتزه مائي أو حديقة ملاهي تضم كباراً وأطفالاً، **القسمة بالتساوي على عدد الأفراد غير عادلة**، لأن تذكرة الكبير الفردية أصلاً أغلى من تذكرة الطفل. الطريقة الأعدل: **توزيع سعر الباقة الإجمالي بنسبة السعر الفردي لكل تذكرة**، بحيث يحافظ كل فرد (كبير أو طفل) على نفس نسبته الأصلية من التكلفة، مع استفادة الجميع بالتساوي نسبياً من خصم الحجز الجماعي.

## لماذا لا يصح تقسيم سعر الباقة بالتساوي على كل الأفراد؟

- **تذكرة الكبير أصلاً أغلى من تذكرة الطفل** لأنها غالباً تتيح الوصول لمرافق أو ألعاب أكثر
- **القسمة بالتساوي تُحمِّل عائلة الطفل مبلغاً أكبر من قيمته الفعلية**، وتُخفِّض نصيب الكبار دون سبب منطقي
- **من يشتري تذكرة فردية خارج الباقة يدفع فرقاً واضحاً بين فئة الكبار والأطفال**، فتجاهل هذا الفرق عند التقسيم يناقض منطق التسعير الأصلي

## لماذا لا يصح أيضاً الاعتماد على السعر الفردي الأصلي دون مراعاة خصم المجموعة؟

- **سعر الباقة الجماعية أقل من مجموع التذاكر الفردية**، فتحصيل السعر الفردي الكامل من كل شخص يجعل المبلغ المجموع أكبر من ما دُفع فعلياً للمنتزه
- **خصم الحجز الجماعي حق لكل أفراد المجموعة**، فيجب أن ينعكس على نصيب كل واحد منهم بنفس النسبة

## القاعدة الأساسية

**نصيب كل فرد = (سعر تذكرته الفردية ÷ إجمالي أسعار التذاكر الفردية لكل المجموعة) × السعر الإجمالي المدفوع فعلياً للباقة الجماعية**

## مثال عملي كامل

عائلة تحجز باقة جماعية لمنتزه مائي تضم 4 كبار وطفلين.

**الأسعار الفردية (خارج الباقة الجماعية)**:
- تذكرة الكبير: **120 ريالاً**
- تذكرة الطفل: **80 ريالاً**

**إجمالي الأسعار الفردية** = (4 × 120) + (2 × 80) = 480 + 160 = **640 ريالاً**

**السعر الفعلي المدفوع للباقة الجماعية** (بعد خصم الحجز الجماعي) = **540 ريالاً**

### حساب نصيب كل فئة
- **نصيب كل كبير** = (120 ÷ 640) × 540 = **101.25 ريال**
- **نصيب كل طفل** = (80 ÷ 640) × 540 = **67.5 ريال**

**التحقق**: (4 × 101.25) + (2 × 67.5) = 405 + 135 = **540 ريالاً**، يطابق السعر الفعلي المدفوع للباقة بالضبط.

### ملاحظة على نسبة الخصم
540 ÷ 640 = 84.375%، أي أن كل فرد في النهاية يدفع تقريباً 84.375% من سعر تذكرته الفردية الأصلية — الخصم انعكس على الجميع بنفس النسبة، دون كسر فرق السعر الأصلي بين الكبار والأطفال.

## ماذا لو كانت هناك فئات تسعير أخرى (كبار السن، الطلاب)؟

يُطبَّق نفس المبدأ تماماً: يُضاف السعر الفردي لتلك الفئة إلى إجمالي الأسعار الفردية، ثم يُحسب نصيبها من السعر الإجمالي للباقة بنفس النسبة.

## ماذا لو كان أحد الأطفال يدخل مجاناً (حسب السن)؟

في هذه الحالة، لا يُضاف أي سعر فردي لهذا الطفل في المعادلة، ولا يُطالَب بأي نصيب من تكلفة الباقة، لأن حسابه يقتصر على الفئات التي لها سعر تذكرة فعلي فقط.

## ماذا عن الإضافات الاختيارية (كخزانة ملابس أو وجبة مدفوعة)؟

الإضافات التي يستخدمها بعض الأفراد فقط دون غيرهم **لا تُدمَج مع سعر الباقة الأساسية**، بل تُسجَّل كمصروف مستقل يتحمله فقط من استخدمها، لتبقى القسمة الأساسية (الكبار/الأطفال) دقيقة وغير مشوّهة بتكاليف لا يشارك فيها الجميع.

## خطوات عملية لتقسيم تكلفة باقة التذاكر الجماعية

### الخطوة 1: اجمعوا السعر الفردي لكل فئة تذكرة قبل الحجز
تحقّقوا من السعر المعروض لتذكرة الكبير والطفل بشكل منفصل من موقع المنتزه أو شباك التذاكر.

### الخطوة 2: سجّلوا السعر الإجمالي الفعلي المدفوع للباقة الجماعية
هذا هو المبلغ الذي سيُوزَّع على الجميع، لا المجموع الفردي الأصلي.

### الخطوة 3: احسبوا نصيب كل فئة بنسبة سعرها الفردي من الإجمالي
استخدموا القاعدة الأساسية أعلاه لكل فئة تذكرة موجودة في المجموعة.

### الخطوة 4: سجّلوا أي إضافات اختيارية بشكل مستقل فور حدوثها
لتجنب دمجها بالخطأ مع حساب تكلفة الباقة الأساسية.

## أخطاء شائعة عند تقسيم تكلفة التذاكر الجماعية

- **تقسيم سعر الباقة بالتساوي على عدد الأفراد دون مراعاة فرق سعر الكبير والطفل**
- **تحصيل السعر الفردي الكامل من كل فئة متجاهلين خصم الحجز الجماعي**
- **دمج إضافات اختيارية خاصة ببعض الأفراد مع التكلفة الأساسية للباقة**
- **عدم التحقق من السعر الفردي الرسمي لكل فئة قبل الحساب**، مما يؤدي لأرقام غير دقيقة

## كيف يساعدكم Diviso في تقسيم تكلفة التذاكر الجماعية؟

- ✅ قسمة الباقة بالنسب التي تتفقون عليها حسب سعر كل فئة (كبار، أطفال)
- ✅ تسجيل الإضافات الاختيارية كمصاريف مستقلة مرتبطة بمن استخدمها فقط
- ✅ سجل شفاف يوضح كيف وصل كل فرد إلى المبلغ المطلوب منه بالضبط

## أسئلة شائعة

### هل يجب تقسيم خصم الحجز الجماعي بالتساوي بالريال على كل فرد؟
لا، يجب تقسيمه بنفس نسبة السعر الفردي لكل فئة، بحيث يحافظ كل فرد على نسبته الأصلية من التكلفة مع استفادته من الخصم بنفس النسبة، لا بمبلغ ثابت متساوٍ للجميع.

### ماذا لو دخل أحد الأطفال مجاناً بسبب صغر سنه؟
لا يُضاف له أي سعر فردي في المعادلة، ولا يُطالَب بأي نصيب من تكلفة الباقة، لأن الحساب يشمل فقط الفئات التي لها سعر تذكرة فعلي.

### كيف نتعامل مع إضافات اختيارية استخدمها بعض الأفراد فقط؟
تُسجَّل كمصروف منفصل خاص بمن استخدمها فقط، ولا تُدمَج مع حساب تقسيم سعر الباقة الأساسية بين الكبار والأطفال.

## الخلاصة

تقسيم تكلفة باقة تذاكر جماعية بين الكبار والأطفال لا يحتاج إلى تقدير أو تخمين: احسبوا نصيب كل فئة بنسبة سعرها الفردي من السعر الإجمالي الفعلي المدفوع، وستحصلون على تقسيم عادل يحافظ على فرق التسعير الأصلي بين الجميع.

**جرب Diviso الآن وقسّم تكلفة تذاكركم الجماعية بعدل بين الكبار والأطفال.**
    `,
    contentEn: `
## Quick Answer

When a family or group books a discounted package ticket for a water park or theme park that mixes adults and children, **splitting the package price equally per person isn't fair**, since an individual adult ticket already costs more than a child's. The fairer method: **allocate the total package price proportional to each person's individual ticket rate**, so every person (adult or child) keeps their original share of the cost while everyone benefits equally, in percentage terms, from the group booking discount.

## Why Isn't Splitting the Package Price Equally Among Everyone Fair?

- **An adult ticket already costs more than a child's**, usually because it unlocks more rides or facilities
- **An equal split overcharges the child's family** relative to the ticket's actual value, and undercharges the adults for no logical reason
- **Anyone buying a ticket individually outside the package pays a clear difference between the adult and child category**, so ignoring that difference when splitting contradicts the venue's own pricing logic

## Why Isn't Relying on the Original Individual Price Alone Fair Either?

- **The group package price is lower than the sum of individual tickets**, so collecting the full individual price from everyone would add up to more than what was actually paid to the venue
- **The group booking discount belongs to every member of the group**, so it should be reflected in each person's share at the same proportion

## The Core Rule

**Each person's share = (their individual ticket price ÷ the sum of individual prices for the whole group) × the actual total price paid for the group package**

## A Complete Worked Example

A family books a group package for a water park with 4 adults and 2 children.

**Individual prices (outside the group package)**:
- Adult ticket: **120 SAR**
- Child ticket: **80 SAR**

**Sum of individual prices** = (4 × 120) + (2 × 80) = 480 + 160 = **640 SAR**

**Actual price paid for the group package** (after the group booking discount) = **540 SAR**

### Calculating Each Category's Share
- **Each adult's share** = (120 ÷ 640) × 540 = **101.25 SAR**
- **Each child's share** = (80 ÷ 640) × 540 = **67.5 SAR**

**Check**: (4 × 101.25) + (2 × 67.5) = 405 + 135 = **540 SAR**, which matches the actual amount paid for the package exactly.

### A Note on the Discount Ratio
540 ÷ 640 = 84.375%, meaning every person ultimately pays roughly 84.375% of their original individual ticket price — the discount is reflected equally for everyone, without breaking the original price difference between adults and children.

## What If There Are Other Pricing Categories (Seniors, Students)?

The exact same principle applies: add that category's individual price to the sum of individual prices, then calculate its share of the total package price at the same proportion.

## What If One Child Enters for Free (Due to Age)?

In that case, no individual price is added for that child in the equation, and they aren't charged any share of the package cost, since the calculation only includes categories that have an actual ticket price.

## What About Optional Add-ons (Like a Locker or a Paid Meal)?

Add-ons used by only some people **shouldn't be blended into the base package price**. Instead, log them as a separate expense charged only to whoever used them, so the main split (adults/children) stays accurate and isn't distorted by costs not everyone shares in.

## A Practical System for Splitting a Group Package Ticket Cost

### Step 1: Collect Each Ticket Category's Individual Price Before Booking
Check the venue's website or ticket counter for the adult and child prices listed separately.

### Step 2: Record the Actual Total Price Paid for the Group Package
This is the amount that will be distributed among everyone, not the original individual sum.

### Step 3: Calculate Each Category's Share Proportional to Its Individual Price
Use the core rule above for every ticket category present in the group.

### Step 4: Log Any Optional Add-ons Separately as They Happen
To avoid mistakenly blending them into the base package cost calculation.

## Common Mistakes When Splitting a Group Ticket Package Cost

- **Splitting the package price equally per person without accounting for the adult/child price difference**
- **Charging everyone the full individual price while ignoring the group booking discount**
- **Blending optional add-ons used by only some people into the base package cost**
- **Not verifying each category's official individual price before calculating**, leading to inaccurate numbers

## How Diviso Helps Split a Group Ticket Package Cost

- ✅ Splits the package by the percentages you agree on, based on each category's price (adults, children)
- ✅ Logs optional add-ons as separate expenses tied only to whoever used them
- ✅ A transparent record showing exactly how each person's amount was calculated

## Frequently Asked Questions

### Should the group booking discount be split equally in SAR per person?
No. It should be split at the same proportion as each category's individual price, so every person keeps their original share of the cost while benefiting from the discount at the same rate, rather than everyone getting an equal fixed amount off.

### What if one child enters free because of their age?
No individual price is added for them in the equation, and they aren't charged any share of the package cost, since the calculation only covers categories that have an actual ticket price.

### How do we handle optional add-ons that only some people used?
They're logged as a separate expense charged only to whoever used them, and aren't blended into the calculation that splits the base package price between adults and children.

## Conclusion

Splitting a group package ticket cost between adults and children doesn't require guesswork: calculate each category's share proportional to its individual price out of the actual total paid, and you'll get a fair split that preserves the venue's original price difference between everyone.

**Try Diviso now and split your group's ticket costs fairly between adults and children.**
    `
  },
  {
    slug: "split-apartment-building-maintenance-fees-by-unit-size",
    title: "كيف تُقسَّم رسوم صيانة العمارة بين الشقق؟ حسب المساحة وليس بالتساوي الكامل",
    titleEn: "How to Split Apartment Building Maintenance Fees Fairly by Unit Size",
    description: "في عمارة متعددة الشقق، تقسيم رسوم الصيانة بالتساوي الكامل بين كل شقة غير عادل لأن الشقق تختلف في المساحة. الحل: تقسيم التكاليف الثابتة بالتساوي، والتكاليف المرتبطة بالاستخدام (المصعد، المياه، الصيانة) بنسبة مساحة كل شقة. دليل عملي بمثال حسابي.",
    descriptionEn: "In a multi-unit apartment building, splitting maintenance fees fully equally between every unit isn't fair since units differ in size. The fix: split fixed shared costs equally, and usage-linked costs (elevator, water pump, structural maintenance) proportional to each unit's floor area. A practical guide with a worked example.",
    keywords: ["تقسيم رسوم صيانة العمارة", "تقسيم تكلفة الصيانة بين الشقق", "رسوم الصيانة حسب مساحة الشقة", "كيف تحسب رسوم صيانة المبنى", "تقسيم تكلفة المصعد بين الشقق", "صيانة العمارة بالتساوي أو بالمساحة"],
    keywordsEn: ["how to split apartment building maintenance fees", "maintenance fees by unit size", "splitting elevator maintenance cost between units", "building maintenance fee calculation", "HOA fee split by square footage", "apartment maintenance cost per unit"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-09",
    content: `
## الإجابة المختصرة

في عمارة تضم عدة شقق مختلفة المساحة، **تقسيم رسوم الصيانة الشهرية بالتساوي الكامل على كل شقة غير عادل**، لأن الشقة الأكبر تمثل حصة أكبر من قيمة المبنى واستخدامه الفعلي. القاعدة الأعدل: **تقسيم التكاليف الثابتة (كحارس المبنى وتنظيف المدخل) بالتساوي بين كل الشقق**، بينما تُقسَّم التكاليف المرتبطة بالاستخدام الفعلي (كصيانة المصعد ومضخة المياه وأعمال الصيانة الهيكلية) **بنسبة مساحة كل شقة من إجمالي مساحة المبنى**.

## لماذا لا يصح تقسيم كل التكاليف بالتساوي الكامل؟

- **الشقق الأكبر تمثل حصة أكبر من قيمة المبنى**، فمن المنطقي أن تتحمل حصة أكبر من تكاليف صيانته
- **الشقق الأكبر غالباً فيها عدد سكان أكبر**، فاستخدامها الفعلي للمصعد والمياه والمرافق المشتركة أكبر
- **تحميل الشقة الصغيرة نفس حصة الشقة الكبيرة من تكاليف الصيانة الهيكلية يُعد غير منطقي**، لأن الضرر أو الاستهلاك ليس متساوياً فعلياً

## لماذا لا يصح أيضاً تقسيم كل التكاليف بنسبة المساحة فقط؟

- **بعض الخدمات ثابتة بصرف النظر عن حجم الشقة**: عقد حارس المبنى أو تنظيف المدخل تكلفته واحدة سواء كانت الشقة 100 متر أو 300 متر
- **كل شقة تستفيد من هذه الخدمات الثابتة بنفس القدر تقريباً**: الحارس يحرس كل الشقق بالتساوي، وتنظيف المدخل يخدم كل الساكنين بنفس الدرجة

## القاعدة الأساسية

**التكاليف الثابتة (حارس، تنظيف مشترك) ÷ عدد الشقق = حصة كل شقة من الجزء الثابت**
**التكاليف المرتبطة بالاستخدام (مصعد، مضخة مياه، صيانة هيكلية) × (مساحة الشقة ÷ إجمالي مساحة المبنى) = حصة كل شقة من الجزء المتغير**

## مثال عملي كامل

عمارة فيها 5 شقق بمساحات مختلفة:
- **الشقة 1**: 150 متراً
- **الشقة 2**: 200 متراً
- **الشقة 3**: 250 متراً
- **الشقة 4**: 180 متراً
- **الشقة 5**: 220 متراً

**إجمالي مساحة المبنى** = 150 + 200 + 250 + 180 + 220 = **1,000 متر**

### الجزء الثابت
عقد حارس المبنى وتنظيف المدخل المشترك = **1,500 ريال شهرياً** إجمالاً
**حصة كل شقة من الثابت** = 1,500 ÷ 5 = **300 ريال** (نفس المبلغ لكل الشقق)

### الجزء المتغير (المرتبط بالمساحة)
صيانة المصعد ومضخة المياه وأعمال الصيانة الهيكلية = **3,500 ريال شهرياً** إجمالاً
**السعر لكل متر** = 3,500 ÷ 1,000 = **3.5 ريال/متر**

- الشقة 1: 150 × 3.5 = **525 ريال**
- الشقة 2: 200 × 3.5 = **700 ريال**
- الشقة 3: 250 × 3.5 = **875 ريال**
- الشقة 4: 180 × 3.5 = **630 ريال**
- الشقة 5: 220 × 3.5 = **770 ريال**

### الإجمالي النهائي لكل شقة (ثابت + متغير)
- الشقة 1: 300 + 525 = **825 ريال**
- الشقة 2: 300 + 700 = **1,000 ريال**
- الشقة 3: 300 + 875 = **1,175 ريال**
- الشقة 4: 300 + 630 = **930 ريال**
- الشقة 5: 300 + 770 = **1,070 ريال**

**التحقق**: 825 + 1,000 + 1,175 + 930 + 1,070 = **5,000 ريال**، يطابق إجمالي التكاليف الثابتة والمتغيرة معاً (1,500 + 3,500).

## ماذا عن إصلاحات مفاجئة أو طارئة؟

- **إذا كان العطل يخص مرفقاً مشتركاً يستفيد منه الجميع بالتساوي** (مثل عطل في الإنارة الخارجية): يُقسَّم بالتساوي على كل الشقق
- **إذا كان العطل مرتبطاً باستهلاك متفاوت** (مثل إصلاح المصعد بعد ضغط استخدام زائد): يُقسَّم بنسبة المساحة كبقية التكاليف المتغيرة
- **إذا كان العطل خاصاً بشقة واحدة فقط** (مثل تسريب داخل شقة معينة لا يؤثر على غيرها): تتحمله تلك الشقة وحدها دون مشاركة الباقي

## خطوات عملية لتنظيم رسوم صيانة العمارة

### الخطوة 1: وثّقوا مساحة كل شقة بدقة منذ البداية
استخدموا المساحة المسجلة في عقد الملكية أو الإيجار لتجنب أي خلاف لاحق.

### الخطوة 2: صنّفوا كل تكلفة شهرية كثابتة أو متغيرة قبل التقسيم
لا تدمجوا الفاتورتين في مبلغ واحد يُقسَّم بطريقة واحدة فقط.

### الخطوة 3: شاركوا تفاصيل كل فاتورة مع كل الشقق فور وصولها
الشفافية في عرض الفواتير الأصلية تقلل من التشكيك في طريقة التقسيم.

### الخطوة 4: أعيدوا حساب النسب فقط عند تغيّر مساحة شقة فعلياً (توسعة أو تجزيء)
لا حاجة لإعادة الحساب شهرياً إذا لم تتغير المساحات.

## أخطاء شائعة عند تقسيم رسوم صيانة العمارة

- **تقسيم كل التكاليف بالتساوي الكامل دون مراعاة فروق المساحة**
- **تقسيم كل التكاليف بنسبة المساحة فقط، حتى الخدمات الثابتة التي يستفيد منها الجميع بالتساوي**
- **عدم توثيق مساحة كل شقة بشكل رسمي، مما يفتح الباب لخلافات حول الأرقام**
- **دمج الإصلاحات الطارئة الخاصة بشقة واحدة مع تكاليف الصيانة المشتركة**

## كيف يساعدكم Diviso في تنظيم رسوم صيانة العمارة؟

- ✅ تسجيل التكاليف الثابتة والمتغيرة بشكل منفصل لكل فاتورة شهرية
- ✅ قسمة كل فاتورة بالنسب المتفق عليها حسب مساحة كل شقة
- ✅ سجل شفاف يوضح لكل ساكن كيف وصل إلى المبلغ المطلوب منه بالضبط
- ✅ تتبع سهل للإصلاحات الطارئة الخاصة بشقة واحدة بشكل مستقل عن التكاليف المشتركة

## أسئلة شائعة

### هل يجب تقسيم جميع تكاليف صيانة العمارة بنسبة مساحة كل شقة؟
لا، فقط التكاليف المرتبطة بالاستخدام الفعلي (كالمصعد ومضخة المياه والصيانة الهيكلية) تُقسَّم بنسبة المساحة. التكاليف الثابتة التي يستفيد منها الجميع بالتساوي (كحارس المبنى) تُقسَّم بالتساوي بين كل الشقق.

### كيف نحدد مساحة كل شقة بدقة لتجنب الخلاف؟
يُفضَّل الاعتماد على المساحة المسجلة رسمياً في صك الملكية أو عقد الإيجار، لا على تقدير تقريبي، لضمان قبول كل الساكنين للأرقام دون جدال.

### ماذا لو احتاجت شقة واحدة فقط لإصلاح خاص بها؟
في هذه الحالة تتحمل تلك الشقة تكلفة إصلاحها بمفردها، لأن الإصلاحات الخاصة بشقة واحدة لا تُدمَج مع تكاليف الصيانة المشتركة للمبنى.

## الخلاصة

رسوم صيانة العمارة لا يجب أن تكون مصدر خلاف دائم بين الساكنين: اقسموا التكاليف الثابتة بالتساوي، والتكاليف المرتبطة بالاستخدام بنسبة مساحة كل شقة، وستحصلون على تقسيم يقبله الجميع لأنه يعكس الواقع الفعلي.

**جرب Diviso الآن وقسّم رسوم صيانة عمارتك بعدل بين كل الشقق.**
    `,
    contentEn: `
## Quick Answer

In a building with multiple apartment units of different sizes, **splitting the monthly maintenance fee fully equally between every unit isn't fair**, since a bigger unit represents a bigger share of the building's value and actual usage. The fairer rule: **split fixed shared costs (like the building guard's contract and lobby cleaning) equally among all units**, while usage-linked costs (like elevator maintenance, the water pump, and structural repairs) are **split proportional to each unit's floor area as a share of the building's total area**.

## Why Isn't Splitting Everything Fully Equally Fair?

- **Bigger units represent a bigger share of the building's overall value**, so it makes sense for them to carry a bigger share of its maintenance cost
- **Bigger units usually house more residents**, meaning their actual usage of the elevator, water, and shared facilities is higher
- **Charging a small unit the same share as a large unit for structural maintenance doesn't make sense**, since the actual wear or benefit isn't equal

## Why Isn't Splitting Everything by Area Alone Fair Either?

- **Some services cost the same regardless of unit size**: the building guard's contract or lobby cleaning costs the same whether a unit is 100 or 300 square meters
- **Every unit benefits from these fixed services roughly equally**: the guard protects every unit the same way, and lobby cleaning serves every resident to the same degree

## The Core Rule

**Fixed costs (guard, shared cleaning) ÷ number of units = each unit's share of the fixed portion**
**Usage-linked costs (elevator, water pump, structural maintenance) × (unit's area ÷ building's total area) = each unit's share of the variable portion**

## A Complete Worked Example

A building has 5 units of different sizes:
- **Unit 1**: 150 square meters
- **Unit 2**: 200 square meters
- **Unit 3**: 250 square meters
- **Unit 4**: 180 square meters
- **Unit 5**: 220 square meters

**Total building area** = 150 + 200 + 250 + 180 + 220 = **1,000 square meters**

### The Fixed Portion
The building guard's contract plus shared lobby cleaning = **1,500 SAR per month** total
**Each unit's share of the fixed cost** = 1,500 ÷ 5 = **300 SAR** (the same amount for every unit)

### The Variable Portion (Linked to Area)
Elevator maintenance, water pump, and structural repairs = **3,500 SAR per month** total
**Rate per square meter** = 3,500 ÷ 1,000 = **3.5 SAR/sqm**

- Unit 1: 150 × 3.5 = **525 SAR**
- Unit 2: 200 × 3.5 = **700 SAR**
- Unit 3: 250 × 3.5 = **875 SAR**
- Unit 4: 180 × 3.5 = **630 SAR**
- Unit 5: 220 × 3.5 = **770 SAR**

### Each Unit's Final Total (Fixed + Variable)
- Unit 1: 300 + 525 = **825 SAR**
- Unit 2: 300 + 700 = **1,000 SAR**
- Unit 3: 300 + 875 = **1,175 SAR**
- Unit 4: 300 + 630 = **930 SAR**
- Unit 5: 300 + 770 = **1,070 SAR**

**Check**: 825 + 1,000 + 1,175 + 930 + 1,070 = **5,000 SAR**, which matches the fixed and variable totals combined (1,500 + 3,500).

## What About Sudden or Emergency Repairs?

- **If the breakdown affects a shared facility everyone benefits from equally** (like an outdoor lighting fault): split it equally among all units
- **If the breakdown is linked to uneven usage** (like an elevator repair after heavy overuse): split it by area proportion, like the rest of the variable costs
- **If the breakdown is specific to a single unit** (like a leak inside one particular unit that doesn't affect the others): that unit alone bears the cost, with no sharing across the rest

## A Practical System for Organizing Building Maintenance Fees

### Step 1: Document Each Unit's Exact Area From the Start
Use the area recorded on the ownership deed or lease contract to avoid any later dispute.

### Step 2: Classify Each Monthly Cost as Fixed or Variable Before Splitting
Don't lump both bills into one amount split just one way.

### Step 3: Share Every Bill's Details With All Units as Soon as It Arrives
Transparency in showing the original bills reduces doubt about how the split was calculated.

### Step 4: Only Recalculate the Ratios When a Unit's Area Actually Changes
There's no need to recalculate monthly if the areas haven't changed.

## Common Mistakes When Splitting Apartment Building Maintenance Fees

- **Splitting all costs fully equally without accounting for area differences**
- **Splitting all costs by area alone, even fixed services everyone benefits from equally**
- **Not officially documenting each unit's area, which opens the door to disputes over the numbers**
- **Lumping a single unit's emergency repair in with the building's shared maintenance costs**

## How Diviso Helps Organize Apartment Building Maintenance Fees

- ✅ Logs fixed and variable costs separately for each monthly bill
- ✅ Splits each bill by the agreed percentages, based on each unit's area
- ✅ A transparent record showing every resident exactly how their amount was calculated
- ✅ Easy tracking of a single unit's emergency repairs, kept separate from shared costs

## Frequently Asked Questions

### Should all apartment building maintenance costs be split by each unit's area?
No. Only costs linked to actual usage (like the elevator, water pump, and structural maintenance) are split by area. Fixed costs everyone benefits from equally (like the building guard) are split equally among all units.

### How do we determine each unit's exact area to avoid disputes?
It's best to rely on the area officially recorded on the ownership deed or lease contract, not a rough estimate, so every resident accepts the numbers without argument.

### What if only one unit needs a repair specific to it?
In that case, that unit alone bears the cost of its own repair, since a repair specific to one unit isn't lumped in with the building's shared maintenance costs.

## Conclusion

Apartment building maintenance fees don't have to be a constant source of friction between residents: split fixed costs equally, and usage-linked costs by each unit's area, and you'll get a split everyone accepts because it reflects actual reality.

**Try Diviso now and split your building's maintenance fees fairly across every unit.**
    `
  },
  {
    slug: "split-family-mobile-plan-bill-data-overage",
    title: "من يدفع تجاوز استهلاك البيانات في خط الجوال العائلي المشترك؟",
    titleEn: "How to Split a Family Mobile Plan Bill When One Line Uses More Data",
    description: "عند مشاركة خطة جوال عائلية بعدة خطوط، تقسيم الفاتورة بالتساوي على كل الخطوط غير عادل إذا تجاوز أحد الخطوط باقة البيانات. الحل: تقسيم تكلفة الباقة الأساسية بالتساوي، وتحميل تكلفة التجاوز فقط على الخط المسبب لها. دليل عملي بمثال حسابي.",
    descriptionEn: "When a family shares one mobile plan with several lines, splitting the bill equally isn't fair if one line blows through its data allowance. The fix: split the base plan cost equally, but bill any overage charges only to the line that caused them. A practical guide with a worked example.",
    keywords: ["تقسيم فاتورة خط الجوال العائلي", "من يدفع تجاوز البيانات في الخط المشترك", "تقسيم تكلفة باقة الجوال بين العائلة", "خطة جوال عائلية متعددة الخطوط", "فاتورة الجوال المشترك بين الإخوة", "تجاوز استهلاك البيانات في الباقة العائلية"],
    keywordsEn: ["how to split a family mobile plan bill", "who pays for data overage on a shared plan", "splitting a multi-line phone plan cost", "family mobile plan multiple lines", "shared phone bill between siblings", "data overage charges on a family plan"],
    category: "tips",
    readTime: 7,
    publishDate: "2026-10-08",
    content: `
## الإجابة المختصرة

عند مشاركة خطة جوال عائلية واحدة بعدة خطوط، **تقسيم الفاتورة بالتساوي على كل الخطوط غير عادل إذا تجاوز خط واحد باقة البيانات المسموحة أو استخدم تجواراً مدفوعاً**، لأن بقية الخطوط لا ينبغي أن تتحمل تكلفة استهلاك لم تتسبب فيه. القاعدة الأعدل: **تُقسَّم تكلفة الباقة الأساسية الثابتة بالتساوي بين كل الخطوط، بينما تُحمَّل أي تكلفة تجاوز (بيانات إضافية، تجوال) على الخط المسبب لها فقط**.

## لماذا لا يصح تقسيم كامل الفاتورة بالتساوي دائماً؟

- **الباقة الأساسية خدمة ثابتة يستفيد منها كل خط بالتساوي**: مكالمات ورسائل وحد بيانات أساسي محدد لكل خط
- **تجاوز الباقة سببه استخدام فردي، لا جماعي**: خط واحد يشاهد فيديوهات كثيرة أو يستخدم تجواراً بالخارج، فتكلفة ذلك لا علاقة لها ببقية الخطوط
- **تحميل بقية العائلة تكلفة تجاوز لم تتسبب فيه يخلق شعوراً بالظلم** ويثير نقاشات متكررة كل شهر

## القاعدة الأساسية

**تكلفة الباقة الأساسية ÷ عدد الخطوط = حصة كل خط من الجزء الثابت**
**أي تكلفة تجاوز (بيانات، تجوال، مكالمات دولية) تُضاف بالكامل على فاتورة الخط الذي تسبب بها فقط**

## مثال عملي كامل

عائلة من 5 أفراد تشترك في خطة جوال عائلية واحدة بتكلفة أساسية شهرية 500 ريال (100 ريال لكل خط إذا لم يحدث أي تجاوز).

في شهر معيّن:
- **الخط الثالث** تجاوز باقة البيانات المسموحة، فاشترى باقة بيانات إضافية بتكلفة **60 ريال**
- **الخط الخامس** كان في سفر واستخدم تجوالاً دولياً بتكلفة **25 ريال**
- باقي الخطوط (1، 2، 4) لم تتجاوز الباقة الأساسية

**إجمالي الفاتورة** = 500 (الباقة الأساسية) + 60 (بيانات إضافية) + 25 (تجوال) = **585 ريال**

### حساب حصة كل خط
- **الحصة الأساسية لكل خط** = 500 ÷ 5 = **100 ريال**
- **الخط 1**: 100 ريال (بدون تجاوز)
- **الخط 2**: 100 ريال (بدون تجاوز)
- **الخط 3**: 100 + 60 = **160 ريال** (الحصة الأساسية + تكلفة تجاوزه الخاص)
- **الخط 4**: 100 ريال (بدون تجاوز)
- **الخط 5**: 100 + 25 = **125 ريال** (الحصة الأساسية + تجوال خاص به)

**التحقق**: 100 + 100 + 160 + 100 + 125 = **585 ريال**، يطابق إجمالي الفاتورة تماماً.

## ماذا لو تجاوز أكثر من خط في نفس الشهر؟

نفس المبدأ يتكرر لكل خط على حدة: تُحسب الحصة الأساسية المتساوية أولاً، ثم تُضاف تكلفة أي تجاوز فردي على الخط الذي تسبب به تحديداً، دون أن يؤثر ذلك على حصة الخطوط الأخرى.

## ماذا لو كانت الخطوط بأحجام باقات مختلفة أصلاً؟

بعض الخطط العائلية تسمح لكل خط باختيار حجم بيانات مختلف (مثلاً خط الوالد بباقة أكبر من باقة الابن). في هذه الحالة:
- **حصة كل خط من التكلفة الأساسية تُحسب بنسبة سعر باقته الفردية**، لا بالتساوي التام
- **التجاوز لا يزال يُحمَّل بالكامل على الخط المسبب فقط**، بنفس المبدأ

## خطوات عملية لتنظيم فاتورة الجوال العائلي

### الخطوة 1: راجعوا تفاصيل الفاتورة شهرياً قبل التقسيم
معظم شركات الاتصالات توفر تفصيلاً لكل خط يوضح أي تجاوز أو خدمة إضافية بالضبط.

### الخطوة 2: افصلوا الباقة الأساسية عن أي رسوم تجاوز في سجلكم
لا تدمجوا الرقمين في مبلغ واحد يُقسَّم بالتساوي، بل سجّلوا كل بند على حدة.

### الخطوة 3: أعلنوا من تسبب بأي تجاوز بشفافية فور وصول الفاتورة
بدل ترك الأمر دون توضيح حتى يتكرر الخلاف كل شهر.

### الخطوة 4: اتفقوا على حد أعلى للتجاوز المقبول دون نقاش
مثلاً: تجاوز أقل من 20 ريال يُعتبر ضمن الحصة الأساسية دون حساب منفصل، لتوفير وقت الجميع.

## أخطاء شائعة عند تقسيم فاتورة الجوال العائلي

- **تقسيم إجمالي الفاتورة بالتساوي دون فصل التجاوز عن الباقة الأساسية**
- **عدم مراجعة تفاصيل الفاتورة شهرياً**، فيصعب معرفة من تسبب بأي تجاوز بعد مرور وقت
- **تأجيل مناقشة التجاوز حتى يتراكم على عدة أشهر**، مما يجعل التسوية أكثر تعقيداً
- **معاملة التجاوز كخطأ شخصي يستدعي اللوم بدل تسوية رقمية بسيطة**

## كيف يساعدكم Diviso في تنظيم فاتورة الجوال العائلي؟

- ✅ تسجيل الباقة الأساسية كمصروف يُقسَّم بالتساوي أو بالنسب المتفق عليها
- ✅ تسجيل كل تكلفة تجاوز كمصروف مستقل مرتبط بالخط المسبب فقط
- ✅ أرصدة واضحة توضح حصة كل خط
- ✅ تسوية سريعة دون الحاجة لنقاش يتكرر كل شهر

## أسئلة شائعة

### هل يجب تقسيم فاتورة الجوال العائلية بالتساوي دائماً؟
لا، الباقة الأساسية الثابتة تُقسَّم بالتساوي لأن كل خط يستفيد منها بنفس القدر، لكن أي تكلفة تجاوز (بيانات إضافية أو تجوال) يجب أن تُحمَّل فقط على الخط الذي تسبب بها.

### ماذا لو لم يتجاوز أي خط الباقة في شهر معين؟
في هذه الحالة تكون الفاتورة مطابقة للباقة الأساسية فقط، فيُقسَّم المبلغ بالتساوي (أو بنسبة أسعار الباقات الفردية إن كانت مختلفة) بين كل الخطوط دون أي تعديل إضافي.

### كيف نعرف أي خط تسبب بالتجاوز بالضبط؟
تفاصيل فاتورة شركة الاتصالات تعرض استهلاك كل خط بشكل منفصل، وفيها يظهر أي خط تجاوز باقته الأساسية ومقدار التكلفة الإضافية المرتبطة به.

## الخلاصة

تقسيم فاتورة الجوال العائلي لا يحتاج لنقاش شهري متكرر: قسّموا الباقة الأساسية بالتساوي، وحمّلوا أي تجاوز على الخط المسبب فقط، وستنتهي المشكلة من جذورها.

**جرب Diviso الآن وسجّل فاتورة الجوال العائلي بعدل بين كل الخطوط.**
    `,
    contentEn: `
## Quick Answer

When a family shares one mobile plan across several lines, **splitting the whole bill equally is unfair if one line goes over its data allowance or racks up paid overage charges**, since the other lines shouldn't have to cover usage they didn't cause. The fairer rule: **split the fixed base plan cost equally across all lines, while charging any overage cost (extra data, roaming) entirely to the line that caused it**.

## Why Isn't Splitting the Whole Bill Equally Always Fair?

- **The base plan is a fixed service every line benefits from equally**: calls, texts, and a set base data allowance per line
- **Going over the allowance is caused by individual usage, not shared usage**: one line streaming a lot of video or roaming abroad has nothing to do with the other lines
- **Making the rest of the family cover overage they didn't cause breeds resentment** and triggers the same argument every month

## The Core Rule

**Base plan cost ÷ number of lines = each line's share of the fixed portion**
**Any overage cost (data, roaming, international calls) is added in full to the bill of the one line that caused it**

## A Complete Worked Example

A family of 5 shares one mobile plan with a fixed base cost of 500 SAR per month (100 SAR per line if no one goes over).

In a given month:
- **Line 3** exceeded its data allowance and bought an extra data add-on costing **60 SAR**
- **Line 5** was traveling and used international roaming costing **25 SAR**
- The remaining lines (1, 2, 4) stayed within the base allowance

**Total bill** = 500 (base plan) + 60 (extra data) + 25 (roaming) = **585 SAR**

### Calculating Each Line's Share
- **Base share per line** = 500 ÷ 5 = **100 SAR**
- **Line 1**: 100 SAR (no overage)
- **Line 2**: 100 SAR (no overage)
- **Line 3**: 100 + 60 = **160 SAR** (base share + its own overage cost)
- **Line 4**: 100 SAR (no overage)
- **Line 5**: 100 + 25 = **125 SAR** (base share + its own roaming cost)

**Check**: 100 + 100 + 160 + 100 + 125 = **585 SAR**, which matches the total bill exactly.

## What If More Than One Line Goes Over in the Same Month?

The same principle repeats for each line separately: calculate the equal base share first, then add any individual overage cost only to the line that caused it, with no effect on the other lines' shares.

## What If the Lines Already Have Different Plan Sizes?

Some family plans let each line pick a different data size (for example, a parent's line on a bigger plan than a child's line). In that case:
- **Each line's share of the base cost is calculated proportional to its individual plan's price**, not split dead-even
- **Overage is still charged entirely to the line that caused it**, following the same principle

## A Practical System for Organizing the Family Mobile Bill

### Step 1: Review the Bill's Breakdown Monthly Before Splitting
Most carriers provide a per-line breakdown showing exactly which line had any overage or extra service.

### Step 2: Keep the Base Plan Separate From Any Overage Charges in Your Record
Don't lump both numbers into one amount split equally — log each item separately.

### Step 3: Disclose Who Caused Any Overage Transparently as Soon as the Bill Arrives
Instead of leaving it unexplained until the same dispute repeats every month.

### Step 4: Agree on a Small Overage Threshold That Doesn't Need Discussion
For example: overage under 20 SAR is treated as part of the base share with no separate calculation, to save everyone's time.

## Common Mistakes When Splitting a Family Mobile Bill

- **Splitting the total bill equally without separating overage from the base plan**
- **Not reviewing the bill's breakdown monthly**, making it hard to tell who caused an overage after time has passed
- **Delaying the overage discussion until it piles up across several months**, making the settlement more complicated
- **Treating overage as a personal fault requiring blame instead of a simple numeric settlement**

## How Diviso Helps Organize the Family Mobile Bill

- ✅ Logs the base plan as an expense split equally or by agreed percentages
- ✅ Logs each overage cost as a separate expense tied only to the line that caused it
- ✅ Clear balances showing each line's share
- ✅ A quick settlement without needing the same argument every month

## Frequently Asked Questions

### Should a family mobile plan bill always be split equally?
No. The fixed base plan is split equally since every line benefits from it the same way, but any overage cost (extra data or roaming) should be charged only to the line that caused it.

### What if no line goes over the allowance in a given month?
Then the bill matches the base plan exactly, and the amount is split equally (or proportionally to each line's individual plan price, if they differ) among all lines with no further adjustment.

### How do we know exactly which line caused the overage?
The carrier's bill breakdown shows each line's usage separately, revealing which line exceeded its base allowance and exactly how much extra cost is tied to it.

## Conclusion

Splitting a family mobile bill doesn't need a repeat argument every month: split the base plan equally, charge any overage only to the line that caused it, and the problem disappears at the root.

**Try Diviso now and log your family's mobile plan bill fairly across every line.**
    `
  },
  {
    slug: "split-annual-diwaniya-majlis-rental-new-member",
    title: "كيف تقسمون تكلفة إيجار الديوانية أو المجلس السنوي عند انضمام عضو جديد في منتصف السنة؟",
    titleEn: "How to Split an Annual Diwaniya or Majlis Rental When a New Member Joins Mid-Year",
    description: "عند استئجار ديوانية أو مجلس سنوي بين مجموعة أصدقاء، انضمام عضو جديد في منتصف السنة يطرح سؤالاً: كم يدفع؟ الحل: إعادة حساب الحصة الشهرية لكل الأعضاء بدءاً من شهر انضمامه، دون دفعات تراجعية. دليل عملي بمثال حسابي كامل.",
    descriptionEn: "When a group of friends rents an annual diwaniya or majlis, a new member joining mid-year raises one question: how much should they pay? The fix: recalculate everyone's monthly share forward from the month they join, with no retroactive back-payments. A practical guide with a full worked example.",
    keywords: ["تقسيم تكلفة الديوانية السنوية", "اشتراك عضو جديد في المجلس", "كم يدفع العضو الجديد في الديوانية", "تقسيم إيجار المجلس بين الأصدقاء", "حصة الأعضاء في الديوانية الشهرية", "انضمام عضو جديد لمجلس مستأجر"],
    keywordsEn: ["how to split diwaniya rental costs", "new member joining majlis mid-year", "how much should a new diwaniya member pay", "splitting majlis rent between friends", "monthly diwaniya membership share", "adding a new member to a rented majlis"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-07",
    content: `
## الإجابة المختصرة

عند استئجار ديوانية أو مجلس سنوي بين مجموعة أصدقاء، لا يُفترض أن يدفع العضو الجديد الذي ينضم في منتصف السنة نفس حصة الأعضاء المؤسسين منذ البداية، ولا أن يُطالَب بدفعات تراجعية عن الشهور التي سبقت انضمامه. القاعدة الأعدل: **إعادة حساب الحصة الشهرية لكل الأعضاء (القدامى والجديد) بدءاً من شهر انضمامه فقط**، بقسمة الإيجار الشهري على العدد الجديد للأعضاء، فيدفع الجديد حصته عن الشهور المتبقية من السنة، ويستفيد الأعضاء القدامى من تخفيض حصتهم الشهرية من نفس الشهر.

## لماذا لا يصح تحميل العضو الجديد كامل حصة الشهور الفائتة؟

- لم يستفد من الديوانية خلال الشهور التي سبقت انضمامه، فلا معنى لمطالبته بدفع عنها
- تحميله دفعة تراجعية كبيرة قد يُنفّره من الانضمام من الأساس
- العدل الحقيقي هو أن يدفع كل عضو عن فترة استفادته الفعلية فقط، لا أكثر ولا أقل

## لماذا لا يصح أيضاً استمرار القدامى بدفع نفس حصتهم القديمة؟

- دخول عضو جديد يعني تقاسم الإيجار الثابت على عدد أكبر، فحصة كل عضو يجب أن تنخفض
- لو استمر القدامى بدفع الحصة القديمة، يكون الفرق "مكسباً" غير مبرر يذهب لصندوق الديوانية دون تفسير واضح
- الشفافية تتطلب أن يرى كل عضو أثر انضمام عضو جديد على حصته الشهرية فوراً

## القاعدة الأساسية

**الحصة الشهرية الجديدة لكل عضو = الإيجار الشهري ÷ العدد الجديد للأعضاء**، تُطبَّق بدءاً من أول شهر يشارك فيه العضو الجديد، ولا تُطبَّق على أي شهر سابق.

## مثال عملي كامل

6 أصدقاء يستأجرون ديوانية بإيجار سنوي 24,000 ريال، أي 2,000 ريال شهرياً.

**الحصة الشهرية الأصلية لكل عضو** = 2,000 ÷ 6 = **333.33 ريال**

في بداية الشهر السابع من السنة (بقي 6 أشهر على نهاية عقد الإيجار)، ينضم عضو سابع جديد.

**الحصة الشهرية الجديدة لكل عضو (من الشهر 7 فصاعداً)** = 2,000 ÷ 7 = **285.71 ريال**

- **العضو الجديد**: يدفع 285.71 ريال شهرياً عن الأشهر 7 إلى 12 فقط = 285.71 × 6 = **1,714.29 ريال** إجمالي استحقاقه عن باقي السنة
- **كل عضو من الستة القدامى**: ينخفض دفعه الشهري من 333.33 إلى 285.71 ريال بدءاً من الشهر 7، أي يوفّر 47.62 ريال شهرياً

**لا توجد أي مطالبة للعضو الجديد عن الأشهر 1 إلى 6**، لأنه لم يكن عضواً فيها ولم يستفد منها.

### ماذا عن المصاريف المشتركة الأخرى (مثل الصيانة أو الأثاث)؟

المصاريف غير الإيجار (مثل إصلاح مكيف أو شراء أثاث جديد) تُقسَّم بالتساوي على **عدد الأعضاء وقت حدوث المصروف فقط**، لا على عدد أشهر عضوية كل واحد.

**مثال**: في الشهر التاسع (بعد انضمام العضو السابع)، يحتاج المكيف صيانة بتكلفة 1,800 ريال.
الحصة = 1,800 ÷ 7 (عدد الأعضاء الحاليين وقت الصرف) = **257.14 ريال** لكل عضو، بما فيهم العضو الذي انضم قبل شهرين فقط.

## ماذا لو انسحب عضو من الديوانية قبل انتهاء السنة؟

- يُعاد حساب الحصة الشهرية بقسمة الإيجار على العدد الجديد (الأقل) للأعضاء، بدءاً من شهر انسحابه
- العضو المنسحب لا يُطالَب بدفع أي شيء عن الشهور التي تلت انسحابه
- لا يحق للعضو المنسحب استرداد أي جزء من دفعاته السابقة، لأنه استفاد فعلياً من تلك الشهور

## خطوات عملية لإدارة اشتراكات الديوانية

### الخطوة 1: وثّقوا الإيجار الشهري وعدد الأعضاء الحالي بوضوح منذ البداية
لتسهيل إعادة الحساب في أي وقت.

### الخطوة 2: عند انضمام أو انسحاب عضو، أعلنوا الحصة الجديدة فوراً لكل الأعضاء
وليس فقط للعضو الجديد، لأن التغيير يؤثر على الجميع.

### الخطوة 3: سجّلوا تاريخ الانضمام أو الانسحاب بدقة
لأن الشهر الذي يحدث فيه التغيير هو نقطة التحوّل في الحساب.

### الخطوة 4: فصل سجل الإيجار الشهري عن سجل المصاريف المشتركة الأخرى
كل منهما له طريقة تقسيم مختلفة كما وضحنا أعلاه.

## أخطاء شائعة عند تقسيم تكلفة الديوانية

- **مطالبة العضو الجديد بدفعات تراجعية عن شهور لم يكن عضواً فيها**
- **استمرار القدامى بدفع حصتهم القديمة دون تعديل بعد انضمام عضو جديد**
- **تقسيم مصاريف الصيانة على عدد أشهر العضوية بدل عدد الأعضاء الحاليين وقت الصرف**
- **عدم توثيق تاريخ دقيق لانضمام أو انسحاب الأعضاء، مما يصعّب الحساب لاحقاً**

## كيف يساعدكم Diviso في إدارة اشتراكات الديوانية؟

- ✅ إنشاء مجموعة للديوانية ودعوة الأعضاء برابط واحد
- ✅ صفحة لكل عضو توضح رصيده: كم له وكم عليه

## أسئلة شائعة

### كم يدفع العضو الجديد الذي ينضم للديوانية في منتصف السنة؟
يدفع فقط حصته الشهرية الجديدة (الإيجار الشهري مقسوماً على العدد الجديد للأعضاء) عن الأشهر المتبقية من السنة، دون أي مطالبة بدفعات عن الشهور التي سبقت انضمامه.

### هل يستمر الأعضاء القدامى بدفع نفس حصتهم بعد انضمام عضو جديد؟
لا، يجب إعادة حساب الحصة الشهرية لجميع الأعضاء بقسمة الإيجار على العدد الجديد الأكبر للأعضاء، فتنخفض حصة كل عضو قديم تلقائياً.

### كيف تُقسَّم مصاريف الصيانة أو الأثاث المشتركة؟
تُقسَّم بالتساوي على عدد الأعضاء الحاليين في وقت حدوث المصروف فقط، بصرف النظر عن مدة عضوية كل واحد فيهم.

## الخلاصة

انضمام عضو جديد لديوانية أو مجلس مستأجر سنوياً لا يحتاج لتعقيد: أعيدوا حساب الحصة الشهرية للجميع بدءاً من شهر الانضمام فقط، ولا تُحمّلوا العضو الجديد أي شهور لم يستفد منها.

**جرب Diviso الآن وقسّم اشتراكات الديوانية بعدل بين كل الأعضاء القدامى والجدد.**
    `,
    contentEn: `
## Quick Answer

When a group of friends rents an annual diwaniya (a majlis — a regularly used gathering space, common across the Gulf, rented long-term by a fixed group of members) and a new member joins mid-year, they shouldn't pay the same share as a founding member who's been there since day one, nor be billed retroactively for months before they joined. The fairer rule: **recalculate every member's monthly share (old and new) starting only from the month the new member joins**, by dividing the monthly rent by the new, larger member count. The new member pays their share for the remaining months of the year, and existing members immediately benefit from a lower monthly share from that same month.

## Why Shouldn't the New Member Be Billed for Past Months?

- They didn't use the diwaniya during the months before they joined, so there's no basis for charging them
- A large retroactive bill could discourage them from joining at all
- True fairness means each member pays only for the period they actually benefited from, no more and no less

## Why Shouldn't Existing Members Keep Paying Their Old Share?

- Adding a new member means splitting the same fixed rent across more people, so each member's share should drop
- If existing members kept paying the old amount, the difference becomes an unexplained "surplus" sitting in the diwaniya fund with no clear purpose
- Transparency requires that every member see the effect of a new member joining on their own monthly share immediately

## The Core Rule

**New monthly share per member = Monthly rent ÷ new number of members**, applied starting from the first month the new member participates, and never applied retroactively to any earlier month.

## A Complete Worked Example

6 friends rent a diwaniya for an annual rent of 24,000 SAR, or 2,000 SAR per month.

**Original monthly share per member** = 2,000 ÷ 6 = **333.33 SAR**

At the start of month 7 of the year (6 months left on the lease), a 7th member joins.

**New monthly share per member (from month 7 onward)** = 2,000 ÷ 7 = **285.71 SAR**

- **The new member**: pays 285.71 SAR per month for months 7 through 12 only = 285.71 × 6 = **1,714.29 SAR** total for the rest of the year
- **Each of the 6 original members**: their monthly payment drops from 333.33 to 285.71 SAR starting month 7, saving 47.62 SAR per month

**There is no charge to the new member for months 1 through 6**, since they weren't a member then and got no benefit from them.

### What About Other Shared Expenses (Like Maintenance or Furniture)?

Non-rent expenses (like an AC repair or buying new furniture) are split equally among the **number of members at the moment the expense happens**, not based on how many months each one has been a member.

**Example**: In month 9 (after the 7th member joined), the AC needs a repair costing 1,800 SAR.
Share = 1,800 ÷ 7 (the current number of members at the time of the expense) = **257.14 SAR** per member, including the member who joined only two months earlier.

## What If a Member Leaves Before the Year Ends?

- The monthly share is recalculated by dividing the rent by the new, smaller number of members, starting from the month they leave
- The departing member isn't charged anything for months after they leave
- A departing member isn't entitled to a refund of any past payments, since they actually benefited from those months

## A Practical System for Managing Diwaniya Memberships

### Step 1: Document the Monthly Rent and Current Member Count Clearly From the Start
This makes recalculating at any point much easier.

### Step 2: Announce the New Share Immediately to Everyone When a Member Joins or Leaves
Not just to the new member — the change affects everyone's payment.

### Step 3: Record the Exact Join or Leave Date
The month in which the change happens is the turning point for the calculation.

### Step 4: Keep the Monthly Rent Ledger Separate From Other Shared Expenses
Each one is split using a different method, as explained above.

## Common Mistakes When Splitting Diwaniya Costs

- **Billing a new member retroactively for months they weren't a member**
- **Letting existing members keep paying their old share without adjusting it after a new member joins**
- **Splitting maintenance expenses based on each member's tenure instead of the current member count at the time of the expense**
- **Not recording an exact join or leave date, which makes the calculation harder later**

## How Diviso Helps Manage Diwaniya Memberships

- ✅ Creates a group for the diwaniya and invites members with one link
- ✅ A page per member showing their balance: what they're owed and what they owe

## Frequently Asked Questions

### How much should a new member pay when joining a diwaniya mid-year?
They pay only their new monthly share (the monthly rent divided by the new number of members) for the months remaining in the year, with no charge for any months before they joined.

### Do existing members keep paying the same share after a new member joins?
No. Every member's monthly share must be recalculated by dividing the rent by the new, larger member count, which automatically lowers each existing member's share.

### How are shared maintenance or furniture expenses split?
They're split equally among the number of members at the moment the expense happens, regardless of how long each member has belonged to the group.

## Conclusion

A new member joining an annually-rented diwaniya or majlis doesn't have to be complicated: recalculate everyone's monthly share starting only from the month they join, and never bill a new member for months they didn't benefit from.

**Try Diviso now and split diwaniya membership costs fairly between all your founding and new members.**
    `
  },
  {
    slug: "ramadan-iftar-hosting-rotation-cost-equalization",
    title: "كيف تسوّون التكلفة بعدل عند تناوب العائلات على استضافة إفطار رمضان؟",
    titleEn: "How to Fairly Settle Costs When Families Take Turns Hosting Ramadan Iftar",
    description: "عندما تتناوب عدة عائلات على استضافة إفطار رمضان طوال الشهر، التناوب بالتساوي لا يكفي لأن كل مستضيف يصرف مبلغاً مختلفاً. الحل: تسوية نهائية تعيد كل عائلة لحصتها العادلة من إجمالي المصروف. دليل عملي مع مثال حساب.",
    descriptionEn: "When several families take turns hosting Ramadan iftar all month, an equal rotation of turns isn't enough, since each host spends a different amount. The fix: a final settlement that brings every family back to its fair share of the total spend. A practical guide with a worked example.",
    keywords: ["تقسيم تكلفة استضافة إفطار رمضان", "تناوب العائلات على الإفطار في رمضان", "كيف نسوي مصاريف الإفطار الجماعي", "من يدفع أكثر في تناوب استضافة الإفطار", "تسوية تكلفة الإفطار بين الأقارب", "تنظيم جدول استضافة رمضان بين العائلات"],
    keywordsEn: ["how to split ramadan iftar hosting costs", "families taking turns hosting iftar", "fairly settling a rotating group meal cost", "who pays more in an iftar hosting rotation", "equalizing cost between rotating hosts", "organizing a ramadan hosting schedule with relatives"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-06",
    content: `
## الإجابة المختصرة

عندما تتناوب عدة عائلات على استضافة إفطار رمضان لبقية الأقارب طوال الشهر، **التناوب المتساوي في عدد الليالي لا يضمن عدالة التكلفة**، لأن كل مستضيف يصرف مبلغاً مختلفاً حسب نوع الأطباق وعدد الضيوف. الحل الأعدل هو **تسوية نهائية في ختام الشهر**: يُجمع إجمالي ما صرفه كل مستضيف، ثم يُعاد توزيعه بالتساوي بين كل العائلات المشاركة، بغض النظر عن عدد الليالي التي استضافتها كل واحدة أو مقدار ما صرفته.

## ليش لا يكفي التناوب المتساوي في عدد الليالي؟

- **كل مستضيف يصرف بمقدار مختلف**: عائلة تقدّم أطباقاً بسيطة، وأخرى تقدّم مأدبة أكبر وأغلى
- **عدد الليالي قد لا يتساوى تماماً بين العائلات**: شهر رمضان 29 أو 30 يوماً، قد لا يُقسَّم بالتساوي التام على عدد العائلات
- **كل العائلات تستفيد من كل ليلة بالتساوي**: جميعهم يحضرون كل الإفطارات، فالاستفادة الفعلية لا ترتبط بمن استضاف أكثر

## القاعدة الأساسية: الحصة العادلة = إجمالي المصروف ÷ عدد العائلات

بما أن كل العائلات تستفيد من كل ليالي الشهر بالتساوي (الجميع يحضر كل إفطار)، فالعدل الحقيقي ليس في توزيع عدد الليالي، بل في ضمان أن **إجمالي ما يدفعه كل عائلة بنهاية الشهر متساوٍ**، بصرف النظر عن عدد مرات استضافتها أو حجم إنفاقها في كل مرة.

## مثال عملي كامل

4 عائلات تتناوب على استضافة الإفطار طوال شهر رمضان (30 ليلة):

- **العائلة أ**: استضافت 8 ليالٍ، وصرفت إجمالاً 2,800 ريال
- **العائلة ب**: استضافت 7 ليالٍ، وصرفت إجمالاً 2,100 ريال
- **العائلة ج**: استضافت 8 ليالٍ، وصرفت إجمالاً 3,200 ريال
- **العائلة د**: استضافت 7 ليالٍ، وصرفت إجمالاً 1,900 ريال

**إجمالي ما صُرف خلال الشهر** = 2,800 + 2,100 + 3,200 + 1,900 = **10,000 ريال**

**الحصة العادلة لكل عائلة** = 10,000 ÷ 4 = **2,500 ريال**

### حساب التسوية النهائية
**صافي كل عائلة = ما صرفته فعلياً − حصتها العادلة**

- العائلة أ: 2,800 − 2,500 = **+300** (تستحق 300 ريال من المجموعة لأنها صرفت أكثر من حصتها)
- العائلة ب: 2,100 − 2,500 = **−400** (عليها 400 ريال للمجموعة لأنها صرفت أقل من حصتها)
- العائلة ج: 3,200 − 2,500 = **+700** (تستحق 700 ريال)
- العائلة د: 1,900 − 2,500 = **−600** (عليها 600 ريال)

**التحقق**: المستحقات (300 + 700 = 1,000) تساوي المديونيات (400 + 600 = 1,000)، فالتسوية متوازنة تماماً.

### كيف تتم التسوية الفعلية؟
تدفع العائلتان ب ود مبلغي 400 و600 ريال إلى صندوق مشترك، ثم يُوزَّع هذا المبلغ (1,000 ريال) على العائلتين أ وج بنسبة 300 إلى 700، أو ببساطة: تحوّل ب مباشرة لـ أ، ود مباشرة لـ ج (أو أي ترتيب تحويل مباشر يحقق نفس النتيجة النهائية).

## لماذا هذا أعدل من تجاهل فروق الإنفاق؟

لو تُرك الأمر دون تسوية، فالعائلة ج (التي استضافت وجبات أفخم) تكون قد تحمّلت 3,200 ريال فعلياً بينما استفادت من كل الشهر بنفس قدر العائلة د التي أنفقت فقط 1,900 ريال رغم استضافتها عدداً مقارباً من الليالي. التسوية النهائية تضمن أن **الاستفادة المتساوية تقابلها مساهمة متساوية**.

## ماذا لو تعذّر على عائلة استضافة ليلتها المحددة؟

- **تبديل الدور مع عائلة أخرى**: الأبسط، دون أي تأثير على حساب التسوية النهائية
- **تمويل ليلة بديلة (مطعم، كيترينغ) دون استضافة شخصية**: يُحسب المصروف كالمعتاد ضمن إجمالي تلك العائلة
- **المهم أن يُسجَّل كل مصروف فور حدوثه**: بغض النظر عن طريقة الاستضافة

## خطوات عملية لتنظيم تناوب استضافة رمضان

### الخطوة 1: حدّدوا جدول التناوب قبل بداية الشهر
وزّعوا الليالي على العائلات بأقرب تقسيم ممكن للتساوي، مع قبول فارق يوم أو يومين كأمر طبيعي.

### الخطوة 2: سجّلوا مصروف كل ليلة فور حدوثها
استخدم تطبيق مثل Diviso لتسجيل مصروف كل عائلة مستضيفة، بدل الاعتماد على التقدير التقريبي في نهاية الشهر.

### الخطوة 3: اجمعوا إجمالي مصروف كل عائلة في نهاية الشهر
لا تنتظروا حتى آخر يوم لتبدأوا الجمع — تابعوا الإجمالي التراكمي أسبوعياً لتسهيل التسوية النهائية.

### الخطوة 4: احسبوا التسوية النهائية ونفّذوها مباشرة بعد العيد
لا تؤجلوا التحويلات المالية لفترة طويلة بعد انتهاء الشهر، لتجنّب نسيان التفاصيل.

## أخطاء شائعة عند تنظيم تناوب الإفطار الجماعي

- **الاعتماد على عدد الليالي فقط دون حساب الإنفاق الفعلي**: يتجاهل الفروقات الحقيقية في التكلفة بين المستضيفين
- **عدم تسجيل المصروف فور كل ليلة**: يصعّب تذكّر الأرقام الدقيقة في نهاية الشهر
- **ترك الأمر دون تسوية نهائية بافتراض أن "الكل تعادل مع الوقت"**: فروقات الإنفاق الحقيقية قد تكون كبيرة ولا تتعادل تلقائياً
- **تأخير التسوية لفترة طويلة بعد رمضان**: يصعّب تذكّر تفاصيل المصاريف ويقلل التزام الجميع بالتسوية

## كيف يساعدكم Diviso في تنظيم تناوب استضافة رمضان؟

- ✅ إنشاء مجموعة عائلية مخصصة لتتبع مصروف كل ليلة استضافة
- ✅ حساب تلقائي للحصة العادلة وصافي كل عائلة في نهاية الشهر
- ✅ سجل شفاف يوضح من استضاف كم ليلة وصرف كم
- ✅ تسوية نهائية واضحة تحدد من يستحق ومن عليه دفع

## أسئلة شائعة

### هل يكفي أن تستضيف كل عائلة نفس عدد الليالي لضمان العدل؟
لا، لأن كل مستضيف يصرف مبلغاً مختلفاً حسب نوع الأطباق. العدل الحقيقي يتحقق بتسوية نهائية تعيد كل عائلة إلى حصتها المتساوية من إجمالي المصروف الفعلي، بغض النظر عن عدد الليالي.

### كيف نحسب الحصة العادلة لكل عائلة؟
نجمع إجمالي ما صرفته كل العائلات المستضيفة خلال الشهر، ثم نقسمه على عدد العائلات المشاركة، فتكون هذه الحصة هي ما يجب أن تساهم به كل عائلة بالضبط بنهاية الشهر.

### ماذا لو صرفت عائلة أكثر بكثير من البقية في ليلتها؟
يُحسب الفرق بين ما صرفته فعلياً وحصتها العادلة، فتستحق استرداد الفرق من العائلات التي صرفت أقل من حصتها، بدل أن تتحمل هي وحدها عبء اختيارها استضافة مأدبة أكبر.

## الخلاصة

تناوب استضافة إفطار رمضان بين العائلات لا يحتاج أن ينتهي بشعور أحدهم بالغبن. سجّلوا كل مصروف بوضوح، واحسبوا تسوية نهائية تعيد كل عائلة لحصتها العادلة من إجمالي الشهر.

**جرب Diviso الآن ونظّم تسوية مصاريف إفطار رمضان بعدل بين كل العائلات المتناوبة.**
    `,
    contentEn: `
## Quick Answer

When several families take turns hosting Ramadan iftar for the rest of the relatives all month, **rotating an equal number of nights doesn't guarantee a fair cost**, since each host spends a different amount depending on the dishes and the number of guests. The fairer solution is a **final settlement at the end of the month**: total up what each host actually spent, then redistribute it equally among all participating families, regardless of how many nights each one hosted or how much each one spent.

## Why Isn't an Equal Number of Hosting Nights Enough?

- **Each host spends a different amount**: one family serves simple dishes, another serves a bigger, pricier spread
- **The number of nights may not split perfectly evenly between families**: Ramadan is 29 or 30 days, which may not divide exactly evenly across the number of families
- **Every family benefits equally from every night**: everyone attends every iftar, so the actual benefit has nothing to do with who hosted more

## The Core Rule: Fair Share = Total Spend ÷ Number of Families

Since every family benefits equally from every night of the month (everyone attends every iftar), real fairness isn't about distributing the number of nights — it's about making sure **what each family ends up paying by the end of the month is equal**, regardless of how many times they hosted or how much they spent each time.

## A Complete Worked Example

4 families take turns hosting iftar throughout Ramadan (30 nights):

- **Family A**: hosted 8 nights, spent a total of 2,800 SAR
- **Family B**: hosted 7 nights, spent a total of 2,100 SAR
- **Family C**: hosted 8 nights, spent a total of 3,200 SAR
- **Family D**: hosted 7 nights, spent a total of 1,900 SAR

**Total spent during the month** = 2,800 + 2,100 + 3,200 + 1,900 = **10,000 SAR**

**Each family's fair share** = 10,000 ÷ 4 = **2,500 SAR**

### Calculating the Final Settlement
**Each family's net = what they actually spent − their fair share**

- Family A: 2,800 − 2,500 = **+300** (owed 300 SAR by the group, since they spent more than their share)
- Family B: 2,100 − 2,500 = **−400** (owes the group 400 SAR, since they spent less than their share)
- Family C: 3,200 − 2,500 = **+700** (owed 700 SAR)
- Family D: 1,900 − 2,500 = **−600** (owes 600 SAR)

**Check**: amounts owed (300 + 700 = 1,000) equal amounts owing (400 + 600 = 1,000), so the settlement balances perfectly.

### How Is the Settlement Actually Carried Out?
Families B and D pay 400 and 600 SAR into a shared pool, and that amount (1,000 SAR) is then distributed to families A and C in a 300-to-700 ratio, or more simply: B transfers directly to A, and D transfers directly to C (or any direct-transfer arrangement that achieves the same final result).

## Why Is This Fairer Than Ignoring Spending Differences?

If this were left unsettled, Family C (who hosted a fancier meal) would have actually carried 3,200 SAR while benefiting from the whole month exactly as much as Family D, who spent only 1,900 SAR despite hosting a similar number of nights. The final settlement makes sure **equal benefit is matched by equal contribution**.

## What If a Family Can't Host Their Assigned Night?

- **Swap turns with another family**: the simplest option, with no effect on the final settlement calculation
- **Fund a substitute night (a restaurant, catering) without hosting in person**: the expense is counted as usual within that family's total
- **The important part is logging every expense as it happens**: regardless of the hosting method used

## A Practical System for Organizing a Ramadan Hosting Rotation

### Step 1: Set the Rotation Schedule Before the Month Starts
Distribute the nights among families as evenly as possible, accepting a day or two's difference as normal.

### Step 2: Log Each Night's Expense as It Happens
Use an app like Diviso to log each hosting family's expense, instead of relying on a rough estimate at the end of the month.

### Step 3: Total Up Each Family's Spending at Month's End
Don't wait until the last day to start adding things up — track the running total weekly to make the final settlement easier.

### Step 4: Calculate and Carry Out the Final Settlement Right After Eid
Don't delay the money transfers for too long after the month ends, to avoid forgetting the details.

## Common Mistakes When Organizing a Group Iftar Rotation

- **Relying only on the number of nights without calculating actual spending**: ignores real cost differences between hosts
- **Not logging the expense right after each night**: makes it hard to remember exact figures at the end of the month
- **Leaving it unsettled on the assumption that "it evens out over time"**: real spending differences can be large and don't automatically balance out
- **Delaying the settlement for a long time after Ramadan**: makes it harder to remember the expense details and lowers everyone's commitment to settling up

## How Diviso Helps Organize a Ramadan Hosting Rotation

- ✅ Creates a dedicated family group to track each hosting night's expense
- ✅ Automatically calculates the fair share and each family's net at month's end
- ✅ A transparent record showing who hosted how many nights and spent how much
- ✅ A clear final settlement showing who's owed and who owes

## Frequently Asked Questions

### Is it enough for every family to host the same number of nights to ensure fairness?
No, because each host spends a different amount depending on the dishes served. Real fairness comes from a final settlement that brings every family back to an equal share of the total actual spending, regardless of the number of nights.

### How do we calculate each family's fair share?
Add up the total spent by all hosting families during the month, then divide it by the number of participating families — that figure is exactly what each family should end up contributing by the end of the month.

### What if one family spent much more than the others during their night?
The difference between what they actually spent and their fair share is calculated, and they're entitled to recover that difference from families who spent less than their share, instead of bearing alone the cost of their choice to host a bigger spread.

## Conclusion

A Ramadan iftar hosting rotation between families doesn't have to end with someone feeling shortchanged. Log every expense clearly, and calculate a final settlement that brings every family back to its fair share of the month's total.

**Try Diviso now and settle your Ramadan iftar rotation's costs fairly among all the participating families.**
    `
  },
  {
    slug: "split-bulk-buying-coop-tiered-pricing-neighbors",
    title: "كيف يقسم أعضاء جمعية الشراء الجماعي (التموين بالجملة) التكلفة عند اختلاف شريحة السعر؟",
    titleEn: "How a Bulk-Buying Co-op Should Split Costs When Tiered Pricing Applies to Everyone",
    description: "في جمعيات الشراء الجماعي، سعر الكيلو ينخفض كلما زادت كمية الطلب الإجمالية لكل الأعضاء، ويُطبَّق السعر النهائي الذي بلغته المجموعة على طلب كل عضو كاملاً، لا على الكمية الإضافية فقط. دليل عملي مع مثال حساب.",
    descriptionEn: "In bulk-buying co-ops, the per-unit price drops as the group's combined order grows, and the final tier the group reaches applies to every member's entire order, not just the extra quantity. A practical guide with a worked example.",
    keywords: ["تقسيم تكلفة الشراء الجماعي بين الجيران", "جمعية شراء بالجملة بين العائلات", "كيف تحسب شريحة السعر في الشراء الجماعي", "تقسيم رسوم التوصيل في التموين الجماعي", "من يتحمل فرق الشريحة عند الانسحاب", "تنظيم طلب جماعي بسعر الجملة"],
    keywordsEn: ["how to split a bulk-buying co-op cost", "group buying tiered pricing explained", "splitting delivery fees in a buying club", "who covers the price-tier gap if someone cancels", "organizing a wholesale group order with neighbors", "bulk order discount calculator for groups"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-05",
    content: `
## الإجابة المختصرة

في جمعيات الشراء الجماعي (مثل تجميع طلب لحوم أو أرز أو خضار بسعر الجملة بين عدة بيوت)، ينخفض سعر الوحدة كلما زادت **الكمية الإجمالية** التي طلبتها المجموعة كلها معاً. المهم: السعر النهائي الذي تصل إليه المجموعة **يُطبَّق على طلب كل عضو كاملاً**، لا على الكمية الإضافية التي تجاوزت الشريحة السابقة فقط. أما رسوم التوصيل أو الخدمة الثابتة، فتُقسم بالتساوي بين الأعضاء المشاركين بغض النظر عن كمية طلب كل واحد.

## كيف تعمل شرائح السعر في الشراء الجماعي؟

المورّدون بالجملة يقدمون سعراً أقل للكيلو كلما زادت الكمية الإجمالية المطلوبة:

- كمية صغيرة (1-50 كيلو): سعر أعلى للكيلو
- كمية متوسطة (51-100 كيلو): سعر أقل
- كمية كبيرة (101 كيلو فأكثر): أقل سعر للكيلو

هذا يعني أن انضمام عضو جديد للمجموعة قد يرفع الكمية الإجمالية لتتجاوز حداً معيناً، فتنخفض تكلفة الكيلو **لكل الأعضاء**، لا للعضو الجديد فقط.

## مثال عملي كامل

مورّد يقدّم الأسعار التالية حسب الكمية الإجمالية:

- 1-50 كيلو: 20 ريال للكيلو
- 51-100 كيلو: 18 ريال للكيلو
- 101 كيلو فأكثر: 16 ريال للكيلو

3 بيوت طلبت معاً:

- البيت أ: 40 كيلو
- البيت ب: 35 كيلو
- البيت ج: 30 كيلو

**إجمالي الطلب** = 40 + 35 + 30 = **105 كيلو**، وهذا يضع المجموعة في شريحة "101 كيلو فأكثر" بسعر 16 ريال للكيلو.

### الحساب الصحيح
كل عضو يدفع كميته مضروبة في **السعر النهائي الذي بلغته المجموعة (16 ريال)**، لا السعر الذي كان متوقعاً لو طلب بمفرده:

- البيت أ = 40 × 16 = **640 ريال**
- البيت ب = 35 × 16 = **560 ريال**
- البيت ج = 30 × 16 = **480 ريال**

### لماذا هذا أعدل من تطبيق السعر القديم على الكمية الأساسية فقط؟
لو طُبِّق سعر 20 ريال على أول 50 كيلو من المجموعة، ثم 18 ريال على الـ50 التالية، ثم 16 ريال على الباقي، سيصبح الحساب معقداً جداً ويصعب توزيعه بعدالة على كل عضو، لأن كل عضو ساهم في الوصول للشريحة النهائية بنفس القدر. السعر النهائي الموحّد (16 ريال للجميع) أبسط وأعدل لأن **كل الكميات ساهمت في الوصول لهذا السعر**.

## كيف تُقسم رسوم التوصيل أو الخدمة الثابتة؟

رسوم التوصيل أو تجهيز الطلب (إن وُجدت) لا ترتبط بكمية طلب كل عضو، بل بعدد الأعضاء المشاركين في التوصيل نفسه، فتُقسم **بالتساوي**:

### مثال
رسوم توصيل ثابتة 90 ريال على 3 بيوت = 30 ريال لكل بيت، بالإضافة لتكلفة كميته.

## ماذا لو انسحب عضو بعد حساب الشريحة لكن قبل تثبيت الطلب؟

هذا الموقف الأكثر حساسية في جمعيات الشراء الجماعي، لأن انسحاب عضو واحد قد يُنزل المجموعة لشريحة سعر أعلى.

### مثال
لو انسحب البيت ج (30 كيلو) بعد حساب الشريحة، يتبقى 40 + 35 = 75 كيلو، وهذا يُنزل المجموعة لشريحة "51-100 كيلو" بسعر 18 ريال بدل 16 ريال.

### من يتحمل فرق الشريحة؟
- **الأعدل**: العضو المنسحب يتحمل فرق السعر الناتج عن انسحابه، لا الأعضاء المتبقون
- **طريقة الحساب**: احسبوا الفرق بين التكلفة بالسعر الجديد (الأعلى) والتكلفة بالسعر القديم (الأقل) لكميات الأعضاء المتبقين، ويدفع المنسحب هذا الفرق تعويضاً لهم

### مثال الحساب
الأعضاء المتبقون (75 كيلو) بسعر 18 ريال = 1,350 ريال، بدل 75 × 16 = 1,200 ريال لو استمر الطلب الأصلي. الفرق = 150 ريال، يدفعها البيت المنسحب للمجموعة.

## خطوات عملية لتنظيم جمعية شراء جماعي

### الخطوة 1: حددوا شرائح الأسعار من المورّد كتابياً قبل بدء التجميع
اطلبوا جدول الأسعار الكامل حسب الكمية، لا سعراً تقريبياً واحداً.

### الخطوة 2: حدّدوا موعداً نهائياً لتثبيت الكميات
بعد هذا الموعد، لا يُسمح بالانسحاب دون تحمّل فرق الشريحة إن حدث.

### الخطوة 3: سجّلوا كمية كل عضو وسعر الشريحة النهائي بوضوح
استخدم تطبيق مثل Diviso لتسجيل الطلب وقسمته بالنسب حسب كمية كل عضو والسعر النهائي للمجموعة.

### الخطوة 4: افصلوا تكلفة الكمية عن رسوم التوصيل الثابتة
بندان منفصلان لتجنب أي التباس في الحساب.

## أخطاء شائعة عند تنظيم الشراء الجماعي

- **تطبيق السعر القديم على الكمية الأساسية بدل السعر النهائي الموحّد**: يعقّد الحساب دون داعٍ
- **تقسيم رسوم التوصيل حسب الكمية بدل بالتساوي**: يظلم من طلب كمية أكبر رغم أن رسوم التوصيل ثابتة لا تتغير بالكمية
- **عدم تحديد موعد نهائي لتثبيت الكميات**: يجعل كل انسحاب متأخر مفاجأة تهدد شريحة السعر لباقي الأعضاء
- **عدم تحميل المنسحب فرق الشريحة**: يجعل الأعضاء المتبقين يتحملون تكلفة قرار لم يتخذوه

## كيف يساعدكم Diviso في تنظيم جمعية الشراء الجماعي؟

- ✅ قسمة الطلب بالنسب حسب كمية كل عضو والسعر النهائي للشريحة التي بلغتها المجموعة
- ✅ فصل تكلفة الكمية عن رسوم التوصيل الثابتة كبندين منفصلين
- ✅ أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## أسئلة شائعة

### هل يُطبَّق سعر الشريحة النهائي على كمية كل عضو كاملة؟
نعم، السعر النهائي الذي تصل إليه المجموعة بإجمالي كمياتها يُطبَّق على كمية كل عضو بالكامل، لا على الجزء الذي تجاوز الشريحة السابقة فقط، لأن هذا يبسّط الحساب ويعكس مساهمة الجميع في الوصول لهذا السعر.

### كيف تُقسم رسوم التوصيل في الشراء الجماعي؟
تُقسم بالتساوي بين كل الأعضاء المشاركين بغض النظر عن كمية طلب كل واحد، لأنها تكلفة ثابتة لا ترتبط بحجم الطلب الفردي.

### من يتحمل فرق السعر إذا انسحب عضو وأنزل المجموعة لشريحة أعلى؟
العضو المنسحب يتحمل الفرق بين التكلفة بالشريحة الجديدة الأعلى والتكلفة بالشريحة القديمة الأقل لكميات الأعضاء المتبقين، لا الأعضاء المتبقون أنفسهم.

## الخلاصة

جمعية الشراء الجماعي توفّر على الجميع تكلفة كبيرة، لكنها تحتاج نظام قسمة واضحاً يراعي السعر النهائي الموحّد ورسوم التوصيل الثابتة، وسياسة محددة لمن ينسحب بعد تثبيت الشريحة. وثّقوا الأسعار والمواعيد مسبقاً لتجنّب أي خلاف.

**جرب Diviso الآن ونظّم تقسيم تكلفة طلبكم الجماعي بعدل بين كل الأعضاء.**
    `,
    contentEn: `
## Quick Answer

In bulk-buying co-ops (pooling an order for meat, rice, or produce at wholesale prices across several households), the per-unit price drops as the group's **combined quantity** grows. The key rule: the final price tier the group reaches **applies to every member's entire order**, not just the extra quantity that pushed past the previous tier. A flat delivery or service fee, on the other hand, is split equally among participating members regardless of how much each one ordered.

## How Do Price Tiers Work in Bulk Buying?

Wholesale suppliers offer a lower per-unit price as the total requested quantity increases:

- A small quantity (1-50 kg): a higher price per kg
- A medium quantity (51-100 kg): a lower price
- A large quantity (101 kg and up): the lowest price per kg

This means a new member joining the group might push the combined quantity past a threshold, lowering the per-kg cost **for everyone**, not just the new member.

## A Complete Worked Example

A supplier offers the following prices by total quantity:

- 1-50 kg: 20 SAR per kg
- 51-100 kg: 18 SAR per kg
- 101 kg and up: 16 SAR per kg

3 households order together:

- Household A: 40 kg
- Household B: 35 kg
- Household C: 30 kg

**Total order** = 40 + 35 + 30 = **105 kg**, which puts the group in the "101 kg and up" tier at 16 SAR per kg.

### The Correct Calculation
Each member pays their own quantity multiplied by **the final price the group reached (16 SAR)**, not the price they would have expected ordering alone:

- Household A = 40 × 16 = **640 SAR**
- Household B = 35 × 16 = **560 SAR**
- Household C = 30 × 16 = **480 SAR**

### Why Is This Fairer Than Applying the Old Price to the Base Quantity?
If 20 SAR were applied to the group's first 50 kg, then 18 SAR to the next 50, then 16 SAR to the rest, the calculation would get needlessly complicated and hard to distribute fairly, since every member equally contributed to reaching the final tier. A single unified final price (16 SAR for everyone) is simpler and fairer because **every member's quantity contributed to reaching that price**.

## How Should Delivery or Flat Service Fees Be Split?

Delivery or order-preparation fees (if any) aren't tied to each member's quantity, but to the number of members sharing the delivery itself, so they're split **equally**:

### An Example
A flat delivery fee of 90 SAR across 3 households = 30 SAR per household, on top of their quantity's cost.

## What If a Member Withdraws After the Tier Is Calculated but Before the Order Is Locked In?

This is the most sensitive situation in bulk-buying co-ops, since one member withdrawing can drop the group into a higher-priced tier.

### An Example
If Household C (30 kg) withdraws after the tier was calculated, 40 + 35 = 75 kg remain, dropping the group into the "51-100 kg" tier at 18 SAR instead of 16 SAR.

### Who Covers the Tier Difference?
- **The fairest approach**: the withdrawing member covers the price difference caused by their withdrawal, not the remaining members
- **How to calculate it**: work out the difference between the cost at the new, higher price and the cost at the old, lower price for the remaining members' quantities, and the withdrawing member pays that difference as compensation to them

### A Worked Calculation
The remaining members (75 kg) at 18 SAR = 1,350 SAR, instead of 75 × 16 = 1,200 SAR if the original order had held. The difference = 150 SAR, paid by the withdrawing household to the group.

## A Practical System for Organizing a Bulk-Buying Co-op

### Step 1: Get the Supplier's Price Tiers in Writing Before Pooling Orders
Ask for the full price table by quantity, not a single approximate price.

### Step 2: Set a Final Deadline for Locking In Quantities
After this deadline, withdrawing isn't allowed without covering any resulting tier difference.

### Step 3: Log Each Member's Quantity and the Group's Final Tier Price Clearly
Use an app like Diviso to log the order and split it by percentages based on each member's quantity and the group's final price.

### Step 4: Keep Quantity Cost Separate From the Flat Delivery Fee
Two separate line items, to avoid any confusion in the calculation.

## Common Mistakes When Organizing a Bulk-Buying Co-op

- **Applying the old price to the base quantity instead of the unified final price**: needlessly complicates the calculation
- **Splitting delivery fees by quantity instead of equally**: unfairly penalizes whoever ordered more, even though the delivery fee is flat and doesn't change with quantity
- **Not setting a final deadline for locking in quantities**: turns every late withdrawal into a surprise that threatens the remaining members' price tier
- **Not charging the withdrawing member for the tier difference**: leaves the remaining members bearing the cost of a decision they didn't make

## How Diviso Helps Organize a Bulk-Buying Co-op

- ✅ Splits the order by percentages based on each member's quantity and the group's final tier price
- ✅ Separates quantity cost from the flat delivery fee as two distinct line items
- ✅ Clear balances: who owes whom

## Frequently Asked Questions

### Does the final tier price apply to each member's entire quantity?
Yes, the final price the group reaches with its combined quantity applies to each member's full quantity, not just the portion that exceeded the previous tier, since this simplifies the calculation and reflects everyone's contribution to reaching that price.

### How are delivery fees split in a bulk-buying order?
They're split equally among all participating members regardless of how much each one ordered, since it's a flat cost unrelated to each individual's order size.

### Who covers the price difference if a member withdraws and drops the group into a higher tier?
The withdrawing member covers the difference between the cost at the new, higher tier and the cost at the old, lower tier for the remaining members' quantities, not the remaining members themselves.

## Conclusion

A bulk-buying co-op saves everyone significant money, but it needs a clear splitting system that accounts for the unified final price and the flat delivery fee, plus a defined policy for anyone who withdraws after the tier is locked in. Document the prices and deadlines in advance to avoid any dispute.

**Try Diviso now and organize your group order's cost split fairly among all members.**
    `
  },
  {
    slug: "split-bnpl-installment-purchase-cost-friends",
    title: "كيف تقسمون أقساط مشتريات التقسيط (مثل تابي وتمارا) بين الأصدقاء؟",
    titleEn: "How to Split a Buy-Now-Pay-Later (BNPL) Purchase's Installments With Friends",
    description: "عندما يشترك أصدقاء في شراء عبر تطبيق تقسيط مثل تابي أو تمارا بحساب شخص واحد، يبقى هو الملزم تعاقدياً أمام مزوّد الخدمة، فيجب تحصيل نصيب كل صديق قبل موعد كل دفعة لا بعده. دليل عملي مع مثال حساب.",
    descriptionEn: "When friends split a purchase bought through a buy-now-pay-later app like Tabby or Tamara under one person's account, that person stays contractually responsible to the provider, so each friend's share should be collected before every due date, not after. A practical guide with a worked example.",
    keywords: ["تقسيم أقساط تابي بين الأصدقاء", "تقسيم أقساط تمارا بين مجموعة", "من يدفع إذا تأخر صديق عن قسط الشراء بالتقسيط", "تسوية قسط مبكر مع الأصدقاء", "مخاطر شراء التقسيط الجماعي", "تحصيل نصيب كل صديق قبل موعد القسط"],
    keywordsEn: ["how to split tabby installments with friends", "splitting a BNPL purchase between friends", "who covers a missed buy-now-pay-later payment", "early payoff of a shared installment purchase", "risks of group buy-now-pay-later purchases", "collecting installment shares before the due date"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-10-04",
    content: `
## الإجابة المختصرة

عندما يشترك مجموعة أصدقاء في شراء عبر تطبيق تقسيط مثل تابي أو تمارا، لكن الشراء يتم من حساب شخص واحد فقط، يبقى هذا الشخص **الملزم تعاقدياً بالكامل** أمام مزوّد الخدمة، بغض النظر عن اتفاق المجموعة الداخلي. لذا يجب تحصيل نصيب كل صديق **قبل** موعد استحقاق كل دفعة بأيام، لا بعده، لأن أي تأخير يؤثر على السجل الائتماني لصاحب الحساب وحده، لا على المجموعة.

## ليش يحتاج الشراء الجماعي بالتقسيط نظاماً مختلفاً؟

- **صاحب الحساب يتحمّل المخاطرة الكاملة**: تطبيقات التقسيط تتعامل مع شخص واحد فقط، فهو المسؤول أمام الشركة عن كل دفعة، حتى لو لم يدفعها هو شخصياً من جيبه
- **التأخر يؤثر على السجل الائتماني الشخصي**: تسجيل تأخر دفعة قد يؤثر على قدرة صاحب الحساب على استخدام خدمات التقسيط مستقبلاً
- **المجموعة قد لا تشعر بنفس الإلزام**: الأصدقاء الآخرون لا يرون العواقب المباشرة، فيسهل عليهم التأخر دون الشعور بخطورة ذلك

## القاعدة الأساسية: التحصيل قبل الموعد لا بعده

لا تنتظروا موعد استحقاق القسط لتطلبوا نصيب كل صديق. حدّدوا موعداً للتحصيل **قبل** تاريخ الاستحقاق الفعلي بعدة أيام، حتى يتوفر وقت كافٍ لمتابعة أي متأخر قبل أن يتأثر السجل الائتماني لصاحب الحساب.

## مثال عملي كامل

3 أصدقاء اشتروا جهازاً بقيمة 1,200 ريال عبر تطبيق تقسيط، مقسّمة على 4 دفعات متساوية كل أسبوعين:

**قيمة كل دفعة** = 1,200 ÷ 4 = **300 ريال**

بما أن الثلاثة يتشاركون التكلفة بالتساوي:

**نصيب كل صديق من كل دفعة** = 300 ÷ 3 = **100 ريال**

يحصّل صاحب الحساب 100 ريال من كل صديق، **3 أيام قبل** موعد استحقاق كل دفعة، لا في يوم الاستحقاق نفسه.

## ماذا لو أراد أحد الأصدقاء الانسحاب مبكراً؟

لو دفع الثلاثة الدفعة الأولى (100 ريال لكل واحد)، وبعدها أراد أحدهم تسوية نصيبه بالكامل دفعة واحدة بدل الاستمرار شهرياً:

**الدفعات المتبقية** = 3 دفعات (من أصل 4)
**نصيب الصديق المنسحب من المتبقي** = 3 × 100 = **300 ريال**، يدفعها دفعة واحدة الآن بدل تقسيطها على 3 أشهر قادمة.

لا يحق له خصم أي مبلغ مقابل "السداد المبكر" إلا إذا كان مزوّد الخدمة نفسه يقدّم خصماً على التسوية الكاملة المبكرة للمشترى كله.

## ماذا لو قدّم مزوّد التقسيط خصماً على التسوية الكاملة المبكرة؟

بعض تطبيقات التقسيط تسمح بتسوية كامل المبلغ المتبقي دفعة واحدة، وقد تقدّم خصماً صغيراً كحافز. في هذه الحالة:

**يُوزَّع الخصم على كل من بقي ضمن الشراء بنفس نسبة نصيبه من المبلغ المتبقي**، لا على صاحب الحساب فقط، لأن الخصم نتج عن تسوية مبلغ يخص المجموعة ككل.

## ماذا لو تأخر صديق عن دفع نصيبه؟

- **لا تتركوا صاحب الحساب يتحمّل الدفعة بمفرده دون خطة**: اتفقوا مسبقاً على مَن يُغطي الفرق مؤقتاً إن تأخر أحدهم
- **فكّروا في هامش احتياطي بسيط**: مثل تحصيل نصيب كل صديق بيومين إضافيين قبل الموعد المعتاد كـ"وسادة أمان"
- **وثّقوا كل تأخير**: حتى يُحسب بشكل عادل عند أي تسوية لاحقة بين الأصدقاء

## خطوات عملية لتنظيم شراء جماعي بالتقسيط

### الخطوة 1: وثّقوا نسبة كل شخص قبل الشراء
حددوا من يدفع كم من المبلغ الإجمالي، كتابياً، قبل إتمام عملية الشراء.

### الخطوة 2: حدّدوا موعد تحصيل داخلي قبل كل موعد استحقاق فعلي
3-5 أيام هامش كافٍ عادة لمتابعة أي متأخر دون التأثير على صاحب الحساب.

### الخطوة 3: سجّلوا كل دفعة فور تحصيلها
استخدم تطبيق مثل Diviso لتسجيل كل دفعة ومن دفعها، حتى تبقى الأرصدة واضحة.

### الخطوة 4: اتفقوا مسبقاً على سياسة الانسحاب المبكر والتأخر
حتى لا يحتاج الأمر لنقاش في لحظة حدوثه فعلياً.

## أخطاء شائعة عند تقسيم أقساط شراء جماعي

- **تحصيل النصيب في يوم الاستحقاق نفسه بدل قبله**: لا يترك وقتاً كافياً لمتابعة أي تأخير قبل أن يؤثر على صاحب الحساب
- **عدم توثيق نسبة كل صخص قبل الشراء**: يسبب خلافاً حول "من يدفع كم" في كل دفعة
- **افتراض أن صاحب الحساب يجب أن يتحمّل أي تأخير وحده**: يحمّله مخاطرة غير عادلة دون خطة بديلة
- **عدم توزيع خصم التسوية المبكرة على الجميع**: يظلم من بقي في الشراء إذا احتفظ صاحب الحساب بالخصم لنفسه فقط

## كيف يساعدكم Diviso في تنظيم شراء جماعي بالتقسيط؟

- ✅ تسجيل كل دفعة ونصيب كل صديق منها
- ✅ تسجيل الدفع وتأكيد الاستلام لكل دفعة ومن سدّدها

## أسئلة شائعة

### من يتحمّل المخاطرة في شراء جماعي عبر تطبيق تقسيط؟
صاحب الحساب الذي تمت عملية الشراء باسمه هو المسؤول الوحيد تعاقدياً أمام مزوّد الخدمة، بغض النظر عن اتفاق المجموعة على تقسيم التكلفة، لذا يجب تحصيل نصيب كل صديق قبل موعد الاستحقاق لا بعده.

### هل يحق لمن ينسحب مبكراً خصم على نصيبه المتبقي؟
لا، إلا إذا كان مزوّد التقسيط نفسه يقدّم خصماً على التسوية الكاملة المبكرة للمشترى، وفي هذه الحالة يُوزَّع الخصم على كل من بقي في الشراء بنسبة نصيبه من المبلغ المتبقي.

### ماذا نفعل إذا تأخر أحد الأصدقاء عن دفع نصيبه في موعده؟
يُفضَّل الاتفاق مسبقاً على هامش احتياطي زمني (تحصيل النصيب بأيام قبل الموعد الفعلي) وخطة تغطية مؤقتة، بدل ترك صاحب الحساب يتحمّل المفاجأة وحده عند كل موعد استحقاق.

## الخلاصة

الشراء الجماعي بالتقسيط لا يحتاج أن يكون مصدر قلق لصاحب الحساب. وثّقوا نسبة كل شخص، حصّلوا الأنصبة قبل كل موعد استحقاق بأيام، واتفقوا مسبقاً على سياسة الانسحاب المبكر والتأخر.

**جرب Diviso الآن ونظّم أقساط شرائكم الجماعي بعدل وبدون مخاطرة على أي شخص.**
    `,
    contentEn: `
## Quick Answer

When a group of friends splits a purchase bought through a buy-now-pay-later app like Tabby or Tamara, but the purchase is made under only one person's account, that person remains **fully, contractually responsible** to the provider, regardless of the group's internal agreement. So each friend's share should be collected **before** every installment's due date by a few days, not after, since any delay hits the account holder's own credit record, not the group's.

## Why Does a Group BNPL Purchase Need a Different System?

- **The account holder carries the full contractual risk**: BNPL apps deal with only one person, who is responsible to the provider for every installment, even if they're not the one personally paying it out of pocket
- **A delay affects a personal credit record**: a recorded late payment can affect the account holder's own ability to use installment services in the future
- **The group may not feel the same sense of obligation**: the other friends don't see the direct consequences, so it's easy for them to be late without feeling how risky that is

## The Core Rule: Collect Before the Due Date, Not After

Don't wait until the installment's due date to ask each friend for their share. Set an internal collection date **a few days before** the actual due date, so there's enough time to follow up with anyone late before it affects the account holder's credit record.

## A Complete Worked Example

3 friends bought a device worth 1,200 SAR through a BNPL app, split into 4 equal installments every two weeks:

**Each installment's value** = 1,200 ÷ 4 = **300 SAR**

Since the three friends split the cost equally:

**Each friend's share of each installment** = 300 ÷ 3 = **100 SAR**

The account holder collects 100 SAR from each friend **3 days before** each installment's due date, not on the due date itself.

## What If One Friend Wants to Exit Early?

If all three paid the first installment (100 SAR each), and then one of them wants to settle their share in full instead of continuing monthly:

**Remaining installments** = 3 installments (out of 4)
**The exiting friend's remaining share** = 3 × 100 = **300 SAR**, paid in one lump sum now instead of spread across the next 3 months.

They aren't entitled to any discount for "paying early" unless the provider itself offers a discount for settling the entire purchase early.

## What If the BNPL Provider Offers a Discount for Early Full Settlement?

Some BNPL apps allow settling the entire remaining balance in one payment, sometimes with a small discount as an incentive. In this case:

**The discount should be distributed among everyone still in the purchase, in the same ratio as their share of the remaining balance**, not kept by the account holder alone, since the discount results from settling an amount that belongs to the whole group.

## What If a Friend Is Late on Their Share?

- **Don't leave the account holder covering the payment alone with no plan**: agree in advance on who temporarily covers the gap if someone is late
- **Consider a simple buffer margin**: such as collecting each friend's share a couple of extra days before the usual internal deadline, as a "safety cushion"
- **Document every delay**: so it's accounted for fairly in any later settlement between the friends

## A Practical System for Organizing a Group BNPL Purchase

### Step 1: Document Each Person's Ratio Before Buying
Decide in writing who pays how much of the total amount before the purchase is completed.

### Step 2: Set an Internal Collection Date Before Each Actual Due Date
3-5 days is usually enough margin to follow up with anyone late without affecting the account holder.

### Step 3: Log Every Payment as Soon as It's Collected
Use an app like Diviso to log each payment and who paid it, so balances stay clear.

### Step 4: Agree in Advance on an Early-Exit and Lateness Policy
So it doesn't need to be negotiated in the moment it actually happens.

## Common Mistakes When Splitting a Group BNPL Purchase

- **Collecting shares on the actual due date instead of before it**: leaves no time to follow up on any delay before it affects the account holder
- **Not documenting each person's ratio before the purchase**: causes a dispute over "who pays how much" at every installment
- **Assuming the account holder should absorb any delay alone**: places an unfair risk on them with no backup plan
- **Not distributing an early-settlement discount to everyone**: unfairly penalizes those still in the purchase if the account holder keeps the discount for themselves alone

## How Diviso Helps Organize a Group BNPL Purchase

- ✅ Logs each payment and each friend's share of it
- ✅ Record each payment and who made it, and confirm receipt

## Frequently Asked Questions

### Who carries the risk in a group purchase made through a BNPL app?
The account holder the purchase was made under is the sole contractually responsible party to the provider, regardless of the group's agreement on splitting the cost, so each friend's share should be collected before the due date, not after.

### Is someone who exits early entitled to a discount on their remaining share?
No, unless the BNPL provider itself offers a discount for settling the entire purchase early, in which case the discount is distributed among everyone still in the purchase, proportional to their share of the remaining balance.

### What should we do if a friend is late paying their share?
It's best to agree in advance on a time buffer (collecting shares a few days before the actual due date) and a temporary coverage plan, instead of leaving the account holder to absorb the surprise alone at every due date.

## Conclusion

A group BNPL purchase doesn't need to be a source of worry for the account holder. Document each person's ratio, collect shares a few days before every due date, and agree in advance on an early-exit and lateness policy.

**Try Diviso now and organize your group purchase's installments fairly, without putting anyone at risk.**
    `
  },
  {
    slug: "honeymoon-fund-menu-split-wedding-gift",
    title: "كيف تنظّمون صندوق شهر العسل بنظام \"القائمة\" لمنع تكرار تمويل الهدية نفسها؟",
    titleEn: "How to Set Up a 'Menu-Style' Honeymoon Fund So Guests Don't Double-Fund the Same Gift",
    description: "بدل طلب مبلغ نقدي عام من الضيوف لشهر العسل، يمكن للعروسين عرض قائمة تجارب محددة بسعر كل واحدة، فيختار كل ضيف تجربة يموّلها كاملة، وتُشطب فوراً من القائمة لتجنب التكرار. دليل عملي مع مثال.",
    descriptionEn: "Instead of asking wedding guests for a generic cash gift toward the honeymoon, couples can list specific experiences each with its own price tag, so each guest fully funds one item, and it's marked off the list right away to avoid duplicate funding. A practical guide with an example.",
    keywords: ["صندوق شهر العسل بنظام القائمة", "تقسيم هدية شهر العسل بين الضيوف", "كيف تنظم صندوق هدايا للعروسين", "من يدفع تجربة شهر العسل", "تمويل تجارب شهر العسل من الضيوف", "تجنب تكرار تمويل هدية الزفاف"],
    keywordsEn: ["how to set up a honeymoon fund registry", "menu-style wedding gift fund", "avoiding duplicate wedding gift contributions", "honeymoon experience registry ideas", "splitting a honeymoon fund among guests", "organizing a wedding cash fund by item"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-10-03",
    content: `
## الإجابة المختصرة

بدل أن يطلب العروسان مبلغاً نقدياً عاماً لشهر العسل من الضيوف (وهو غامض ولا يعرف الضيف إن كان مبلغه "كافياً")، يمكنهما عرض **قائمة تجارب محددة** لرحلة شهر العسل، كل تجربة بسعرها الفعلي (عشاء رومانسي، جولة غوص، يوم سبا، تذاكر صعود جبل). كل ضيف يختار تجربة ويموّلها **كاملة**، وتُشطب فوراً من القائمة بمجرد تمويلها، حتى لا يموّلها ضيف آخر بالخطأ مرة ثانية.

## ليش الطلب العام للمال يسبب إحراجاً؟

- **الضيف لا يعرف المبلغ "المناسب"**: هل 200 ريال كافٍ؟ هل يبدو المبلغ قليلاً مقارنة بضيوف آخرين؟
- **لا يوجد عنصر "هدية ملموسة"**: التحويل النقدي العام يفتقد لإحساس "أنا موّلت هذا الجزء بالتحديد من رحلتهم"
- **لا طريقة لمعرفة ما تم تمويله فعلاً**: دون تنسيق، قد يتكرر التمويل على نفس البند بينما تبقى بنود أخرى بلا تمويل

## كيف يعمل نظام "القائمة"؟

### الخطوة 1: اعرضوا تجارب محددة بأسعارها الفعلية
اختار العروسان بنوداً واقعية من خطة الرحلة، كل بند بسعره التقريبي:

- عشاء رومانسي في مطعم مميز: 300 ريال
- جولة غوص: 500 ريال
- يوم سبا للزوجين: 400 ريال
- دخول صالة المطار (lounge): 150 ريال
- جولة سياحية في المدينة: 250 ريال

### الخطوة 2: كل ضيف يختار تجربة ويموّلها كاملة
بدل التحويل العشوائي، يختار الضيف من القائمة المتاحة، ويموّل البند المختار بالكامل.

### الخطوة 3: شطب البند فوراً بعد تمويله
بمجرد تمويل تجربة معينة، تُحذف من القائمة المعروضة للضيوف القادمين، فلا يتكرر تمويلها.

## مثال عملي كامل

إجمالي قائمة التجارب = 300 + 500 + 400 + 150 + 250 = **1,600 ريال**

- **الضيف أ** موّل العشاء الرومانسي بالكامل (300 ريال) → يُشطب من القائمة
- **الضيفان ب وج** قرروا تمويل جولة الغوص معاً (250 ريال لكل واحد = 500 ريال) → تُشطب من القائمة
- **الضيفة د** موّلت يوم السبا بالكامل (400 ريال) → يُشطب من القائمة

**المتبقي في القائمة**: دخول صالة المطار (150 ريال) + الجولة السياحية (250 ريال) = **400 ريال** متاحة للضيوف القادمين.

## ماذا لو كان البند غالياً على ضيف واحد؟

هذا بالضبط ما حدث مع جولة الغوص في المثال أعلاه: يمكن لعدة ضيوف تمويل بند واحد معاً، بشرط أن:

- **يُشطب البند من القائمة فور اكتمال تمويله بالكامل**، لا عند أول مساهمة فيه
- **يُوضَّح للضيوف المتبقين أن البند "شبه مكتمل"** إن كانت المساهمة جزئية، حتى يعرفوا أنه بحاجة لمبلغ أقل لإكماله

## ماذا لو جاء مبلغ أكبر من إجمالي قائمة التجارب؟

- **أضيفوا بنوداً جديدة للقائمة**: تجربة إضافية لم تكن مخططة أصلاً
- **حوّلوا الفائض لـ"مصروف شهر العسل العام"**: بند مفتوح غير مرتبط بتجربة محددة، يُستخدم بحرية خلال الرحلة

## ماذا لو أراد ضيف تمويل مبلغ لا يطابق أي بند بدقة؟

اسمحوا بالمساهمة الجزئية في أي بند متاح، وحدّثوا القائمة لتظهر "المتبقي" من ذلك البند بدل سعره الكامل، حتى يعرف الضيف التالي المبلغ المطلوب فعلياً لإكماله.

## خطوات عملية لتنظيم صندوق شهر العسل بنظام القائمة

### الخطوة 1: حدّدوا قائمة التجارب وأسعارها قبل إرسال الدعوات
اجعلوا القائمة واقعية ومرتبطة بخطة رحلة فعلية، لا أرقاماً عشوائية.

### الخطوة 2: شاركوا القائمة مع الضيوف بوضوح
عبر رابط أو مجموعة مخصصة يسهل الوصول إليها، تُظهر البنود المتاحة فقط.

### الخطوة 3: حدّثوا حالة كل بند فور تمويله
استخدم مجموعة في تطبيق مثل Diviso يدخلها الضيوف برابط واحد، وسجّلوا فيها كل مساهمة ومن دفعها.

### الخطوة 4: تابعوا الفائض أو البنود الجديدة بعد الزفاف
راجعوا الحصيلة النهائية وقرروا كيف توزع أي مبلغ إضافي.

## أخطاء شائعة عند تنظيم صندوق شهر العسل

- **طلب مبلغ نقدي عام دون قائمة واضحة**: يسبب إحراجاً للضيف ولا يعطي إحساساً بهدية محددة
- **عدم تحديث حالة البنود فور تمويلها**: يسبب تمويلاً مكرراً لنفس البند من ضيوف مختلفين
- **عدم توضيح إمكانية المساهمة الجزئية**: يجعل الضيف ذا الميزانية المحدودة يتجنب المساهمة أصلاً
- **عدم تحديد وجهة الفائض مسبقاً**: يسبب التباساً حول كيفية التصرف بالمبلغ الزائد

## كيف يساعدكم Diviso في تنظيم صندوق شهر العسل؟

- ✅ مجموعة يدعو لها العروسان الضيوف برابط واحد
- ✅ تسجيل كل مساهمة ومن دفعها، مع تأكيد الاستلام

## أسئلة شائعة

### ليش يُفضَّل نظام القائمة على طلب مبلغ نقدي عام؟
لأنه يمنح الضيف إحساساً بتمويل تجربة محددة وملموسة بدل تحويل مبلغ غامض، ويمنع التكرار غير المقصود لأن كل بند يُشطب فور اكتماله.

### ماذا يحدث إذا موّل عدة ضيوف البند نفسه بالخطأ؟
إذا تم تحديث القائمة فوراً عند كل تمويل، يصعب تكرار البند لأنه يُشطب من القائمة المعروضة بمجرد اكتماله، لذا التحديث الفوري هو المفتاح لتجنب هذه المشكلة.

### ماذا نفعل بالمبلغ الزائد إذا تجاوز إجمالي قائمة التجارب؟
يمكن إضافة بنود جديدة للقائمة، أو تحويل الفائض إلى مصروف عام لشهر العسل يُستخدم بحرية دون ربطه بتجربة محددة.

## الخلاصة

صندوق شهر العسل لا يحتاج أن يكون محرجاً أو مكرراً. اعرضوا قائمة تجارب واضحة بأسعارها، حدّثوا حالة كل بند فوراً، وقرروا مسبقاً أين يذهب أي فائض.

**جرب Diviso الآن وسجّلوا مساهمات ضيوفكم في صندوق شهر العسل بوضوح.**
    `,
    contentEn: `
## Quick Answer

Instead of asking wedding guests for a generic cash amount toward the honeymoon (which is vague, and leaves the guest unsure whether their amount is "enough"), couples can list **specific experiences** for the honeymoon trip, each with its real price (a romantic dinner, a diving excursion, a spa day, mountain-top tickets). Each guest picks one experience and funds it **in full**, and it's marked off the list the moment it's funded, so another guest doesn't accidentally fund it again.

## Why Does a Generic Cash Ask Cause Awkwardness?

- **The guest doesn't know the "right" amount**: is 200 SAR enough? Does it look small compared to other guests?
- **There's no tangible "gift" element**: a generic cash transfer loses the feeling of "I specifically funded this part of their trip"
- **There's no way to know what's actually been funded**: without coordination, the same item might get funded twice while other items remain unfunded

## How Does the "Menu" System Work?

### Step 1: List Specific Experiences at Their Real Prices
The couple picks realistic items from their actual trip plan, each with its approximate price:

- A romantic dinner at a nice restaurant: 300 SAR
- A diving excursion: 500 SAR
- A couples' spa day: 400 SAR
- Airport lounge access: 150 SAR
- A city sightseeing tour: 250 SAR

### Step 2: Each Guest Picks and Fully Funds One Experience
Instead of a random transfer, the guest chooses from the available list and fully funds that specific item.

### Step 3: Mark the Item Off Right After It's Funded
As soon as a given experience is funded, it's removed from the list shown to upcoming guests, so it never gets funded twice.

## A Complete Worked Example

Total experience list = 300 + 500 + 400 + 150 + 250 = **1,600 SAR**

- **Guest A** fully funded the romantic dinner (300 SAR) → removed from the list
- **Guests B and C** decided to jointly fund the diving excursion (250 SAR each = 500 SAR) → removed from the list
- **Guest D** fully funded the spa day (400 SAR) → removed from the list

**Remaining on the list**: airport lounge access (150 SAR) + the city tour (250 SAR) = **400 SAR** still available for upcoming guests.

## What If an Item Is Too Expensive for One Guest?

This is exactly what happened with the diving excursion in the example above: several guests can jointly fund one item, as long as:

- **The item is removed from the list only once it's fully funded**, not at the first contribution toward it
- **Remaining guests are shown that the item is "partially funded"** if the contribution is partial, so they know exactly how much is still needed to complete it

## What If More Money Comes In Than the Total Experience List?

- **Add new items to the list**: an extra experience that wasn't originally planned
- **Turn the surplus into a "general honeymoon spending" item**: an open item not tied to a specific experience, to be used freely during the trip

## What If a Guest Wants to Give an Amount That Doesn't Exactly Match an Item?

Allow partial contributions toward any available item, and update the list to show the **remaining** amount for that item instead of its full price, so the next guest knows exactly how much is still needed to complete it.

## A Practical System for Organizing a Menu-Style Honeymoon Fund

### Step 1: Define the Experience List and Prices Before Sending Invitations
Make the list realistic and tied to an actual trip plan, not arbitrary numbers.

### Step 2: Share the List Clearly With Guests
Through a link or a dedicated group that's easy to access, showing only the currently available items.

### Step 3: Update Each Item's Status as Soon as It's Funded
Use a group in an app like Diviso that guests join with one link, and log every contribution and who paid it.

### Step 4: Decide What Happens to a Surplus or New Items After the Wedding
Review the final total raised and decide how to allocate any extra amount.

## Common Mistakes When Organizing a Honeymoon Fund

- **Asking for a generic cash amount with no clear list**: causes awkwardness for the guest and gives no sense of a specific gift
- **Not updating an item's status right after it's funded**: causes the same item to get funded twice by different guests
- **Not clarifying that partial contributions are allowed**: makes a guest with a limited budget avoid contributing altogether
- **Not deciding in advance where a surplus goes**: causes confusion over how to handle any extra amount

## How Diviso Helps Organize a Honeymoon Fund

- ✅ A group the couple invites guests to with one link
- ✅ Logs every contribution and who paid it, with receipt confirmed

## Frequently Asked Questions

### Why is the menu system better than asking for a generic cash amount?
Because it gives the guest the feeling of funding a specific, tangible experience instead of transferring a vague amount, and it prevents accidental duplication since each item is removed from the list the moment it's fully funded.

### What happens if several guests accidentally fund the same item?
If the list is updated immediately after every contribution, it's hard to duplicate an item since it's removed from the displayed list as soon as it's completed, so immediate updating is the key to avoiding this problem.

### What should we do with extra money that exceeds the total experience list?
New items can be added to the list, or the surplus can be turned into a general honeymoon spending item to be used freely without being tied to a specific experience.

## Conclusion

A honeymoon fund doesn't need to be awkward or duplicated. List clear experiences with their prices, update each item's status immediately, and decide in advance where any surplus goes.

**Try Diviso now and log your guests' honeymoon fund contributions clearly.**
    `
  },
  {
    slug: "split-season-ticket-cost-by-games-attended",
    title: "كيف تقسم مجموعة تكلفة اشتراك موسمي (Season Ticket) حسب عدد المباريات لكل شخص؟",
    titleEn: "How Should a Group Split a Shared Season Ticket by Games Attended?",
    description: "عندما يشترك مجموعة أصدقاء في اشتراك موسمي واحد ويتناوبون على حضور المباريات، تُقسم التكلفة حسب عدد المباريات التي حضرها كل شخص فعلياً، مع وزن إضافي للمباريات الكبرى. دليل عملي مع مثال حساب.",
    descriptionEn: "When a group of friends shares one season ticket and takes turns attending games, the cost should be split by how many games each person actually attends, with extra weight for marquee matches. A practical guide with a worked example.",
    keywords: ["تقسيم تكلفة اشتراك موسمي بين الأصدقاء", "مشاركة season ticket بين مجموعة", "تقسيم تذاكر الموسم حسب الحضور", "من يدفع أكثر في اشتراك المباريات المشترك", "تقسيم تكلفة مباريات الديربي بين الأصدقاء", "تنظيم اشتراك موسمي جماعي للمباريات"],
    keywordsEn: ["how to split a season ticket cost with friends", "shared season ticket syndicate split", "splitting games attended in a group season pass", "fair way to split a shared sports season ticket", "weighting marquee games in a ticket split", "organizing a group season ticket arrangement"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-10-02",
    content: `
## الإجابة المختصرة

عندما يشترك مجموعة أصدقاء في شراء اشتراك موسمي واحد (season ticket) يغطي عدة مباريات أو فعاليات، ويتناوبون على الحضور بدل أن يحضر الجميع كل مباراة، الطريقة الأعدل لتقسيم التكلفة هي **حسب عدد المباريات التي حضرها كل شخص فعلياً**، لا بالتساوي بين عدد الأعضاء. ولو كانت بعض المباريات "كبرى" (ديربي، نهائي كأس) أهم وأغلى قيمة من غيرها، يُعطى لها وزن أعلى في الحساب.

## ليش التقسيم بالتساوي بين الأعضاء غير عادل هنا؟

- **كل مباراة لها قيمة استخدام منفصلة**: الاشتراك الموسمي يغطي عدة مباريات، فمن يحضر 6 مباريات يستفيد أكثر من من يحضر 4 فقط
- **المباريات ليست متساوية القيمة بالضرورة**: مباراة ديربي أو نهائي كأس لها طلب وقيمة أعلى من مباراة عادية
- **التقسيم الأعمى (الاشتراك ÷ عدد الأعضاء) يتجاهل الاستخدام الفعلي**: يظلم من يحضر أكثر ويفيد من يحضر أقل على حسابه

## كيف تحسبون التقسيم حسب الحضور بدقة؟

### الخطوة 1: حدّدوا وزن كل مباراة
- **مباراة عادية**: وزن 1
- **مباراة كبرى (ديربي، نهائي، مواجهة قوية)**: وزن 2 (أو أي نسبة تتفق عليها المجموعة مسبقاً)

### الخطوة 2: احسبوا إجمالي "وحدات المباريات" في الاشتراك كله
اجمعوا أوزان كل المباريات التي يغطيها الاشتراك.

### الخطوة 3: احسبوا وحدات كل شخص حسب المباريات التي حضرها فعلياً
اجمعوا أوزان المباريات التي حضرها كل شخص بالتحديد.

### الخطوة 4: اقسموا التكلفة الإجمالية على وحدات الاشتراك، ثم اضربوا في وحدات كل شخص

## مثال عملي كامل

اشتراك موسمي يغطي 10 مباريات بتكلفة إجمالية 2,000 ريال، مباراتان منها "ديربي" بوزن مضاعف:

**إجمالي وحدات الاشتراك** = 8 مباريات عادية (وزن 1) + 2 مباريات ديربي (وزن 2) = 8 + 4 = **12 وحدة**

يتناوب صديقان على حضور كل المباريات (لا يحضران معاً):

- **أحمد**: حضر 6 مباريات، شملت المباراتين الديربي كلتيهما
- **خالد**: حضر 4 مباريات عادية فقط

### حساب وحدات كل شخص
- أحمد: 4 مباريات عادية (وزن 1 لكل واحدة = 4) + 2 ديربي (وزن 2 لكل واحدة = 4) = **8 وحدات**
- خالد: 4 مباريات عادية (وزن 1 لكل واحدة) = **4 وحدات**

**التحقق**: 8 + 4 = 12 وحدة، مطابق لإجمالي وحدات الاشتراك.

### حساب التكلفة
**تكلفة الوحدة الواحدة** = 2,000 ÷ 12 = **166.67 ريال**

- **نصيب أحمد** = 8 × 166.67 = **1,333.33 ريال**
- **نصيب خالد** = 4 × 166.67 = **666.67 ريال**

**التحقق**: 1,333.33 + 666.67 = 2,000 ريال، مطابق للتكلفة الإجمالية.

## ماذا لو لم يحضر أحد مباراة معينة؟

لو اعتذر الجميع عن حضور مباراة ضمن الاشتراك، تبقى تكلفتها **مصروفاً مشتركاً مهدوراً**، ويُقسَّم على الأعضاء حسب نسبة مساهمتهم الأصلية في شراء الاشتراك (عادة بالتساوي عند الشراء)، لا حسب وحدات الحضور، لأنه لا أحد استفاد منها فعلياً.

## ماذا عن الدفعة الأولى قبل معرفة من سيحضر ماذا؟

غالباً يُدفع ثمن الاشتراك كاملاً مقدماً قبل بدء الموسم، فيصعب معرفة توزيع الحضور الفعلي مسبقاً. الحل العملي:

- **يدفع الأعضاء ثمن الاشتراك بالتساوي كدفعة أولية** عند الشراء
- **في نهاية الموسم، تُحسب التسوية النهائية** حسب وحدات الحضور الفعلية، ويُعاد الفرق بين من دفع أكثر من استخدامه الفعلي ومن دفع أقل

## ماذا لو أراد أكثر من شخص حضور نفس المباراة الكبرى؟

اتفقوا مسبقاً على نظام عادل، مثل:

- **التناوب على المباريات الكبرى**: كل شخص يحصل على نصيبه من المباريات المهمة بالتناوب
- **نظام قرعة**: لو تساوى الجميع في الرغبة، تُحسم بقرعة عشوائية معلنة

## خطوات عملية لتنظيم اشتراك موسمي مشترك

### الخطوة 1: اتفقوا على أوزان المباريات قبل بداية الموسم
وثّقوا أي مباريات تُعتبر "كبرى" ووزنها النسبي، حتى لا يختلف أحد على التصنيف لاحقاً.

### الخطوة 2: سجّلوا من حضر كل مباراة فور حدوثها
لا تتركوا هذا للذاكرة في نهاية الموسم — دوّنوه مباشرة بعد كل مباراة، وسجّلوا الدفعة الأولية في تطبيق مثل Diviso مع من دفعها.

### الخطوة 3: صفّوا الحساب في نهاية الموسم حسب وحدات الحضور الفعلية
احسبوا نصيب كل شخص الفعلي، وقارنوه بما دفعه مقدماً، وسوّوا الفرق.

### الخطوة 4: اتفقوا على سياسة المباريات غير المحضورة والمتزاحمة مسبقاً
لتجنب أي نقاش محرج عند حدوثها فعلياً خلال الموسم.

## أخطاء شائعة عند تقسيم اشتراك موسمي مشترك

- **التقسيم بالتساوي بين الأعضاء بغض النظر عن الحضور الفعلي**: يظلم من يحضر أكثر
- **معاملة كل المباريات بنفس القيمة**: يتجاهل الطلب الأعلى على المباريات الكبرى
- **عدم تسجيل الحضور لحظة حدوثه**: يصعّب التسوية النهائية بدقة في نهاية الموسم
- **عدم الاتفاق على المباريات غير المحضورة مسبقاً**: يسبب جدالاً حول من يتحمل تكلفتها

## كيف يساعدكم Diviso في تقسيم اشتراك موسمي مشترك؟

- ✅ قسمة تكلفة الاشتراك بالنسب التي تحسبونها حسب الحضور ووزن كل مباراة
- ✅ تتبع الدفعة الأولية مقابل التسوية النهائية في نهاية الموسم
- ✅ سجل شفاف يوضح نصيب كل شخص بدقة

## أسئلة شائعة

### هل يُقسم الاشتراك الموسمي بالتساوي بين كل الأعضاء؟
لا، الأعدل تقسيمه حسب عدد المباريات التي حضرها كل شخص فعلياً، مع إعطاء وزن أعلى للمباريات الكبرى إن وُجدت، لا بالتساوي بين عدد الأعضاء بغض النظر عن استخدامهم الفعلي.

### كيف نحسب وزن المباريات الكبرى في التقسيم؟
تتفق المجموعة مسبقاً على وزن إضافي (مثل الضعف) للمباريات عالية الطلب كالديربي أو النهائيات، فتُحتسب كوحدتين بدل وحدة واحدة عند حساب نصيب من حضرها.

### ماذا يحدث لتكلفة مباراة لم يحضرها أحد من المجموعة؟
تُعتبر مصروفاً مشتركاً مهدوراً، ويُقسّم على الأعضاء حسب نسبة مساهمتهم الأصلية في شراء الاشتراك، لا حسب وحدات الحضور الفعلية.

## الخلاصة

الاشتراك الموسمي المشترك لا يحتاج جدالاً عند نهاية الموسم إذا اتفقتم على نظام وزن واضح للمباريات وسجّلتم الحضور بدقة من البداية. اتفقوا على الأوزان، سجّلوا كل حضور، وصفّوا الحساب حسب الاستخدام الفعلي.

**جرب Diviso الآن ونظّم تقسيم اشتراككم الموسمي المشترك بعدل بين كل الأصدقاء.**
    `,
    contentEn: `
## Quick Answer

When a group of friends buys one shared season ticket covering several games or events, and they take turns attending instead of everyone going to every game, the fairest way to split the cost is **by the number of games each person actually attends**, not equally between the number of members. If some games are "marquee" matches (a derby, a cup final) worth more than others, they should get a higher weight in the calculation.

## Why Is Splitting Equally Between Members Unfair Here?

- **Each game has its own usage value**: the season ticket covers several games, so whoever attends 6 benefits more than whoever attends only 4
- **Games aren't necessarily equal in value**: a derby or cup final carries higher demand and value than a regular game
- **A blind split (ticket cost ÷ number of members) ignores actual usage**: it unfairly benefits whoever attends less at the expense of whoever attends more

## How to Calculate an Attendance-Based Split Precisely

### Step 1: Define Each Game's Weight
- **A regular game**: weight 1
- **A marquee game (a derby, a final, a big rivalry match)**: weight 2 (or any ratio the group agrees on in advance)

### Step 2: Calculate the Total "Game Units" in the Whole Package
Add up the weights of every game the season ticket covers.

### Step 3: Calculate Each Person's Units by the Games They Actually Attended
Add up the weights of the specific games each person attended.

### Step 4: Divide the Total Cost by the Package's Total Units, Then Multiply by Each Person's Units

## A Complete Worked Example

A season ticket covers 10 games at a total cost of 2,000 SAR, two of which are "derby" games with double weight:

**Total package units** = 8 regular games (weight 1) + 2 derby games (weight 2) = 8 + 4 = **12 units**

Two friends take turns attending every game (never going together):

- **Ahmed**: attended 6 games, including both derby games
- **Khaled**: attended only 4 regular games

### Calculating Each Person's Units
- Ahmed: 4 regular games (weight 1 each = 4) + 2 derby games (weight 2 each = 4) = **8 units**
- Khaled: 4 regular games (weight 1 each) = **4 units**

**Check**: 8 + 4 = 12 units, matching the package's total units.

### Calculating the Cost
**Cost per unit** = 2,000 ÷ 12 = **166.67 SAR**

- **Ahmed's share** = 8 × 166.67 = **1,333.33 SAR**
- **Khaled's share** = 4 × 166.67 = **666.67 SAR**

**Check**: 1,333.33 + 666.67 = 2,000 SAR, matching the total cost.

## What If Nobody Attends a Particular Game?

If everyone skips a game covered by the package, its cost stays a **wasted shared expense**, and it's split among the members according to their original contribution ratio when buying the season ticket (usually equal at purchase time), not by attendance units, since no one actually benefited from it.

## What About the Upfront Payment Before Knowing Who Will Attend What?

The season ticket's full price is usually paid upfront before the season starts, so the actual attendance split isn't known in advance. The practical solution:

- **Members pay for the season ticket equally as an initial deposit** at purchase time
- **At the end of the season, a final settlement is calculated** based on actual attendance units, and the difference is refunded between whoever paid more than their actual usage and whoever paid less

## What If More Than One Person Wants to Attend the Same Marquee Game?

Agree in advance on a fair system, such as:

- **Rotating marquee games**: each person gets their share of the important games on a rotation
- **A lottery system**: if everyone wants it equally, settle it with an announced random draw

## A Practical System for Organizing a Shared Season Ticket

### Step 1: Agree on Game Weights Before the Season Starts
Document which games count as "marquee" and their relative weight, so no one disputes the classification later.

### Step 2: Log Who Attended Each Game Right After It Happens
Don't leave this to memory at the end of the season — note it right after each game, and log the upfront payment and who paid it in an app like Diviso.

### Step 3: Settle the Account at Season's End by Actual Attendance Units
Calculate each person's real share, compare it with what they paid upfront, and settle the difference.

### Step 4: Agree on a Policy for Unattended and Contested Games in Advance
This avoids an awkward discussion when it actually happens during the season.

## Common Mistakes When Splitting a Shared Season Ticket

- **Splitting equally between members regardless of actual attendance**: unfairly penalizes whoever attends more
- **Treating every game as equally valuable**: ignores the higher demand for marquee games
- **Not logging attendance as it happens**: makes an accurate final settlement harder at season's end
- **Not agreeing on unattended or contested games in advance**: causes an argument over who bears the cost

## How Diviso Helps Split a Shared Season Ticket

- ✅ Splits the ticket cost by the percentages you work out from attendance and each game's weight
- ✅ Tracks the initial deposit against the final season-end settlement
- ✅ A transparent record showing each person's exact share

## Frequently Asked Questions

### Is a shared season ticket split equally between all members?
No, it's fairer to split it by the number of games each person actually attended, giving a higher weight to marquee games if any, rather than equally between members regardless of their actual usage.

### How do we calculate the weight of marquee games in the split?
The group agrees in advance on an extra weight (such as double) for high-demand games like derbies or finals, so they count as two units instead of one when calculating the share of whoever attended them.

### What happens to the cost of a game nobody from the group attended?
It's treated as a wasted shared expense and split among members by their original contribution ratio when buying the season ticket, not by actual attendance units.

## Conclusion

A shared season ticket doesn't need an argument at the end of the season if you agree on a clear game-weighting system and log attendance accurately from the start. Agree on the weights, log every attendance, and settle the account by actual usage.

**Try Diviso now and organize your group's shared season ticket split fairly among all your friends.**
    `
  },
  {
    slug: "pet-sitting-co-op-cost-reimbursement-friends",
    title: "كيف تتعاملون مع تكاليف تبادل رعاية الحيوانات بين الأصدقاء؟",
    titleEn: "How to Handle Costs When Trading Pet-Sitting Duties With Friends",
    description: "عندما يتبادل الأصدقاء رعاية حيواناتهم بدل الدفع، لا تُدفع أجرة للرعاية نفسها، لكن أي مصروف فعلي يدفعه الراعي (طوارئ بيطرية، نفاد الطعام) يجب أن يسترده كاملاً من صاحب الحيوان. دليل عملي لتتبع الأرصدة المتبادلة والمصاريف.",
    descriptionEn: "When friends trade pet-sitting instead of paying each other, the sitting itself stays unpaid, but any real expense the sitter covers (an emergency vet visit, running out of food) should be reimbursed in full by the pet's owner. A practical guide to tracking the traded favors and the costs.",
    keywords: ["تبادل رعاية الحيوانات بين الأصدقاء", "من يدفع تكاليف رعاية الحيوان عند السفر", "تعويض مصاريف رعاية القطط والكلاب", "تتبع رصيد تبادل رعاية الحيوانات", "مجموعة رعاية حيوانات متبادلة", "تكاليف الطوارئ البيطرية عند رعاية حيوان صديق"],
    keywordsEn: ["pet-sitting co-op cost sharing", "who pays for pet-sitting expenses with friends", "reimbursing emergency vet costs for a sitter", "tracking traded pet-sitting favors", "friends trading pet care while traveling", "pet-sitting swap expense tracker"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-10-01",
    content: `
## الإجابة المختصرة

عندما يتبادل مجموعة أصدقاء رعاية حيواناتهم الأليفة (كل شخص يرعى حيوان الآخر عند السفر، مقابل أن يرعى الآخر حيوانه لاحقاً)، فالرعاية نفسها **لا تُدفع نقداً** لأنها مبادلة وقت وخدمة بالتساوي، لكن أي مصروف فعلي يدفعه الراعي من جيبه خلال فترة الرعاية (علاج بيطري طارئ، نفاد الطعام) يجب أن يسترده **كاملاً** من صاحب الحيوان، لأن هذا مصروف يخص الحيوان لا خدمة الراعي.

## ليش لا تُدفع أجرة للرعاية المتبادلة؟

نظام "التبادل" (co-op) يقوم على مبدأ المقايضة العادلة:

- **كل شخص يقدّم نفس نوع الخدمة للآخر**: سارة ترعى قطة لينا، ولينا ترعى قطة سارة في مرة قادمة
- **الدفع النقدي يحوّل العلاقة لخدمة مدفوعة**: يفقد التبادل معناه الأساسي كمساعدة متبادلة بين أصدقاء
- **التركيز يكون على عدالة توزيع المصاريف الفعلية، لا على "أجرة" الوقت**

## ما الذي يُعتبر مصروفاً يُسترد كاملاً؟

- **نفاد مستلزمات كان يجب أن يوفرها صاحب الحيوان**: طعام، رمل القطط، أدوية منتظمة
- **علاج بيطري طارئ غير مخطط له**: مرض مفاجئ، إصابة، استشارة بيطرية عاجلة
- **أي مصروف ضروري لصحة الحيوان أو سلامته لم يكن متوقعاً**

## ما الذي لا يُسترد (يبقى على حساب الراعي نفسه)؟

- **هدايا أو ألعاب إضافية يشتريها الراعي بمبادرته الشخصية**: دللة اختيارية لا ضرورة لها
- **تجميل أو خدمات رفاهية غير ضرورية**: مثل صالون تجميل حيوانات أفخم من المعتاد دون طلب صاحب الحيوان
- **وقت الراعي نفسه**: هذا هو جزء المقايضة، لا يُحسب كتكلفة نقدية

## كيف تتبّعون "رصيد" التبادل بين الأصدقاء؟

بدل الاعتماد على الذاكرة لمعرفة من رعى حيوان من ولمدة كم يوم، يُفضَّل سجل واضح:

### مثال عملي
رعت سارة قطة لينا لمدة 5 أيام خلال سفرها. يُسجَّل هذا كـ **5 أيام رعاية مستحقة لسارة من لينا**، تُستخدم عند سفر سارة لاحقاً.

### ماذا لو اختلف مستوى الرعاية المطلوبة؟
لو كان حيوان أحدهم يحتاج زيارتين يومياً (كلب يحتاج تمشية صباحية ومسائية) بينما حيوان الآخر يحتاج زيارة واحدة فقط (قطة)، يُحوَّل الرصيد حسب **عدد الزيارات الفعلية**، لا عدد الأيام فقط:

- رعاية كلب بزيارتين يومياً لمدة 3 أيام = 6 زيارات
- رعاية قطة بزيارة واحدة يومياً لمدة 6 أيام = 6 زيارات

هذا يجعل التبادل عادلاً فعلياً، رغم اختلاف عدد الأيام الظاهر بين الحالتين.

## مثال عملي على استرداد المصاريف

خلال رعاية سارة لقطة لينا، حدث التالي:

- نفد رمل القطط، فاضطرت سارة لشراء كيس جديد بـ 45 ريال
- شعرت القطة بإسهال خفيف، فأخذتها سارة لعيادة بيطرية بتكلفة 120 ريال

**إجمالي المصروف المستحق لسارة** = 45 + 120 = **165 ريال**، تسترده من لينا فوراً، بشكل منفصل تماماً عن حساب "أيام الرعاية المتبادلة" الذي يبقى بلا تحويل نقدي.

## لماذا يجب فصل حساب المصاريف عن حساب الوقت المتبادل؟

خلط الاثنين يسبب التباساً: لو حاولتم "تعويض" المصاريف بأيام رعاية إضافية بدل النقد، يصعب حساب القيمة العادلة لكل طرف. الأفضل:

- **حساب المصاريف**: نقدي، يُسوَّى فوراً أو خلال أيام قليلة
- **حساب أيام/زيارات الرعاية**: رصيد منفصل يُستخدم عند الحاجة لاحقاً، بلا مقابل نقدي

## خطوات عملية لتنظيم مجموعة رعاية الحيوانات المتبادلة

### الخطوة 1: اتفقوا على قائمة المصاريف القابلة للاسترداد مسبقاً
حددوا كتابياً ما يُعتبر "ضرورياً" وما يُعتبر "اختيارياً" قبل أول تبادل فعلي.

### الخطوة 2: سجّلوا كل مصروف بإيصاله فور حدوثه
لا تنتظروا حتى عودة صاحب الحيوان لتذكر المبلغ من الذاكرة.

### الخطوة 3: احتفظوا بسجل منفصل لرصيد أيام/زيارات الرعاية
استخدم تطبيق مثل Diviso لإنشاء مجموعة مخصصة لأصدقاء التبادل وتسجيل المصاريف النقدية فيها، واحتفظوا برصيد أيام الرعاية في ملاحظة منفصلة.

### الخطوة 4: راجعوا الرصيد دورياً
تأكدوا أن التبادل متوازن مع مرور الوقت، لا أن يرعى شخص واحد أكثر من غيره باستمرار دون تعويض.

## أخطاء شائعة عند تبادل رعاية الحيوانات

- **محاولة تحويل التبادل لعلاقة مدفوعة بالكامل**: يفقد الفكرة الأساسية للتعاون بين الأصدقاء
- **عدم استرداد المصاريف الفعلية لأنها "تفاصيل صغيرة"**: تتراكم هذه التفاصيل وتسبب شعوراً بالغبن لاحقاً
- **الاعتماد على الذاكرة لحساب أيام الرعاية المتبادلة**: يصعب تذكر من رعى حيوان من ولمدة كم بعد أشهر
- **خلط حساب المصاريف بحساب الوقت المتبادل**: يعقّد تسوية كل منهما بشكل مستقل

## كيف يساعدكم Diviso في تنظيم مجموعة رعاية الحيوانات المتبادلة؟

- ✅ إنشاء مجموعة مخصصة لأصدقاء تبادل الرعاية
- ✅ تسجيل كل مصروف فعلي لاسترداد سريع من صاحب الحيوان
- ✅ تسجيل الدفع وتأكيد الاستلام

## أسئلة شائعة

### هل يُدفع مقابل نقدي لوقت رعاية الحيوان في نظام التبادل؟
لا، وقت الرعاية نفسه جزء من المقايضة العادلة بين الأصدقاء ولا يُحسب نقداً، أما المصاريف الفعلية التي يدفعها الراعي من جيبه فتُسترد كاملة من صاحب الحيوان.

### ما الفرق بين مصروف يُسترد ومصروف لا يُسترد؟
المصروف الضروري لصحة الحيوان أو استمرار رعايته الأساسية (طعام نفد، علاج طارئ) يُسترد كاملاً، بينما أي دلال أو رفاهية اختيارية يشتريها الراعي بمبادرته الشخصية تبقى على حسابه هو.

### كيف نحسب الرصيد المتبادل إذا اختلف مستوى الرعاية المطلوبة بين الحيوانات؟
حوّلوا الرصيد حسب عدد الزيارات الفعلية لا عدد الأيام فقط، فحيوان يحتاج زيارتين يومياً يُحتسب بضعف رصيد حيوان يحتاج زيارة واحدة فقط لنفس عدد الأيام.

## الخلاصة

تبادل رعاية الحيوانات بين الأصدقاء لا يحتاج تعقيداً إذا فصلتم بين حساب المصاريف الفعلية وحساب الوقت المتبادل. سجّلوا كل مصروف بوضوح، واحتفظوا برصيد منفصل لأيام الرعاية.

**جرب Diviso الآن ونظّم مصاريف مجموعة تبادل رعاية حيواناتكم بعدل بين كل الأصدقاء.**
    `,
    contentEn: `
## Quick Answer

When a group of friends trades pet-sitting duties (each person watches another's pet while they travel, in exchange for the same favor later), the sitting itself **isn't paid for in cash**, since it's an equal trade of time and effort, but any real out-of-pocket expense the sitter covers during the stay (an emergency vet visit, running out of food) should be reimbursed **in full** by the pet's owner, since that expense belongs to the pet, not to the sitter's service.

## Why Doesn't Traded Pet-Sitting Involve Payment?

A pet-sitting co-op runs on fair barter:

- **Each person provides the same kind of service to the other**: Sara watches Lina's cat, and Lina watches Sara's cat next time
- **Cash payment turns the relationship into a paid service**: it loses its basic meaning as mutual help between friends
- **The focus stays on fairly splitting actual expenses, not "paying" for time**

## What Counts as a Fully Reimbursable Expense?

- **Running out of supplies the owner should have provided**: food, cat litter, regular medication
- **An unplanned emergency vet visit**: a sudden illness, an injury, an urgent vet consultation
- **Any necessary expense for the pet's health or safety that wasn't expected**

## What Isn't Reimbursed (Stays on the Sitter's Own Account)?

- **Extra gifts or toys the sitter buys on their own initiative**: optional spoiling that wasn't necessary
- **Unnecessary pampering or luxury services**: like a fancier pet grooming session than usual without the owner asking for it
- **The sitter's own time**: that's the part of the trade itself, not something counted as a cash cost

## How Do You Track the "Balance" of Favors Between Friends?

Instead of relying on memory to know who watched whose pet and for how long, a clear log is better:

### A Worked Example
Sara watched Lina's cat for 5 days during her trip. This is logged as **5 days of sitting owed to Sara from Lina**, to be used when Sara travels later.

### What If the Level of Care Needed Differs?
If one person's pet needs two visits a day (a dog needing a morning and evening walk) while another's needs only one (a cat), the balance should be converted by **actual number of visits**, not just days:

- Watching a dog with two visits a day for 3 days = 6 visits
- Watching a cat with one visit a day for 6 days = 6 visits

This makes the trade genuinely fair, even though the number of days looks different between the two cases.

## A Worked Example of Reimbursing Expenses

While Sara was watching Lina's cat, the following happened:

- The cat litter ran out, so Sara had to buy a new bag for 45 SAR
- The cat had mild diarrhea, so Sara took her to a vet clinic at a cost of 120 SAR

**Total expense owed to Sara** = 45 + 120 = **165 SAR**, reimbursed by Lina right away, kept completely separate from the "traded sitting days" balance, which stays with no cash exchanged.

## Why Should Expenses Be Tracked Separately From Traded Time?

Mixing the two causes confusion: if you try to "compensate" expenses with extra sitting days instead of cash, it becomes hard to calculate a fair value for each side. It's better to:

- **Track expenses**: in cash, settled immediately or within a few days
- **Track sitting days/visits**: a separate balance used whenever needed later, with no cash involved

## A Practical System for Organizing a Pet-Sitting Co-op

### Step 1: Agree on the List of Reimbursable Expenses in Advance
Document in writing what counts as "necessary" versus "optional" before the first actual trade happens.

### Step 2: Log Every Expense With Its Receipt As It Happens
Don't wait until the owner returns to recall the amount from memory.

### Step 3: Keep a Separate Record of the Sitting Days/Visits Balance
Use an app like Diviso to create a dedicated group for the trading friends and log the cash expenses there, and keep the sitting-days balance in a separate note.

### Step 4: Review the Balance Periodically
Make sure the trade stays balanced over time, and that one person isn't consistently sitting more than others without being compensated.

## Common Mistakes When Trading Pet-Sitting

- **Trying to turn the trade into a fully paid relationship**: loses the basic idea of mutual help between friends
- **Not reimbursing actual expenses because they seem like "small details"**: these add up over time and cause resentment later
- **Relying on memory to calculate traded sitting days**: hard to remember who watched whose pet and for how long months later
- **Mixing the expense account with the traded-time account**: complicates settling each one independently

## How Diviso Helps Organize a Pet-Sitting Co-op

- ✅ Creates a dedicated group for friends trading pet-sitting duties
- ✅ Logs every real expense for quick reimbursement from the pet's owner
- ✅ Records each payment and confirms receipt

## Frequently Asked Questions

### Is pet-sitting time paid for in cash in a co-op arrangement?
No, the sitting time itself is part of the fair trade between friends and isn't counted in cash, while actual expenses the sitter pays out of pocket are reimbursed in full by the pet's owner.

### What's the difference between a reimbursable expense and a non-reimbursable one?
An expense necessary for the pet's health or basic care (food that ran out, an emergency treatment) is fully reimbursed, while any optional spoiling or luxury the sitter chose on their own stays on their own account.

### How do you calculate the traded balance if the level of care needed differs between pets?
Convert the balance by the actual number of visits, not just days, so a pet needing two visits a day counts for double the balance of a pet needing just one visit a day over the same number of days.

## Conclusion

Trading pet-sitting between friends doesn't need to be complicated if you separate the real-expense account from the traded-time account. Log every expense clearly, and keep a separate balance for sitting days.

**Try Diviso now and organize your pet-sitting co-op's expenses fairly among all your friends.**
    `
  },
  {
    slug: "split-school-van-driver-cost-between-families",
    title: "تقسيم تكلفة باص المدرسة أو السائق الخاص بين العائلات: حسب عدد الأطفال بمثال شهري",
    titleEn: "Splitting a Shared School Van or Driver Between Families: By Number of Children, With a Monthly Example",
    description: "كم تدفع كل عائلة في باص المدرسة المشترك؟ القسمة حسب عدد الأطفال لا العائلات، مع مثال شهري، وكيف تتعاملون مع الغياب والانضمام بعد بداية الشهر.",
    descriptionEn: "How much should each family pay for a shared school van? Split by number of children, not families — with a monthly example and how to handle absences and late joiners.",
    keywords: ["تقسيم تكلفة سائق المدرسة بين العائلات", "من يدفع أكثر في باص المدرسة الخاص", "تقسيم فاتورة سائق المدرسة الشهرية", "كم نصيب كل طفل من تكلفة الباص", "غياب الطفل عن باص المدرسة هل يدفع", "تنظيم توصيل مدرسة مشترك بين الجيران"],
    keywordsEn: ["how to split a shared school van cost", "school driver monthly fee split between families", "cost per child for a private school van", "does a child pay if absent from the school van", "organizing a shared school carpool for kids", "splitting a hired driver's salary between neighbors"],
    category: "guides",
    readTime: 6,
    publishDate: "2026-09-30",
    updatedDate: "2026-12-03",
    content: `
## الإجابة المختصرة

عندما تشترك عدة عائلات في توظيف سائق خاص أو باص صغير لتوصيل أطفالهم للمدرسة، الطريقة الأعدل لتقسيم التكلفة الشهرية هي **حسب عدد الأطفال لكل عائلة**، لا بالتساوي بين عدد العائلات، لأن كل مقعد محجوز في الباص يمثل وحدة التكلفة الفعلية بغض النظر عن عدد العائلات المشتركة. العائلة التي لديها طفلان تدفع ضعف العائلة التي لديها طفل واحد.

## ليش التقسيم حسب عدد الأطفال أعدل من التقسيم بين العائلات؟

- **المقعد هو وحدة التكلفة، لا العائلة**: الباص أو السائق يخصص مقعداً لكل طفل، فتكلفة نقل طفلين من عائلة واحدة تساوي تكلفة نقل طفلين من عائلتين مختلفتين
- **عدد الأطفال يختلف كثيراً بين العائلات**: عائلة بثلاثة أطفال في المدرسة نفسها مقابل عائلة بطفل واحد
- **التقسيم بين العائلات فقط يظلم العائلات الأصغر**: لو قُسّمت التكلفة على 5 عائلات بالتساوي بغض النظر عن عدد الأطفال، ستدفع العائلة صاحبة الطفل الواحد نفس مبلغ العائلة صاحبة الثلاثة أطفال

## مثال عملي على الحساب

5 عائلات تشترك في توظيف سائق خاص، بتكلفة شهرية إجمالية (راتب السائق + وقود + صيانة الباص) = 2,400 ريال، وعدد الأطفال إجمالاً 8 أطفال:

**تكلفة المقعد الواحد** = 2,400 ÷ 8 = **300 ريال شهرياً لكل طفل**

- عائلة لديها طفلان في الباص: تدفع 300 × 2 = **600 ريال**
- عائلة لديها طفل واحد: تدفع 300 × 1 = **300 ريال**

## ماذا لو غاب طفل عن الباص لعدة أيام (مرض، سفر)؟

هذه نقطة تختلف جوهرياً عن تقسيم تكلفة كارپول الوقود اليومي بين الكبار (الذي يُحسب بالرحلة الفعلية). في حالة سائق أو باص المدرسة:

- **يبقى المقعد محجوزاً حتى لو غاب الطفل**: السائق يخصص له مقعداً ومساراً ثابتاً بغض النظر عن حضوره الفعلي
- **القاعدة الشائعة: يستمر دفع النصيب الكامل**: لأن الغياب القصير أو المتقطع لا يقلل تكلفة السائق الثابتة (راتبه لا يتغير)
- **استثناء واحد شائع**: الغياب الطويل جداً (شهر كامل مثلاً بسبب سفر العائلة) قد يُتفق على خصم جزئي أو استبدال مؤقت بطفل آخر، لكن هذا يحتاج اتفاقاً صريحاً مسبقاً بين العائلات، لا افتراضاً تلقائياً

## ماذا لو انضمت عائلة جديدة أو انسحبت عائلة في منتصف الشهر؟

### انضمام عائلة جديدة
تُحسب حصتها بالتناسب مع عدد أيام الدراسة المتبقية من الشهر فقط، لا بالشهر الكامل.

### انسحاب عائلة
يجب إعادة حساب تكلفة المقعد الواحد على العائلات المتبقية، لأن إجمالي التكلفة الثابتة (راتب السائق) لا ينخفض بانخفاض عدد الأطفال، بل يُعاد توزيعها على عدد أقل.

### مثال
لو انسحبت العائلة صاحبة الطفلين من المثال السابق، يتبقى 6 أطفال من نفس التكلفة الإجمالية 2,400 ريال:

**تكلفة المقعد الجديدة** = 2,400 ÷ 6 = **400 ريال شهرياً لكل طفل** (بدل 300 ريال)

هذا يعني ارتفاع نصيب كل عائلة متبقية، وهي نقطة يجب أن تعرفها كل العائلات مسبقاً حتى لا تُفاجأ بها.

## ماذا عن بدل الانتظار أو المسارات الإضافية؟

لو طلبت عائلة واحدة توقفاً إضافياً أو مساراً أطول (منزل بعيد عن مسار الباص الأساسي)، يمكن الاتفاق على:

- **بدل مسافة إضافي**: تلك العائلة فقط تدفع فرقاً بسيطاً يعكس الوقت أو الوقود الإضافي
- **بقاء التكلفة الأساسية مشتركة**: التكلفة الأساسية (راتب السائق ومسار الأطفال الرئيسي) تبقى مقسّمة حسب عدد الأطفال كالمعتاد

## خطوات عملية لتنظيم توصيل المدرسة المشترك

### الخطوة 1: وثّقوا التكلفة الشهرية الإجمالية وعدد الأطفال المشتركين
حدّدوا هذين الرقمين بوضوح قبل بداية كل فصل دراسي.

### الخطوة 2: اتفقوا على سياسة الغياب مسبقاً
هل يُخصم شيء عند غياب طويل؟ حددوا القاعدة قبل حدوث أي غياب فعلي.

### الخطوة 3: سجّلوا الفاتورة الشهرية في مجموعة مخصصة
استخدم تطبيق مثل Diviso لإنشاء مجموعة بين العائلات المشتركة، وقسمة الفاتورة بالنسب حسب عدد أطفال كل عائلة.

### الخطوة 4: أعيدوا الحساب فوراً عند تغيّر عدد الأطفال
انضمام أو انسحاب أي عائلة يجب أن يُحدَّث في الحساب الشهري التالي مباشرة.

## أخطاء شائعة عند تقسيم تكلفة سائق المدرسة

- **التقسيم بالتساوي بين العائلات بغض النظر عن عدد الأطفال**: يظلم العائلات صاحبة الطفل الواحد أو الاثنين مقابل العائلات الأكبر
- **عدم توضيح سياسة الغياب من البداية**: يسبب نقاشاً محرجاً عند أول غياب طويل لأحد الأطفال
- **عدم إعادة حساب تكلفة المقعد عند انسحاب عائلة**: يترك العائلات المتبقية تدفع أقل من التكلفة الفعلية، فيضطر السائق أو منظم الترتيب للمطالبة بفرق غير متوقع
- **خلط بدل المسار الإضافي بالتكلفة الأساسية المشتركة**: يجعل حساب نصيب كل عائلة غير دقيق

## كيف يساعدكم Diviso في تنظيم تكلفة توصيل المدرسة المشترك؟

- ✅ قسمة الفاتورة الشهرية بالنسب حسب عدد أطفال كل عائلة
- ✅ تسجيل بدل المسار الإضافي كمصروف منفصل على العائلة المعنية فقط
- ✅ سجل شفاف يوضح نصيب كل عائلة والدفعات الشهرية

## أسئلة شائعة

### هل تُقسم تكلفة سائق المدرسة بالتساوي بين العائلات المشتركة؟
لا، الأعدل تقسيمها حسب عدد الأطفال لكل عائلة، لأن كل مقعد في الباص يمثل وحدة التكلفة الفعلية، فالعائلة صاحبة طفلين تدفع ضعف العائلة صاحبة طفل واحد.

### هل يدفع الطفل الغائب لعدة أيام نصيبه كاملاً؟
نعم عادة، لأن المقعد يبقى محجوزاً له بغض النظر عن حضوره الفعلي، وراتب السائق الثابت لا يتغير مع غياب قصير أو متقطع، إلا إذا اتفقت العائلات مسبقاً على استثناء للغياب الطويل جداً.

### ماذا يحدث لتكلفة كل عائلة إذا انسحبت عائلة أخرى من الترتيب؟
تزداد تكلفة المقعد الواحد للعائلات المتبقية، لأن التكلفة الثابتة الإجمالية تُقسّم الآن على عدد أطفال أقل، ويجب توضيح هذه النقطة للجميع مسبقاً لتجنب المفاجأة.

## الخلاصة

تنظيم توصيل المدرسة المشترك بين العائلات لا يحتاج نقاشاً متكرراً كل شهر. اتفقوا على التقسيم حسب عدد الأطفال، وضّحوا سياسة الغياب والانسحاب مسبقاً، ووثّقوا كل دفعة بوضوح.

**جرب Diviso الآن ونظّم تقسيم تكلفة توصيل أطفالكم للمدرسة بعدل بين كل العائلات.**
    `,
    contentEn: `
## Quick Answer

When several families share the cost of hiring a private driver or small van to take their children to school, the fairest way to split the monthly cost is **by the number of children per family**, not equally between the number of families, since each reserved seat on the van is the real cost unit regardless of how many families are sharing it. A family with two children pays double what a family with one child pays.

## Why Is Splitting by Number of Children Fairer Than Splitting by Family?

- **The seat is the cost unit, not the family**: the van or driver allocates a seat to each child, so transporting two children from one family costs the same as transporting two children from two different families
- **The number of children varies a lot between families**: a family with three children at the same school versus a family with just one
- **Splitting only between families unfairly penalizes smaller families**: if the cost were split equally across 5 families regardless of child count, the single-child family would pay the same as the three-child family

## A Worked Example of the Calculation

5 families share the cost of hiring a private driver, at a total monthly cost (driver's salary + fuel + van maintenance) of 2,400 SAR, with 8 children total:

**Cost per seat** = 2,400 ÷ 8 = **300 SAR per child per month**

- A family with two children on the van: pays 300 × 2 = **600 SAR**
- A family with one child: pays 300 × 1 = **300 SAR**

## What If a Child Misses the Van for Several Days (Illness, Travel)?

This is fundamentally different from splitting a daily adult carpool's fuel cost (which is calculated per actual trip). For a school driver or van:

- **The seat stays reserved even if the child is absent**: the driver allocates them a fixed seat and route regardless of actual attendance
- **The common rule: the full share keeps being paid**: since a short or intermittent absence doesn't reduce the driver's fixed cost (their salary doesn't change)
- **One common exception**: a very long absence (a full month, for example, due to family travel) may be agreed to warrant a partial discount or a temporary swap with another child, but this needs an explicit prior agreement between the families, not an automatic assumption

## What If a New Family Joins or One Withdraws Mid-Month?

### A New Family Joins
Their share is calculated proportionally to only the remaining school days in the month, not the full month.

### A Family Withdraws
The cost per seat must be recalculated among the remaining families, since the total fixed cost (the driver's salary) doesn't drop just because there are fewer children — it gets redistributed over a smaller number.

### An Example
If the two-child family from the earlier example withdraws, 6 children remain from the same total cost of 2,400 SAR:

**New cost per seat** = 2,400 ÷ 6 = **400 SAR per child per month** (up from 300 SAR)

This means each remaining family's share goes up — something all families should know in advance so it isn't a surprise.

## What About a Waiting Allowance or Extra Route Detours?

If one family requests an extra stop or a longer route (a home far from the van's main route), it can be agreed that:

- **An extra distance allowance**: only that family pays a small additional amount reflecting the extra time or fuel
- **The base cost stays shared**: the base cost (the driver's salary and the main children's route) stays split by number of children as usual

## A Practical System for Organizing a Shared School Run

### Step 1: Document the Total Monthly Cost and the Number of Children Sharing It
Establish these two figures clearly before each school term starts.

### Step 2: Agree on an Absence Policy in Advance
Is anything discounted for a long absence? Decide the rule before any actual absence happens.

### Step 3: Log the Monthly Bill in a Dedicated Group
Use an app like Diviso to create a group between the sharing families and split the bill by percentages based on each family's number of children.

### Step 4: Recalculate Immediately When the Number of Children Changes
A family joining or withdrawing should be reflected in the very next monthly calculation.

## Common Mistakes When Splitting a School Driver's Cost

- **Splitting equally between families regardless of child count**: unfairly penalizes families with one or two children compared to larger ones
- **Not clarifying the absence policy from the start**: causes an awkward discussion at the first long absence of a child
- **Not recalculating the cost per seat when a family withdraws**: leaves the remaining families paying less than the actual cost, forcing an unexpected demand for the difference from the driver or organizer
- **Mixing an extra-route allowance into the shared base cost**: makes each family's share inaccurate

## How Diviso Helps Organize a Shared School Run's Cost

- ✅ Splits the monthly bill by percentages based on each family's number of children
- ✅ Logs an extra-route allowance as a separate expense charged only to the family that requested it
- ✅ A transparent record showing each family's share and monthly payments

## Frequently Asked Questions

### Is a shared school driver's cost split equally between the participating families?
No, it's fairer to split it by the number of children per family, since each seat on the van represents the real cost unit, so a family with two children pays double what a family with one child pays.

### Does a child who's absent for several days still pay their full share?
Usually yes, since their seat stays reserved regardless of actual attendance, and the driver's fixed salary doesn't change for a short or intermittent absence, unless the families have agreed in advance on an exception for a very long absence.

### What happens to each family's cost if another family withdraws from the arrangement?
The cost per seat increases for the remaining families, since the total fixed cost is now split over fewer children, and this point should be made clear to everyone in advance to avoid surprise.

## Conclusion

Organizing a shared school run between families doesn't need a recurring monthly argument. Agree to split by number of children, clarify the absence and withdrawal policy in advance, and log every payment clearly.

**Try Diviso now and organize your children's shared school run cost fairly among all the families.**
    `
  },
  {
    slug: "split-family-eidiya-pool-nieces-nephews",
    title: "كيف يجمع الإخوة العيدية لأبناء العائلة في صندوق واحد بعدل؟",
    titleEn: "How Should Siblings Pool Eidiya Money for Nieces and Nephews?",
    description: "بدل أن يعطي كل عم أو خال عيدية مختلفة حسب دخله فيشعر الأطفال بالتفاوت، تجمع العائلة صندوق عيدية مشترك بمساهمة كل شخص حسب دخله، ويُوزَّع بالتساوي لكل طفل حسب فئته العمرية. دليل عملي مع مثال حساب.",
    descriptionEn: "Instead of each aunt or uncle giving a different Eidiya amount based on their own income and children noticing the gap, families can pool a shared Eidiya fund with income-proportional contributions and an equal, age-tiered payout per child. A practical guide with a worked example.",
    keywords: ["تجميع العيدية بين الإخوة", "صندوق عيدية مشترك للعائلة", "توزيع العيدية بالتساوي على الأطفال", "كم عيدية لكل طفل حسب العمر", "تقسيم مساهمة العيدية حسب الدخل", "تنظيم عيدية العيد بين الأعمام والأخوال"],
    keywordsEn: ["how to pool eidiya money for family", "shared eid gift fund for nieces and nephews", "splitting eidiya contribution by income", "equal eidiya payout for cousins", "organizing eid money for extended family", "age-based eidiya amounts for children"],
    category: "guides",
    readTime: 6,
    publishDate: "2026-09-29",
    content: `
## الإجابة المختصرة

بدل أن يعطي كل عم أو خال عيدية مختلفة لأبناء إخوته حسب دخله الشخصي، مما يجعل بعض الأطفال يلاحظون تفاوتاً في المبلغ بينهم وبين أبناء عمومتهم، يمكن للإخوة تجميع **صندوق عيدية مشترك**: كل شخص يساهم في الصندوق بنسبة تعادل دخله، بينما يُوزَّع المبلغ على كل الأطفال **بالتساوي** حسب فئتهم العمرية، بغض النظر عن مساهمة والدهم في الصندوق.

## ليش يسبب توزيع العيدية الفردي إحراجاً؟

- **تفاوت واضح بين الأطفال**: طفل يستلم 200 ريال من عمه بينما ابن عمه يستلم 50 ريال فقط من عم آخر أقل دخلاً
- **مقارنات محرجة بين الأطفال أنفسهم**: الأطفال يقارنون مبالغهم أثناء العيد مباشرة
- **ضغط غير معلن على الأعمام والأخوال الأقل دخلاً**: يشعرون بالحرج من إعطاء مبلغ أقل أمام بقية العائلة

## كيف يعمل صندوق العيدية المشترك؟

### المبدأ الأساسي
**فصل المساهمة عن التوزيع**: كل شخص يساهم في الصندوق حسب قدرته المالية (دخله)، لكن كل الأطفال يستلمون نفس المبلغ حسب فئتهم العمرية، بغض النظر عن مساهمة والدهم تحديداً.

### الخطوة 1: حددوا فئات العمر ومبلغ كل فئة
مثال:
- الأطفال دون 7 سنوات: 100 ريال لكل طفل
- الأطفال من 7 سنوات فأكثر: 150 ريال لكل طفل

### الخطوة 2: احسبوا إجمالي المبلغ المطلوب للصندوق
اجمعوا عدد الأطفال في كل فئة عمرية عبر كل العائلة، واضربوا في مبلغ الفئة.

### الخطوة 3: وزّعوا المساهمة على الإخوة حسب نسبة الدخل
كل شخص يساهم بنسبة دخله من مجموع دخل كل المساهمين.

## مثال عملي كامل

3 إخوة يجمعون عيدية لأبناء إخوتهم (6 أطفال إجمالاً):

- الأخ أ لديه طفلان: عمر 5 وعمر 9
- الأخ ب لديه طفل واحد: عمر 3
- الأخ ج لديه 3 أطفال: أعمار 6، 10، 12

### حساب إجمالي المبلغ المطلوب
بأسعار الفئات (100 ريال دون 7 سنوات، 150 ريال 7 سنوات فأكثر):

- أطفال أ: طفل عمر 5 (100) + طفل عمر 9 (150) = 250 ريال
- أطفال ب: طفل عمر 3 (100) = 100 ريال
- أطفال ج: طفل عمر 6 (100) + طفل عمر 10 (150) + طفل عمر 12 (150) = 400 ريال

**إجمالي الصندوق المطلوب** = 250 + 100 + 400 = **750 ريال**

### حساب مساهمة كل أخ حسب الدخل
الأخ أ يكسب 15,000 ريال، الأخ ب يكسب 10,000 ريال، الأخ ج يكسب 8,000 ريال. مجموع الدخل = 33,000 ريال:

- نسبة أ = 15,000 ÷ 33,000 = 45.45% → يساهم بـ 341 ريال
- نسبة ب = 10,000 ÷ 33,000 = 30.30% → يساهم بـ 227 ريال
- نسبة ج = 8,000 ÷ 33,000 = 24.24% → يساهم بـ 182 ريال

**التحقق**: 341 + 227 + 182 = 750 ريال، مطابق لإجمالي الصندوق المطلوب.

### النقطة الأهم: التوزيع لا علاقة له بمن ساهم بكم
رغم أن الأخ ج ساهم بأقل مبلغ (182 ريال)، فإن أطفاله الثلاثة يستلمون عيديتهم كاملة حسب فئتهم العمرية (100، 150، 150 ريال) تماماً كأطفال بقية الإخوة، لأن التوزيع من الصندوق المشترك لا من مساهمة والدهم تحديداً.

## ماذا لو أراد أحد الإخوة المساهمة بأكثر من نصيبه؟

هذا مسموح تماماً ومرحّب به: الشخص الأكثر قدرة مالياً يمكنه التبرع بمبلغ إضافي للصندوق دون أن يزيد ذلك من عيدية أطفاله تحديداً، بل يذهب الفائض لصالح كل الأطفال بالتساوي (مثلاً برفع فئة العمر قليلاً للجميع، أو الاحتفاظ به كرصيد للعام القادم).

## خطوات عملية لتنظيم صندوق العيدية

### الخطوة 1: اتفقوا على فئات العمر ومبالغها قبل العيد بوقت كافٍ
لا تتركوا هذا القرار لليلة العيد، حتى يتسنى لكل شخص تجهيز مساهمته.

### الخطوة 2: اجمعوا المساهمات في مجموعة أو حساب مخصص
استخدم تطبيق مثل Diviso لإنشاء مجموعة عائلية مخصصة لصندوق العيدية، منفصلة عن أي حسابات عائلية أخرى.

### الخطوة 3: عيّنوا شخصاً مسؤولاً عن التوزيع الفعلي يوم العيد
لتفادي فوضى توزيع منفصل من كل عم وخال في نفس الوقت.

### الخطوة 4: راجعوا فئات العمر والمبالغ كل عام
مع تغيّر أعمار الأطفال وانضمام مواليد جدد، حدّثوا القائمة سنوياً.

## أخطاء شائعة عند تنظيم عيدية العائلة

- **ترك كل شخص يعطي عيديته بشكل منفصل دون تنسيق**: يخلق التفاوت المحرج بين الأطفال
- **عدم فصل المساهمة عن التوزيع**: يجعل بعض الآباء يشعرون أن أطفالهم "يستحقون أقل" لأن مساهمتهم أقل
- **عدم تحديث فئات العمر سنوياً**: يجعل الحساب غير دقيق مع نمو الأطفال أو ولادة أطفال جدد
- **عدم توثيق من ساهم بكم**: يصعّب معرفة إن كانت المساهمات متناسبة فعلاً مع الدخل المتفق عليه

## كيف يساعدكم Diviso في تنظيم صندوق العيدية العائلي؟

- ✅ إنشاء مجموعة عائلية مخصصة لصندوق العيدية منفصلة عن الحسابات الأخرى
- ✅ قسمة الصندوق بالنسب المتفق عليها حسب دخل كل شخص
- ✅ سجل شفاف يوضح من ساهم بكم دون التأثير على عدالة التوزيع

## أسئلة شائعة

### هل يستلم كل الأطفال نفس مبلغ العيدية بغض النظر عن مساهمة والدهم؟
نعم، هذه هي الفكرة الأساسية: يُفصل مبلغ التوزيع عن نسبة المساهمة، فيستلم كل طفل مبلغاً موحداً حسب فئته العمرية، بغض النظر عن مقدار ما ساهم به والده في الصندوق.

### كيف نحدد فئات العمر ومبالغها؟
تتفق العائلة على عدد الفئات العمرية (عادة فئتان أو ثلاث) والمبلغ المناسب لكل فئة قبل العيد، ويمكن تحديث هذه المبالغ سنوياً حسب الميزانية المتاحة.

### ماذا لو أراد أحد الإخوة المساهمة بأكثر من نصيبه المحسوب؟
يمكنه ذلك، لكن الفائض يذهب لصالح جميع الأطفال بالتساوي (مثل رفع مبلغ الفئة العمرية للجميع)، لا لزيادة عيدية أطفاله هو تحديداً فقط.

## الخلاصة

العيدية لا تحتاج أن تكون مصدر مقارنة محرجة بين أبناء العائلة. اجمعوا صندوقاً مشتركاً بمساهمة حسب الدخل، ووزّعوا المبلغ بالتساوي حسب الفئة العمرية بغض النظر عمن ساهم بكم.

**جرب Diviso الآن ونظّم صندوق عيدية عائلتكم بعدل بين كل الأطفال.**
    `,
    contentEn: `
## Quick Answer

Instead of each aunt or uncle giving a different Eidiya amount to their nieces and nephews based on their own income, which makes some children notice a gap with their cousins, siblings can pool a **shared Eidiya fund**: each person contributes to the fund in proportion to their income, while the amount is distributed to all the children **equally** by age tier, regardless of how much their own parent contributed to the fund.

## Why Does Giving Eidiya Individually Cause Awkwardness?

- **A clear gap between children**: one child gets 200 SAR from their uncle while their cousin gets only 50 SAR from another, lower-earning uncle
- **Awkward comparisons among the children themselves**: kids compare their amounts right there during the Eid gathering
- **Unspoken pressure on lower-earning aunts and uncles**: they feel embarrassed giving a smaller amount in front of the rest of the family

## How Does a Shared Eidiya Fund Work?

### The Core Principle
**Separate contribution from distribution**: each person contributes to the fund according to their financial capacity (income), but every child receives the same amount based on their age tier, regardless of exactly how much their own parent contributed.

### Step 1: Define Age Tiers and Each Tier's Amount
For example:
- Children under 7: 100 SAR per child
- Children 7 and older: 150 SAR per child

### Step 2: Calculate the Total Amount the Fund Needs
Add up the number of children in each age tier across the whole family, and multiply by that tier's amount.

### Step 3: Distribute the Contribution Among Siblings by Income Ratio
Each person contributes a percentage of their income relative to the combined income of all contributors.

## A Complete Worked Example

3 siblings pool Eidiya money for their nieces and nephews (6 children total):

- Sibling A has two children: ages 5 and 9
- Sibling B has one child: age 3
- Sibling C has three children: ages 6, 10, and 12

### Calculating the Total Fund Needed
Using the tier rates (100 SAR under 7, 150 SAR 7 and older):

- A's children: age 5 (100) + age 9 (150) = 250 SAR
- B's child: age 3 (100) = 100 SAR
- C's children: age 6 (100) + age 10 (150) + age 12 (150) = 400 SAR

**Total fund needed** = 250 + 100 + 400 = **750 SAR**

### Calculating Each Sibling's Contribution by Income
Sibling A earns 15,000 SAR, Sibling B earns 10,000 SAR, Sibling C earns 8,000 SAR. Combined income = 33,000 SAR:

- A's share = 15,000 ÷ 33,000 = 45.45% → contributes 341 SAR
- B's share = 10,000 ÷ 33,000 = 30.30% → contributes 227 SAR
- C's share = 8,000 ÷ 33,000 = 24.24% → contributes 182 SAR

**Check**: 341 + 227 + 182 = 750 SAR, matching the total fund needed.

### The Key Point: Distribution Has Nothing to Do With Who Contributed What
Even though Sibling C contributed the least (182 SAR), their three children still receive their full Eidiya according to their age tier (100, 150, 150 SAR), exactly like the other siblings' children, because the distribution comes from the shared fund, not from their own parent's specific contribution.

## What If One Sibling Wants to Contribute More Than Their Calculated Share?

This is entirely fine and welcome: whoever is more financially able can donate an extra amount to the fund without it increasing their own children's Eidiya specifically — instead, the surplus benefits all the children equally (for example, by slightly raising the age-tier amount for everyone, or being kept as a balance for next year).

## A Practical System for Organizing an Eidiya Fund

### Step 1: Agree on Age Tiers and Their Amounts Well Before Eid
Don't leave this decision to the night before Eid, so everyone has time to prepare their contribution.

### Step 2: Collect Contributions in a Dedicated Group or Account
Use an app like Diviso to create a dedicated family group for the Eidiya fund, separate from any other family accounts.

### Step 3: Appoint One Person Responsible for the Actual Distribution on Eid Day
This avoids the chaos of every aunt and uncle handing out money separately at the same time.

### Step 4: Revisit the Age Tiers and Amounts Every Year
As children's ages change and new babies join the family, update the list annually.

## Common Mistakes When Organizing Family Eidiya

- **Letting everyone give their Eidiya separately with no coordination**: creates the awkward gap between children
- **Not separating contribution from distribution**: makes some parents feel their children "deserve less" because their own contribution was smaller
- **Not updating the age tiers annually**: makes the calculation inaccurate as children grow or new ones are born
- **Not documenting who contributed what**: makes it hard to verify contributions actually matched the agreed income ratio

## How Diviso Helps Organize a Family Eidiya Fund

- ✅ Creates a dedicated family group for the Eidiya fund, separate from other accounts
- ✅ Splits the fund by the agreed percentages based on each person's income
- ✅ A transparent record showing who contributed what, without affecting the fairness of the payout

## Frequently Asked Questions

### Do all children receive the same Eidiya amount regardless of their parent's contribution?
Yes, that's the core idea: the payout amount is separated from the contribution ratio, so every child receives a uniform amount based on their age tier, regardless of how much their own parent contributed to the fund.

### How do we set the age tiers and their amounts?
The family agrees on the number of age tiers (usually two or three) and the appropriate amount for each tier before Eid, and these amounts can be updated annually based on the available budget.

### What if a sibling wants to contribute more than their calculated share?
They can, but the surplus benefits all the children equally (such as raising the age-tier amount for everyone), rather than specifically increasing their own children's Eidiya.

## Conclusion

Eidiya doesn't need to become a source of awkward comparison between family members' children. Pool a shared fund with income-proportional contributions, and distribute the amount equally by age tier regardless of who contributed what.

**Try Diviso now and organize your family's Eidiya fund fairly for all the children.**
    `
  },
  {
    slug: "split-neighborhood-security-guard-cost",
    title: "كيف يقسم الجيران تكلفة حارس الحي أو بوابة الحي المشتركة؟",
    titleEn: "How Should Neighbors Split the Cost of a Shared Security Guard or Gate?",
    description: "تكلفة حارس الحي أو بوابته الأمنية تُقسم بالتساوي بين كل منزل بغض النظر عن حجمه، لأن الفائدة الأمنية الأساسية متساوية للجميع. دليل عملي لتحصيل الاشتراك الشهري والتعامل مع المنازل الشاغرة والمتأخرين عن الدفع.",
    descriptionEn: "The cost of a shared neighborhood guard or security gate should be split equally per household regardless of house size, since the basic security benefit is the same for everyone. A practical guide to collecting the monthly fee and handling vacant homes and late payers.",
    keywords: ["تقسيم تكلفة حارس الحي بين الجيران", "من يدفع اشتراك بوابة الحي", "تكلفة أمن الحي المشترك", "اشتراك حارس الحي الشهري", "من يدفع إذا كان المنزل شاغراً", "التعامل مع المتأخرين عن دفع اشتراك الحارس"],
    keywordsEn: ["how neighbors should split a security guard cost", "shared gate fee for a private street", "neighborhood watch cost sharing", "monthly guard subscription per household", "who pays for security when a house is vacant", "handling neighbors who don't pay their share"],
    category: "guides",
    readTime: 6,
    publishDate: "2026-09-28",
    content: `
## الإجابة المختصرة

عندما يتشارك سكان حي خاص أو شارع مغلق في توظيف حارس أمني أو تركيب بوابة إلكترونية، الطريقة الأعدل لتقسيم التكلفة هي **بالتساوي بين كل منزل** بغض النظر عن حجمه، لأن الفائدة الأمنية الأساسية (وجود الحارس، الدخول عبر البوابة) متساوية لكل الأسر. أما المنازل التي تطلب تغطية إضافية خاصة، أو المنازل الشاغرة، فتُعامَل ببند منفصل يُتفق عليه بشكل مسبق.

## ليش القسمة بالتساوي هي القاعدة الافتراضية هنا؟

على عكس فاتورة الكهرباء التي تختلف حسب الاستهلاك الفعلي، فائدة الحارس أو البوابة الأمنية **لا تتناسب مع حجم المنزل**:

- **منزل كبير ومنزل صغير يستفيدان من نفس مستوى الأمان**: وجود الحارس يحمي الجميع بالتساوي تقريباً
- **البوابة تُستخدم بنفس القدر من كل الأسر**: كل سيارة تدخل وتخرج من نفس البوابة بغض النظر عن حجم المنزل
- **معيار حجم المنزل يصعب تطبيقه بدقة**: لا يوجد رابط مباشر بين مساحة الفيلا ومقدار الاستفادة الأمنية

## مثال عملي على القسمة الأساسية

20 فيلا في شارع خاص تشترك في توظيف حارس وصيانة بوابة إلكترونية، بتكلفة شهرية إجمالية 8,000 ريال:

**نصيب كل منزل** = 8,000 ÷ 20 = **400 ريال شهرياً**

## ماذا عن المنازل الزاوية التي تطلب تغطية إضافية؟

بعض المنازل الواقعة على زاوية الشارع أو بجوار مدخل خارجي قد تطلب تغطية أمنية إضافية (دورية ليلية خاصة، كاميرا إضافية). في هذه الحالة:

- تُحدَّد تكلفة التغطية الإضافية بشكل منفصل عن الاشتراك الأساسي
- يتحمّلها فقط المنزل (أو المنازل) التي طلبتها، لا كل السكان

### مثال
فيلتان في زاوية الشارع طلبتا دورية ليلية إضافية بتكلفة 100 ريال شهرياً إجمالاً:

- كل فيلا من الفيلتين تدفع 400 ريال (الاشتراك الأساسي) + 50 ريال (نصيبها من التغطية الإضافية) = **450 ريال شهرياً**
- باقي الفلل الـ18 تدفع 400 ريال فقط كما في القاعدة الأساسية

## ماذا عن المنزل الشاغر (صاحبه مسافر أو المنزل غير مسكون)؟

هذه من أكثر النقاط إثارة للنقاش بين الجيران. الحل العملي الأكثر شيوعاً:

- **المنزل الشاغر يستمر بالمساهمة، لكن بنسبة مخفّضة**: لأن البوابة والطريق المشترك ما زالا يحتاجان صيانة بغض النظر عن السكن الفعلي، لكن الحارس لا يحتاج حراسة نشطة لمنزل فارغ بنفس القدر
- **نسبة شائعة**: 50% من الاشتراك الكامل للمنزل الشاغر تماماً (200 ريال بدل 400 في المثال أعلاه)
- **قرار لجنة السكان لا قرار فردي**: يجب أن تكون هذه النسبة متفقاً عليها مسبقاً بين كل السكان، لا قراراً ينفرد به صاحب المنزل الشاغر

## كيف تُحصَّل الاشتراكات الشهرية؟

- **عيّنوا مندوباً أو لجنة سكان**: شخص أو لجنة صغيرة مسؤولة عن التحصيل الشهري من الجميع
- **حدّدوا موعداً ثابتاً للتحصيل**: أول كل شهر مثلاً، لتجنّب التذكير المتكرر
- **افصلوا راتب الحارس الشهري عن صندوق الصيانة**: أنشئوا بنداً منفصلاً لصيانة الكاميرات والبوابة الإلكترونية، بمساهمة صغيرة إضافية عند الحاجة فقط

## ماذا لو تأخر أحد السكان عن الدفع؟

- **التذكير المباشر أولاً**: قبل اتخاذ أي إجراء، ذكّروا الشخص بلطف عبر مندوب اللجنة
- **تقييد صلاحية دخول البوابة عند التأخر المتكرر**: بعض الأحياء تتفق على تعطيل ريموت الدخول مؤقتاً لمن يتأخر عن الدفع لأكثر من شهرين، حتى يسدد المتأخرات
- **توثيق سياسة التأخر مسبقاً**: يجب أن يعرف الجميع هذه القاعدة من البداية، لا أن تُطبَّق فجأة على شخص واحد

## خطوات عملية لتنظيم اشتراك أمن الحي

### الخطوة 1: اتفقوا على القاعدة الأساسية كتابياً
وثّقوا أن القسمة بالتساوي لكل منزل، مع تحديد أي استثناءات (زاوية، منزل شاغر) بوضوح.

### الخطوة 2: اجمعوا الاشتراك في مجموعة أو حساب مخصص للحي
استخدم تطبيق مثل Diviso لإنشاء مجموعة مستقلة لسكان الحي، منفصلة عن أي حسابات شخصية أخرى.

### الخطوة 3: سجّلوا كل دفعة ومن سدّدها بوضوح
سجل شفاف يمنع الجدال حول "من دفع ومن لم يدفع" شهرياً.

### الخطوة 4: راجعوا الاتفاق دورياً
إذا انضم سكان جدد أو تغيّرت ظروف أحد المنازل (أصبح شاغراً أو عاد للسكن)، حدّثوا الحساب فوراً.

## أخطاء شائعة عند تقسيم تكلفة أمن الحي

- **تقسيم التكلفة حسب حجم المنزل بدل بالتساوي**: يخلق تعقيداً غير ضروري لفائدة أمنية متساوية أساساً
- **عدم توثيق نسبة المنازل الشاغرة مسبقاً**: يسبب خلافاً كل مرة يسافر أحد السكان لفترة طويلة
- **الاعتماد على التحصيل النقدي غير الموثّق**: يصعّب معرفة من دفع فعلاً عند حدوث أي التباس
- **عدم وجود سياسة واضحة للمتأخرين**: يجعل التعامل مع كل حالة تأخير نقاشاً منفرداً بدل تطبيق قاعدة معروفة للجميع

## كيف يساعدكم Diviso في تنظيم اشتراك أمن الحي؟

- ✅ إنشاء مجموعة مخصصة لسكان الحي منفصلة عن الحسابات الشخصية
- ✅ تسجيل الاشتراك الشهري الأساسي وأي تغطية إضافية كبنود منفصلة
- ✅ سجل شفاف يوضح من دفع نصيبه كل شهر

## أسئلة شائعة

### هل يدفع كل منزل نفس المبلغ لحارس الحي بغض النظر عن حجمه؟
نعم، القاعدة الافتراضية هي التقسيم بالتساوي بين كل منزل، لأن الفائدة الأمنية الأساسية من وجود الحارس أو البوابة متساوية تقريباً بغض النظر عن حجم المنزل.

### هل يدفع صاحب المنزل الشاغر نفس اشتراك المنزل المسكون؟
غالباً لا، الشائع أن يدفع نسبة مخفّضة (مثل 50%) لأن البوابة والطريق المشترك ما زالا يحتاجان صيانة، لكن الحارس لا يحتاج حراسة نشطة لمنزل فارغ بنفس القدر، وهذا يجب أن يكون قراراً متفقاً عليه بين كل السكان مسبقاً.

### ماذا يحدث إذا تأخر أحد السكان عن دفع اشتراكه؟
يبدأ الأمر بتذكير مباشر ولطيف، وإذا استمر التأخر لفترة طويلة (شهرين مثلاً)، تتفق بعض الأحياء على تقييد صلاحية دخول البوابة مؤقتاً حتى تسوية المتأخرات، وفق سياسة موثّقة مسبقاً يعرفها الجميع.

## الخلاصة

تنظيم اشتراك أمن الحي لا يحتاج نزاعاً متكرراً بين الجيران. اتفقوا على القسمة المتساوية كقاعدة أساسية، حدّدوا استثناءات المنازل الزاوية والشاغرة كتابياً، ووثّقوا كل دفعة بوضوح.

**جرب Diviso الآن ونظّم اشتراك أمن حيكم بعدل وشفافية بين كل الجيران.**
    `,
    contentEn: `
## Quick Answer

When residents of a private neighborhood or gated street share the cost of hiring a security guard or installing an electronic gate, the fairest way to split the cost is **equally per household**, regardless of house size, since the basic security benefit (having a guard, gate access) is roughly the same for every family. Homes that request extra dedicated coverage, or vacant homes, are handled as a separate line item agreed on in advance.

## Why Is an Equal Split the Default Rule Here?

Unlike an electricity bill that varies by actual consumption, the benefit of a guard or security gate **doesn't scale with house size**:

- **A large house and a small house get the same level of security**: the guard's presence protects everyone roughly equally
- **The gate is used the same amount by every household**: every car enters and exits through the same gate regardless of house size
- **House size is hard to apply as a fair metric here**: there's no direct link between a villa's floor area and the amount of security benefit it gets

## A Worked Example of the Basic Split

20 villas on a private street share the cost of hiring a guard and maintaining an electronic gate, at a total monthly cost of 8,000 SAR:

**Each household's share** = 8,000 ÷ 20 = **400 SAR per month**

## What About Corner Houses That Request Extra Coverage?

Some homes at a street corner or near an outer entrance may request additional security coverage (an extra night patrol, an additional camera). In this case:

- The cost of the extra coverage is calculated separately from the base subscription
- It's covered only by the home (or homes) that requested it, not by all residents

### An Example
Two corner villas requested an extra night patrol at a combined cost of 100 SAR per month:

- Each of the two villas pays 400 SAR (base subscription) + 50 SAR (their share of the extra coverage) = **450 SAR per month**
- The other 18 villas pay just 400 SAR as in the base rule

## What About a Vacant House (Owner Traveling or the House Unoccupied)?

This is one of the most debated points among neighbors. The most common practical solution:

- **The vacant house keeps contributing, but at a reduced rate**: since the shared gate and road still need maintenance regardless of actual occupancy, while the guard doesn't need to actively watch an empty house to the same degree
- **A common rate**: 50% of the full subscription for a fully vacant house (200 SAR instead of 400 SAR in the example above)
- **A residents' committee decision, not a unilateral one**: this rate should be agreed on in advance by all residents, not decided unilaterally by the vacant home's owner

## How Should the Monthly Subscription Be Collected?

- **Appoint a representative or a residents' committee**: one person or a small committee responsible for collecting from everyone each month
- **Set a fixed collection date**: the first of each month, for example, to avoid repeated reminders
- **Keep the guard's monthly salary separate from a maintenance fund**: create a separate line item for maintaining cameras and the electronic gate, with a small additional contribution only when needed

## What If a Resident Falls Behind on Payment?

- **A direct reminder first**: before taking any action, have the committee representative give a gentle reminder
- **Restrict gate access for repeated delays**: some neighborhoods agree to temporarily disable the entry remote for anyone more than two months behind, until they settle what they owe
- **Document the late-payment policy in advance**: everyone should know this rule from the start, rather than having it suddenly applied to one person

## A Practical System for Organizing a Neighborhood Security Subscription

### Step 1: Agree on the Base Rule in Writing
Document that the split is equal per household, with any exceptions (corner homes, vacant homes) clearly defined.

### Step 2: Collect the Subscription in a Dedicated Group or Account
Use an app like Diviso to create a separate group for the neighborhood's residents, distinct from any other personal accounts.

### Step 3: Clearly Log Every Payment and Who Made It
A transparent record prevents a monthly argument over "who paid and who didn't."

### Step 4: Revisit the Agreement Periodically
If new residents join, or a home's situation changes (becomes vacant or gets reoccupied), update the calculation right away.

## Common Mistakes When Splitting a Neighborhood Security Cost

- **Splitting the cost by house size instead of equally**: creates unnecessary complexity for a benefit that's essentially equal for everyone
- **Not documenting the vacant-house rate in advance**: causes a dispute every time a resident travels for an extended period
- **Relying on undocumented cash collection**: makes it hard to know who actually paid when any confusion arises
- **Having no clear late-payment policy**: turns every delay into a one-off negotiation instead of applying a rule everyone already knows

## How Diviso Helps Organize a Neighborhood Security Subscription

- ✅ Creates a dedicated group for the neighborhood's residents, separate from personal accounts
- ✅ Logs the base monthly subscription and any extra coverage as separate line items
- ✅ A transparent record showing who paid their share each month

## Frequently Asked Questions

### Does every house pay the same amount for a shared guard, regardless of size?
Yes, the default rule is an equal split per household, since the basic security benefit of having a guard or gate is roughly the same regardless of house size.

### Does a vacant house's owner pay the same subscription as an occupied one?
Usually not — it's common for them to pay a reduced rate (such as 50%), since the shared gate and road still need maintenance, but the guard doesn't need to actively watch an empty house to the same degree, and this should be a decision agreed on by all residents in advance.

### What happens if a resident falls behind on their subscription?
It starts with a direct, gentle reminder, and if the delay continues for a long time (two months, for example), some neighborhoods agree to temporarily restrict gate access until the balance is settled, following a policy that's documented in advance and known to everyone.

## Conclusion

Organizing a neighborhood security subscription doesn't need to be a recurring dispute between neighbors. Agree on an equal split as the base rule, clearly define exceptions for corner and vacant homes in writing, and log every payment transparently.

**Try Diviso now and organize your neighborhood's security subscription fairly and transparently among all residents.**
    `
  },
  {
    slug: "split-inherited-property-expenses-heirs",
    title: "كيف يقسم الورثة مصاريف عقار موروث مشترك بينهم؟",
    titleEn: "How Should Heirs Split Expenses for a Jointly Inherited Property?",
    description: "قبل بيع العقار الموروث أو تقسيمه رسمياً، تُقسم مصاريفه الدورية وإيراداته حسب نسبة إرث كل وارث لا بالتساوي، مع معاملة سكن أحد الورثة فيه مجاناً كمصروف يُخصم من نصيبه. دليل عملي مع مثال حساب.",
    descriptionEn: "Before a jointly inherited property is sold or formally divided, its recurring expenses and income should be split by each heir's inheritance share, not equally, and one heir living there rent-free should be treated as a cost charged to their own share. A practical guide with a worked example.",
    keywords: ["تقسيم مصاريف عقار موروث بين الورثة", "من يدفع صيانة البيت الموروث", "تقسيم إيجار عقار موروث حسب نصيب الإرث", "سكن أحد الورثة في العقار الموروث مجاناً", "تقسيم مصاريف عمارة موروثة بين الإخوة", "إدارة عقار مشترك بين الورثة قبل البيع"],
    keywordsEn: ["how heirs should split inherited property expenses", "who pays maintenance on an inherited house", "splitting inherited property rental income by share", "one heir living rent-free in inherited property", "shared inherited building costs among siblings", "managing jointly inherited property before selling"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-27",
    content: `
## الإجابة المختصرة

قبل بيع عقار موروث أو تقسيمه رسمياً بين الورثة، تُقسم **مصاريفه الدورية** (صيانة، تأمين، رسوم، حارس) و**إيراداته** (إن وُجد إيجار) حسب **نسبة إرث كل وارث** المحددة مسبقاً بينهم، لا بالتساوي بين عدد الرؤوس. أما لو سكن أحد الورثة في العقار مجاناً بينما البقية لا يستفيدون منه، فيُعامَل هذا كمصروف ضمني يُحتسب على نصيبه ويُوزَّع تعويضه على بقية الورثة حسب نسبهم.

## ليش تختلف قسمة العقار الموروث عن أي ملكية مشتركة أخرى؟

في العقار الموروث، نسب الملكية غالباً **غير متساوية أصلاً** بحكم قواعد الإرث المتفق عليها بين العائلة أو المحكمة، على عكس شراكة سيارة أو سكن مشترك حيث تُحدَّد النسب بالاتفاق الحر. لذا يجب أن تعكس قسمة المصاريف والإيرادات هذه النسب المحددة سلفاً، لا افتراض المساواة.

## القاعدة الأساسية: كل شيء بنسبة الإرث

### المصاريف الدورية المشتركة
تُقسم حسب نسبة كل وارث:

- رسوم البلدية أو الضرائب العقارية
- تأمين المبنى
- صيانة الأجزاء المشتركة (المصعد، السطح، الواجهة)
- راتب الحارس أو عامل النظافة إن وُجد

### الإيرادات المشتركة (إن وُجدت)
لو كان العقار مؤجراً كلياً أو جزئياً، يُوزَّع صافي الإيجار بنفس نسبة الإرث.

## مثال عملي كامل

عمارة موروثة بين 3 ورثة بنسب إرث محددة مسبقاً: الوارث أ (40%)، الوارث ب (40%)، الوارثة ج (20%).

### المصاريف السنوية المشتركة
رسوم بلدية + تأمين + صيانة المصعد = 12,000 ريال سنوياً:

- حصة أ (40%) = 4,800 ريال
- حصة ب (40%) = 4,800 ريال
- حصة ج (20%) = 2,400 ريال

### الإيراد السنوي من تأجير الوحدات
إجمالي إيجار الوحدات المؤجرة = 60,000 ريال سنوياً:

- حصة أ (40%) = 24,000 ريال
- حصة ب (40%) = 24,000 ريال
- حصة ج (20%) = 12,000 ريال

### صافي كل وارث بعد خصم نصيبه من المصاريف
- صافي أ = 24,000 − 4,800 = **19,200 ريال**
- صافي ب = 24,000 − 4,800 = **19,200 ريال**
- صافي ج = 12,000 − 2,400 = **9,600 ريال**

**التحقق**: إجمالي الإيراد (60,000) ناقص إجمالي المصاريف (12,000) = 48,000 ريال، وهو نفس مجموع الأصفية الثلاثة (19,200 + 19,200 + 9,600 = 48,000 ريال).

## ماذا لو سكن أحد الورثة في العقار مجاناً؟

هذا من أكثر المواقف تسبباً للخلاف العائلي. الحل العادل:

### الخطوة 1: قدّروا القيمة الإيجارية العادلة للوحدة التي يسكنها
اسألوا عن سعر إيجار وحدة مماثلة في نفس المنطقة، أو استعينوا بتقييم عقاري مستقل.

### الخطوة 2: اعتبروا هذا المبلغ إيراداً افتراضياً يخص الوارث الساكن
لو كانت القيمة الإيجارية العادلة لوحدة الوارث ب هي 1,500 ريال شهرياً (18,000 ريال سنوياً)، فهذا المبلغ يُحسب كأنه إيراد استفاد منه ب وحده.

### الخطوة 3: وزّعوا هذا الإيراد الافتراضي على بقية الورثة حسب نسبهم
يُخصم من نصيب ب في التوزيع النهائي، ويُضاف لنصيب أ وج بنفس نسبة مساهمتهما (40% و20% من أصل 60% المتبقية لهما، أي بنسبة 2:1 بينهما).

بهذه الطريقة، لا يتحمّل الورثة غير الساكنين خسارة فرصة الاستفادة من العقار دون تعويض.

## متى يُدفع مصروف من وارث واحد فقط؟

لو انقسم العقار فعلياً إلى وحدات منفصلة يسكن كل وارث في وحدته الخاصة، فأي تجديد أو تحسين **داخل وحدة شخص واحد فقط** (تجديد مطبخه، دهان غرفته) يتحمله هو وحده، ولا يُقسّم على الجميع. فقط المصاريف الهيكلية والمشتركة (السطح، الواجهة، المصعد) تُقسّم حسب نسبة الإرث.

## خطوات عملية لإدارة عقار موروث مشترك

### الخطوة 1: وثّقوا نسبة إرث كل وارث كتابياً
اجعلوا هذه النسبة مرجعاً واحداً يُستخدم في كل حساب لاحق، سواء للمصاريف أو الإيرادات.

### الخطوة 2: افتحوا حساباً أو مجموعة مخصصة لإدارة العقار
سجّلوا فيها كل مصروف وإيراد يخص العقار فقط، منفصلاً عن حسابات الورثة الشخصية.

### الخطوة 3: قيّموا أي سكن مجاني بقيمته الإيجارية العادلة من البداية
لا تتركوا هذا البند بلا تقدير، فكلما تأخر الاتفاق عليه صعُب لاحقاً.

### الخطوة 4: صفّوا الحسابات دورياً (سنوياً مثلاً)
لا تتركوا المصاريف والإيرادات تتراكم لسنوات دون تسوية، لتجنّب تعقيد الحساب لاحقاً.

## أخطاء شائعة عند إدارة عقار موروث مشترك

- **تقسيم المصاريف بالتساوي بين عدد الورثة**: يتجاهل نسب الإرث الفعلية غير المتساوية
- **تجاهل قيمة سكن أحد الورثة مجاناً**: يجعل بقية الورثة يتحملون خسارة فرصة دون تعويض
- **خلط حسابات العقار بالحسابات الشخصية لكل وارث**: يصعّب معرفة الوضع المالي الحقيقي للعقار
- **عدم تحديث حساب الإيرادات والمصاريف دورياً**: يحوّل التسوية النهائية لعملية معقدة ومثيرة للخلاف

## كيف يساعدكم Diviso في إدارة مصاريف العقار الموروث؟

- ✅ قسمة كل مصروف بالنسب حسب نصيب كل وارث في الإرث
- ✅ تسجيل مصاريف العقار في مجموعة منفصلة عن الحسابات الشخصية
- ✅ سجل شفاف يسهّل التسوية الدورية بين كل الورثة

## أسئلة شائعة

### هل تُقسم مصاريف العقار الموروث بالتساوي بين الورثة؟
لا، الأعدل تقسيمها حسب نسبة إرث كل وارث المحددة مسبقاً، تماماً كما يُوزَّع أي إيراد من العقار بنفس النسب.

### ماذا لو سكن أحد الورثة في العقار دون أن يدفع إيجاراً؟
تُقدَّر القيمة الإيجارية العادلة لسكنه وتُحتسب كإيراد افتراضي خاص به، ثم يُوزَّع تعويض عادل عنها على بقية الورثة حسب نسبهم في الإرث.

### من يدفع تكلفة تجديد وحدة خاصة بأحد الورثة فقط؟
إذا كان العقار مقسماً فعلياً لوحدات منفصلة، فتكلفة أي تجديد داخل وحدة شخص واحد يتحملها هو وحده، بينما تُقسّم فقط المصاريف الهيكلية والمشتركة حسب نسبة الإرث.

## الخلاصة

إدارة عقار موروث مشترك لا تحتاج نزاعاً عائلياً إذا التزم الجميع بنسب الإرث المحددة مسبقاً في كل شيء: المصاريف، الإيرادات، وحتى قيمة أي سكن مجاني. وثّقوا الحسابات بوضوح وصفّوها دورياً.

**جرب Diviso الآن وأدر مصاريف عقاركم الموروث المشترك بعدل وشفافية بين كل الورثة.**
    `,
    contentEn: `
## Quick Answer

Before a jointly inherited property is sold or formally divided among heirs, its **recurring expenses** (maintenance, insurance, fees, a guard's salary) and **income** (if it's rented out) should be split according to **each heir's predetermined inheritance share**, not equally by headcount. If one heir lives in the property rent-free while the others get no benefit from it, this should be treated as an implicit cost charged to that heir's own share, with fair compensation distributed to the remaining heirs.

## Why Is an Inherited Property Different From Any Other Joint Ownership?

With an inherited property, ownership shares are usually **already unequal** by the inheritance rules the family or a court has agreed on, unlike a car partnership or shared apartment where shares are set by free agreement. So splitting expenses and income must reflect these predetermined shares, not assume equality.

## The Core Rule: Everything by Inheritance Share

### Shared Recurring Expenses
Split by each heir's share:

- Municipal fees or property taxes
- Building insurance
- Maintenance of shared parts (elevator, roof, facade)
- A guard's or cleaner's salary, if any

### Shared Income (If Any)
If the property is fully or partially rented out, net rental income is distributed using the same inheritance shares.

## A Complete Worked Example

A building inherited by 3 heirs with predetermined inheritance shares: Heir A (40%), Heir B (40%), Heir C (20%).

### Annual Shared Expenses
Municipal fees + insurance + elevator maintenance = 12,000 SAR per year:

- A's share (40%) = 4,800 SAR
- B's share (40%) = 4,800 SAR
- C's share (20%) = 2,400 SAR

### Annual Income From Renting the Units
Total rent from the rented units = 60,000 SAR per year:

- A's share (40%) = 24,000 SAR
- B's share (40%) = 24,000 SAR
- C's share (20%) = 12,000 SAR

### Each Heir's Net After Deducting Their Share of Expenses
- A's net = 24,000 − 4,800 = **19,200 SAR**
- B's net = 24,000 − 4,800 = **19,200 SAR**
- C's net = 12,000 − 2,400 = **9,600 SAR**

**Check**: total income (60,000) minus total expenses (12,000) = 48,000 SAR, matching the sum of the three net amounts (19,200 + 19,200 + 9,600 = 48,000 SAR).

## What If One Heir Lives in the Property Rent-Free?

This is one of the most common sources of family disputes. The fair solution:

### Step 1: Estimate the Fair Market Rent of the Unit They Occupy
Ask what a comparable unit in the same area rents for, or get an independent property valuation.

### Step 2: Treat That Amount as Notional Income Belonging to the Resident Heir
If the fair market rent for Heir B's unit is 1,500 SAR per month (18,000 SAR per year), that amount is counted as if B alone benefited from it.

### Step 3: Distribute This Notional Income to the Remaining Heirs by Their Shares
It's deducted from B's final distribution and added to A and C's shares in the same proportion as their remaining stakes (40% and 20% out of the 60% left between them, i.e., a 2:1 ratio between them).

This way, the heirs who aren't living there don't lose the opportunity to benefit from the property without compensation.

## When Is an Expense Paid by Only One Heir?

If the property has actually been divided into separate units where each heir lives in their own, any renovation or improvement **inside just one person's unit** (renovating their kitchen, painting their room) is covered by that heir alone, not split among everyone. Only structural and shared expenses (the roof, facade, elevator) are split by inheritance share.

## A Practical System for Managing a Jointly Inherited Property

### Step 1: Document Each Heir's Inheritance Share in Writing
Make this percentage the single reference used in every future calculation, whether for expenses or income.

### Step 2: Open a Dedicated Account or Group to Manage the Property
Log every expense and income item related only to the property, separate from the heirs' personal accounts.

### Step 3: Value Any Rent-Free Occupancy at Fair Market Rent From the Start
Don't leave this item unestimated — the longer it goes unagreed, the harder it gets to settle later.

### Step 4: Settle the Accounts Periodically (Annually, for Example)
Don't let expenses and income pile up for years without settling, to avoid a complicated calculation later.

## Common Mistakes When Managing a Jointly Inherited Property

- **Splitting expenses equally by number of heirs**: ignores the actual, unequal inheritance shares
- **Ignoring the value of one heir living there rent-free**: leaves the other heirs bearing a lost opportunity with no compensation
- **Mixing the property's accounts with each heir's personal accounts**: makes it hard to know the property's real financial position
- **Not updating the income and expense calculation periodically**: turns the final settlement into a complicated, dispute-prone process

## How Diviso Helps Manage a Jointly Inherited Property's Expenses

- ✅ Splits each expense by percentages matching each heir's inheritance share
- ✅ Logs the property's expenses in a group separate from personal accounts
- ✅ A transparent record that makes periodic settlement easy for all heirs

## Frequently Asked Questions

### Are expenses for an inherited property split equally among heirs?
No, it's fairer to split them by each heir's predetermined inheritance share, exactly as any income from the property is distributed using the same shares.

### What if one heir lives in the property without paying rent?
The fair market rent of their occupancy is estimated and counted as notional income belonging to them, and fair compensation for it is then distributed to the remaining heirs according to their inheritance shares.

### Who pays for renovating a unit that belongs to just one heir?
If the property has actually been divided into separate units, the cost of renovating inside one person's unit is covered by that heir alone, while only structural and shared expenses are split by inheritance share.

## Conclusion

Managing a jointly inherited property doesn't have to become a family dispute if everyone sticks to the predetermined inheritance shares for everything: expenses, income, and even the value of any rent-free occupancy. Document the accounts clearly and settle them periodically.

**Try Diviso now and manage your jointly inherited property's expenses fairly and transparently among all heirs.**
    `
  },
  {
    slug: "split-group-umrah-hajj-package-cost-by-room-occupancy",
    title: "كيف تقسم مجموعة تكلفة باقة عمرة أو حج جماعية تختلف حسب عدد الأشخاص بالغرفة؟",
    titleEn: "How to Split a Group Umrah or Hajj Package Cost When Room Occupancy Differs",
    description: "باقات العمرة والحج تُسعَّر حسب عدد الأشخاص بالغرفة (ثنائي، ثلاثي، رباعي)، فكل شخص يدفع سعر فئته لا متوسط المجموعة. دليل عملي لجدولة الدفعات والتعامل مع انسحاب أحد الأعضاء بعد الحجز.",
    descriptionEn: "Umrah and Hajj packages are priced by room occupancy (double, triple, quad), so each person pays their own tier's price, not the group average. A practical guide to installment scheduling and handling a member's withdrawal after booking.",
    keywords: ["تقسيم تكلفة باقة عمرة جماعية", "أسعار العمرة حسب عدد الغرفة", "من يدفع إذا انسحب أحد بعد حجز العمرة", "تقسيم دفعات الحج بين المجموعة", "سعر الغرفة الثلاثي مقابل الرباعي في العمرة", "تنظيم مصاريف رحلة عمرة جماعية"],
    keywordsEn: ["how to split umrah package cost with friends", "hajj package pricing by room occupancy", "who pays if someone cancels after booking umrah", "splitting hajj installment payments", "double vs triple vs quad umrah pricing", "organizing a group umrah trip budget"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-26",
    content: `
## الإجابة المختصرة

باقات العمرة والحج التي تحجزها مجموعة عبر مكتب سفريات تُسعَّر عادة حسب **عدد الأشخاص في الغرفة الواحدة** (ثنائي، ثلاثي، رباعي)، وكل فئة لها سعر مختلف للفرد. لذا يدفع كل شخص **سعر فئته الفعلية** لا متوسط تكلفة المجموعة، وتُجمع الدفعات (العربون والأقساط) بنفس النسبة من سعر كل شخص، لا بمبلغ ثابت موحّد. أما لو انسحب أحد أعضاء الغرفة بعد الحجز، فقد يرتفع سعر الفرد للباقين لأن الغرفة أصبحت بعدد أقل.

## ليش تختلف الأسعار حسب عدد أفراد الغرفة؟

مكاتب العمرة والحج تسعّر الباقة شاملة (طيران، فندق، تأشيرة، نقل) بحيث تنخفض حصة الفرد من تكلفة الفندق كلما زاد عدد المشاركين في نفس الغرفة:

- **غرفة ثنائي**: أعلى سعر للفرد لأن تكلفة الفندق تُقسم على شخصين فقط
- **غرفة ثلاثي**: سعر أقل لأن نفس التكلفة تقريباً تُقسم على 3 أشخاص
- **غرفة رباعي**: أقل سعر للفرد بين الفئات الثلاث

## القاعدة الأساسية: كل شخص يدفع سعر فئته

### مثال على أسعار الفئات
مكتب سفريات يعرض باقة عمرة كاملة (طيران + فندق + تأشيرة + نقل) بالأسعار التالية:

- ثنائي: 5,200 ريال للفرد
- ثلاثي: 4,600 ريال للفرد
- رباعي: 4,100 ريال للفرد

لو حجزت مجموعة من 4 أصدقاء غرفة رباعي معاً، فكل واحد منهم يدفع 4,100 ريال، لا متوسطاً حسابياً بين الفئات ولا مبلغاً موحّداً افتراضياً.

## كيف تُجدول الدفعات (العربون والأقساط)؟

معظم مكاتب العمرة والحج تطلب الدفع على دفعات، مثلاً:

- **دفعة أولى (عربون) عند الحجز**: 30% من سعر الباقة
- **دفعة ثانية**: 40% قبل السفر بـ60 يوماً
- **دفعة نهائية**: 30% المتبقية قبل السفر بأسبوع

### مثال عملي لجدولة دفعات غرفة رباعي (4,100 ريال للفرد)
- العربون (30%) = 1,230 ريال
- الدفعة الثانية (40%) = 1,640 ريال
- الدفعة النهائية (30%) = 1,230 ريال
- **الإجمالي** = 1,230 + 1,640 + 1,230 = 4,100 ريال

كل عضو في المجموعة يدفع هذه النسب من **سعر فئته هو**، فمن حجز غرفة رباعي يدفع النسب من 4,100 ريال، ومن حجز غرفة ثلاثي يدفعها من 4,600 ريال.

## ماذا لو انسحب أحد أعضاء الغرفة بعد الحجز؟

هذا الموقف الأكثر تعقيداً في العمرة والحج الجماعي، لأن انسحاب شخص واحد يغيّر تصنيف الغرفة بالكامل.

### مثال عملي
4 أصدقاء حجزوا غرفة رباعي بسعر 4,100 ريال للفرد، ودفعوا العربون (1,230 ريال لكل واحد). ثم انسحب أحدهم بعد دفع العربون.

الآن أصبح الباقون 3 أشخاص في الغرفة، أي أن سعرهم الفعلي يتحول لفئة **الثلاثي (4,600 ريال للفرد)** بدل الرباعي:

- **الفرق الإضافي على كل شخص متبقٍ** = 4,600 − 4,100 = 500 ريال
- **الرصيد المتبقي الجديد لكل شخص** = 4,600 − 1,230 (العربون المدفوع بالفعل) = 3,370 ريال، يُوزَّع على الدفعتين المتبقيتين بدل الرصيد القديم

### خيارات المجموعة في هذه الحالة
- **إيجاد بديل رابع**: يحافظ على سعر الرباعي الأصلي لجميع الأعضاء
- **قبول سعر الثلاثي الأعلى**: كل عضو متبقٍ يتحمل الزيادة على دفعاته القادمة
- **التفاوض مع المكتب على تعويض جزئي**: بعض المكاتب تسمح بذلك إذا تم الإبلاغ مبكراً

### ماذا عن عربون الشخص المنسحب؟
يعتمد على سياسة إلغاء المكتب: غالباً غير قابل للاسترداد بالكامل، وأحياناً يمكن استخدام جزء منه لتغطية فرق السعر على الباقين إذا سمح المكتب بذلك، بدل أن يُصادَر بالكامل دون فائدة للمجموعة.

## بنود تُدفع بالتساوي بغض النظر عن نوع الغرفة

بعض البنود ثابتة لكل شخص بغض النظر عن فئة الغرفة، ويجب فصلها عن حساب سعر الغرفة:

- رسوم التأشيرة الفردية إن حُسبت منفصلة
- بدل النقل الداخلي للفرد الواحد
- أي رسوم خدمة إدارية ثابتة يفرضها المكتب على كل مسافر

## خطوات عملية لتنظيم عمرة أو حج جماعي

### الخطوة 1: احصلوا على أسعار الفئات الثلاث كتابياً من المكتب قبل الحجز
هذا يمنع الالتباس لاحقاً حول من يدفع كم.

### الخطوة 2: حددوا تركيبة كل غرفة قبل الدفع
اتفقوا من سيشارك مع من، لأن هذا يحدد فئة السعر النهائية لكل شخص.

### الخطوة 3: اتفقوا مسبقاً على سياسة الانسحاب بعد الحجز
حددوا كيف تُوزَّع الزيادة إذا تغيّرت فئة الغرفة، قبل أن يحدث الانسحاب فعلياً لا بعده.

### الخطوة 4: سجّلوا جدول كل دفعة لكل شخص بسعره الخاص
استخدم تطبيق مثل Diviso لتسجيل كل دفعة ومن دفعها، حتى يبقى واضحاً كم دفع كل شخص وكم باقي عليه.

## أخطاء شائعة عند تقسيم تكلفة العمرة أو الحج الجماعي

- **افتراض أن الجميع يدفع نفس المبلغ**: يتجاهل فروقات الأسعار الحقيقية بين فئات الغرف
- **عدم الاتفاق على سياسة الانسحاب مسبقاً**: يسبب خلافاً كبيراً إذا انسحب أحد فعلاً
- **خلط رسوم التأشيرة الفردية بسعر الغرفة**: يصعّب حساب الفرق عند تغيّر تصنيف الغرفة
- **تأخير تحديد تركيبة الغرف حتى قرب موعد الدفع النهائي**: يقلل خيارات المجموعة عند حدوث أي تغيير

## كيف يساعدكم Diviso في تنظيم عمرة أو حج جماعي؟

- ✅ تسجيل تكلفة كل غرفة كمصروف منفصل واختيار المشاركين فيه
- ✅ تسجيل الدفع وتأكيد الاستلام
- ✅ سجل شفاف يوضح من دفع كم، وكم باقي على كل شخص

## أسئلة شائعة

### هل يدفع الجميع نفس المبلغ في عمرة أو حج جماعي؟
لا، السعر يختلف حسب فئة الغرفة (ثنائي، ثلاثي، رباعي)، وكل شخص يدفع سعر الفئة التي حجز بها فعلياً، لا متوسطاً موحّداً بين كل أفراد المجموعة.

### ماذا يحدث لسعر الباقين إذا انسحب أحد أعضاء الغرفة بعد الحجز؟
يرتفع سعر الفرد للباقين عادة لأن الغرفة تنتقل لفئة أعلى سعراً (من رباعي إلى ثلاثي مثلاً)، ويجب توزيع هذه الزيادة على الأعضاء المتبقين أو إيجاد بديل يحافظ على الفئة الأصلية.

### هل تُقسم رسوم التأشيرة الفردية حسب فئة الغرفة أيضاً؟
لا، الرسوم الفردية الثابتة مثل التأشيرة أو النقل الداخلي للفرد الواحد تُدفع بالتساوي بغض النظر عن فئة الغرفة، ويجب فصلها عن حساب سعر الغرفة نفسه.

## الخلاصة

تنظيم عمرة أو حج جماعي لا يحتاج تعقيداً إذا فهم الجميع أن السعر يختلف حسب فئة الغرفة منذ البداية. احصلوا على الأسعار كتابياً، اتفقوا على سياسة الانسحاب مسبقاً، وسجّلوا كل دفعة بسعرها الفعلي.

**جرب Diviso الآن ونظّم دفعات رحلة عمرتكم أو حجكم الجماعي بعدل ودقة.**
    `,
    contentEn: `
## Quick Answer

Umrah and Hajj packages booked by a group through a travel agency are usually priced by **room occupancy** (double, triple, quad), and each tier has a different per-person price. So each person should pay **their own tier's actual price**, not the group's average cost, and installment payments (the deposit and subsequent payments) should be collected as the same percentage of each person's own price, not a single fixed amount for everyone. If a room member withdraws after booking, the remaining roommates' per-person price may increase because the room now has fewer people.

## Why Do Prices Differ by Room Occupancy?

Umrah and Hajj agencies price the all-inclusive package (flights, hotel, visa, transport) so that each person's share of the hotel cost drops as more people share the same room:

- **Double occupancy**: the highest per-person price, since the hotel cost is split between only two people
- **Triple occupancy**: a lower price, since roughly the same cost is split among three people
- **Quad occupancy**: the lowest per-person price among the three tiers

## The Core Rule: Each Person Pays Their Own Tier's Price

### An Example of Tier Pricing
A travel agency offers a complete Umrah package (flights + hotel + visa + transport) at the following prices:

- Double: 5,200 SAR per person
- Triple: 4,600 SAR per person
- Quad: 4,100 SAR per person

If a group of 4 friends books a quad room together, each of them pays 4,100 SAR — not an arithmetic average between the tiers, and not a default flat amount.

## How Should Installment Payments Be Scheduled?

Most Umrah and Hajj agencies require payment in installments, for example:

- **First payment (deposit) at booking**: 30% of the package price
- **Second payment**: 40% due 60 days before departure
- **Final payment**: the remaining 30% due one week before departure

### A Worked Example for Scheduling a Quad Room's Payments (4,100 SAR per person)
- Deposit (30%) = 1,230 SAR
- Second payment (40%) = 1,640 SAR
- Final payment (30%) = 1,230 SAR
- **Total** = 1,230 + 1,640 + 1,230 = 4,100 SAR

Each member of the group pays these percentages of **their own tier's price**, so whoever booked a quad room pays these percentages of 4,100 SAR, while whoever booked a triple room pays them from 4,600 SAR.

## What If a Room Member Withdraws After Booking?

This is the trickiest situation in a group Umrah or Hajj trip, since one person withdrawing changes the entire room's classification.

### A Worked Example
4 friends booked a quad room at 4,100 SAR per person, and each paid the deposit (1,230 SAR). Then one of them withdrew after paying the deposit.

The remaining 3 people are now effectively in a **triple room (4,600 SAR per person)** instead of a quad:

- **The extra amount owed by each remaining person** = 4,600 − 4,100 = 500 SAR
- **Each person's new remaining balance** = 4,600 − 1,230 (the deposit already paid) = 3,370 SAR, spread across the remaining two payments instead of the old balance

### The Group's Options in This Situation
- **Find a fourth replacement**: keeps the original quad price for everyone
- **Accept the higher triple-occupancy price**: each remaining member absorbs the increase in their upcoming payments
- **Negotiate partial compensation with the agency**: some agencies allow this if reported early

### What About the Withdrawing Person's Deposit?
It depends on the agency's cancellation policy: usually not fully refundable, and sometimes part of it can be used to help cover the remaining members' price difference if the agency allows it, instead of being forfeited entirely with no benefit to the group.

## Items Paid Equally Regardless of Room Type

Some items are fixed per person regardless of room tier, and should be kept separate from the room price calculation:

- Individual visa fees, if billed separately
- A single person's internal transport allowance
- Any fixed administrative service fee the agency charges per traveler

## A Practical System for Organizing a Group Umrah or Hajj Trip

### Step 1: Get the Three Tier Prices in Writing From the Agency Before Booking
This prevents later confusion over who owes how much.

### Step 2: Decide Each Room's Composition Before Paying
Agree on who's sharing with whom, since this determines each person's final price tier.

### Step 3: Agree on a Withdrawal Policy in Advance
Decide how any price increase from a changed room tier will be distributed, before a withdrawal actually happens, not after.

### Step 4: Log Each Person's Payment Schedule at Their Own Price
Use an app like Diviso to log every payment and who made it, so it stays clear how much each person has paid and how much they still owe.

## Common Mistakes When Splitting a Group Umrah or Hajj Cost

- **Assuming everyone pays the same amount**: ignores the real price differences between room tiers
- **Not agreeing on a withdrawal policy in advance**: causes a major dispute if someone actually withdraws
- **Mixing individual visa fees into the room price**: makes it harder to calculate the difference when the room's tier changes
- **Delaying room composition decisions until close to the final payment**: reduces the group's options if anything changes

## How Diviso Helps Organize a Group Umrah or Hajj Trip

- ✅ Logs each room's cost as a separate expense with its own participants
- ✅ Records each payment and confirms receipt
- ✅ A transparent record showing who paid what and how much each person still owes

## Frequently Asked Questions

### Does everyone pay the same amount on a group Umrah or Hajj trip?
No, the price differs by room occupancy tier (double, triple, quad), and each person pays the price of the tier they actually booked, not a single average across the whole group.

### What happens to the remaining members' price if a room member withdraws after booking?
The per-person price for the remaining members usually increases, since the room shifts to a higher-priced tier (from quad to triple, for example), and this increase should be distributed among the remaining members or offset by finding a replacement who keeps the original tier.

### Are individual visa fees also split by room tier?
No, fixed per-person fees like a visa or one person's internal transport are paid equally regardless of room tier, and should be kept separate from the room price calculation itself.

## Conclusion

Organizing a group Umrah or Hajj trip doesn't need to be complicated once everyone understands the price differs by room tier from the start. Get the prices in writing, agree on a withdrawal policy in advance, and log each payment at its actual price.

**Try Diviso now and organize your group Umrah or Hajj trip's payments fairly and precisely.**
    `
  },
  {
    slug: "split-security-deposit-refund-roommates",
    title: "كيف تقسمون استرداد التأمين (الوديعة) بين شركاء السكن بعدل؟",
    titleEn: "How to Split a Security Deposit Refund Fairly Among Roommates",
    description: "عند إخلاء الشقة، خصومات التلف العام تُقسم على الجميع حسب نسبة مساهمتهم الأصلية في التأمين، أما التلف الذي سببه شخص واحد فيُخصم من نصيبه فقط. دليل عملي مع مثال حساب.",
    descriptionEn: "When vacating a rental, general wear-and-tear deductions should be split by each roommate's original deposit contribution, while damage caused by one person is deducted only from their share. A practical guide with a worked example.",
    keywords: ["تقسيم استرداد التأمين بين شركاء السكن", "من يستحق كم من وديعة الشقة", "خصومات التلف عند إخلاء الشقة", "تقسيم مبلغ التأمين حسب نسبة الإيجار", "استرجاع تأمين الشقة المشتركة", "من يدفع تلف الشقة عند الإخلاء"],
    keywordsEn: ["how to split a security deposit refund", "who gets what from the apartment deposit", "damage deduction when moving out roommates", "splitting deposit by rent contribution", "shared apartment deposit refund", "who pays for damage when vacating a rental"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-25",
    content: `
## الإجابة المختصرة

عند إخلاء شقة مشتركة، يُسترد مبلغ التأمين (الوديعة) من المالك ناقصاً أي خصومات للتلف. الخصومات الناتجة عن **تلف عام** (تنظيف احترافي، خدوش بسيطة) تُقسم بين شركاء السكن حسب **نسبة مساهمة كل شخص الأصلية في مبلغ التأمين**، بينما الخصومات الناتجة عن **تلف تسببه شخص واحد تحديداً** (نافذة مكسورة في غرفته، بقعة سببها هو) تُخصم من نصيب هذا الشخص فقط، لا تُقسم بين الجميع.

## كيف يُدفع التأمين عادة عند بداية السكن المشترك؟

في أغلب الحالات، يساهم كل شريك سكن في مبلغ التأمين بنسبة تعادل نسبته من الإيجار الشهري (من يدفع غرفة أكبر يساهم بمبلغ أكبر في التأمين أيضاً). من المهم توثيق مبلغ مساهمة كل شخص منذ البداية، لأن هذا التوثيق هو الأساس الذي يُبنى عليه توزيع الاسترداد لاحقاً.

## القاعدة الأساسية عند الاسترداد

### الخصم العام (يُقسّم على الجميع)
أي خصم ناتج عن استخدام عادي للشقة على مدى فترة السكن — تنظيف احترافي، طلاء خفيف، خدوش بسيطة في الأرضية — يُعتبر مسؤولية مشتركة، لأن الجميع استخدم الشقة واستفاد منها.

### الخصم الخاص (يُخصم من شخص واحد)
أي تلف واضح تسبب فيه شخص محدد — نافذة مكسورة في غرفته، حرق في السجادة بسبب إهماله، ثقب في الحائط علّق عليه لوحة — يُخصم من نصيب هذا الشخص فقط عند الاسترداد.

## مثال عملي كامل

3 شركاء سكن دفعوا تأميناً إجمالياً 6,000 ريال عند بداية العقد، بنسبة مساهمة تعادل حصة كل شخص من الإيجار:

- أحمد (غرفة كبيرة): ساهم بـ 2,500 ريال (41.67%)
- سالم (غرفة متوسطة): ساهم بـ 2,000 ريال (33.33%)
- خالد (غرفة صغيرة): ساهم بـ 1,500 ريال (25%)

عند الإخلاء، استرد المالك المبلغ ناقصاً 900 ريال إجمالاً:
- **600 ريال خصم عام**: تنظيف احترافي شامل للشقة
- **300 ريال خصم خاص**: نافذة مكسورة في غرفة خالد تحديداً

### الخطوة 1: اخصموا الضرر الخاص من صاحبه أولاً
خالد يتحمل الـ 300 ريال بالكامل من نصيبه.

### الخطوة 2: وزّعوا الخصم العام حسب نسبة المساهمة الأصلية
الخصم العام 600 ريال يُقسّم بنفس نسب المساهمة الأصلية:

- حصة أحمد من الخصم العام = 600 × 41.67% = 250 ريال
- حصة سالم من الخصم العام = 600 × 33.33% = 200 ريال
- حصة خالد من الخصم العام = 600 × 25% = 150 ريال

### الخطوة 3: احسبوا صافي استرداد كل شخص
**صافي الاسترداد = مساهمته الأصلية − حصته من الخصم العام − أي خصم خاص عليه**

- استرداد أحمد = 2,500 − 250 = **2,250 ريال**
- استرداد سالم = 2,000 − 200 = **1,800 ريال**
- استرداد خالد = 1,500 − 150 − 300 = **1,050 ريال**

**التحقق**: 2,250 + 1,800 + 1,050 = 5,100 ريال، مطابق تماماً للمبلغ الذي استرده المالك (6,000 − 900 = 5,100 ريال).

## ماذا لو لم يتفق الشركاء على مصدر الضرر؟

- **وثّقوا حالة الشقة عند الدخول والخروج بالصور**: أفضل دليل موضوعي لتحديد مسؤولية أي ضرر
- **راجعوا تقرير الفحص من المالك أو مدير العقار**: عادة يوضح موقع كل ضرر، مما يسهّل تصنيفه كعام أو خاص
- **عند الشك في المسؤول، عاملوه كضرر عام**: يُقسّم على الجميع بدل خلق نزاع بلا دليل واضح

## ماذا لو غادر أحد الشركاء قبل نهاية العقد؟

- **لا يُسترد نصيبه من التأمين فوراً**: عادة يبقى التأمين الأصلي معلقاً حتى إخلاء الشقة بالكامل من الجميع
- **اتفقوا كتابياً على كيفية تعويضه**: إما ينتقل نصيبه إلى الشريك الجديد الذي حل محله، أو يُسوّى الأمر بينهما مباشرة خارج التأمين الرسمي

## خطوات عملية لتنظيم تأمين السكن المشترك

### الخطوة 1: وثّقوا مساهمة كل شخص في التأمين منذ اليوم الأول
سجّلوا المبلغ والنسبة لكل شريك عند توقيع العقد.

### الخطوة 2: التقطوا صوراً لحالة الشقة عند الدخول
دليل موضوعي يحميكم جميعاً عند التفاوض مع المالك لاحقاً.

### الخطوة 3: صنّفوا كل خصم عند الإخلاء كعام أو خاص فور استلام تقرير المالك
لا تؤجلوا هذا التصنيف — كلما تأخر، صعُب تذكّر من المسؤول عن كل ضرر.

### الخطوة 4: احسبوا صافي استرداد كل شخص وسجّلوه بوضوح
استخدم تطبيق مثل Diviso لتوثيق مساهمة كل شخص الأصلية والخصومات المطبّقة عليه.

## أخطاء شائعة عند توزيع استرداد التأمين

- **تقسيم كل الخصومات بالتساوي بغض النظر عن مصدرها**: يظلم من لم يتسبب بأي ضرر
- **عدم توثيق نسبة مساهمة كل شخص الأصلية**: يجعل حساب الاسترداد النهائي تخميناً لا حساباً دقيقاً
- **عدم التقاط صور لحالة الشقة عند الدخول**: يصعّب إثبات أن ضرراً معيناً لم يكن موجوداً من البداية
- **تأجيل تصنيف الخصومات (عام/خاص) لفترة طويلة**: يصعّب تذكّر التفاصيل ويزيد احتمال الخلاف

## كيف يساعدكم Diviso في تقسيم استرداد التأمين؟

- ✅ تسجيل مساهمة كل شريك الأصلية في التأمين منذ بداية العقد
- ✅ تسجيل كل خصم كمصروف واختيار من يتحمله: الجميع أو شخص واحد
- ✅ سجل شفاف يوثّق كل خصم وسببه لتجنب أي خلاف لاحق

## أسئلة شائعة

### هل يُقسم استرداد التأمين بالتساوي بين شركاء السكن دائماً؟
لا، الأعدل تقسيمه حسب نسبة مساهمة كل شخص الأصلية في مبلغ التأمين، وأي خصم ناتج عن ضرر تسبب فيه شخص محدد يُخصم من نصيبه فقط، لا من الجميع.

### كيف نفرّق بين الضرر العام والضرر الخاص؟
الضرر العام ناتج عن الاستخدام الطبيعي للشقة من الجميع (تنظيف، خدوش بسيطة)، بينما الضرر الخاص واضح المصدر ومرتبط بشخص محدد (نافذة مكسورة في غرفته، تلف تسبب فيه بإهماله).

### ماذا لو غادر أحد الشركاء الشقة قبل انتهاء العقد؟
عادة يبقى نصيبه من التأمين الأصلي معلقاً حتى إخلاء الشقة بالكامل، ويُتفق كتابياً إما على انتقال نصيبه للشريك البديل أو تسوية الأمر مباشرة بينهما خارج التأمين الرسمي.

## الخلاصة

استرداد التأمين لا يحتاج نزاعاً عند الإخلاء. وثّقوا مساهمة كل شخص من البداية، صنّفوا كل خصم كعام أو خاص بوضوح، واحسبوا صافي استرداد كل شخص بدقة بدل التقسيم المتساوي الأعمى.

**جرب Diviso الآن ونظّم توزيع استرداد تأمين سكنكم المشترك بعدل تام.**
    `,
    contentEn: `
## Quick Answer

When vacating a shared rental, the security deposit is refunded by the landlord minus any damage deductions. Deductions from **general wear and tear** (professional cleaning, minor scuffs) should be split among roommates based on **each person's original contribution to the deposit**, while deductions from **damage caused by one specific person** (a broken window in their room, a stain they caused) should come out of that person's share only, not be split among everyone.

## How Is a Deposit Usually Paid When Moving In Together?

In most cases, each roommate contributes to the deposit in the same ratio as their share of the monthly rent (whoever has the bigger room also contributes a larger share of the deposit). It's important to document each person's contribution amount from the start, since that record is the basis for allocating the refund later.

## The Core Rule for the Refund

### General Deductions (Split Among Everyone)
Any deduction resulting from normal use of the apartment over the lease period — professional cleaning, light touch-up paint, minor scuffs on the floor — is considered a shared responsibility, since everyone used and benefited from the apartment.

### Specific Deductions (Deducted From One Person)
Any clear damage caused by a specific person — a broken window in their room, a burn on the carpet from their negligence, a hole in the wall where they hung a picture — comes out of that person's refund share only.

## A Complete Worked Example

Three roommates paid a total deposit of 6,000 SAR at the start of the lease, contributing in the same ratio as their share of the rent:

- Ahmed (large room): contributed 2,500 SAR (41.67%)
- Salem (medium room): contributed 2,000 SAR (33.33%)
- Khaled (small room): contributed 1,500 SAR (25%)

At move-out, the landlord refunded the deposit minus 900 SAR total:
- **600 SAR general deduction**: full professional cleaning
- **300 SAR specific deduction**: a broken window specifically in Khaled's room

### Step 1: Deduct the Specific Damage From Its Owner First
Khaled bears the full 300 SAR from his own share.

### Step 2: Distribute the General Deduction by Original Contribution Ratio
The 600 SAR general deduction is split using the same original contribution ratios:

- Ahmed's share of the general deduction = 600 × 41.67% = 250 SAR
- Salem's share of the general deduction = 600 × 33.33% = 200 SAR
- Khaled's share of the general deduction = 600 × 25% = 150 SAR

### Step 3: Calculate Each Person's Net Refund
**Net refund = original contribution − their share of the general deduction − any specific deduction against them**

- Ahmed's refund = 2,500 − 250 = **2,250 SAR**
- Salem's refund = 2,000 − 200 = **1,800 SAR**
- Khaled's refund = 1,500 − 150 − 300 = **1,050 SAR**

**Check**: 2,250 + 1,800 + 1,050 = 5,100 SAR, matching exactly what the landlord refunded (6,000 − 900 = 5,100 SAR).

## What If Roommates Disagree on Who Caused the Damage?

- **Document the apartment's condition with photos at move-in and move-out**: the best objective evidence for assigning responsibility for any damage
- **Review the landlord's or property manager's inspection report**: it usually notes where each item of damage is located, making it easier to classify as general or specific
- **When responsibility is genuinely unclear, treat it as general damage**: split it among everyone instead of creating a dispute with no clear evidence

## What If a Roommate Leaves Before the Lease Ends?

- **Their share of the deposit isn't refunded immediately**: the original deposit usually stays held until the apartment is fully vacated by everyone
- **Agree in writing on how to compensate them**: either their share transfers to the replacement roommate, or it's settled directly between the two of them outside the official deposit

## A Practical System for Organizing a Shared Deposit

### Step 1: Document Each Person's Deposit Contribution From Day One
Record the amount and percentage for each roommate when the lease is signed.

### Step 2: Take Photos of the Apartment's Condition at Move-In
Objective evidence that protects everyone when negotiating with the landlord later.

### Step 3: Classify Every Deduction as General or Specific as Soon as You Get the Landlord's Report
Don't delay this classification — the longer you wait, the harder it is to remember who was responsible for what.

### Step 4: Calculate and Clearly Record Each Person's Net Refund
Use an app like Diviso to document each person's original contribution and the deductions applied to them.

## Common Mistakes When Allocating a Deposit Refund

- **Splitting all deductions equally regardless of their source**: unfairly penalizes whoever caused no damage
- **Not documenting each person's original contribution ratio**: turns the final refund calculation into a guess instead of an accurate figure
- **Not taking photos of the apartment's condition at move-in**: makes it hard to prove a given piece of damage wasn't already there
- **Delaying the classification of deductions (general/specific) for too long**: makes details harder to remember and raises the odds of a dispute

## How Diviso Helps Split a Security Deposit Refund

- ✅ Logs each roommate's original deposit contribution from the start of the lease
- ✅ Logs each deduction as an expense and lets you choose who bears it: everyone or one person
- ✅ A transparent record documenting every deduction and its cause to avoid later disputes

## Frequently Asked Questions

### Is a security deposit refund always split equally among roommates?
No, it's fairer to split it based on each person's original contribution to the deposit, and any deduction caused by a specific person's damage should come out of their share only, not everyone's.

### How do you tell the difference between general and specific damage?
General damage results from normal use of the apartment by everyone (cleaning, minor scuffs), while specific damage has a clear source tied to one person (a broken window in their room, damage caused by their negligence).

### What if a roommate leaves the apartment before the lease ends?
Their share of the original deposit usually stays held until the apartment is fully vacated, and it's agreed in writing that either their share transfers to the replacement roommate or gets settled directly between the two of them outside the official deposit.

## Conclusion

A deposit refund doesn't need to turn into a dispute at move-out. Document each person's contribution from the start, clearly classify every deduction as general or specific, and calculate each person's net refund precisely instead of a blind equal split.

**Try Diviso now and organize your shared apartment's deposit refund with complete fairness.**
    `
  },
  {
    slug: "split-nanny-share-cost-between-families",
    title: "كيف تقسمون راتب المربية المشتركة بين عائلتين أو أكثر؟",
    titleEn: "How to Split a Shared Nanny's Salary Between Two or More Families",
    description: "عندما تشترك عائلتان في توظيف مربية واحدة، القسمة بالتساوي على عدد الأطفال تظلم العائلة صاحبة الطفل الواحد. دليل عملي لتوزيع الراتب بنظام وزن يراعي خصم الطفل الإضافي، مع مثال حساب.",
    descriptionEn: "When two families share one nanny, a plain equal split by child count overcharges the single-child family. A practical guide to a weighted split that accounts for a sibling discount, with a worked example.",
    keywords: ["تقسيم راتب المربية المشتركة", "مشاركة مربية بين عائلتين", "nanny share بالعربي", "تقسيم تكلفة جليسة الأطفال بين أسرتين", "كم يدفع كل بيت من راتب المربية", "ترتيب مربية مشتركة للأطفال"],
    keywordsEn: ["how to split a shared nanny's salary", "nanny share cost calculator", "splitting babysitter cost between families", "shared nanny arrangement pricing", "nanny share sibling discount", "cost per child nanny share"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-24",
    content: `
## الإجابة المختصرة

عندما تشترك عائلتان أو أكثر في توظيف مربية واحدة لرعاية أطفالهم معاً (nanny share)، القسمة الأعدل ليست بالتساوي بين العائلات ولا بالتقسيم المتساوي البسيط على عدد الأطفال، بل بنظام **وزن يعطي الطفل الأول وزناً كاملاً والطفل الإضافي من نفس العائلة وزناً أقل** (خصم الطفل الإضافي)، لأن رعاية طفلين من نفس البيت لا تضاعف الجهد فعلياً. هذا يجعل كل عائلة تدفع نصيباً يعكس العبء الفعلي على المربية، لا مجرد عدد الرؤوس.

## ما هي "المربية المشتركة" ولماذا تحتاج قسمة خاصة؟

المربية المشتركة (nanny share) هي ترتيب تتفق فيه عائلتان أو أكثر على توظيف مربية واحدة بدوام كامل ترعى أطفال العائلتين معاً في نفس المكان، بدل أن توظف كل عائلة مربية منفصلة. هذا يقلل التكلفة على الجميع، لكنه يحتاج نظام قسمة عادلاً لأن:

- **عدد الأطفال يختلف بين العائلات**: عائلة بطفلين مقابل عائلة بطفل واحد
- **رعاية طفلين من نفس البيت أسهل نسبياً من طفلين من بيتين مختلفين**: لا تحتاج المربية جهداً مضاعفاً بالضبط
- **التقسيم بالتساوي بين العائلات (50/50) يظلم العائلة الأصغر**: تدفع نفس مبلغ العائلة صاحبة الطفلين رغم استفادتها الأقل

## ليش لا تكفي القسمة البسيطة على عدد الأطفال؟

### مثال يوضح المشكلة
راتب المربية الشهري 4,000 ريال. عائلة أ لديها طفلان، وعائلة ب لديها طفل واحد. بالقسمة البسيطة على عدد الأطفال (3 أطفال إجمالاً):

**تكلفة الطفل الواحد** = 4,000 ÷ 3 = 1,333 ريال
- عائلة أ تدفع = 1,333 × 2 = 2,667 ريال
- عائلة ب تدفع = 1,333 × 1 = 1,333 ريال

هذا يبدو منطقياً لأول وهلة، لكنه يفترض أن رعاية الطفل الثاني في عائلة أ تكلّف المربية نفس جهد الطفل الأول تماماً، بينما الواقع أن الطفل الثاني من نفس البيت غالباً أسهل رعاية (يلعبان معاً، روتين واحد، لا حاجة لتنقل إضافي).

## نظام القسمة بالوزن (مع خصم الطفل الإضافي)

### القاعدة
- **الطفل الأول في كل عائلة**: وزن كامل = 1.0
- **كل طفل إضافي من نفس العائلة**: وزن مخفّض، عادة 0.6 (خصم 40%)

### إعادة حساب المثال بنظام الوزن
عائلة أ (طفلان): الوزن = 1.0 + 0.6 = **1.6**
عائلة ب (طفل واحد): الوزن = **1.0**

**إجمالي الأوزان** = 1.6 + 1.0 = 2.6
**تكلفة وحدة الوزن الواحدة** = 4,000 ÷ 2.6 = 1,538 ريال تقريباً

- **نصيب عائلة أ** = 1.6 × 1,538 = 2,462 ريال
- **نصيب عائلة ب** = 1.0 × 1,538 = 1,538 ريال

قارن هذا بالقسمة البسيطة (2,667 مقابل 1,333): نظام الوزن يخفّض عبء عائلة أ (صاحبة الطفلين) ويرفع قليلاً نصيب عائلة ب، لأنه يعكس أن تكلفة رعاية الطفل الثاني ليست مساوية تماماً لتكلفة الطفل الأول.

## ماذا عن التكاليف الإضافية (تأمينات، بدل مواصلات، مكافأة نهاية الخدمة)؟

أي تكلفة أخرى مرتبطة بتوظيف المربية (التأمينات الاجتماعية إن وجدت، بدل المواصلات، المكافأة السنوية) تُقسم **بنفس نسبة الأوزان** المستخدمة لتقسيم الراتب الأساسي، لا بالتساوي بين العائلتين.

## ماذا لو طلبت إحدى العائلات ساعات إضافية؟

لو احتاجت عائلة ب تغطية نهاية أسبوع أو ساعات إضافية خاصة بطفلها فقط، تتحمل هذه العائلة تكلفة الساعات الإضافية **بمفردها**، دون تقسيمها مع العائلة الأخرى التي لم تستفد منها.

## ماذا عند انضمام عائلة جديدة أو انسحاب إحدى العائلات؟

- **انضمام عائلة جديدة**: أعيدوا حساب الأوزان الكلية من جديد بإضافة وزن أطفالها، وقسّموا الراتب على المجموع الجديد
- **انسحاب عائلة**: أعيدوا حساب النسب بين العائلات المتبقية فقط، مع مراعاة أن الراتب الكلي قد يحتاج تعديلاً إذا انخفض عدد الأطفال بشكل كبير

## خطوات عملية لتنظيم المربية المشتركة

### الخطوة 1: اتفقوا على نسبة خصم الطفل الإضافي كتابياً
40% خصم رقم شائع، لكن يمكن للعائلات الاتفاق على نسبة مختلفة حسب ظروفهم.

### الخطوة 2: احسبوا الأوزان والنصيب الشهري لكل عائلة
استخدموا المعادلة أعلاه، ووثّقوا الحساب حتى يرجع له الجميع عند الحاجة.

### الخطوة 3: سجّلوا كل دفعة شهرية وأي ساعات إضافية بشكل منفصل
استخدم تطبيق مثل Diviso لإنشاء مجموعة مخصصة بين العائلات لتتبع الراتب الأساسي والساعات الإضافية كبنود منفصلة.

### الخطوة 4: راجعوا الترتيب عند أي تغيير في عدد الأطفال
انضمام طفل جديد، تخرّج طفل من الرعاية، أو انضمام عائلة جديدة، كلها مناسبات لإعادة حساب الأوزان.

## أخطاء شائعة عند تقسيم راتب المربية المشتركة

- **القسمة البسيطة على عدد الأطفال دون خصم الطفل الإضافي**: تحمّل العائلات متعددة الأطفال عبئاً أكبر من العادل
- **تقسيم الساعات الإضافية الخاصة بعائلة واحدة على الجميع**: يظلم العائلة التي لم تطلب الساعات الإضافية
- **عدم توثيق نسبة الخصم من البداية**: يسبب خلافاً عند انضمام عائلة جديدة لاحقاً
- **نسيان تحديث الحساب عند تغيّر عدد الأطفال**: يجعل التقسيم يبتعد عن الواقع تدريجياً

## كيف يساعدكم Diviso في تقسيم راتب المربية المشتركة؟

- ✅ إنشاء مجموعة مخصصة بين العائلات لتتبع راتب المربية فقط
- ✅ قسمة الراتب بالنسب المتفق عليها بين العائلات
- ✅ تسجيل الساعات الإضافية كبند منفصل خاص بالعائلة الطالبة لها
- ✅ سجل شفاف يوضح نصيب كل عائلة شهرياً

## أسئلة شائعة

### هل تُقسم تكلفة المربية المشتركة بالتساوي بين العائلات؟
لا، الأعدل تقسيمها حسب عدد الأطفال مع خصم للطفل الإضافي من نفس العائلة (عادة 40%)، لأن العائلة صاحبة الطفل الواحد تستفيد أقل من العائلة صاحبة الأطفال المتعددين.

### ليش يُخصَّم على الطفل الثاني من نفس العائلة؟
لأن رعاية طفلين من نفس البيت أسهل نسبياً على المربية من رعاية طفلين من عائلتين مختلفتين، إذ يشتركان في نفس الروتين واللعب دون حاجة لجهد أو تنقل إضافي مضاعف.

### من يدفع تكلفة الساعات الإضافية التي تطلبها عائلة واحدة فقط؟
العائلة التي طلبت الساعات الإضافية تتحمل تكلفتها بمفردها، ولا تُقسم مع العائلة الأخرى التي لم تستفد من هذه الساعات.

## الخلاصة

المربية المشتركة توفّر على العائلات تكلفة كبيرة، لكنها تحتاج نظام قسمة يراعي عدد الأطفال والخصم على الطفل الإضافي، لا مجرد قسمة متساوية. اتفقوا على النسبة كتابياً، ووثّقوا كل دفعة وكل ساعة إضافية بوضوح.

**جرب Diviso الآن ونظّم تقسيم راتب مربيتكم المشتركة بعدل بين كل العائلات.**
    `,
    contentEn: `
## Quick Answer

When two or more families share one full-time nanny to care for their children together (a "nanny share"), the fairest split isn't an equal 50/50 between families, nor a plain equal split by child count — it's a **weighted system that gives the first child full weight and each additional child from the same family a reduced weight** (a sibling discount), since caring for two children from the same household doesn't actually double the nanny's effort. This makes each family pay a share that reflects the real burden on the nanny, not just a headcount.

## What Is a "Nanny Share" and Why Does It Need a Special Split?

A nanny share is an arrangement where two or more families agree to jointly employ one full-time nanny who cares for both families' children together in one place, instead of each family hiring a separate nanny. This lowers the cost for everyone, but it needs a fair splitting system because:

- **The number of children differs between families**: a family with two kids versus a family with one
- **Caring for two kids from the same household is relatively easier than two from different households**: the nanny doesn't need exactly double the effort
- **A plain 50/50 split between families is unfair to the smaller family**: they'd pay the same as the two-child family despite benefiting less

## Why Isn't a Simple Per-Child Split Enough?

### An Example That Shows the Problem
The nanny's monthly salary is 4,000 SAR. Family A has two children, and Family B has one child. With a plain per-child split (3 children total):

**Cost per child** = 4,000 ÷ 3 = 1,333 SAR
- Family A pays = 1,333 × 2 = 2,667 SAR
- Family B pays = 1,333 × 1 = 1,333 SAR

This seems reasonable at first, but it assumes caring for Family A's second child costs the nanny exactly the same effort as the first, when in reality a second child from the same household is often easier to care for (they play together, share one routine, and need no extra travel).

## The Weighted Splitting System (With a Sibling Discount)

### The Rule
- **The first child in each family**: full weight = 1.0
- **Each additional child from the same family**: a reduced weight, typically 0.6 (a 40% discount)

### Recalculating the Example With Weights
Family A (two children): weight = 1.0 + 0.6 = **1.6**
Family B (one child): weight = **1.0**

**Total weight** = 1.6 + 1.0 = 2.6
**Cost per weight unit** = 4,000 ÷ 2.6 ≈ 1,538 SAR

- **Family A's share** = 1.6 × 1,538 = 2,462 SAR
- **Family B's share** = 1.0 × 1,538 = 1,538 SAR

Compare this to the plain split (2,667 vs. 1,333): the weighted system lowers Family A's burden (the two-child family) and slightly raises Family B's share, since it reflects that the second child doesn't cost exactly as much as the first.

## What About Extra Costs (Insurance, Transportation Allowance, End-of-Service Bonus)?

Any other cost tied to employing the nanny (social insurance where applicable, a transportation allowance, an annual bonus) should be split using **the same weight ratio** used for the base salary, not equally between the two families.

## What If One Family Requests Extra Hours?

If Family B needs weekend coverage or extra hours specifically for their own child, that family covers the cost of those extra hours **on its own**, without splitting it with the other family that didn't benefit from them.

## What Happens When a New Family Joins or One Leaves?

- **A new family joins**: recalculate the total weights by adding their children's weight, and split the salary over the new total
- **A family leaves**: recalculate the ratios among the remaining families only, keeping in mind the total salary may need adjusting if the number of children drops significantly

## A Practical System for Organizing a Nanny Share

### Step 1: Agree on the Sibling Discount Percentage in Writing
40% is a common figure, but families can agree on a different percentage based on their circumstances.

### Step 2: Calculate the Weights and Each Family's Monthly Share
Use the formula above, and document the calculation so everyone can refer back to it when needed.

### Step 3: Log Every Monthly Payment and Any Extra Hours Separately
Use an app like Diviso to create a dedicated group between the families to track the base salary and extra hours as separate line items.

### Step 4: Revisit the Arrangement Whenever the Number of Children Changes
A new child joining, a child graduating out of care, or a new family joining — all are occasions to recalculate the weights.

## Common Mistakes When Splitting a Shared Nanny's Salary

- **A plain per-child split without a sibling discount**: places a heavier-than-fair burden on multi-child families
- **Splitting one family's extra hours among everyone**: unfairly charges the family that didn't request the extra hours
- **Not documenting the discount percentage from the start**: causes a dispute when a new family joins later
- **Forgetting to update the calculation when the number of children changes**: lets the split gradually drift away from reality

## How Diviso Helps Split a Shared Nanny's Salary

- ✅ Creates a dedicated group between families to track only the nanny's salary
- ✅ Splits the salary by the percentages the families agree on
- ✅ Logs extra hours as a separate line item charged to the requesting family
- ✅ A transparent record showing each family's monthly share

## Frequently Asked Questions

### Is a shared nanny's cost split equally between families?
No, it's fairer to split it based on the number of children with a discount for each additional child from the same family (typically 40%), since a single-child family benefits less than a multi-child family.

### Why is there a discount on the second child from the same family?
Because caring for two children from the same household is relatively easier for the nanny than caring for two from different households, since they share the same routine and play together without needing double the effort or travel.

### Who pays for extra hours requested by only one family?
The family that requested the extra hours covers that cost on its own; it isn't split with the other family that didn't benefit from those hours.

## Conclusion

A nanny share saves families significant money, but it needs a splitting system that accounts for the number of children and a discount for additional children, not just an equal split. Agree on the percentage in writing, and document every payment and every extra hour clearly.

**Try Diviso now and organize your shared nanny's salary split fairly between all families.**
    `
  },
  {
    slug: "split-coworking-space-rent-freelancers",
    title: "كيف تقسم إيجار مساحة عمل مشتركة بين الفريلانسرز حسب أيام الحضور؟",
    titleEn: "How to Split Shared Workspace Rent Between Freelancers by Attendance",
    description: "عندما يشارك فريلانسرز في استئجار مساحة عمل، الطريقة الأعدل لتقسيم الإيجار هي حسب عدد أيام الحضور الأسبوعية لكل شخص، لا بالتساوي. دليل عملي مع معادلة حساب ومثال رقمي.",
    descriptionEn: "When freelancers share a rented workspace, the fairest way to split rent is by each person's weekly attendance days, not an equal split. A practical guide with a formula and worked example.",
    keywords: ["تقسيم إيجار مساحة عمل مشتركة", "شراكة مكتب بين فريلانسرز", "تقسيم إيجار مكتب حسب أيام الحضور", "كيف نقسم فاتورة مساحة العمل المشتركة", "مشاركة مكتب عمل بين مستقلين", "تقسيم تكلفة الإنترنت والتنظيف في المكتب المشترك"],
    keywordsEn: ["how to split coworking space rent", "shared office cost split between freelancers", "attendance-based rent splitting formula", "splitting workspace rent fairly", "shared desk cost calculator", "freelancers sharing an office lease"],
    category: "guides",
    readTime: 6,
    publishDate: "2026-09-23",
    content: `
## الإجابة المختصرة

عندما يشارك مجموعة فريلانسرز في استئجار مساحة عمل واحدة، الطريقة الأعدل لتقسيم الإيجار هي حسب **نسبة أيام الحضور الأسبوعية** لكل شخص، لا بالتساوي، لأن من يحضر 5 أيام أسبوعياً يستفيد من المساحة أكثر بكثير ممن يحضر يومين فقط. أما التكاليف الثابتة التي يستفيد منها الجميع بنفس القدر عند حضورهم (الإنترنت، التنظيف)، فتُقسم بالتساوي بين كل الأعضاء بغض النظر عن عدد الأيام.

## ليش التقسيم المتساوي غير عادل هنا؟

مساحة العمل المشتركة مختلفة عن أي مصروف جماعي آخر لأن الاستفادة منها متفاوتة بطبيعتها:

- **تفاوت كبير في عدد أيام الحضور**: بعض الأعضاء يعملون من المساحة بدوام كامل، وآخرون يحضرون يومين أو ثلاثة فقط
- **المساحة والمقعد محدودان**: من يحضر أكثر يستخدم المكتب والكرسي والإنترنت لساعات أطول فعلياً
- **الإيجار ثابت شهرياً بغض النظر عن الحضور**: لكن الاستفادة منه غير متساوية، فيجب أن يعكس التقسيم ذلك

## كيف تحسبون التقسيم حسب الحضور بدقة؟

### المعادلة
**نصيب الشخص = (عدد أيام حضوره الأسبوعية ÷ مجموع أيام حضور كل الأعضاء) × الإيجار الشهري الإجمالي**

### مثال عملي
4 فريلانسرز يشاركون مساحة عمل بإيجار شهري إجمالي 4,000 ريال:

- شخص أ: يحضر 5 أيام أسبوعياً (دوام كامل)
- شخص ب: يحضر 5 أيام أسبوعياً (دوام كامل)
- شخص ج: يحضر 3 أيام أسبوعياً
- شخص د: يحضر يومين أسبوعياً

**مجموع أيام الحضور** = 5 + 5 + 3 + 2 = 15 يوماً

- نصيب أ = (5 ÷ 15) × 4,000 = 1,333 ريال
- نصيب ب = (5 ÷ 15) × 4,000 = 1,333 ريال
- نصيب ج = (3 ÷ 15) × 4,000 = 800 ريال
- نصيب د = (2 ÷ 15) × 4,000 = 533 ريال

**التحقق**: 1,333 + 1,333 + 800 + 533 = 3,999 ريال تقريباً (فرق بسيط بسبب التقريب)، مطابق للإيجار الإجمالي.

قارن هذا بالتقسيم المتساوي (1,000 ريال لكل شخص)، الذي كان سيجعل شخص د يدفع تقريباً ضعف ما يستحقه فعلياً بينما يوفّر أ وب جزءاً كبيراً من استخدامهما الفعلي.

## ماذا عن التكاليف الثابتة (الإنترنت، التنظيف، القهوة)؟

هذه التكاليف يستفيد منها كل عضو بنفس القدر في الأيام التي يحضر فيها، بغض النظر عن عدد أيامه الإجمالي، لذا الأفضل تقسيمها **بالتساوي** بين كل الأعضاء المشتركين في المساحة، لا حسب نسبة الحضور:

- اشتراك الإنترنت الشهري
- خدمة التنظيف الأسبوعية
- مستلزمات المطبخ المشتركة (قهوة، شاي، مناديل)

## ماذا لو تغيّر جدول حضور أحد الأعضاء خلال الشهر؟

- **تغيير دائم (مثلاً انتقل من دوامين لثلاثة أيام)**: أعيدوا حساب النسب من الشهر التالي بالجدول الجديد
- **تغيير مؤقت لأيام قليلة (سفر أو إجازة)**: لا داعي لإعادة الحساب لتغييرات قصيرة، اعتمدوا متوسط الحضور المعتاد للشخص
- **عضو جديد ينضم منتصف الشهر**: احسبوا نصيبه بالتناسب مع عدد الأيام المتبقية من الشهر فقط

## اتفاق واضح قبل الانضمام للمساحة المشتركة

- **حددوا جدول الحضور المتوقع لكل عضو كتابياً**: حتى لو تقريبي، يمنع خلافاً لاحقاً حول "من يستحق كم"
- **اتفقوا على موعد مراجعة الجدول**: شهرياً مثلاً، للتأكد من أن التقسيم لا يزال يعكس الواقع
- **افصلوا الإيجار عن التكاليف الثابتة في السجل**: بندان منفصلان لتجنب الخلط عند الحساب

## أخطاء شائعة عند تقسيم إيجار مساحة العمل المشتركة

- **التقسيم المتساوي رغم تفاوت كبير في أيام الحضور**: يظلم من يحضر أقل ويفيد من يحضر أكثر على حسابه
- **خلط الإيجار بالتكاليف الثابتة في نفس الحساب**: يصعّب معرفة أي بند يُقسّم بأي طريقة
- **عدم تحديث النسب عند تغيّر جدول أحد الأعضاء بشكل دائم**: يجعل التقسيم يبتعد تدريجياً عن الواقع
- **عدم وجود اتفاق مكتوب من البداية**: يخلق نقاشاً محرجاً كل شهر عند حساب النصيب

## كيف يساعدكم Diviso في تقسيم إيجار مساحة العمل المشتركة؟

- ✅ تسجيل الإيجار الشهري وقسمته بالنسب التي تتفقون عليها حسب أيام الحضور
- ✅ فصل التكاليف الثابتة (إنترنت، تنظيف) كبند منفصل يُقسّم بالتساوي
- ✅ سجل شفاف يوضح نصيب كل عضو وما دفعه

## أسئلة شائعة

### هل يجب أن يدفع كل أعضاء مساحة العمل المشتركة نفس المبلغ؟
ليس بالضرورة. إذا تفاوت عدد أيام الحضور الأسبوعية بشكل كبير بين الأعضاء، فالأعدل تقسيم الإيجار حسب نسبة كل شخص من إجمالي أيام حضور المجموعة، بدل التقسيم المتساوي.

### هل تُقسم تكلفة الإنترنت والتنظيف حسب أيام الحضور أيضاً؟
لا، هذه التكاليف الثابتة يستفيد منها كل عضو بنفس القدر في الأيام التي يحضر فيها، لذا تُقسم بالتساوي بين كل الأعضاء بغض النظر عن عدد أيام حضورهم الإجمالي.

### ماذا لو انضم عضو جديد للمساحة منتصف الشهر؟
يُحسب نصيبه من الإيجار بالتناسب مع عدد الأيام المتبقية من الشهر فقط، ثم يدخل ضمن التقسيم الكامل حسب أيام حضوره اعتباراً من الشهر التالي.

## الخلاصة

مساحة العمل المشتركة لا تحتاج جدالاً شهرياً حول من يدفع كم. اتفقوا على جدول حضور واضح، قسّموا الإيجار حسب نسبة الاستخدام الفعلي، وافصلوا التكاليف الثابتة كبند مستقل يُقسّم بالتساوي.

**جرب Diviso الآن ونظّم تقسيم إيجار مساحة عملكم المشتركة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

When a group of freelancers shares one rented workspace, the fairest way to split rent is by each person's **weekly attendance ratio**, not an equal split, since someone who shows up 5 days a week benefits from the space far more than someone who comes in only twice. Fixed costs that everyone benefits from equally whenever they're present (internet, cleaning) should instead be split equally among all members regardless of how many days each one attends.

## Why an Equal Split Doesn't Work Here

A shared workspace is different from any other group expense because the benefit is inherently uneven:

- **A big gap in attendance days**: some members work from the space full-time, others come in just two or three days a week
- **Limited desks and space**: whoever attends more actually uses the desk, chair, and internet for more hours
- **Rent is fixed monthly regardless of attendance**: but the benefit from it isn't equal, so the split should reflect that

## How to Calculate an Attendance-Based Split Precisely

### The Formula
**Person's share = (their weekly attendance days ÷ total attendance days of all members) × total monthly rent**

### A Worked Example
4 freelancers share a workspace with a total monthly rent of 4,000 SAR:

- Person A: attends 5 days a week (full-time)
- Person B: attends 5 days a week (full-time)
- Person C: attends 3 days a week
- Person D: attends 2 days a week

**Total attendance days** = 5 + 5 + 3 + 2 = 15 days

- A's share = (5 ÷ 15) × 4,000 = 1,333 SAR
- B's share = (5 ÷ 15) × 4,000 = 1,333 SAR
- C's share = (3 ÷ 15) × 4,000 = 800 SAR
- D's share = (2 ÷ 15) × 4,000 = 533 SAR

**Check**: 1,333 + 1,333 + 800 + 533 ≈ 4,000 SAR (a small difference from rounding), matching the total rent.

Compare this to an equal split (1,000 SAR each), which would have made Person D pay almost double their actual fair share while A and B saved a large chunk of their real usage cost.

## What About Fixed Costs (Internet, Cleaning, Coffee)?

These costs benefit every member equally on the days they're present, regardless of their total attendance count, so it's better to split them **equally** among all members sharing the space, not by attendance ratio:

- Monthly internet subscription
- Weekly cleaning service
- Shared kitchen supplies (coffee, tea, tissues)

## What If a Member's Schedule Changes During the Month?

- **A permanent change** (e.g., moving from 2 days to 3 days a week): recalculate the ratios starting the following month with the new schedule
- **A temporary change for a few days** (travel or vacation): no need to recalculate for short changes — use the person's usual average attendance
- **A new member joins mid-month**: calculate their rent share proportionally to only the remaining days left in that month

## A Clear Agreement Before Joining the Shared Space

- **Define each member's expected attendance schedule in writing**: even a rough estimate prevents a later dispute over "who owes how much"
- **Agree on when to review the schedule**: monthly, for example, to confirm the split still reflects reality
- **Keep rent separate from fixed costs in your records**: two distinct line items to avoid confusion when calculating

## Common Mistakes When Splitting Shared Workspace Rent

- **An equal split despite a big gap in attendance days**: unfairly benefits whoever attends more at the expense of whoever attends less
- **Mixing rent with fixed costs in the same calculation**: makes it hard to know which item is split which way
- **Not updating the ratios when a member's schedule changes permanently**: lets the split gradually drift away from reality
- **No written agreement from the start**: creates an awkward conversation every month when calculating shares

## How Diviso Helps Split Shared Workspace Rent

- ✅ Logs the monthly rent and splits it by the percentages you agree on from attendance days
- ✅ Separates fixed costs (internet, cleaning) as a distinct line item split equally
- ✅ A transparent record showing each member's share and what they've paid

## Frequently Asked Questions

### Should all members of a shared workspace pay the same amount?
Not necessarily. If weekly attendance days differ significantly between members, it's fairer to split the rent based on each person's share of the group's total attendance days, instead of an equal split.

### Is internet and cleaning cost also split by attendance days?
No, these fixed costs benefit every member equally on the days they're present, so they should be split equally among all members regardless of their total attendance count.

### What if a new member joins the space mid-month?
Their rent share is calculated proportionally to only the days remaining in that month, and they're then included in the full attendance-based split starting the following month.

## Conclusion

A shared workspace doesn't need a monthly argument over who pays what. Agree on a clear attendance schedule, split rent by actual usage ratio, and keep fixed costs as a separate line item split equally.

**Try Diviso now and organize your shared workspace rent split with complete fairness.**
    `
  },
  {
    slug: "joint-household-budget-pot-for-couples",
    title: "كيف يدير الزوجان ميزانية البيت المشتركة؟ طريقة الصندوق المشترك",
    titleEn: "How Should Couples Split a Shared Household Budget? The Joint Pot Method",
    description: "بدل تسوية كل فاتورة بقالة أو فاتورة كهرباء على حدة، يمكن للزوجين تمويل صندوق مشترك شهرياً بنسبة متفق عليها، وتُدفع منه كل المصاريف المشتركة مباشرة. دليل عملي مع مثال حساب.",
    descriptionEn: "Instead of settling every grocery run or utility bill separately, couples can fund a shared monthly pot at an agreed ratio and pay all joint household expenses directly from it. A practical guide with a worked example.",
    keywords: ["ميزانية البيت المشتركة بين الزوجين", "صندوق مصاريف مشترك للزوجين", "تقسيم مصاريف البيت حسب الدخل", "إدارة مصاريف الزوجين الشهرية", "حساب مشترك لمصاريف المنزل", "كيف نقسم مصاريف البيت بعد الزواج"],
    keywordsEn: ["how couples should split household expenses", "shared budget pot for couples", "joint expense fund for married couples", "income-proportional household budget", "managing shared monthly expenses as a couple", "joint account vs splitting every bill"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-22",
    content: `
## الإجابة المختصرة

بدل تسوية كل فاتورة بقالة أو كهرباء أو اشتراك على حدة بين الزوجين، الطريقة الأعملية هي إنشاء **صندوق مصاريف مشترك** يموّله الطرفان شهرياً بمبلغ ثابت (متساوٍ أو بنسبة الدخل)، وتُدفع منه كل المصاريف المشتركة مباشرة دون الحاجة لتسوية كل عملية شراء بمفردها. هذا يختصر عشرات التسويات الصغيرة إلى تحويل واحد شهري لكل طرف.

## ليش تسوية كل فاتورة على حدة متعبة؟

الطريقة التقليدية (كل طرف يدفع بعض الفواتير ثم يحسبان من يدين لمن) تتعب مع الوقت لأسباب:

- **كثرة العمليات الصغيرة**: بقالة، فاتورة كهرباء، اشتراك إنترنت، كل واحدة تحتاج تسوية منفصلة
- **صعوبة معرفة الرصيد الفعلي**: من غير سجل واضح، يصعب معرفة من دفع أكثر هذا الشهر
- **احتكاك متكرر**: كل تسوية صغيرة فرصة لنقاش أو نسيان

## كيف يعمل نظام الصندوق المشترك؟

### الخطوة 1: احصروا المصاريف المشتركة الشهرية
اجمعوا كل بند متكرر يخص البيت: الإيجار أو قسط السكن، فاتورة الكهرباء والماء، البقالة، اشتراك الإنترنت، وأي اشتراكات مشتركة أخرى.

### الخطوة 2: قرّروا طريقة التمويل
- **تمويل متساوٍ (50/50)**: مناسب إذا كان دخل الطرفين متقارباً
- **تمويل بنسبة الدخل**: أعدل إذا تفاوت الدخل بشكل كبير، بنفس منطق **نصيب الطرف = (دخله ÷ مجموع دخل الطرفين) × إجمالي الميزانية**

### الخطوة 3: حوّلوا نصيبكما إلى الصندوق في بداية كل شهر
يحوّل كل طرف نصيبه إلى حساب بنكي مشترك فور بداية الشهر، قبل أي إنفاق، ويمكن تسجيل كل تحويل في مجموعة مخصصة على تطبيق مثل Diviso.

### الخطوة 4: ادفعوا كل مصروف مشترك من الصندوق مباشرة
لا حاجة لتسوية لاحقة — البقالة، الفواتير، الاشتراكات، كلها تُدفع من رصيد الصندوق مباشرة.

## مثال عملي على حساب النسبة

الزوج يكسب 15,000 ريال شهرياً، والزوجة تكسب 9,000 ريال شهرياً. الميزانية الشهرية المشتركة المقدّرة:

- إيجار: 3,000 ريال
- بقالة: 1,500 ريال
- كهرباء وماء: 500 ريال
- اشتراكات مشتركة: 200 ريال

**إجمالي الميزانية** = 3,000 + 1,500 + 500 + 200 = 5,200 ريال

**مجموع الدخل** = 15,000 + 9,000 = 24,000 ريال
**نسبة الزوج** = 15,000 ÷ 24,000 = 62.5% → يموّل 3,250 ريال
**نسبة الزوجة** = 9,000 ÷ 24,000 = 37.5% → تموّل 1,950 ريال

## ماذا يحدث في نهاية الشهر؟ الفائض والعجز

### لو تبقّى فائض في الصندوق
مثلاً صُرف فعلياً 4,900 ريال من أصل 5,200 ريال الممولة (فائض 300 ريال). أمامكم خياران:

- **ترحيل الفائض للشهر القادم**: يقلل مبلغ التمويل المطلوب الشهر التالي
- **إعادة توزيع الفائض على الطرفين**: بنفس نسبة المساهمة الأصلية (62.5% / 37.5%)

### لو حدث عجز
لو صُرف 5,500 ريال بدل 5,200 ريال المخطط لها (عجز 300 ريال)، يغطّى العجز بنفس نسبة المساهمة الأصلية: الزوج يضيف 187.5 ريال والزوجة تضيف 112.5 ريال في الشهر التالي.

## ما الذي لا يُدفع من الصندوق المشترك؟

- **المصروف الشخصي البحت**: ملابس شخصية، هدايا فردية، هوايات خاصة — تبقى من دخل كل طرف الشخصي
- **مصاريف غير متفق عليها مسبقاً**: أي بند جديد يُضاف للقائمة يحتاج اتفاقاً صريحاً قبل دفعه من الصندوق، لا قراراً منفرداً

## متى تراجعون النسبة؟

راجعوا نسبة المساهمة عند أي تغيّر جوهري في دخل أحد الطرفين (ترقية، تغيير وظيفة، توقف عن العمل)، باستخدام نفس معادلة النسبة على الدخل الجديد.

## أخطاء شائعة عند إدارة ميزانية البيت المشتركة

- **عدم الاتفاق على قائمة واضحة للمصاريف المشتركة**: يسبب جدالاً حول كل بند جديد
- **الإصرار على 50/50 رغم فارق دخل كبير**: يحمّل الطرف الأقل دخلاً عبئاً نسبياً أثقل
- **دفع مصاريف شخصية من الصندوق المشترك**: يخلط الحسابات ويصعّب تتبع الميزانية الفعلية
- **عدم مراجعة الفائض أو العجز شهرياً**: يجعل الصندوق يبتعد تدريجياً عن الواقع

## كيف يساعدكما Diviso في إدارة الصندوق المشترك؟

- ✅ إنشاء مجموعة مخصصة لمصاريف البيت المشتركة منفصلة عن المصاريف الشخصية
- ✅ قسمة كل مصروف بالتساوي أو بالنسب المتفق عليها، مثل نسبة الدخل
- ✅ تسجيل كل مصروف يُدفع من الصندوق

## أسئلة شائعة

### هل يُفضّل تسوية كل فاتورة على حدة أم إنشاء صندوق مشترك؟
الصندوق المشترك أعملي على المدى الطويل، لأنه يختصر عشرات التسويات الصغيرة إلى تحويل شهري واحد لكل طرف، ويجعل معرفة الميزانية المتبقية أسهل بكثير من تتبع فواتير متفرقة.

### كيف نحسب نصيب كل طرف في الصندوق المشترك؟
إما بالتساوي (50/50) إذا كان الدخل متقارباً، أو بنسبة الدخل إذا تفاوت بشكل كبير، بحيث يموّل كل طرف نسبة تعادل حصته من مجموع دخل الطرفين.

### ماذا لو تبقّى فائض في الصندوق نهاية الشهر؟
يمكن ترحيله للشهر التالي لتقليل مبلغ التمويل المطلوب، أو توزيعه على الطرفين بنفس نسبة مساهمتهما الأصلية.

## الخلاصة

إدارة ميزانية البيت لا تحتاج تسوية كل فاتورة على حدة. أنشئا صندوقاً مشتركاً بنسبة تمويل عادلة، ادفعا كل مصروف مشترك منه مباشرة، وراجعا الفائض أو العجز شهرياً.

**جرب Diviso الآن وسجّلا مصاريف بيتكما المشتركة بعدل وبساطة.**
    `,
    contentEn: `
## Quick Answer

Instead of settling every grocery run, utility bill, or subscription separately between partners, a more practical approach is to set up a **shared expense pot**: each partner funds it monthly with a fixed amount (equal or income-proportional), and all joint household expenses are paid directly from it, without settling each individual purchase. This turns dozens of small settlements into a single monthly transfer per partner.

## Why Is Settling Every Bill Separately So Tiring?

The traditional approach — each partner pays some bills, then you calculate who owes whom — gets exhausting over time because:

- **Too many small transactions**: groceries, an electricity bill, an internet subscription, each needing its own settlement
- **Hard to know the real balance**: without a clear record, it's hard to tell who paid more this month
- **Recurring friction**: every small settlement is a chance for an argument or something being forgotten

## How Does the Joint Pot System Work?

### Step 1: List Your Monthly Joint Expenses
Gather every recurring household line item: rent or housing installment, electricity and water bill, groceries, internet subscription, and any other shared subscriptions.

### Step 2: Decide the Funding Method
- **Equal funding (50/50)**: works well if both partners' incomes are similar
- **Income-proportional funding**: fairer when incomes differ significantly, using the same logic as **partner's share = (their income ÷ combined income) × total budget**

### Step 3: Transfer Your Share Into the Pot at the Start of Each Month
Each partner transfers their share into a shared bank account right at the start of the month, before any spending happens, and each transfer can be logged in a dedicated group in an app like Diviso.

### Step 4: Pay Every Joint Expense Directly From the Pot
No later settlement needed — groceries, bills, subscriptions are all paid straight from the pot's balance.

## A Worked Example of Calculating the Ratio

The husband earns 15,000 SAR monthly, and the wife earns 9,000 SAR monthly. The estimated monthly joint budget:

- Rent: 3,000 SAR
- Groceries: 1,500 SAR
- Electricity and water: 500 SAR
- Shared subscriptions: 200 SAR

**Total budget** = 3,000 + 1,500 + 500 + 200 = 5,200 SAR

**Combined income** = 15,000 + 9,000 = 24,000 SAR
**Husband's share** = 15,000 ÷ 24,000 = 62.5% → funds 3,250 SAR
**Wife's share** = 9,000 ÷ 24,000 = 37.5% → funds 1,950 SAR

## What Happens at the End of the Month? Surplus and Deficit

### If a Surplus Remains in the Pot
Say only 4,900 SAR was actually spent out of the 5,200 SAR funded (a 300 SAR surplus). You have two options:

- **Roll the surplus into next month**: reduces the funding amount needed next month
- **Redistribute the surplus between partners**: using the same original contribution ratio (62.5% / 37.5%)

### If a Deficit Happens
If 5,500 SAR was spent instead of the planned 5,200 SAR (a 300 SAR deficit), cover it using the same original contribution ratio: the husband adds 187.5 SAR and the wife adds 112.5 SAR the following month.

## What Shouldn't Be Paid From the Joint Pot?

- **Purely personal spending**: personal clothing, individual gifts, private hobbies — these stay covered by each partner's own personal income
- **Expenses not agreed on in advance**: any new item added to the list needs explicit agreement before it's paid from the pot, not a unilateral decision

## When Should You Revisit the Ratio?

Revisit the contribution ratio whenever either partner's income changes significantly (a promotion, a job change, stopping work), using the same ratio formula applied to the new income figures.

## Common Mistakes When Managing a Shared Household Budget

- **No clear list of what counts as a joint expense**: causes an argument over every new item
- **Insisting on 50/50 despite a large income gap**: places a relatively heavier burden on the lower-earning partner
- **Paying personal expenses from the joint pot**: mixes up the accounting and makes the real budget hard to track
- **Not reviewing the surplus or deficit monthly**: lets the pot gradually drift away from reality

## How Diviso Helps Manage the Joint Pot

- ✅ Creates a dedicated group for shared household expenses, separate from personal expenses
- ✅ Splits each expense equally or by an agreed percentage, such as income ratio
- ✅ Logs every expense paid from the pot

## Frequently Asked Questions

### Is it better to settle every bill separately or set up a joint pot?
A joint pot is more practical long-term, since it turns dozens of small settlements into a single monthly transfer per partner, and makes it much easier to know the remaining budget than tracking scattered bills.

### How do you calculate each partner's share of the joint pot?
Either equally (50/50) if incomes are similar, or by income ratio if they differ significantly, so each partner funds a percentage equal to their share of the combined income.

### What happens if there's a surplus left in the pot at month's end?
It can be rolled over into next month to reduce the funding amount needed, or redistributed between partners using the same original contribution ratio.

## Conclusion

Managing a household budget doesn't require settling every bill separately. Set up a shared pot with a fair funding ratio, pay every joint expense directly from it, and review the surplus or deficit every month.

**Try Diviso now and log your shared household expenses fairly and simply.**
    `
  },
  {
    slug: "split-shared-furniture-cost-roommate-moving-out",
    title: "كيف تحسبون قيمة الأثاث المشترك عند انتقال أحد شركاء السكن؟",
    titleEn: "How to Split the Value of Shared Furniture When a Roommate Moves Out",
    description: "عندما يشتري شركاء السكن أثاثاً معاً ثم ينتقل أحدهم، لا يُعاد نصف السعر الأصلي بل القيمة الحالية بعد الاستهلاك. دليل عملي مع معادلة حساب ومثال رقمي.",
    descriptionEn: "When roommates buy furniture together and one of them moves out, the fair buyout isn't half the original price — it's half the item's current depreciated value. A practical guide with a formula and worked example.",
    keywords: ["تقسيم قيمة الأثاث المشترك", "شراء أثاث مشترك مع شريك سكن", "من يشتري نصيب الأثاث عند الانتقال", "قيمة الأثاث بعد الاستهلاك", "تسوية الأثاث عند فسخ السكن المشترك", "حساب استهلاك الأثاث"],
    keywordsEn: ["how to split shared furniture cost when moving out", "buying out a roommate's share of furniture", "furniture depreciation calculator roommates", "who keeps the couch when roommates split up", "fair value of jointly owned furniture", "settling shared furniture cost"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-21",
    content: `
## الإجابة المختصرة

عندما يشتري شركاء سكن أثاثاً معاً ثم ينتقل أحدهم ويحتفظ الآخر بالقطعة، لا يُعاد للمنتقل نصف **السعر الأصلي**، بل نصف **القيمة الحالية للقطعة بعد الاستهلاك**، لأن الأثاث يفقد جزءاً من قيمته مع الاستخدام والزمن. يُحسب الاستهلاك بمعادلة بسيطة: القيمة الحالية = السعر الأصلي × (1 − عمر القطعة ÷ العمر الافتراضي المقدّر).

## ليش لا يُعاد نصف السعر الأصلي؟

لو دفع شخصان 3,000 ريال لكنبة قبل سنتين، وأراد أحدهما الانتقال والآخر الاحتفاظ بها، فإعادة 1,500 ريال (نصف السعر الأصلي) يكون ظالماً للطرف الباقي، لأن:

- **الكنبة لم تعد تساوي 3,000 ريال**: استُخدمت لسنتين وفقدت جزءاً من قيمتها
- **الطرف الباقي يدفع أكثر من القيمة الفعلية المتبقية**: لو دفع 1,500 ريال مقابل نصف كنبة تساوي الآن أقل من ذلك بكثير
- **معيار موضوعي أفضل**: القيمة الحالية تعكس ما يستحقه كل طرف فعلياً، لا سعر الشراء القديم

## كيف تحسبون القيمة الحالية بدقة؟

### المعادلة
**القيمة الحالية = السعر الأصلي × (1 − (عمر القطعة بالأشهر ÷ العمر الافتراضي المقدّر بالأشهر))**

### العمر الافتراضي التقريبي حسب نوع القطعة
- **أثاث كبير (كنب، طاولات، أسرّة)**: 5 إلى 7 سنوات (60-84 شهراً)
- **أجهزة إلكترونية (تلفزيون، لابتوب مشترك)**: 3 إلى 4 سنوات (36-48 شهراً)
- **أجهزة منزلية كبيرة (ثلاجة، غسالة)**: 7 إلى 10 سنوات (84-120 شهراً)

### مثال عملي
كنبة سعرها الأصلي 3,000 ريال، اشتراها شريكان بالتساوي (1,500 ريال لكل واحد)، وعمرها الآن 20 شهراً، بافتراض عمر افتراضي 60 شهراً:

**نسبة الاستهلاك** = 20 ÷ 60 = 33%
**القيمة الحالية** = 3,000 × (1 − 0.33) = 2,010 ريال

بما أن كل شريك يملك 50% من الكنبة، فحصة الشريك المنتقل من القيمة الحالية = 2,010 × 50% = **1,005 ريال**. هذا هو المبلغ الذي يدفعه الشريك الباقي مقابل الاستحواذ على كامل ملكية الكنبة، وليس 1,500 ريال (نصف السعر الأصلي).

## ماذا لو اختلفت نسبة مساهمة كل شخص في الشراء الأصلي؟

استخدموا نفس نسبة المساهمة الأصلية على القيمة الحالية بدل افتراض 50/50 تلقائياً.

### مثال
لو دفع أحمد 60% من ثمن الكنبة الأصلي وسالم 40%، فحصة أحمد من القيمة الحالية (2,010 ريال) = 2,010 × 60% = 1,206 ريال، وحصة سالم = 2,010 × 40% = 804 ريال.

## ماذا لو اختلفتم على القيمة الحالية للقطعة؟

- **استخدموا سعر إعلانات بيع مماثلة**: ابحثوا عن قطعة مشابهة بنفس العمر تقريباً في منصات البيع المستعمل كمرجع محايد
- **اطلبوا تقديرين مستقلين**: من صديقين مختلفين أو بائعين، واحسبوا المتوسط
- **اتفقوا على العمر الافتراضي مسبقاً**: عند الشراء، لا عند الانتقال، لتجنب الخلاف حول الرقم لاحقاً

## متى لا يستحق الأمر حساب الاستهلاك؟

- **قطع رخيصة القيمة**: أدوات مطبخ بسيطة أو أثاث صغير بقيمة أقل من 200-300 ريال، الوقت المستهلك في الحساب لا يستحق الفارق المالي الصغير
- **قطعة قاربت نهاية عمرها الافتراضي**: لو كانت نسبة الاستهلاك قريبة من 100%، فالقيمة الحالية تقارب الصفر، ولا داعي لأي تسوية مالية

## بديل: بيع القطعة وتقسيم العائد

إذا لم يرغب أي طرف بالاحتفاظ بالقطعة، بيعوها (لصديق آخر أو عبر منصة بيع مستعمل) وقسّموا العائد الفعلي حسب نسبة مساهمة كل شخص في الشراء الأصلي. هذا يتجنب الجدال حول التقدير تماماً لأن السعر يُحدَّد بالسوق الفعلي.

## أخطاء شائعة عند تسوية الأثاث المشترك

- **إعادة نصف السعر الأصلي دون احتساب الاستهلاك**: يظلم الطرف المحتفظ بالقطعة
- **عدم الاتفاق على العمر الافتراضي عند الشراء**: يخلق خلافاً حول الرقم المناسب وقت الانتقال
- **تجاهل نسبة المساهمة الأصلية غير المتساوية**: يفترض 50/50 حتى لو دفع أحد الطرفين أكثر
- **إضاعة وقت في حساب قطع رخيصة القيمة**: التعقيد غير مبرر لفروقات مالية صغيرة

## كيف يساعدكم Diviso في تسوية الأثاث المشترك؟

- ✅ تسجيل ثمن الأثاث المشترك ومن دفعه وبأي نسبة
- ✅ سجل شفاف يوضح من دفع كم عند الشراء الأصلي
- ✅ فصل تسوية الأثاث عن باقي مصاريف الانتقال أو السكن المشترك

## أسئلة شائعة

### هل يستحق الشريك المنتقل نصف السعر الأصلي للأثاث؟
لا، يستحق نصف (أو نسبة مساهمته الأصلية من) **القيمة الحالية** للقطعة بعد احتساب الاستهلاك، لأن الأثاث يفقد جزءاً من قيمته مع الاستخدام والزمن، والسعر الأصلي لم يعد يعكس قيمتها الفعلية.

### كيف نحسب نسبة استهلاك قطعة أثاث؟
اقسموا عمر القطعة الحالي بالأشهر على عمرها الافتراضي المقدّر (مثلاً 60 شهراً للأثاث الكبير)، والنتيجة هي نسبة القيمة المفقودة؛ اطرحوها من 1 واضربوا الناتج في السعر الأصلي للحصول على القيمة الحالية.

### ماذا لو كانت القطعة قاربت نهاية عمرها الافتراضي؟
إذا كانت نسبة الاستهلاك قريبة من 100%، فالقيمة الحالية تقارب الصفر، وعادة لا تستحق أي تسوية مالية بين الطرفين.

## الخلاصة

تسوية الأثاث المشترك عند انتقال أحد شركاء السكن لا تحتاج تخميناً أو نقاشاً محرجاً. احسبوا القيمة الحالية بعد الاستهلاك بدل السعر الأصلي، طبّقوا نسبة المساهمة الحقيقية، واتفقوا على العمر الافتراضي مسبقاً لتفادي أي خلاف لاحقاً.

**جرب Diviso الآن وسجّل أثاثكم المشترك لتسوية سهلة وعادلة عند الانتقال.**
    `,
    contentEn: `
## Quick Answer

When roommates buy furniture together and one of them moves out while the other keeps the item, the person leaving isn't owed half the **original purchase price** — they're owed half the item's **current depreciated value**, since furniture loses part of its worth with use and time. Depreciation is calculated with a simple formula: current value = original price × (1 − item's age ÷ estimated useful life).

## Why Not Just Refund Half the Original Price?

If two people paid 3,000 SAR for a sofa two years ago, and one wants to move out while the other keeps it, refunding 1,500 SAR (half the original price) would be unfair to the person staying, because:

- **The sofa is no longer worth 3,000 SAR**: it's been used for two years and lost part of its value
- **The staying roommate would overpay relative to actual remaining worth**: paying 1,500 SAR for half of a sofa now worth much less than that
- **A better, objective standard**: current value reflects what each person actually deserves, not the old purchase price

## How to Calculate Current Value Precisely

### The Formula
**Current value = original price × (1 − (item's age in months ÷ estimated useful life in months))**

### Rough Useful Life by Item Type
- **Large furniture (sofas, tables, beds)**: 5 to 7 years (60-84 months)
- **Electronics (a shared TV, laptop)**: 3 to 4 years (36-48 months)
- **Large appliances (fridge, washing machine)**: 7 to 10 years (84-120 months)

### A Worked Example
A sofa originally cost 3,000 SAR, bought equally by two roommates (1,500 SAR each), and it's now 20 months old, assuming a 60-month useful life:

**Depreciation rate** = 20 ÷ 60 = 33%
**Current value** = 3,000 × (1 − 0.33) = 2,010 SAR

Since each roommate owns 50% of the sofa, the moving roommate's share of the current value = 2,010 × 50% = **1,005 SAR**. That's what the staying roommate pays to acquire full ownership of the sofa — not 1,500 SAR (half the original price).

## What If the Original Contribution Wasn't 50/50?

Apply the same original contribution ratio to the current value instead of assuming an automatic 50/50 split.

### Example
If Ahmed paid 60% of the sofa's original price and Salem paid 40%, Ahmed's share of the current value (2,010 SAR) = 2,010 × 60% = 1,206 SAR, and Salem's share = 2,010 × 40% = 804 SAR.

## What If You Disagree on the Item's Current Value?

- **Use listings for similar used items**: look for a comparable item of roughly the same age on a resale platform as a neutral reference
- **Get two independent estimates**: from two different friends or sellers, and use the average
- **Agree on the useful life in advance**: at purchase time, not at move-out time, to avoid disputing the number later

## When Isn't It Worth Calculating Depreciation?

- **Low-value items**: simple kitchen tools or small furniture worth less than 200-300 SAR — the time spent calculating isn't worth the small financial difference
- **An item nearing the end of its useful life**: if the depreciation rate is close to 100%, the current value is close to zero, and no financial settlement is needed at all

## An Alternative: Sell the Item and Split the Proceeds

If neither person wants to keep the item, sell it (to another friend or via a resale platform) and split the actual proceeds according to each person's original contribution percentage. This avoids any argument over estimated value entirely, since the price is set by the real market.

## Common Mistakes When Settling Shared Furniture

- **Refunding half the original price without accounting for depreciation**: unfairly penalizes whoever is keeping the item
- **Not agreeing on useful life at purchase time**: creates a dispute over the right number at move-out time
- **Ignoring an unequal original contribution ratio**: assumes 50/50 even when one person paid more
- **Spending time calculating low-value items**: the added complexity isn't justified for small financial differences

## How Diviso Helps Settle Shared Furniture

- ✅ Logs shared furniture's price, who paid it, and each person's percentage
- ✅ A transparent record showing who paid what at the original purchase
- ✅ Keeps furniture settlement separate from other moving or shared-housing expenses

## Frequently Asked Questions

### Is a moving roommate owed half the original price of the furniture?
No, they're owed half (or their original contribution percentage of) the item's **current depreciated value**, since furniture loses part of its worth with use and time, and the original price no longer reflects its actual value.

### How do you calculate a furniture item's depreciation rate?
Divide the item's current age in months by its estimated useful life (for example, 60 months for large furniture); the result is the percentage of value lost — subtract that from 1 and multiply by the original price to get the current value.

### What if the item is near the end of its useful life?
If the depreciation rate is close to 100%, the current value is close to zero, and there usually isn't any financial settlement owed between the two people.

## Conclusion

Settling shared furniture when a roommate moves out doesn't need to involve guesswork or an awkward argument. Calculate the current depreciated value instead of the original price, apply the real contribution ratio, and agree on the useful life in advance to avoid any dispute later.

**Try Diviso now and log your shared furniture for an easy, fair settlement when someone moves out.**
    `
  },
  {
    slug: "split-parents-monthly-expenses-siblings",
    title: "كيف يقسم الإخوة مصاريف الوالدين الشهرية فيما بينهم بعدل؟",
    titleEn: "How Should Adult Siblings Split Their Parents' Monthly Expenses?",
    description: "دليل عملي لتقسيم مصاريف الوالدين الشهرية بين الإخوة: التقسيم المتساوي كنقطة بداية، والتحول لنسبة الدخل عند تفاوته، مع احتساب قيمة الرعاية اليومية للأخ المقيم مع الوالدين.",
    descriptionEn: "A practical guide to splitting parents' monthly expenses between adult siblings: equal split as a default, income-proportional split when incomes differ widely, and how to credit a sibling who provides daily care.",
    keywords: ["تقسيم مصاريف الوالدين بين الإخوة", "من يدفع مصاريف الوالدين", "تقسيم مصاريف الوالدين حسب الدخل", "مساهمة الإخوة في مصاريف البيت", "تقسيم مصاريف كبار السن بين الأبناء", "احتساب رعاية الوالدين كمساهمة"],
    keywordsEn: ["how to split parents expenses between siblings", "who pays for aging parents costs", "income-proportional family expense split", "siblings sharing parents monthly bills", "fair way to split elderly parent care costs", "accounting for a caregiving sibling's contribution"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-20",
    content: `
## الإجابة المختصرة

نقطة البداية العادلة لتقسيم مصاريف الوالدين الشهرية بين الإخوة القادرين مالياً هي **التقسيم المتساوي**، لكن إذا تفاوتت دخول الإخوة بشكل كبير، يصبح **التقسيم بنسبة الدخل** أعدل. أما الأخ أو الأخت المقيم مع الوالدين ويتولى الرعاية اليومية، فيُحتسب له خصم من نصيبه المالي مقابل هذه المساهمة غير النقدية.

## ليش تحتاج هذه المصاريف لاتفاق واضح؟

مصاريف الوالدين مختلفة عن أي مصروف جماعي آخر:

- **مصروف متكرر طويل الأمد**: ليس رحلة أو فعالية تنتهي، بل التزام شهري مستمر
- **حساسية عاطفية**: النقاش المالي حول الوالدين أصعب من النقاش حول فاتورة مطعم
- **تفاوت الدخل شائع بين الإخوة**: خصوصاً مع فروق العمر والمسار المهني

## الخطوة 1: حددوا قائمة المصاريف المشمولة

اتفقوا مسبقاً على ما يُعتبر "مصروف والدين مشترك":

- **ثابتة شهرياً**: إيجار أو قسط سكن، فواتير كهرباء وماء، راتب سائق أو عاملة منزلية
- **متغيرة**: البقالة، الأدوية المنتظمة
- **طارئة**: العلاج الطبي غير المغطى بالتأمين، الصيانة العاجلة

يُفضّل معاملة المصاريف الطارئة كبند منفصل له صندوق مخصص، بدل خلطها بالمصاريف الشهرية الثابتة.

## الخطوة 2: ابدأوا بالتقسيم المتساوي بين الإخوة القادرين

القاعدة الافتراضية: يُقسّم إجمالي المصاريف الشهرية بالتساوي بين كل الإخوة القادرين مالياً على المساهمة (وليس بالضرورة كل الإخوة، فمن لا يزال طالباً أو بلا دخل مستقل عادة يُستثنى).

### مثال
مصاريف الوالدين الشهرية 4,500 ريال، ويساهم 3 إخوة قادرين:

**نصيب كل أخ** = 4,500 ÷ 3 = 1,500 ريال

## الخطوة 3: حوّلوا لنسبة الدخل إذا تفاوتت الدخول بشكل كبير

إذا كان الفارق بين دخول الإخوة كبيراً، فالتقسيم المتساوي يُحمّل الأخ الأقل دخلاً عبئاً نسبياً أثقل. البديل: كل أخ يساهم بنسبة تعادل حصته من مجموع دخل الإخوة المساهمين.

### القاعدة
**نصيب الأخ = (دخله ÷ مجموع دخل الإخوة المساهمين) × إجمالي المصاريف**

### مثال عملي
3 إخوة بدخول متفاوتة: أحمد 20,000 ريال، خالد 12,000 ريال، سعد 8,000 ريال. مجموع الدخل = 40,000 ريال. مصاريف الوالدين الشهرية 4,500 ريال:

- **نسبة أحمد** = 20,000 ÷ 40,000 = 50% → نصيبه = 2,250 ريال
- **نسبة خالد** = 12,000 ÷ 40,000 = 30% → نصيبه = 1,350 ريال
- **نسبة سعد** = 8,000 ÷ 40,000 = 20% → نصيبه = 900 ريال

هذا التقسيم أعدل من تحميل الثلاثة 1,500 ريال متساوية، خصوصاً أن نصيب سعد (900 ريال) يمثل نسبة أكبر من دخله مقارنة بنصيب أحمد (2,250 ريال) من دخله.

## الخطوة 4: احتسبوا قيمة الرعاية اليومية لمن يقيم مع الوالدين

الأخ أو الأخت الذي يسكن مع الوالدين ويتولى المتابعة اليومية (المواعيد الطبية، المتابعة الصحية، إدارة المنزل) يقدّم مساهمة غير نقدية تستحق التقدير في المعادلة.

### مثال
لو كان نصيب سعد المحسوب أعلاه 900 ريال، لكنه يقيم مع الوالدين ويتولى رعايتهما يومياً، يمكن للإخوة الاتفاق على تخفيض نصيبه المالي إلى النصف (450 ريال)، على أن يوزَّع الفرق (450 ريال) على أحمد وخالد بنفس نسبة مساهمتهما (50% و30% من الأصل، أي بنسبة 5:3 بينهما تقريباً).

هذا الاتفاق يجب أن يكون **صريحاً ومكتوباً**، لا افتراضاً ضمنياً، لتجنب شعور أي طرف بالغبن لاحقاً.

## فصل المصاريف الطارئة عن الشهرية

- أنشئوا **صندوق طوارئ منفصل** بمساهمة شهرية ثابتة صغيرة من كل أخ (مثلاً 200 ريال لكل أخ) لتغطية العلاج العاجل أو الصيانة المفاجئة
- هذا يمنع النقاش المُلح وقت الأزمة حول "من يدفع الآن؟"

## أخطاء شائعة عند تقسيم مصاريف الوالدين

- **عدم وجود قائمة واضحة لما يُعتبر مصروفاً مشتركاً**: يسبب جدالاً متكرراً كل شهر
- **الإصرار على التقسيم المتساوي رغم فارق دخل كبير**: يضع عبئاً غير عادل على الأخ الأقل دخلاً
- **تجاهل قيمة الرعاية اليومية للأخ المقيم مع الوالدين**: يشعره أنه يدفع مرتين، مالياً وجسدياً
- **خلط المصاريف الطارئة بالشهرية**: يجعل حساب النصيب الشهري غير ثابت وصعب التخطيط له

## كيف يساعدكم Diviso في تنظيم مصاريف الوالدين؟

- ✅ إنشاء مجموعة عائلية مخصصة لتتبع مصاريف الوالدين فقط
- ✅ تقسيم مخصص بنسبة الدخل أو أي نسبة متفق عليها بين الإخوة
- ✅ سجل شفاف يراه كل الإخوة بدل الاعتماد على رسائل متفرقة

## أسئلة شائعة

### هل يجب أن يدفع كل الإخوة نفس المبلغ لمصاريف الوالدين؟
ليس بالضرورة. التقسيم المتساوي نقطة بداية جيدة، لكن إذا تفاوتت دخول الإخوة بشكل كبير، فالتقسيم بنسبة الدخل أعدل، بحيث يساهم من يكسب أكثر بنسبة أكبر.

### كيف نحتسب مساهمة الأخ الذي يعيش مع الوالدين ويرعاهما؟
يتفق الإخوة على تخفيض نصيبه المالي مقارنة بما يستحقه حسب الدخل، تقديراً لجهده ووقته في الرعاية اليومية، ويُوزَّع الفرق على بقية الإخوة حسب نفس نسبة مساهمتهم.

### هل تُدرج المصاريف الطارئة مع المصاريف الشهرية العادية؟
يُفضّل فصلها في صندوق طوارئ منفصل بمساهمة شهرية ثابتة صغيرة من كل أخ، بدل خلطها بالمصاريف الشهرية الثابتة، لتجنب الجدال وقت حدوث الطارئة.

## الخلاصة

تقسيم مصاريف الوالدين بين الإخوة لا يحتاج أن يكون مصدر توتر عائلي. ابدأوا بالتقسيم المتساوي، انتقلوا لنسبة الدخل عند الحاجة، واحتسبوا قيمة الرعاية اليومية لمن يقيم مع الوالدين، ووثّقوا كل شيء كتابياً.

**جرب Diviso الآن ونظّم مصاريف والديكم بعدل وشفافية بين كل الإخوة.**
    `,
    contentEn: `
## Quick Answer

The fair starting point for splitting parents' monthly expenses between financially capable adult siblings is an **equal split**, but if siblings' incomes differ significantly, **income-proportional splitting** becomes fairer. A sibling who lives with the parents and handles daily caregiving should get a reduction in their financial share to account for this non-monetary contribution.

## Why Does This Kind of Expense Need a Clear Agreement?

Parents' expenses are different from any other group expense:

- **A long-term recurring cost**: not a trip or event that ends, but an ongoing monthly commitment
- **Emotional sensitivity**: money conversations about parents are harder than a restaurant bill discussion
- **Income gaps between siblings are common**: especially with age and career-stage differences

## Step 1: Define the List of Included Expenses

Agree in advance on what counts as a "shared parents' expense":

- **Fixed monthly**: rent or housing installment, electricity and water bills, a driver's or housekeeper's salary
- **Variable**: groceries, ongoing medication
- **Emergency**: medical treatment not covered by insurance, urgent repairs

It's better to treat emergency expenses as a separate category with its own fund, instead of mixing them into fixed monthly expenses.

## Step 2: Start With an Equal Split Among Contributing Siblings

The default rule: total monthly expenses are split equally among all siblings who are financially able to contribute (not necessarily every sibling — one who's still a student or has no independent income is usually excluded).

### Example
Parents' monthly expenses are 4,500 SAR, with 3 contributing siblings:

**Each sibling's share** = 4,500 ÷ 3 = 1,500 SAR

## Step 3: Switch to Income-Proportional Splitting When Incomes Differ Significantly

If the gap between siblings' incomes is large, an equal split places a relatively heavier burden on the lower-earning sibling. The alternative: each sibling contributes a percentage equal to their share of the combined income of contributing siblings.

### The Formula
**Sibling's share = (their income ÷ total income of contributing siblings) × total expenses**

### A Worked Example
3 siblings with different incomes: Ahmad earns 20,000 SAR, Khaled earns 12,000 SAR, and Saad earns 8,000 SAR. Combined income = 40,000 SAR. Parents' monthly expenses = 4,500 SAR:

- **Ahmad's share** = 20,000 ÷ 40,000 = 50% → his contribution = 2,250 SAR
- **Khaled's share** = 12,000 ÷ 40,000 = 30% → his contribution = 1,350 SAR
- **Saad's share** = 8,000 ÷ 40,000 = 20% → his contribution = 900 SAR

This split is fairer than charging all three an equal 1,500 SAR, especially since Saad's share (900 SAR) represents a larger portion of his income than Ahmad's share (2,250 SAR) represents of his.

## Step 4: Credit the Daily Caregiving of Whoever Lives With the Parents

A sibling who lives with the parents and handles daily follow-up (medical appointments, health monitoring, running the household) is providing a non-monetary contribution that deserves recognition in the equation.

### Example
If Saad's calculated share above is 900 SAR, but he lives with the parents and handles their daily care, the siblings can agree to cut his financial share in half (450 SAR), with the remaining 450 SAR split between Ahmad and Khaled in the same ratio as their original contribution (roughly 5:3 between them).

This agreement should be **explicit and written down**, not an implicit assumption, to avoid anyone feeling shortchanged later.

## Separate Emergency Expenses From Monthly Ones

- Set up a **separate emergency fund** with a small fixed monthly contribution from each sibling (e.g., 200 SAR each) to cover urgent treatment or a sudden repair
- This avoids a tense "who's paying right now?" conversation in the middle of a crisis

## Common Mistakes When Splitting Parents' Expenses

- **No clear list of what counts as a shared expense**: causes a recurring argument every month
- **Insisting on an equal split despite a large income gap**: places an unfair burden on the lower-earning sibling
- **Ignoring the value of daily caregiving from the sibling who lives with the parents**: makes them feel like they're paying twice, financially and physically
- **Mixing emergency expenses with monthly ones**: makes the monthly share unpredictable and hard to plan around

## How Diviso Helps Organize Parents' Expenses

- ✅ Creates a dedicated family group to track only parents' expenses
- ✅ Custom splitting by income ratio or any other ratio the siblings agree on
- ✅ A transparent record all siblings can see instead of relying on scattered messages

## Frequently Asked Questions

### Should all siblings pay the same amount toward their parents' expenses?
Not necessarily. An equal split is a good starting point, but if siblings' incomes differ significantly, income-proportional splitting is fairer, with the higher earner contributing a larger share.

### How do you account for a sibling who lives with and cares for the parents?
The siblings agree to reduce that sibling's financial share compared to what their income would otherwise require, in recognition of their time and effort in daily caregiving, and the difference is redistributed among the remaining siblings in the same ratio as their original contribution.

### Should emergency expenses be lumped in with regular monthly expenses?
It's better to separate them into a dedicated emergency fund with a small fixed monthly contribution from each sibling, instead of mixing them into fixed monthly expenses, to avoid arguments when an emergency actually happens.

## Conclusion

Splitting parents' expenses between siblings doesn't have to be a source of family tension. Start with an equal split, move to income-proportional splitting when needed, credit the daily caregiving of whoever lives with the parents, and document everything in writing.

**Try Diviso now and organize your parents' expenses fairly and transparently among all siblings.**
    `
  },
  {
    slug: "split-shared-car-ownership-expenses",
    title: "كيف تقسم مصاريف سيارة مملوكة بالشراكة بين صديقين أو شقيقين؟",
    titleEn: "How to Split Expenses for a Car You Co-Own With a Friend or Sibling",
    description: "دليل عملي لتقسيم مصاريف السيارة المشتركة: التكاليف الثابتة مثل التأمين والقسط تُقسم حسب نسبة الملكية، والوقود والصيانة تُقسم حسب عدد الكيلومترات الفعلية لكل شريك.",
    descriptionEn: "A practical guide to splitting shared car expenses: fixed costs like insurance and loan installments are split by ownership percentage, while fuel and maintenance are split by each partner's actual kilometers driven.",
    keywords: ["تقسيم مصاريف سيارة مشتركة", "شراكة سيارة بين صديقين", "تقسيم تأمين السيارة بين شريكين", "سيارة مملوكة بالشراكة", "تقسيم قسط السيارة والصيانة", "تقسيم الوقود حسب عدد الكيلومترات"],
    keywordsEn: ["how to split car ownership costs", "shared car expenses with a friend", "co-own a car split expenses", "splitting car insurance between partners", "joint car ownership agreement costs", "split fuel and maintenance by mileage"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-19",
    updatedDate: "2026-12-27",
    content: `
## الإجابة المختصرة

عندما يشترك شخصان في تملك سيارة، تُقسم التكاليف الثابتة (التأمين، الاستمارة، قسط التمويل) حسب **نسبة الملكية** المتفق عليها، بينما تُقسم التكاليف المتغيرة (الوقود، الصيانة الدورية) حسب **نسبة الاستخدام الفعلي** المقاسة بعدد الكيلومترات. هذا المزيج بين التقسيم حسب الملكية وحسب الاستخدام هو الطريقة الأعدل لسيارة مشتركة، على عكس سيارة مستأجرة ليوم واحد.

## ليش تختلف السيارة المشتركة عن سيارة الرحلة المستأجرة؟

- **سيارة الرحلة**: علاقة قصيرة، تُقسم عادة بالتساوي بين الركاب بغض النظر عمن استأجرها
- **السيارة المشتركة**: أصل طويل الأمد له قيمة تتآكل (استهلاك)، وتكاليف ثابتة متكررة شهرياً أو سنوياً، وتكاليف متغيرة تعتمد على من يقودها أكثر

## الخطوة 1: حددوا نسبة الملكية قبل أي شيء آخر

قبل شراء السيارة، اتفقوا كتابياً على نسبة ملكية كل شريك، وعادة تُحسب حسب مساهمة كل شخص في الدفعة الأولى أو ثمن الشراء الكامل.

### مثال
سيارة بسعر 60,000 ريال، دفع سامي 36,000 ريال ودفع فهد 24,000 ريال:

- نسبة ملكية سامي = 36,000 ÷ 60,000 = 60%
- نسبة ملكية فهد = 24,000 ÷ 60,000 = 40%

هذه النسبة تُستخدم لاحقاً لتقسيم كل التكاليف الثابتة، وأيضاً لتقسيم عائد البيع عند بيع السيارة مستقبلاً.

## الخطوة 2: قسّموا التكاليف الثابتة حسب نسبة الملكية

التكاليف الثابتة لا علاقة لها بمن يقود أكثر، فتُقسم حسب حصة الملكية:

- التأمين الشامل السنوي
- رسوم تجديد الاستمارة
- قسط التمويل الشهري (إن وجد)
- رسوم الفحص الدوري

### مثال عملي
بافتراض نسبة الملكية 60%/40% من الخطوة السابقة:

- تأمين سنوي 3,200 ريال + استمارة 650 ريال = 3,850 ريال إجمالي
- حصة سامي (60%) = 2,310 ريال
- حصة فهد (40%) = 1,540 ريال

نفس النسبة تُطبق على قسط التمويل الشهري إن كان 1,500 ريال: سامي يدفع 900 ريال وفهد يدفع 600 ريال كل شهر.

## الخطوة 3: قسّموا التكاليف المتغيرة حسب الاستخدام الفعلي

الوقود والصيانة الدورية (تغيير الزيت، الإطارات) تعتمد على من يقود السيارة أكثر، لذا تُقسم حسب عدد الكيلومترات المقطوعة لا حسب نسبة الملكية.

### كيف تتبعون الاستخدام؟
- سجّلوا قراءة العداد في بداية كل شهر
- كل شخص يسجّل الكيلومترات التي قطعها (يدوياً أو عبر تطبيق تتبع الموقع)
- في نهاية الشهر، احسبوا نسبة استخدام كل شخص من إجمالي الكيلومترات

### مثال عملي
هذا الشهر قطعت السيارة 1,000 كم إجمالي: سامي قاد 650 كم وفهد قاد 350 كم.

- نسبة استخدام سامي = 650 ÷ 1,000 = 65%
- نسبة استخدام فهد = 350 ÷ 1,000 = 35%

لو كانت فاتورة الوقود هذا الشهر 400 ريال:

- حصة سامي = 400 × 65% = 260 ريال
- حصة فهد = 400 × 35% = 140 ريال

نفس النسبة تُطبق على تكلفة تغيير الزيت أو أي صيانة دورية مرتبطة بعدد الكيلومترات.

## تقاسم السيارة بين صديقين: كم يدفع كل واحد في الشهر؟

بدمج النسبتين السابقتين (الملكية 60%/40%، والاستخدام 65%/35%) في شهر واحد، يتضح كم يدفع كل شريك فعلياً من إجمالي مصاريف الشهر:

- **التكاليف الثابتة** (تأمين، استمارة، قسط تمويل) تمثّل 70% من إجمالي مصاريف الشهر، وتُقسّم حسب نسبة الملكية 60%/40% → سامي 42%، فهد 28%
- **الوقود والصيانة الدورية** تمثّل 30% من إجمالي مصاريف الشهر، وتُقسّم حسب نسبة الاستخدام 65%/35% → سامي 19.5%، فهد 10.5%

**نصيب كل شريك من إجمالي الشهر**:
- سامي = 42% + 19.5% = **61.5%**
- فهد = 28% + 10.5% = **38.5%**
(المجموع = 100%)

لو قُسّمت مصاريف الشهر بالتساوي بدل هذا الحساب، كل شريك يدفع 50% — أي أن فهد كان سيدفع 50% بدلاً من نصيبه الفعلي 38.5%، زيادة تقارب 30% عن نصيبه الحقيقي.

التكاليف الثابتة والمتغيرة مصروفان منفصلان، كل منهما له طريقة تقسيمه الخاصة (الملكية للثابتة، الاستخدام للمتغيرة)، ثم تُجمع الحصتان لحساب نصيب كل شريك الكامل من الشهر.

## ماذا عن الصيانة الطارئة أو الحوادث؟

- **صيانة طارئة غير ناتجة عن خطأ أحد الطرفين** (عطل مفاجئ، قطعة تالفة): تُقسم حسب نسبة الملكية، لأنها تخص الأصل نفسه لا الاستخدام
- **ضرر ناتج عن خطأ أحد السائقين** (حادث بسببه، مخالفة مرورية): يتحمّلها الشخص المسؤول وحده، ولا تُقسم بين الطرفين
- يُفضّل إنشاء **صندوق طوارئ مشترك** بمساهمة شهرية صغيرة (مثلاً 100 ريال لكل شريك) لتغطية الصيانة الطارئة غير المتوقعة دون خلاف عند حدوثها

## ماذا عند بيع السيارة مستقبلاً؟

يُقسم صافي عائد البيع (سعر البيع ناقص أي التزامات متبقية على التمويل) حسب **نسبة الملكية الأصلية**، وليس حسب من استخدمها أكثر. هذا سبب إضافي لتوثيق نسبة الملكية كتابياً منذ اليوم الأول.

## أخطاء شائعة عند مشاركة ملكية سيارة

- **عدم توثيق نسبة الملكية كتابياً من البداية**: يسبب خلافاً كبيراً عند البيع
- **تقسيم كل التكاليف بالتساوي رغم اختلاف الاستخدام**: غير عادل لمن يقود أقل
- **عدم تتبع الكيلومترات فعلياً**: يجعل تقسيم الوقود تخميناً لا حساباً دقيقاً
- **عدم وجود صندوق طوارئ**: يسبب نقاشاً محرجاً عند أول عطل مفاجئ

## كيف يساعدك Diviso في تقسيم مصاريف السيارة المشتركة؟

- ✅ تسجيل التكاليف الثابتة وقسمتها بالنسب حسب حصة كل شريك في الملكية
- ✅ تسجيل نفقات الوقود والصيانة وتقسيمها حسب نسبة استخدام كل شريك
- ✅ سجل كامل لكل التكاليف ومن دفع كل مبلغ

## أسئلة شائعة

### هل تُقسم كل تكاليف السيارة المشتركة بالتساوي؟
لا، التكاليف الثابتة مثل التأمين والاستمارة تُقسم حسب نسبة الملكية، بينما تُقسم التكاليف المتغيرة مثل الوقود والصيانة الدورية حسب عدد الكيلومترات التي قادها كل شخص فعلياً.

### كيف نحسب نسبة الملكية لكل شريك؟
تُحسب عادة حسب مساهمة كل شخص في ثمن الشراء أو الدفعة الأولى، فمن دفع نسبة أكبر يملك حصة أكبر، وتُستخدم هذه النسبة لاحقاً لتقسيم التكاليف الثابتة وعائد البيع.

### من يتحمل تكلفة حادث بسبب أحد الشريكين؟
الشخص المسؤول عن الحادث أو المخالفة المرورية يتحمّل تكلفتها وحده، ولا تُقسم بين الطرفين، بعكس الصيانة الطارئة غير الناتجة عن خطأ أحد.

### كيف نتقاسم مصاريف السيارة؟
التكاليف الثابتة (تأمين، استمارة، قسط تمويل) تُقسّم حسب نسبة الملكية، والوقود والصيانة الدورية تُقسّم حسب نسبة الاستخدام الفعلي بالكيلومترات، ثم تُجمع الحصتان لحساب نصيب كل شريك الكامل من مصاريف الشهر.

## الخلاصة

السيارة المشتركة تحتاج نظام تقسيم مزدوج: نسبة الملكية للتكاليف الثابتة، ونسبة الاستخدام الفعلي للتكاليف المتغيرة. وثّقوا الاتفاق من اليوم الأول لتجنّب أي خلاف عند البيع مستقبلاً.

**جرب Diviso الآن ونظّم مصاريف سيارتكم المشتركة بعدل وشفافية.**
    `,
    contentEn: `
## Quick Answer

When two people co-own a car, fixed costs (insurance, registration, loan installments) should be split according to each partner's **ownership percentage**, while variable costs (fuel, routine maintenance) should be split according to **actual usage**, measured in kilometers driven. This hybrid model — ownership-based for fixed costs, usage-based for variable costs — is the fairest approach for a jointly-owned car, unlike a one-day rental where everyone splits equally.

## Why Is a Co-Owned Car Different From a Rented Trip Car?

- **A rental car**: a short-term arrangement, usually split equally among riders regardless of who rented it
- **A co-owned car**: a long-term asset that depreciates in value, with recurring fixed monthly or annual costs and variable costs that depend on who drives it more

## Step 1: Agree on Ownership Percentage First

Before buying the car, agree in writing on each partner's ownership share, usually calculated from each person's contribution to the down payment or full purchase price.

### Example
A car costs 60,000 SAR. Sami paid 36,000 SAR and Fahad paid 24,000 SAR:

- Sami's ownership share = 36,000 ÷ 60,000 = 60%
- Fahad's ownership share = 24,000 ÷ 60,000 = 40%

This percentage is later used to split all fixed costs, and also to split the proceeds when the car is eventually sold.

## Step 2: Split Fixed Costs by Ownership Percentage

Fixed costs have nothing to do with who drives more, so they're split by ownership share:

- Annual comprehensive insurance
- Registration renewal fees
- Monthly loan installment (if any)
- Periodic inspection fees

### A Worked Example
Using the 60%/40% ownership split from the previous step:

- Annual insurance 3,200 SAR + registration 650 SAR = 3,850 SAR total
- Sami's share (60%) = 2,310 SAR
- Fahad's share (40%) = 1,540 SAR

The same percentage applies to a monthly loan installment of 1,500 SAR: Sami pays 900 SAR and Fahad pays 600 SAR each month.

## Step 3: Split Variable Costs by Actual Usage

Fuel and routine maintenance (oil changes, tires) depend on who drives the car more, so they're split by kilometers driven, not by ownership percentage.

### How to Track Usage
- Log the odometer reading at the start of each month
- Each person records the kilometers they drove (manually or via a location-tracking app)
- At month's end, calculate each person's share of the total kilometers driven

### A Worked Example
This month the car drove 1,000 km total: Sami drove 650 km and Fahad drove 350 km.

- Sami's usage share = 650 ÷ 1,000 = 65%
- Fahad's usage share = 350 ÷ 1,000 = 35%

If this month's fuel bill was 400 SAR:

- Sami's share = 400 × 65% = 260 SAR
- Fahad's share = 400 × 35% = 140 SAR

The same percentage applies to an oil change or any routine maintenance tied to mileage.

## Car Sharing Between Two Friends: What Does Each Pay Per Month?

Combining the two ratios above (60%/40% ownership, 65%/35% usage) into a single month shows what each partner actually pays of the month's total expenses:

- **Fixed costs** (insurance, registration, loan installment) make up 70% of the month's total expenses, split by the 60%/40% ownership ratio → Sami 42%, Fahad 28%
- **Fuel and routine maintenance** make up 30% of the month's total expenses, split by the 65%/35% usage ratio → Sami 19.5%, Fahad 10.5%

**Each partner's share of the month's total**:
- Sami = 42% + 19.5% = **61.5%**
- Fahad = 28% + 10.5% = **38.5%**
(Total = 100%)

If the month's expenses were split equally instead, each partner would pay 50% — meaning Fahad would pay 50% instead of his actual 38.5% share, about 30% more than his real amount.

Fixed and variable costs are two separate expenses, each with its own split method (ownership for fixed, usage for variable), and the two shares are then combined to calculate each partner's full share of the month.

## What About Emergency Repairs or Accidents?

- **Emergency repairs not caused by either partner's fault** (a sudden breakdown, a worn part): split by ownership percentage, since they concern the asset itself, not usage
- **Damage caused by one driver's fault** (an at-fault accident, a traffic violation): the responsible person covers it alone, it isn't split between partners
- It helps to set up a **shared emergency fund** with a small monthly contribution (e.g., 100 SAR per partner) to cover unexpected repairs without an argument when they happen

## What Happens When You Sell the Car?

The net sale proceeds (sale price minus any remaining loan balance) are split according to the **original ownership percentage**, not according to who used the car more. This is one more reason to document the ownership split in writing from day one.

## Common Mistakes When Co-Owning a Car

- **Not documenting the ownership percentage in writing from the start**: causes major disputes at resale time
- **Splitting every cost equally despite unequal usage**: unfair to whoever drives less
- **Not actually tracking kilometers driven**: turns the fuel split into a guess instead of an accurate calculation
- **Having no emergency fund**: leads to an awkward argument at the first sudden breakdown

## How Diviso Helps Split Shared Car Expenses

- ✅ Logs fixed costs and splits them by percentages matching each partner's ownership share
- ✅ Logs fuel and maintenance expenses and splits them by each partner's usage share
- ✅ A complete record of every cost and who paid it

## Frequently Asked Questions

### Are all costs for a shared car split equally?
No. Fixed costs like insurance and registration are split by ownership percentage, while variable costs like fuel and routine maintenance are split by the kilometers each person actually drove.

### How do you calculate each partner's ownership percentage?
It's usually calculated from each person's contribution to the purchase price or down payment — whoever paid a larger share owns a larger stake, and this percentage is later used to split fixed costs and resale proceeds.

### Who pays for damage caused by one partner's accident?
The person responsible for the accident or traffic violation covers that cost alone; it isn't split between partners, unlike emergency repairs that aren't anyone's fault.

### How do we share car costs?
Fixed costs (insurance, registration, loan installment) are split by ownership percentage, and fuel and routine maintenance are split by actual usage in kilometers driven; the two shares are then combined to calculate each partner's full share of the month's expenses.

## Conclusion

A co-owned car needs a dual-split system: ownership percentage for fixed costs, and actual usage for variable costs. Document the agreement from day one to avoid disputes when it's time to sell.

**Try Diviso now and manage your shared car's expenses fairly and transparently.**
    `
  },
  {
    slug: "split-concert-tickets-cost-group-purchase",
    title: "كيف تقسم تكلفة تذاكر حفلة أو فعالية اشتراها شخص واحد للمجموعة؟",
    titleEn: "How to Split Concert or Event Ticket Costs When One Person Buys for the Group",
    description: "لماذا يجب تحصيل فلوس التذاكر قبل الفعالية لا بعدها؟ دليل عملي لتقسيم تكلفة التذاكر الجماعية حسب فئة المقعد، مع سياسة واضحة للتعامل مع الانسحاب بعد الشراء.",
    descriptionEn: "Why should ticket money be collected before the event, not after? A practical guide to splitting group ticket costs by seat tier, with a clear policy for handling cancellations after purchase.",
    keywords: ["تقسيم تكلفة تذاكر الحفلة", "شراء تذاكر جماعية", "من يدفع إذا انسحب أحد بعد شراء التذكرة", "تقسيم تذاكر فعالية بين الأصدقاء", "تحصيل فلوس التذاكر مقدماً", "تقسيم تكلفة تذاكر حسب فئة المقعد"],
    keywordsEn: ["how to split concert ticket costs with friends", "who pays if someone cancels after buying tickets", "group ticket purchase reimbursement", "splitting event tickets by seat tier", "collect ticket money before event", "fair way to split concert ticket prices"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-18",
    content: `
## الإجابة المختصرة

عندما يشتري شخص واحد تذاكر حفلة أو فعالية لمجموعة أصدقاء (بسبب حد الشراء لكل حساب أو ضرورة اختيار المقاعد معاً)، يجب تحصيل فلوس كل شخص **قبل إتمام عملية الشراء**، لا بعد الفعالية، لأن التذاكر غالباً غير قابلة للاسترجاع. ولو اختلفت أسعار المقاعد داخل المجموعة (VIP مقابل عادي)، يدفع كل شخص سعر مقعده الفعلي، لا حصة متساوية من الإجمالي.

## ليش يشتري شخص واحد التذاكر لكل المجموعة؟

هذا شائع جداً في حجوزات الحفلات والفعاليات الكبيرة:

- **حد شراء لكل حساب**: كثير من منصات التذاكر تحدد عدداً أقصى للتذاكر لكل شخص
- **ضرورة اختيار المقاعد معاً**: لضمان جلوس المجموعة بجانب بعضها، يجب الشراء في معاملة واحدة
- **أكواد الحجز المبكر (Presale)**: أحياناً شخص واحد فقط يملك كود الأولوية

## ليش يجب تحصيل الفلوس قبل الشراء لا بعده؟

- **التذاكر غير قابلة للاسترجاع عادة**: بمجرد الشراء، لا يمكن التراجع أو استرداد المبلغ
- **المشتري يتحمل المخاطرة المالية كاملة**: لو تأخر أحد في الدفع، يبقى المبلغ معلقاً على المشتري وحده
- **تجنّب "سأدفع لاحقاً" التي تتحول لنسيان**: كلما اقتربت الفعالية، صعُب المطالبة

## كيف تقسم التكلفة إذا اختلفت أسعار المقاعد؟

### القاعدة
كل شخص يدفع **السعر الفعلي لمقعده**، وليس حصة متساوية من إجمالي الفاتورة.

### مثال عملي
مجموعة من 6 أصدقاء حجزت لحفلة:

- شخصان اختارا مقاعد VIP بسعر 400 ريال لكل تذكرة
- 4 أشخاص اختاروا مقاعد عادية بسعر 250 ريال لكل تذكرة

**إجمالي VIP** = 400 × 2 = 800 ريال
**إجمالي العادي** = 250 × 4 = 1000 ريال
**الإجمالي الكلي** = 800 + 1000 = 1800 ريال

كل شخص من فئة VIP يدفع 400 ريال، وكل شخص من الفئة العادية يدفع 250 ريال — لا يُقسّم الإجمالي (1800 ÷ 6 = 300 ريال) بالتساوي، لأن هذا يظلم من اختار مقعداً أرخص لصالح من اختار الأغلى.

## ماذا لو انسحب أحد بعد شراء التذكرة؟

اتفقوا مسبقاً على سياسة واضحة:

- **السياسة الأكثر شيوعاً**: الشخص المنسحب يدفع ثمن تذكرته كاملاً لأن الشراء تم بالفعل، ثم يحاول بيعها أو التنازل عنها لشخص آخر
- **بديل**: لو تمكن من بيع التذكرة لشخص خارج المجموعة، يُعفى من الدفع ويحصل المشتري الجديد على المقعد

المهم أن تُحسم هذه النقطة **قبل الشراء**، لا بعد حدوث الانسحاب فعلياً.

## خطوات عملية لتنظيم شراء التذاكر الجماعي

### الخطوة 1: حددوا فئة المقعد لكل شخص مسبقاً
اجمعوا القرار النهائي (VIP أم عادي) من الجميع قبل بدء عملية الحجز.

### الخطوة 2: اجمعوا الفلوس قبل الضغط على "شراء"
لا يبدأ المشتري عملية الدفع الفعلية إلا بعد التأكد من استلام مبلغ كل شخص، أو على الأقل تعهد واضح بالتحويل الفوري.

### الخطوة 3: سجّلوا التذاكر بأسعارها الفعلية
استخدم تطبيق مثل Diviso لتسجيل كل تذكرة بسعرها الحقيقي حسب فئة المقعد، بدل التقسيم المتساوي التلقائي.

### الخطوة 4: وثّقوا سياسة الانسحاب مسبقاً
اكتبوها في رسالة جماعية قبل الشراء حتى يعرف الجميع القاعدة إذا اضطر أحدهم للانسحاب لاحقاً.

## أخطاء شائعة عند شراء التذاكر الجماعية

- **الشراء قبل تحصيل الفلوس**: يحمّل المشتري كامل المخاطرة المالية بمفرده
- **تقسيم الإجمالي بالتساوي رغم اختلاف فئات المقاعد**: غير عادل لمن اختار مقعداً أرخص
- **عدم الاتفاق على سياسة الانسحاب مسبقاً**: يسبب خلافاً كبيراً لو حدث فعلاً
- **الاعتماد على الذاكرة لتتبع من دفع**: يصعب المتابعة مع اقتراب موعد الفعالية

## كيف يساعدك Diviso في تقسيم تكلفة التذاكر الجماعية؟

- ✅ تسجيل كل تذكرة بسعرها الفعلي حسب فئة المقعد
- ✅ تتبع من دفع نصيبه قبل موعد الشراء الفعلي
- ✅ محادثة داخل المجموعة لتثبيت سياسة الانسحاب المتفق عليها
- ✅ سجل شفاف يوضح من اشترى ومن سدّد نصيبه

## أسئلة شائعة

### هل تُقسّم تكلفة التذاكر بالتساوي حتى لو اختلفت فئات المقاعد؟
لا، كل شخص يدفع السعر الفعلي لمقعده الذي اختاره (VIP أو عادي)، وليس حصة متساوية من إجمالي فاتورة المجموعة.

### متى يجب تحصيل فلوس التذاكر من الجميع؟
قبل إتمام عملية الشراء الفعلية، لأن التذاكر غالباً غير قابلة للاسترجاع بمجرد شرائها، وتأخير التحصيل يحمّل المشتري مخاطرة مالية غير ضرورية.

### ماذا لو انسحب أحد أفراد المجموعة بعد شراء التذكرة؟
الأكثر شيوعاً أن يدفع ثمن تذكرته كاملاً لأن الشراء تم فعلاً، ثم يحاول بيعها أو التنازل عنها لشخص آخر، وهذه السياسة يجب الاتفاق عليها قبل الشراء لا بعده.

## الخلاصة

شراء التذاكر الجماعي لا يحتاج تعقيداً إذا حُدّدت القواعد مسبقاً. حصّلوا الفلوس قبل الشراء، قسّموا حسب فئة المقعد الفعلية، ووثّقوا سياسة الانسحاب من البداية.

**جرب Diviso الآن وقسّم تكلفة تذاكر فعاليتكم القادمة بعدل وبدون مخاطرة.**
    `,
    contentEn: `
## Quick Answer

When one person buys concert or event tickets for a group of friends (due to a per-account purchase limit or the need to select seats together), everyone's money should be collected **before the purchase is completed**, not after the event, since tickets are usually non-refundable. And if seat prices differ within the group (VIP vs. standard), each person pays the actual price of their own seat, not an equal share of the total.

## Why Does One Person Buy Tickets for the Whole Group?

This is very common for concerts and large events:

- **A per-account purchase limit**: many ticketing platforms cap the number of tickets one person can buy
- **The need to select seats together**: to ensure the group sits next to each other, the purchase has to happen in one transaction
- **Presale codes**: sometimes only one person has access to an early-access code

## Why Collect the Money Before the Purchase, Not After?

- **Tickets are usually non-refundable**: once bought, there's no backing out or getting a refund
- **The buyer carries the full financial risk**: if someone is late to pay, the amount stays hanging on the buyer alone
- **Avoids "I'll pay later" turning into "I forgot"**: the closer the event gets, the harder it is to collect

## How to Split the Cost When Seat Prices Differ

### The Rule
Each person pays the **actual price of their own seat**, not an equal share of the total bill.

### A Worked Example
A group of 6 friends books tickets for a concert:

- Two people chose VIP seats at 400 SAR per ticket
- Four people chose standard seats at 250 SAR per ticket

**Total VIP** = 400 × 2 = 800 SAR
**Total standard** = 250 × 4 = 1,000 SAR
**Grand total** = 800 + 1,000 = 1,800 SAR

Each VIP person pays 400 SAR, and each standard person pays 250 SAR — the total isn't split equally (1,800 ÷ 6 = 300 SAR), since that would unfairly favor whoever picked the pricier seat at the expense of whoever picked the cheaper one.

## What If Someone Cancels After Their Ticket Is Bought?

Agree on a clear policy in advance:

- **The most common policy**: the person who cancels still pays for their ticket in full since the purchase already happened, then tries to sell or transfer it to someone else
- **An alternative**: if they manage to sell the ticket to someone outside the group, they're exempted from paying, and the new buyer takes the seat

The key is settling this point **before** the purchase, not after a cancellation actually happens.

## A Practical System for Organizing a Group Ticket Purchase

### Step 1: Determine Each Person's Seat Tier in Advance
Get everyone's final decision (VIP or standard) before starting the booking process.

### Step 2: Collect the Money Before Hitting "Buy"
The buyer shouldn't start the actual payment until everyone's amount has been received, or at least a clear commitment to transfer immediately.

### Step 3: Log the Tickets at Their Actual Prices
Use an app like Diviso to log each ticket at its real price based on seat tier, instead of an automatic equal split.

### Step 4: Document the Cancellation Policy in Advance
Write it out in a group message before the purchase, so everyone knows the rule if someone has to cancel later.

## Common Mistakes When Buying Tickets as a Group

- **Buying before collecting the money**: puts the entire financial risk on the buyer alone
- **Splitting the total equally despite different seat tiers**: unfair to whoever chose the cheaper seat
- **Not agreeing on a cancellation policy in advance**: causes a major dispute if it actually happens
- **Relying on memory to track who paid**: gets harder to manage as the event date approaches

## How Diviso Helps Split Group Ticket Costs

- ✅ Logs each ticket at its actual price based on seat tier
- ✅ Tracks who has paid their share before the actual purchase date
- ✅ In-group chat to pin down the agreed cancellation policy
- ✅ A transparent record showing who bought and who has settled their share

## Frequently Asked Questions

### Is the ticket cost split equally even if seat tiers differ?
No, each person pays the actual price of the seat they chose (VIP or standard), not an equal share of the group's total bill.

### When should ticket money be collected from everyone?
Before the actual purchase is completed, since tickets are usually non-refundable once bought, and delaying collection puts unnecessary financial risk on the buyer.

### What if a group member cancels after their ticket is already bought?
The most common approach is for them to pay for their ticket in full since the purchase already happened, then try to sell or transfer it to someone else — and this policy should be agreed upon before the purchase, not after.

## Conclusion

Buying tickets as a group doesn't need to be complicated if the rules are set in advance. Collect the money before purchasing, split by each person's actual seat tier, and document the cancellation policy from the start.

**Try Diviso now and split your next event's ticket costs fairly and without unnecessary risk.**
    `
  },
  {
    slug: "split-group-photoshoot-cost-by-family",
    title: "كيف تقسم تكلفة جلسة التصوير الجماعية بين العائلات؟",
    titleEn: "How to Split a Group Photoshoot's Cost by Family or Couple Unit",
    description: "لماذا لا يُقسّم أجر المصور على عدد الرؤوس؟ دليل عملي لتقسيم تكلفة التصوير الجماعي حسب عدد الوحدات العائلية بدل الأفراد، مع مثال حساب وطريقة التعامل مع الإضافات.",
    descriptionEn: "Why shouldn't a photographer's fee be split by headcount? A practical guide to splitting a group photoshoot's cost by family or couple unit instead, with a worked example and how to handle add-ons.",
    keywords: ["تقسيم تكلفة التصوير الجماعي", "تصوير عائلي مشترك", "كم نصيب كل عائلة في التصوير", "تقسيم أجر المصور بين الأسر", "تصوير لم شمل العائلة تكلفة", "تقسيم تكلفة جلسة تصوير جماعية"],
    keywordsEn: ["how to split cost of hiring a photographer for a group", "family photoshoot cost split calculator", "splitting photography package by family unit", "group photo session cost sharing", "family reunion photographer cost split", "fair way to split photoshoot expenses"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-17",
    content: `
## الإجابة المختصرة

عند حجز مصور لجلسة تصوير جماعية (لم شمل عائلي، مجموعة أصدقاء)، الطريقة الأعدل هي تقسيم أجر الباقة الإجمالي على **عدد الوحدات العائلية المشاركة** (كل أسرة أو زوجين يُحسبان كوحدة واحدة) بدل تقسيمه على عدد الرؤوس، لأن الصور النهائية عادة تُسلّم لكل أسرة كمجموعة واحدة، لا لكل فرد بداخلها.

## ليش التقسيم على عدد الرؤوس غير عادل هنا؟

لو عائلة مكوّنة من 5 أفراد وشخص أعزب حجزوا معاً جلسة تصوير، والتقسيم على عدد الرؤوس (6 أشخاص)، فستدفع تلك العائلة 5 أضعاف ما يدفعه الشخص الأعزب رغم أن:

- **الصور تُسلّم كملف واحد للعائلة**: لا فرق في عدد الصور المسلّمة سواء كانت العائلة كبيرة أو صغيرة
- **الوقت المخصص للتصوير متقارب**: المصور يقضي وقتاً مشابهاً لتصوير كل وحدة عائلية بغض النظر عن حجمها
- **الاستفادة من الباقة متساوية بين الوحدات**: كل عائلة تحصل على نفس عدد اللقطات المعدّلة تقريباً

## كيف تحسب نصيب كل وحدة عائلية بدقة؟

### القاعدة
**نصيب كل وحدة = تكلفة الباقة الإجمالية ÷ عدد الوحدات العائلية المشاركة**

### مثال عملي
جلسة تصوير للم شمل عائلي بتكلفة باقة 1500 ريال، شارك فيها:

- عائلتان بأطفال (كل عائلة = وحدة واحدة)
- زوجان بدون أطفال (وحدة واحدة)
- شقيقان أعزبان، كل واحد يريد صوراً منفصلة (وحدتان منفصلتان)

**إجمالي الوحدات** = 2 + 1 + 2 = 5 وحدات

**نصيب كل وحدة** = 1500 ÷ 5 = 300 ريال

بغض النظر عن حجم العائلة، تدفع كل وحدة 300 ريال فقط، سواء كانت أسرة من 5 أفراد أو شخصاً واحداً أعزب طلب صوراً منفصلة.

## ماذا لو أراد أحدهم إضافات (طباعة، ألبوم، صور إضافية)؟

الإضافات الفردية تُحسب على حساب الوحدة التي طلبتها فقط، ولا تُضاف لتكلفة الباقة الأساسية المشتركة. مثلاً لو طلبت إحدى العائلات ألبوماً مطبوعاً بـ200 ريال إضافية، تدفعه بمفردها فوق نصيبها من الباقة الأساسية.

## ماذا لو انسحب أحد قبل الجلسة؟

أعيدوا حساب عدد الوحدات وقسّموا التكلفة الإجمالية على العدد الجديد. لو كانت الباقة نفسها لا تتغير سعرها بغض النظر عن عدد المشاركين (وهو الشائع)، فالانسحاب يرفع نصيب باقي الوحدات قليلاً.

## كيف تُعرّف "الوحدة العائلية" بوضوح قبل الحجز؟

- **عائلة بأطفال**: وحدة واحدة بغض النظر عن عدد الأطفال
- **زوجان بدون أطفال**: وحدة واحدة
- **شخص أعزب يريد صوراً فردية منفصلة**: وحدة مستقلة
- **مجموعة أصدقاء تريد صورة جماعية واحدة فقط**: قد تُحسب كوحدة واحدة إذا لم يحتاجوا صوراً فردية منفصلة

اتفقوا على هذا التعريف بوضوح قبل الحجز لتجنب أي التباس لاحقاً.

## خطوات عملية لتنظيم تكلفة التصوير الجماعي

### الخطوة 1: حددوا عدد الوحدات المشاركة مبكراً
اجمعوا قائمة نهائية بالعائلات والأفراد المشاركين قبل التواصل مع المصور.

### الخطوة 2: اتفقوا على تعريف "الوحدة" بوضوح
هل الأخوة العزاب يُحسبون وحدة واحدة أم منفصلة؟ حسموا هذا قبل الحجز.

### الخطوة 3: سجّلوا العربون والتكلفة النهائية في مجموعة واحدة
استخدم تطبيق مثل Diviso لتسجيل تكلفة الباقة مقسّمة على الوحدات، والإضافات الفردية منفصلة.

### الخطوة 4: حصّلوا نصيب كل وحدة قبل موعد الجلسة
لا تنتظروا حتى يستلم المصور الصور — حصّلوا العربون على الأقل مسبقاً.

## أخطاء شائعة عند تقسيم تكلفة التصوير الجماعي

- **التقسيم على عدد الرؤوس بدل الوحدات**: يظلم العائلات الكبيرة بشكل واضح
- **عدم تعريف "الوحدة" مسبقاً**: يسبب خلافاً حول من يُحسب وحدة مستقلة
- **خلط الإضافات الفردية بالتكلفة الأساسية**: يصعّب معرفة من طلب ماذا
- **تأجيل التحصيل لما بعد استلام الصور**: يصعب المطالبة بعد انتهاء الخدمة فعلياً

## كيف يساعدك Diviso في تقسيم تكلفة التصوير الجماعي؟

- ✅ تسجيل تكلفة الباقة الأساسية مقسّمة على عدد الوحدات العائلية
- ✅ فصل الإضافات الفردية (طباعة، ألبومات) عن التكلفة المشتركة
- ✅ تتبع من دفع العربون ومن عليه نصيبه المتبقي

## أسئلة شائعة

### هل تدفع العائلة الكبيرة أكثر من الشخص الأعزب في التصوير الجماعي؟
لا، إذا اتُّبع مبدأ التقسيم بالوحدات، فكل عائلة أو زوجين يُحسبان كوحدة واحدة بغض النظر عن عدد أفرادها، ويدفعون نفس نصيب أي وحدة أخرى، سواء كانت شخصاً واحداً أو أسرة كبيرة.

### كيف نحسب نصيب كل وحدة في جلسة تصوير جماعية؟
اقسم تكلفة الباقة الإجمالية على عدد الوحدات العائلية المشاركة (وليس عدد الأفراد)، حيث تُحسب كل أسرة أو زوجين كوحدة واحدة مستقلة.

### هل تُضاف تكلفة الطباعة أو الألبوم الإضافي لتكلفة الباقة المشتركة؟
لا، هذه إضافات فردية تُحمّل فقط على الوحدة التي طلبتها، ولا تُقسّم على باقي المشاركين في الجلسة.

## الخلاصة

تقسيم تكلفة التصوير الجماعي بعدل يعتمد على عدد الوحدات العائلية، لا عدد الرؤوس. عرّفوا "الوحدة" بوضوح مسبقاً، افصلوا الإضافات الفردية، ودعوا التطبيق يحسب نصيب كل وحدة بدقة.

**جرب Diviso الآن وقسّم تكلفة جلسة التصوير الجماعية القادمة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

When booking a photographer for a group session (a family reunion, a friend group), the fairest method is to split the total package fee by the **number of participating family or couple units** (each family or couple counts as one unit) instead of by headcount, since the final photos are usually delivered to each family as one set, not to every individual within it.

## Why Splitting by Headcount Isn't Fair Here

If a family of 5 and a single person book a photoshoot together, and the cost is split by headcount (6 people), that family would pay 5 times what the single person pays, despite the fact that:

- **Photos are delivered as one file per family**: the number of delivered photos doesn't change whether the family is large or small
- **The time spent shooting is roughly similar**: the photographer spends comparable time on each family unit regardless of its size
- **The package's value is shared equally among units**: each family gets roughly the same number of edited shots

## How to Calculate Each Unit's Exact Share

### The Formula
**Each unit's share = total package cost ÷ number of participating family units**

### A Worked Example
A family reunion photoshoot with a package cost of 1,500 SAR, involving:

- Two families with children (each family = one unit)
- A couple without children (one unit)
- Two single siblings, each wanting separate portraits (two separate units)

**Total units** = 2 + 1 + 2 = 5 units

**Each unit's share** = 1,500 ÷ 5 = 300 SAR

Regardless of family size, each unit pays just 300 SAR, whether it's a family of 5 or a single person who requested separate portraits.

## What If Someone Wants Add-Ons (Prints, an Album, Extra Photos)?

Individual add-ons are billed only to the unit that requested them, and aren't added to the shared base package cost. For example, if one family requests a 200 SAR printed album, they pay that on their own, on top of their share of the base package.

## What If Someone Drops Out Before the Session?

Recalculate the number of units and split the total cost by the new count. If the package's price stays fixed regardless of the number of participants (which is common), a dropout slightly raises the remaining units' shares.

## How to Clearly Define a "Family Unit" Before Booking

- **A family with children**: one unit regardless of the number of children
- **A couple without children**: one unit
- **A single person wanting separate individual portraits**: a standalone unit
- **A group of friends who only want one group photo**: may count as a single unit if they don't need separate individual shots

Agree on this definition clearly before booking to avoid any confusion later.

## A Practical System for Organizing the Photoshoot's Cost

### Step 1: Determine the Number of Participating Units Early
Get a final list of participating families and individuals before contacting the photographer.

### Step 2: Agree on the Definition of a "Unit" Clearly
Do single siblings count as one unit or separate ones? Settle this before booking.

### Step 3: Log the Deposit and Final Cost in One Group
Use an app like Diviso to log the package cost split by unit, with individual add-ons tracked separately.

### Step 4: Collect Each Unit's Share Before the Session Date
Don't wait until the photographer delivers the photos — collect at least the deposit in advance.

## Common Mistakes When Splitting a Group Photoshoot's Cost

- **Splitting by headcount instead of by unit**: clearly disadvantages larger families
- **Not defining "unit" in advance**: causes disputes over who counts as a standalone unit
- **Mixing individual add-ons with the base cost**: makes it hard to know who requested what
- **Delaying collection until after receiving the photos**: makes it harder to collect once the service is already delivered

## How Diviso Helps Split a Group Photoshoot's Cost

- ✅ Logs the base package cost split by the number of family units
- ✅ Separates individual add-ons (prints, albums) from the shared cost
- ✅ Tracks who has paid the deposit and who still owes their remaining share

## Frequently Asked Questions

### Does a large family pay more than a single person in a group photoshoot?
No, if the per-unit splitting principle is followed, each family or couple counts as one unit regardless of its size, and pays the same share as any other unit, whether that's a single person or a large family.

### How do we calculate each unit's share in a group photo session?
Divide the total package cost by the number of participating family units (not individuals), where each family or couple counts as one independent unit.

### Is the cost of prints or an extra album added to the shared package cost?
No, these are individual add-ons billed only to the unit that requested them, and aren't split among the rest of the session's participants.

## Conclusion

Splitting a group photoshoot's cost fairly depends on the number of family units, not headcount. Define "unit" clearly in advance, separate individual add-ons, and let the app calculate each unit's exact share.

**Try Diviso now and split your next group photoshoot's cost with complete fairness.**
    `
  },
  {
    slug: "split-cost-watching-match-private-room",
    title: "كيف تقسم تكلفة حجز غرفة خاصة لمشاهدة المباراة مع الشباب؟",
    titleEn: "How to Split the Cost of Renting a Private Screening Room to Watch a Match",
    description: "طريقة عادلة لتقسيم تكلفة حجز غرفة خاصة في مطعم أو مقهى لمشاهدة المباراة، مع فهم شرط الحد الأدنى للطلب للشخص ومثال حساب عملي.",
    descriptionEn: "A fair way to split the cost of booking a private room at a café or restaurant to watch a match, including how the per-person minimum spend requirement works, with a worked example.",
    keywords: ["تقسيم تكلفة حجز غرفة المباراة", "حجز غرفة خاصة لمشاهدة كورة", "الحد الأدنى للطلب في المقهى", "تقسيم فاتورة استئجار شاشة", "تكلفة حجز صالة مباراة", "تقسيم مصاريف مشاهدة المباراة جماعي"],
    keywordsEn: ["how to split cost of private screening room", "café minimum spend split calculator", "renting a room to watch a match cost", "splitting sports bar table fee", "watch party room rental cost per person", "group screening room booking split"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-16",
    content: `
## الإجابة المختصرة

عند حجز غرفة خاصة أو طاولة محجوزة في مطعم أو مقهى لمشاهدة مباراة جماعية، تُقسّم **رسوم الحجز الثابتة** (إن وجدت) بالتساوي على جميع الحاضرين، بينما يدفع كل شخص **طلبه الشخصي من الطعام والمشروبات** بشكل منفصل، مع الالتزام بأي **حد أدنى للطلب للشخص** يفرضه المكان.

## ليش هذا السيناريو له حساب خاص؟

حجز غرفة لمشاهدة مباراة يجمع بين نوعين من التكاليف لا ينطبق عليهما نفس المنطق:

- **رسم حجز ثابت**: بعض الأماكن تفرض رسماً ثابتاً لحجز الغرفة الخاصة أو الشاشة بغض النظر عن عدد الحاضرين
- **حد أدنى للطلب الفردي**: أغلب المطاعم والمقاهي تشترط طلباً بحد أدنى معين لكل شخص (مثلاً 50 ريال) لتغطية تكلفة حجز المساحة
- **اختلاف الطلبات الفردية**: أحدهم قد يطلب وجبة كاملة، وآخر يطلب مشروباً واحداً فقط

## كيف تحسب التكلفة بدقة؟

### الخطوة 1: قسّم رسم الحجز الثابت بالتساوي
لو فرض المكان رسم حجز 300 ريال للغرفة بغض النظر عن العدد، يُقسّم هذا الرسم على عدد الحاضرين بالتساوي.

### الخطوة 2: كل شخص يدفع طلبه الفعلي
الطعام والمشروبات التي طلبها كل شخص تُحسب على حسابه الخاص، لا تُقسّم على الباقين.

### الخطوة 3: التزم بالحد الأدنى للطلب لكل شخص
لو كان الحد الأدنى 50 ريال للفرد، ومن طلب أقل من ذلك، يجب أن يكمّل الفرق حتى يصل لهذا الحد.

### مثال عملي
مجموعة من 8 أشخاص حجزوا غرفة خاصة بمقهى:

- **رسم حجز الغرفة** = 300 ريال ثابت
- **الحد الأدنى للطلب** = 50 ريال للفرد

**نصيب كل شخص من رسم الحجز** = 300 ÷ 8 = 37.5 ريال

لو طلب أحدهم وجبة بـ70 ريال، فإجمالي ما يدفعه = 70 (طلبه) + 37.5 (نصيبه من الحجز) = 107.5 ريال.

لو طلب آخر مشروباً فقط بـ30 ريال (أقل من الحد الأدنى 50 ريال)، يجب أن يزيد طلبه ليصل لـ50 ريال على الأقل، فيصبح إجمالي ما يدفعه = 50 + 37.5 = 87.5 ريال.

## ماذا لو لم يكن هناك رسم حجز ثابت، فقط حد أدنى للطلب؟

في هذه الحالة، لا حاجة لتقسيم أي رسم — كل شخص يلتزم فقط بالحد الأدنى لطلبه الشخصي، ولا يوجد مبلغ مشترك يُقسّم على الجميع.

## كيف تتعامل مع مشروبات أو مقبلات مشتركة على الطاولة؟

لو طلبت المجموعة أصنافاً مشتركة (مقبلات كبيرة، عصائر للطاولة كلها)، اجمع تكلفتها مع رسم الحجز الثابت (إن وجد) وقسّمها بالتساوي، بدل تحميلها على شخص واحد فقط.

## خطوات عملية لتنظيم الحجز

### الخطوة 1: تأكد من شروط الحجز مسبقاً
اتصل بالمكان أو راجع الموقع لمعرفة: هل هناك رسم حجز ثابت؟ وما الحد الأدنى للطلب لكل شخص؟

### الخطوة 2: أعلن الشروط للمجموعة قبل الحجز
حتى يعرف الجميع مسبقاً كم الحد الأدنى المتوقع دفعه، ويتجنب أي مفاجآت عند الفاتورة.

### الخطوة 3: سجّل الفاتورة فور استلامها
استخدم تطبيق مثل Diviso لتسجيل رسم الحجز كمصروف مقسّم بالتساوي، وطلب كل شخص كمصروف فردي منفصل.

### الخطوة 4: راجع الحد الأدنى قبل إغلاق الطلب
تأكد أن كل شخص وصل للحد الأدنى المطلوب قبل طلب الفاتورة النهائية، لتجنب رسوم إضافية مفاجئة.

## أخطاء شائعة عند تقسيم تكلفة غرفة المباراة

- **تقسيم كل شيء بالتساوي بما فيها الطلبات الفردية**: يظلم من طلب أقل لصالح من طلب أكثر
- **تجاهل شرط الحد الأدنى للفرد**: يفاجئ المجموعة برسوم إضافية عند الفاتورة النهائية
- **عدم الاستفسار عن رسم الحجز مسبقاً**: بعض الأماكن تضيف رسماً غير متوقع لحجز الغرفة نفسها
- **نسيان تقسيم الأصناف المشتركة على الطاولة**: تبقى معلقة على شخص واحد فقط

## كيف يساعدك Diviso في تقسيم تكلفة مشاهدة المباراة؟

- ✅ تسجيل رسم الحجز الثابت كمصروف يُقسّم بالتساوي على الحاضرين
- ✅ تسجيل طلب كل شخص كمصروف فردي منفصل
- ✅ تقسيم الأصناف المشتركة على الطاولة بالتساوي
- ✅ سجل واضح للفاتورة الكاملة يسهّل التسوية بعد المباراة

## أسئلة شائعة

### هل يُقسّم الحد الأدنى للطلب على كل المجموعة؟
لا، الحد الأدنى للطلب مطلوب من كل شخص على حسابه الفردي فقط، وليس مبلغاً يُجمع ويُقسّم على الجميع. أما رسم حجز الغرفة الثابت (إن وجد) فهو الذي يُقسّم بالتساوي.

### ماذا لو طلب شخص أقل من الحد الأدنى المطلوب؟
يجب أن يزيد طلبه (بإضافة صنف آخر أو مشروب) حتى يصل لقيمة الحد الأدنى المفروض من المكان لكل فرد.

### كيف نقسم تكلفة أصناف طُلبت للطاولة بالكامل؟
اجمع تكلفة الأصناف المشتركة مع رسم حجز الغرفة الثابت إن وجد، ثم قسّم المجموع بالتساوي على جميع الحاضرين، بدل تحميلها على شخص واحد.

## الخلاصة

مشاهدة المباراة الجماعية بغرفة خاصة لا تحتاج حسابات معقدة. اعرفوا شروط المكان مسبقاً، قسّموا رسم الحجز بالتساوي، ودعوا كل شخص يدفع طلبه الفعلي.

**جرب Diviso الآن وقسّم تكلفة مشاهدة المباراة القادمة بعدل ووضوح.**
    `,
    contentEn: `
## Quick Answer

When booking a private room or a reserved table at a restaurant or café to watch a match as a group, the **fixed booking fee** (if any) gets split equally among all attendees, while each person pays for their **own food and drink order** separately, subject to any **per-person minimum spend** the venue requires.

## Why This Scenario Needs Its Own Calculation

Booking a room to watch a match combines two types of costs that don't follow the same logic:

- **A fixed booking fee**: some venues charge a flat fee for the private room or screen regardless of headcount
- **A minimum spend per person**: most restaurants and cafés require each individual to order at least a set amount (say, 50 SAR) to cover the cost of holding the space
- **Different individual orders**: one person might order a full meal, another just a single drink

## How to Calculate the Cost Precisely

### Step 1: Split the Fixed Booking Fee Equally
If the venue charges a 300 SAR booking fee for the room regardless of headcount, that fee gets split equally among everyone present.

### Step 2: Each Person Pays Their Own Actual Order
The food and drinks each person orders go on their own tab, not divided among the rest.

### Step 3: Meet the Per-Person Minimum Spend
If the minimum is 50 SAR per person, whoever orders less than that needs to top up their order to reach that threshold.

### A Worked Example
A group of 8 books a private room at a café:

- **Room booking fee** = a flat 300 SAR
- **Minimum spend** = 50 SAR per person

**Each person's share of the booking fee** = 300 ÷ 8 = 37.5 SAR

If someone orders a 70 SAR meal, their total = 70 (their order) + 37.5 (their share of the booking fee) = 107.5 SAR.

If someone else orders just a 30 SAR drink (below the 50 SAR minimum), they need to add more to their order to reach at least 50 SAR, making their total = 50 + 37.5 = 87.5 SAR.

## What If There's No Fixed Booking Fee, Just a Minimum Spend?

In that case, there's no fee to split at all — each person simply meets the minimum for their own individual order, and there's no shared amount divided among everyone.

## What About Shared Drinks or Appetizers on the Table?

If the group orders shared items (a large appetizer platter, pitchers for the whole table), add their cost to the fixed booking fee (if any) and split the total equally, instead of billing it to just one person.

## A Practical System for Organizing the Booking

### Step 1: Confirm the Venue's Terms in Advance
Call the venue or check their site to learn: is there a fixed booking fee? What's the minimum spend per person?

### Step 2: Announce the Terms to the Group Before Booking
So everyone knows in advance roughly how much they're expected to spend, avoiding surprises when the bill arrives.

### Step 3: Log the Bill as Soon as You Get It
Use an app like Diviso to log the booking fee as an expense split equally, and each person's order as a separate individual expense.

### Step 4: Check the Minimum Spend Before Closing the Order
Confirm everyone has reached the required minimum before requesting the final bill, to avoid surprise added fees.

## Common Mistakes When Splitting a Match-Watching Room's Cost

- **Splitting everything equally, including individual orders**: unfairly penalizes whoever ordered less in favor of whoever ordered more
- **Ignoring the per-person minimum spend requirement**: surprises the group with extra fees at the final bill
- **Not asking about the booking fee in advance**: some venues add an unexpected fee just for reserving the room
- **Forgetting to split shared items on the table**: leaves them stuck on just one person's tab

## How Diviso Helps Split the Cost of Watching a Match

- ✅ Logs the fixed booking fee as an expense split equally among attendees
- ✅ Logs each person's order as a separate individual expense
- ✅ Splits shared table items equally among everyone
- ✅ A clear record of the full bill that makes settling up after the match easy

## Frequently Asked Questions

### Is the minimum spend requirement split across the whole group?
No, the minimum spend is required from each person on their own individual tab, not a shared amount collected and divided among everyone. The fixed room booking fee (if any) is what gets split equally.

### What if someone orders less than the required minimum?
They need to add to their order (another item or drink) until it reaches the minimum amount the venue requires per person.

### How do we split the cost of items ordered for the whole table?
Add the shared items' cost to the fixed booking fee if there is one, then split the total equally among all attendees, instead of billing it to just one person.

## Conclusion

Watching a match together in a private room doesn't need complicated math. Learn the venue's terms in advance, split the booking fee equally, and let each person pay for what they actually ordered.

**Try Diviso now and split the cost of your next match-watching gathering fairly and clearly.**
    `
  },
  {
    slug: "organize-fantasy-league-money-pool",
    title: "كيف تنظم صندوق فلوس دوري الفانتازي بين الأصدقاء؟",
    titleEn: "How to Organize a Fantasy League Money Pool With Friends",
    description: "دليل عملي لتنظيم صندوق اشتراكات دوري الفانتازي (فانتازي الدوري السعودي، الإنجليزي) وتوزيع الجوائز على الفائزين بعدل، مع مثال حساب لهيكل توزيع شائع.",
    descriptionEn: "A practical guide to organizing a fantasy league buy-in pool and distributing prizes to winners fairly, with a worked example of a common payout structure.",
    keywords: ["صندوق فلوس الفانتازي", "تنظيم دوري الفانتازي بين الأصدقاء", "توزيع جوائز دوري الفانتازي", "اشتراك فانتازي الدوري السعودي", "كم توزيع جوائز الفانتازي", "تنظيم مسابقة فانتازي بفلوس"],
    keywordsEn: ["how to organize a fantasy league money pool", "fantasy football buy-in and payout structure", "fantasy league prize distribution calculator", "fantasy league commissioner fee", "splitting fantasy league winnings fairly", "fantasy sports pool payout rules"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-15",
    content: `
## الإجابة المختصرة

صندوق دوري الفانتازي يختلف عن تقسيم المصاريف العادي: كل مشارك يدفع اشتراكاً ثابتاً مقدماً (مثلاً 50 ريال) قبل بداية الموسم، تُجمع كلها في صندوق واحد، ثم تُوزَّع في نهاية الموسم على المتصدرين حسب ترتيبهم — وليس بالتساوي على الجميع. الفلوس هنا تدخل كاشتراك وتخرج كجائزة أداء، لا كمصروف يُقسّم.

## ليش صندوق الفانتازي مختلف عن أي صندوق مشترك آخر؟

في معظم السيناريوهات الجماعية (رحلة، عشاء، سكن)، الفلوس التي تدخل هي نفسها التي تُقسّم أو تُصرف على الجميع بشكل متساوٍ أو نسبي. أما في دوري الفانتازي:

- **الدخول ثابت للجميع**: كل مشارك يدفع نفس المبلغ بغض النظر عن أدائه لاحقاً
- **الخروج غير متساوٍ**: الفائزون فقط يستردون فلوساً، وقد يكون البعض بدون أي استرداد
- **يعتمد على الأداء لا على المساهمة**: من يدفع أكثر لا يستحق أكثر، الترتيب النهائي هو الحاسم
- **يحتاج شخصاً مسؤولاً عن الصندوق**: "الكومشنر" الذي يجمع ويحفظ ويوزّع

## كيف تحدد هيكل توزيع الجوائز؟

### الطريقة الأكثر شيوعاً: توزيع على أول 3 مراكز
بدل "الفائز يأخذ كل شيء" (قد يشعر أغلب المشاركين بعدم الجدوى)، وزّعوا الجائزة على المراكز الثلاثة الأولى بنسب متدرجة.

### مثال عملي
10 مشاركين، كل واحد يدفع 50 ريال:

**إجمالي الصندوق** = 50 × 10 = 500 ريال

هيكل توزيع شائع: 60% للأول، 30% للثاني، 10% للثالث

- **المركز الأول** يحصل على: 500 × 0.60 = 300 ريال
- **المركز الثاني** يحصل على: 500 × 0.30 = 150 ريال
- **المركز الثالث** يحصل على: 500 × 0.10 = 50 ريال

**التحقق**: 300 + 150 + 50 = 500 ريال، مطابق تماماً لإجمالي الصندوق.

### بدائل أخرى للهيكل
- **الفائز يأخذ كل شيء**: بسيط لكنه يقلل حماس أغلب المشاركين بعد منتصف الموسم
- **توزيع أوسع**: مثلاً أول 5 مراكز، كل واحد يسترد جزءاً، مناسب للمجموعات الكبيرة

## دور "الكومشنر" في إدارة الصندوق

- **جمع الاشتراكات قبل بداية الموسم**: لا يبدأ الموسم إلا بعد تأكيد دفع الجميع
- **حفظ الصندوق بشفافية**: لا يُخلط بفلوس الكومشنر الشخصية
- **توزيع الجوائز فور انتهاء الموسم**: بدون تأخير غير مبرر
- **توثيق الترتيب النهائي**: لقطة شاشة أو سجل واضح من منصة الفانتازي نفسها

## هل يستحق الكومشنر نسبة إضافية؟

بعض المجموعات تتفق على خصم نسبة صغيرة (مثلاً 5%) من الصندوق كـ"أجر" للكومشنر مقابل جهد المتابعة والتحصيل طوال الموسم. هذا اختياري ويجب الاتفاق عليه مسبقاً وليس بعد جمع الفلوس.

## خطوات عملية لتنظيم صندوق الفانتازي

### الخطوة 1: حددوا الاشتراك وهيكل التوزيع قبل بداية الموسم
لا تتركوا هذا القرار لمنتصف الموسم — يجب أن يعرف الجميع القواعد قبل الدفع.

### الخطوة 2: اجمعوا الاشتراكات في مجموعة واحدة
استخدم تطبيق مثل Diviso لتتبع من دفع اشتراكه قبل الموعد النهائي المتفق عليه.

### الخطوة 3: لا تبدأوا الموسم قبل اكتمال التحصيل
أي مشارك لم يدفع لا يُحسب ضمن المسابقة، لتجنب نزاع لاحقاً حول "دفع بعد فوات الأوان".

### الخطوة 4: وثّقوا الترتيب النهائي ووزّعوا الجوائز فوراً
بمجرد انتهاء الموسم، راجعوا الترتيب وحوّلوا الجوائز حسب الهيكل المتفق عليه.

## أخطاء شائعة عند إدارة صندوق الفانتازي

- **عدم الاتفاق على هيكل التوزيع مسبقاً**: يسبب خلافاً كبيراً عند نهاية الموسم
- **بدء الموسم قبل اكتمال التحصيل**: يخلق التباساً حول من يستحق المشاركة أصلاً
- **خلط صندوق المسابقة بفلوس شخصية للكومشنر**: يفقد الثقة إذا حصل تأخير في التوزيع
- **تأجيل توزيع الجوائز طويلاً بعد انتهاء الموسم**: يخلق شعوراً بعدم الجدية

## كيف يساعدكم Diviso في تنظيم صندوق الفانتازي؟

- ✅ إنشاء مجموعة مخصصة لتتبع اشتراكات جميع المشاركين
- ✅ تتبع من دفع ومن لم يدفع بعد قبل بداية الموسم
- ✅ محادثة داخل المجموعة لتثبيت هيكل التوزيع المتفق عليه
- ✅ تسجيل دفع الجوائز للفائزين وتأكيد استلامها

## أسئلة شائعة

### كيف نحدد نسبة توزيع الجوائز في دوري الفانتازي؟
لا توجد قاعدة ثابتة، لكن الهيكل الأكثر شيوعاً هو توزيع الصندوق على أول 3 مراكز بنسب متدرجة (مثلاً 60% / 30% / 10%)، ويجب الاتفاق عليه قبل بداية الموسم وليس بعده.

### ماذا لو لم يدفع أحد المشاركين اشتراكه قبل بداية الموسم؟
الأفضل استبعاده من المسابقة حتى يدفع، ولا يُسمح ببدء الموسم قبل اكتمال تحصيل جميع الاشتراكات، لتجنب نزاع لاحق حول استحقاقه للجائزة.

### هل يأخذ الكومشنر نسبة من الصندوق مقابل إدارته؟
يعتمد على اتفاق المجموعة. بعضها يخصص نسبة صغيرة (مثل 5%) كأجر إدارة، لكن هذا يجب أن يكون معلناً وواضحاً للجميع قبل جمع الاشتراكات، لا قراراً منفرداً من الكومشنر لاحقاً.

## الخلاصة

صندوق دوري الفانتازي يحتاج قواعد واضحة من اليوم الأول: اشتراك ثابت، هيكل توزيع متفق عليه، وكومشنر شفاف. حددوا القواعد مبكراً ودعوا التطبيق يتابع من دفع حتى نهاية الموسم.

**جرب Diviso الآن ونظّم صندوق دوري الفانتازي مع أصدقائك بعدل تام.**
    `,
    contentEn: `
## Quick Answer

A fantasy league money pool works differently from a regular shared expense: each participant pays a fixed buy-in upfront (say, 50 SAR) before the season starts, all of it goes into one pool, and it gets distributed at the end of the season to the top finishers based on their ranking — not split evenly among everyone. The money goes in as a buy-in and comes out as a performance-based prize, not as a divided cost.

## Why a Fantasy League Pool Is Different From Any Other Shared Fund

In most group scenarios (a trip, a dinner, shared housing), the money that goes in is the same money that gets divided or spent equally or proportionally among everyone. In a fantasy league, though:

- **Entry is fixed for everyone**: each participant pays the same amount regardless of how they'll perform later
- **Payout is uneven**: only the winners get money back, and some participants may get nothing at all
- **It's based on performance, not contribution**: paying more doesn't earn you more — the final standings decide
- **It needs someone responsible for the pool**: a "commissioner" who collects, holds, and distributes the funds

## How to Set the Payout Structure

### The Most Common Method: Distribute Across the Top 3 Places
Instead of "winner takes all" (which can demotivate most participants once they're out of contention), distribute the prize across the top three finishers in graduated percentages.

### A Worked Example
10 participants, each paying 50 SAR:

**Total pool** = 50 × 10 = 500 SAR

A common payout structure: 60% to 1st place, 30% to 2nd, 10% to 3rd

- **1st place** gets: 500 × 0.60 = 300 SAR
- **2nd place** gets: 500 × 0.30 = 150 SAR
- **3rd place** gets: 500 × 0.10 = 50 SAR

**Check**: 300 + 150 + 50 = 500 SAR, matching the total pool exactly.

### Other Structure Options
- **Winner takes all**: simple, but reduces most participants' motivation halfway through the season
- **A wider spread**: for example, the top 5 places each get a portion, suited to larger groups

## The Commissioner's Role in Managing the Pool

- **Collecting buy-ins before the season starts**: the season shouldn't begin until everyone's payment is confirmed
- **Holding the pool transparently**: it should never mix with the commissioner's personal funds
- **Distributing prizes right after the season ends**: without unjustified delay
- **Documenting the final standings**: a screenshot or clear record from the fantasy platform itself

## Does the Commissioner Deserve an Extra Cut?

Some groups agree to deduct a small percentage (say, 5%) from the pool as a "management fee" for the commissioner's effort tracking and collecting throughout the season. This is optional and must be agreed upon in advance, not decided after the money has already been collected.

## A Practical System for Organizing the Fantasy Pool

### Step 1: Set the Buy-In and Payout Structure Before the Season Starts
Don't leave this decision until midseason — everyone needs to know the rules before paying.

### Step 2: Collect Buy-Ins in One Group
Use an app like Diviso to track who has paid their buy-in before the agreed deadline.

### Step 3: Don't Start the Season Before Collection Is Complete
Anyone who hasn't paid shouldn't be counted in the competition, to avoid a later dispute over "paying too late."

### Step 4: Document the Final Standings and Distribute Prizes Immediately
As soon as the season ends, review the standings and transfer the prizes according to the agreed structure.

## Common Mistakes When Managing a Fantasy League Pool

- **Not agreeing on the payout structure in advance**: causes major disputes at the end of the season
- **Starting the season before collection is complete**: creates confusion over who's actually entitled to participate
- **Mixing the pool with the commissioner's personal funds**: erodes trust if the payout is delayed
- **Delaying prize distribution too long after the season ends**: creates a sense that the competition isn't being taken seriously

## How Diviso Helps Organize a Fantasy League Pool

- ✅ Creates a dedicated group to track all participants' buy-ins
- ✅ Tracks who has and hasn't paid before the season starts
- ✅ In-group chat to pin down the agreed payout structure
- ✅ Records prize payments to the winners and confirms receipt

## Frequently Asked Questions

### How do we decide the payout percentage split in a fantasy league?
There's no fixed rule, but the most common structure is distributing the pool across the top 3 finishers in graduated percentages (like 60% / 30% / 10%), and it must be agreed upon before the season starts, not after.

### What if a participant doesn't pay their buy-in before the season starts?
It's best to exclude them from the competition until they pay, and the season shouldn't start until all buy-ins are fully collected, to avoid a later dispute over their entitlement to a prize.

### Does the commissioner take a cut of the pool for managing it?
It depends on the group's agreement. Some allocate a small percentage (like 5%) as a management fee, but this must be announced and clear to everyone before buy-ins are collected, not a decision the commissioner makes unilaterally afterward.

## Conclusion

A fantasy league money pool needs clear rules from day one: a fixed buy-in, an agreed payout structure, and a transparent commissioner. Set the rules early and let the app track who's paid until the season ends.

**Try Diviso now and organize your fantasy league pool with your friends with complete fairness.**
    `
  },
  {
    slug: "split-shared-pet-ownership-expenses",
    title: "كيف تقسم مصاريف الحيوان الأليف المشترك بين شخصين؟",
    titleEn: "How to Split Expenses for a Jointly-Owned Pet Between Two People",
    description: "طريقة عملية لتقسيم مصاريف الحيوان الأليف المشترك بين صديقين أو شريكين سابقين: مصاريف متكررة تُقسّم بالتساوي، وصندوق طوارئ بيطري شهري يمنع الخلاف وقت الأزمة.",
    descriptionEn: "A practical way to split expenses for a pet jointly owned by two people: recurring costs split evenly, plus a monthly vet emergency fund that prevents disputes when something urgent comes up.",
    keywords: ["تقسيم مصاريف الحيوان الأليف المشترك", "ملكية مشتركة لحيوان أليف", "تقسيم فاتورة البيطري بين شخصين", "صندوق طوارئ للحيوان الأليف", "مصاريف الكلب المشترك", "كيف نقسم مصاريف القطة"],
    keywordsEn: ["how to split pet expenses between co-owners", "shared dog ownership cost calculator", "splitting vet bills with co-owner", "pet emergency fund for co-owners", "joint pet ownership expense agreement", "fair way to split cat or dog costs"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-14",
    content: `
## الإجابة المختصرة

عند مشاركة ملكية حيوان أليف بين شخصين (صديقين أو شريكين سابقين)، يُقسّم المصاريف إلى نوعين: **مصاريف متكررة** (طعام، رمل، مستلزمات شهرية) تُقسّم بالتساوي كل شهر، و**مصاريف طارئة** (إصابة، مرض مفاجئ) يُموَّل لها **صندوق طوارئ بيطري** مشترك بمساهمة شهرية ثابتة صغيرة، بدل التفاوض المفاجئ وقت الأزمة نفسها.

## ليش تحتاج نظاماً خاصاً لمصاريف حيوان مشترك؟

ملكية الحيوان المشتركة تختلف عن أي مصروف جماعي عادي:

- **مصاريف متكررة يمكن التنبؤ بها**: طعام، رمل القطط، مستلزمات العناية الشهرية
- **مصاريف طارئة غير متوقعة**: إصابة مفاجئة أو مرض يتطلب علاجاً بيطرياً عاجلاً وقد يكون مكلفاً
- **حساسية التوقيت**: التفاوض على من يدفع فاتورة بيطرية طارئة وقت القلق على صحة الحيوان محرج وغير مناسب
- **اختلاف وقت الحضانة**: أحياناً يبقى الحيوان مع شخص أكثر من الآخر حسب جدول متفق عليه

## كيف تقسم المصاريف المتكررة؟

### القاعدة الأساسية
**نصيب كل شخص = التكلفة الشهرية للطعام والمستلزمات ÷ 2** (أو حسب نسبة وقت الحضانة إذا كانت غير متساوية)

### مثال عملي
تكلفة طعام ورمل ومستلزمات شهرية للحيوان = 200 ريال:

- لو الحضانة متساوية: نصيب كل شخص = 200 ÷ 2 = 100 ريال شهرياً
- لو أحدهما يحتفظ بالحيوان 5 أيام أسبوعياً والآخر يومين فقط، يمكن تعديل النسبة لتكون 70/30 بدل 50/50، بنفس منطق "التقسيم بالتناسب" المستخدم في حالات أخرى

## كيف ينشئ صندوق الطوارئ البيطري؟

### الفكرة
كل شخص يساهم بمبلغ ثابت صغير شهرياً (مثلاً 50 ريال) في صندوق مشترك مخصص فقط للحالات الطارئة، بدل انتظار حدوث المشكلة والتفاوض حينها.

### مثال عملي
- مساهمة شهرية = 50 ريال لكل شخص = 100 ريال في الصندوق كل شهر
- بعد 6 أشهر: الرصيد المتراكم = 600 ريال، كافٍ لتغطية زيارة بيطرية طارئة أو جزء كبير من عملية بسيطة دون ضغط مالي مفاجئ على أي طرف

### ماذا لو تجاوزت الفاتورة الطارئة رصيد الصندوق؟
اتفقا مسبقاً على قاعدة احتياطية: الفرق يُقسّم بنفس نسبة المصاريف المتكررة (50/50 أو حسب نسبة الحضانة).

## ما الذي يُعتبر "متكرراً" وما الذي يُعتبر "طارئاً"؟

- **متكرر (يُقسّم شهرياً)**: طعام، رمل، ألعاب، مستلزمات نظافة، فحوصات دورية مجدولة
- **طارئ (يُموَّل من الصندوق)**: إصابة مفاجئة، مرض غير متوقع، عملية جراحية عاجلة
- **اختياري فردي**: لو أراد أحدهما شراء إكسسوار أو لعبة إضافية بمبادرته الشخصية، لا يُقسّم إلا بالاتفاق

## خطوات عملية لتنظيم ملكية الحيوان المشتركة

### الخطوة 1: وثّقا اتفاقاً بسيطاً من البداية
حددا: نسبة تقسيم المصاريف المتكررة، مبلغ مساهمة صندوق الطوارئ، وجدول الحضانة إن وجد.

### الخطوة 2: افتحا مجموعة مخصصة لمصاريف الحيوان
استخدم تطبيق مثل Diviso لإنشاء مجموعة بينكما، وسجّلا فيها كل مصروف ومن دفعه.

### الخطوة 3: سجّلا كل فاتورة بيطرية بإيصالها
حتى الفحوصات الروتينية الصغيرة، لتجنب فقدان السجل مع الوقت.

### الخطوة 4: راجعا رصيد الصندوق كل ربع سنة
تأكدا إن المبلغ المتراكم لا يزال كافياً، وعدّلا المساهمة الشهرية إذا لزم الأمر.

## أخطاء شائعة عند تقسيم مصاريف حيوان مشترك

- **عدم وجود صندوق طوارئ أصلاً**: يجبر الطرفين على تفاوض متوتر وقت مرض الحيوان
- **عدم توثيق نسبة التقسيم عند اختلاف وقت الحضانة**: يخلق شعوراً بعدم العدالة لاحقاً
- **نسيان تسجيل المصاريف الصغيرة المتكررة**: تتراكم وتُنسى مع الوقت
- **خلط المشتريات الشخصية الاختيارية بالمصاريف المشتركة**: يصعّب معرفة النصيب الفعلي لكل طرف

## كيف يساعدكما Diviso في تنظيم مصاريف الحيوان المشترك؟

- ✅ مجموعة مخصصة لمصاريف الحيوان بينكما
- ✅ تسجيل كل فاتورة بيطرية
- ✅ قسمة كل مصروف بالتساوي أو بالنسب حسب وقت الحضانة
- ✅ سجل تراكمي يوضح كل مصروف منذ بداية الملكية المشتركة

## أسئلة شائعة

### كيف نقسم فاتورة بيطرية طارئة ومفاجئة؟
الأفضل تمويلها من صندوق طوارئ مشترك بُني بمساهمات شهرية صغيرة مسبقة، وإذا تجاوزت الفاتورة رصيد الصندوق، يُقسّم الفرق بنفس نسبة المصاريف المتكررة المتفق عليها.

### هل تُقسّم مصاريف الطعام والرمل بالتساوي دائماً؟
غالباً نعم إذا كانت فترة الحضانة متساوية بين الطرفين، لكن إذا بقي الحيوان مع أحدهما وقتاً أطول، يمكن تعديل النسبة لتعكس ذلك بدل التقسيم المتساوي البحت.

### كم يجب أن تكون المساهمة الشهرية في صندوق طوارئ الحيوان؟
لا يوجد رقم ثابت، لكن مبلغاً صغيراً مثل 50 ريال لكل شخص شهرياً يبني رصيداً معقولاً خلال أشهر قليلة يغطي أغلب الحالات الطارئة الشائعة.

## الخلاصة

الملكية المشتركة لحيوان أليف لا يجب أن تتحول لخلاف مالي وقت الأزمة. قسّما المصاريف المتكررة بعدل، ابنيا صندوق طوارئ مسبقاً، ودعا التطبيق يتابع كل شيء بشفافية.

**جرب Diviso الآن ونظّم مصاريف حيوانكما الأليف المشترك بعدل وهدوء.**
    `,
    contentEn: `
## Quick Answer

When two people (friends or ex-partners) jointly own a pet, expenses split into two categories: **recurring costs** (food, litter, monthly supplies) split evenly each month, and **emergency costs** (an injury, a sudden illness) funded from a shared **vet emergency fund** built with a small fixed monthly contribution, instead of negotiating on the spot during a crisis.

## Why Shared Pet Ownership Needs Its Own System

Jointly owning a pet is different from any ordinary group expense:

- **Predictable recurring costs**: food, cat litter, monthly grooming supplies
- **Unpredictable emergency costs**: a sudden injury or illness requiring urgent vet care that can get expensive
- **Timing sensitivity**: negotiating who pays an emergency vet bill while worried about the pet's health is awkward and poorly timed
- **Different custody schedules**: sometimes the pet stays with one person more than the other based on an agreed schedule

## How to Split Recurring Costs

### The Basic Formula
**Each person's share = monthly cost of food and supplies ÷ 2** (or by custody-time ratio if it's uneven)

### A Worked Example
Monthly food, litter, and supply costs for the pet = 200 SAR:

- If custody is equal: each person's share = 200 ÷ 2 = 100 SAR monthly
- If one person keeps the pet 5 days a week and the other just 2, the ratio can be adjusted to 70/30 instead of 50/50, using the same proportional logic applied in other scenarios

## How to Set Up the Vet Emergency Fund

### The Idea
Each person contributes a small fixed amount monthly (say, 50 SAR) into a shared fund dedicated solely to emergencies, instead of waiting for a problem to happen and negotiating then.

### A Worked Example
- Monthly contribution = 50 SAR per person = 100 SAR into the fund each month
- After 6 months: accumulated balance = 600 SAR, enough to cover an emergency vet visit or a large part of a minor procedure without sudden financial pressure on either party

### What If the Emergency Bill Exceeds the Fund's Balance?
Agree in advance on a backup rule: the difference gets split using the same ratio as the recurring costs (50/50 or by custody proportion).

## What Counts as "Recurring" vs. "Emergency"?

- **Recurring (split monthly)**: food, litter, toys, grooming supplies, scheduled routine checkups
- **Emergency (funded from the pool)**: a sudden injury, an unexpected illness, an urgent surgery
- **Individual optional**: if one person wants to buy an extra accessory or toy on their own initiative, it's not split unless agreed otherwise

## A Practical System for Organizing Shared Pet Ownership

### Step 1: Document a Simple Agreement From the Start
Define: the recurring cost split ratio, the emergency fund contribution amount, and the custody schedule if there is one.

### Step 2: Open a Dedicated Group for Pet Expenses
Use an app like Diviso to create a group between the two of you and log every expense and who paid it.

### Step 3: Log Every Vet Bill With Its Receipt
Even small routine checkups, to avoid losing track of the record over time.

### Step 4: Review the Fund's Balance Every Quarter
Confirm the accumulated amount is still sufficient, and adjust the monthly contribution if needed.

## Common Mistakes When Splitting Shared Pet Expenses

- **Not having an emergency fund at all**: forces both parties into a tense negotiation while the pet is sick
- **Not documenting the split ratio when custody time is uneven**: creates a sense of unfairness later
- **Forgetting to log small recurring expenses**: they pile up and get forgotten over time
- **Mixing optional personal purchases with shared expenses**: makes it hard to know each party's actual share

## How Diviso Helps Organize Shared Pet Expenses

- ✅ A dedicated group for the pet's expenses between the two of you
- ✅ Logs every vet bill
- ✅ Splits each expense equally or by percentages based on custody time
- ✅ A running record showing every expense since joint ownership began

## Frequently Asked Questions

### How do we split a sudden, unexpected vet bill?
It's best funded from a shared emergency fund built up through small advance monthly contributions, and if the bill exceeds the fund's balance, the difference is split using the same agreed ratio as the recurring costs.

### Are food and litter costs always split equally?
Usually yes if custody time is equal between both parties, but if the pet stays with one person longer, the ratio can be adjusted to reflect that instead of a plain equal split.

### How much should the monthly contribution to a pet emergency fund be?
There's no fixed number, but a small amount like 50 SAR per person monthly builds a reasonable balance within a few months that covers most common emergencies.

## Conclusion

Jointly owning a pet shouldn't turn into a financial dispute during a crisis. Split recurring costs fairly, build an emergency fund in advance, and let the app track everything transparently.

**Try Diviso now and organize your shared pet's expenses calmly and fairly.**
    `
  },
  {
    slug: "split-child-expenses-co-parents",
    title: "كيف يقسم الأبوان المنفصلان مصاريف الأطفال بعدل؟",
    titleEn: "How Should Separated or Divorced Parents Split Their Children's Expenses?",
    description: "دليل عملي لتقسيم مصاريف الأطفال بين الأبوين المنفصلين حسب نسبة الدخل بدل التقسيم المتساوي البحت، مع مثال حساب وتوضيح الفرق بين النفقة والمصاريف الإضافية.",
    descriptionEn: "A practical guide to splitting children's expenses between separated parents based on income proportion instead of a plain 50/50 split, with a worked example and the difference between child support and extra shared costs.",
    keywords: ["تقسيم مصاريف الأطفال بين الأبوين", "تقسيم النفقة حسب الدخل", "مصاريف الأطفال بعد الطلاق", "كيف نقسم مصاريف المدرسة", "تقسيم مصاريف الحضانة المشتركة", "نسبة مساهمة كل والد في المصاريف"],
    keywordsEn: ["how to split child expenses between divorced parents", "co-parenting expense splitting calculator", "proportional to income child cost sharing", "splitting school and medical costs after divorce", "shared custody expense tracker", "fair way to split kids expenses"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-13",
    content: `
## الإجابة المختصرة

الطريقة الأكثر عدلاً لتقسيم مصاريف الأطفال بين الأبوين المنفصلين هي **التقسيم بنسبة الدخل** بدل التقسيم المتساوي 50/50، بحيث يساهم كل والد بنسبة تعادل حصته من مجموع دخل الطرفين. هذا ينطبق على المصاريف المشتركة الإضافية (المدرسة، الطبية، الأنشطة) وليس النفقة الأساسية المحددة قضائياً أو باتفاق مسبق.

## ليش التقسيم بنسبة الدخل أعدل من 50/50؟

لو كان أحد الأبوين يكسب ضعف دخل الآخر، فالتقسيم المتساوي يشكّل عبئاً أكبر نسبياً على الطرف الأقل دخلاً:

- **العدالة النسبية**: كل والد يساهم بما يتناسب مع قدرته المالية الفعلية
- **الاستقرار للطفل**: يقلل النزاعات المالية المتكررة التي تؤثر على الطفل نفسياً
- **مرونة عند تغيّر الدخل**: يمكن تعديل النسبة إذا تغيّر دخل أحد الطرفين مستقبلاً

## كيف تحسب نسبة كل والد بدقة؟

### القاعدة
**نسبة الوالد = دخله ÷ (دخل الوالد الأول + دخل الوالد الثاني)**

### مثال عملي
الأب يكسب 12,000 ريال شهرياً، والأم تكسب 8,000 ريال شهرياً:

- **مجموع الدخل** = 12,000 + 8,000 = 20,000 ريال
- **نسبة الأب** = 12,000 ÷ 20,000 = 60%
- **نسبة الأم** = 8,000 ÷ 20,000 = 40%

لو كانت قسط مدرسة الطفل 2,000 ريال، فنصيب الأب = 2,000 × 0.60 = 1,200 ريال، ونصيب الأم = 2,000 × 0.40 = 800 ريال.

## ما الفرق بين النفقة والمصاريف الإضافية المشتركة؟

- **النفقة الأساسية**: مبلغ ثابت محدد باتفاق أو حكم قضائي لتغطية الاحتياجات الأساسية (سكن، طعام، ملابس يومية) — لا يخضع لهذا النوع من التقسيم النسبي عادة
- **المصاريف الإضافية المشتركة**: تكاليف غير متكررة أو متغيرة مثل الرسوم المدرسية، الفواتير الطبية غير المغطاة، الأنشطة الرياضية، المخيمات الصيفية — هذه هي التي يُطبّق عليها التقسيم بنسبة الدخل غالباً

## ما الذي يُعتبر "مصروفاً مشتركاً" وما الذي لا يُعتبر؟

- **مشترك (يُقسّم)**: رسوم المدرسة، الأدوات المدرسية، العلاج الطبي، النشاطات اللامنهجية المتفق عليها
- **شخصي (لا يُقسّم)**: مشتريات أثناء فترة حضانة أحد الوالدين فقط (ملابس اشتراها أحدهما بمبادرة شخصية، هدايا فردية) ما لم يتفقا على خلاف ذلك

## خطوات عملية لتنظيم تقسيم المصاريف

### الخطوة 1: اتفقا على طريقة التقسيم وثّقاها كتابياً
حددا: هل التقسيم بنسبة الدخل أم 50/50 أم نسبة أخرى متفق عليها؟ التوثيق يمنع الخلاف لاحقاً.

### الخطوة 2: حددا مسبقاً أي المصاريف تُعتبر مشتركة
اتفقا على قائمة واضحة (مدرسة، طبي، أنشطة) لتجنب الجدال عند كل مصروف جديد.

### الخطوة 3: استخدما أداة محايدة لتسجيل المصاريف
بدل الاعتماد على رسائل نصية متفرقة يصعب تتبعها، استخدم تطبيق مثل Diviso لإنشاء مجموعة مخصصة بينكما لتسجيل كل مصروف.

### الخطوة 4: سدّدا الأنصبة بانتظام
لا تتركا المصاريف تتراكم لأشهر — التسوية الدورية (شهرياً مثلاً) تقلل الاحتكاك.

### الخطوة 5: راجعا النسبة عند تغيّر الدخل
إذا تغيّر دخل أحد الطرفين بشكل ملحوظ، أعيدا حساب النسبة بنفس الصيغة.

## أخطاء شائعة عند تقسيم مصاريف الأطفال

- **الخلط بين النفقة الأساسية والمصاريف الإضافية**: يسبب التباساً حول ما يجب تقسيمه فعلاً
- **عدم توثيق طريقة التقسيم**: يخلق خلافاً متكرراً حول "كم نصيب كل واحد"
- **الاعتماد على الذاكرة أو الرسائل المتفرقة**: يصعّب إثبات من دفع ماذا لاحقاً
- **قرار أحد الطرفين منفرداً بأن مصروفاً معيناً "مشترك"**: يجب الاتفاق المسبق قبل الشراء لا بعده

## كيف يساعدكما Diviso في تنظيم مصاريف الأطفال؟

- ✅ إنشاء مجموعة محايدة مخصصة بين الوالدين لتتبع مصاريف الأطفال فقط
- ✅ تقسيم مخصص بنسبة الدخل أو أي نسبة أخرى متفق عليها
- ✅ تسجيل كل مصروف
- ✅ سجل شفاف يراه الطرفان بدلاً من التفاوض عبر الرسائل

## أسئلة شائعة

### هل يجب أن يدفع كل والد نصف مصاريف الطفل بالتساوي؟
ليس بالضرورة. الطريقة الأعدل غالباً هي التقسيم بنسبة دخل كل والد من مجموع دخل الطرفين، بحيث يساهم من يكسب أكثر بنسبة أكبر، ما لم يتفقا على تقسيم متساوٍ.

### هل النفقة القضائية هي نفسها المصاريف الإضافية المشتركة؟
لا، النفقة الأساسية مبلغ ثابت لتغطية الاحتياجات اليومية، بينما المصاريف الإضافية (مدرسة، طبية، أنشطة) بند منفصل يُقسّم عادة بنسبة الدخل بين الطرفين حسب اتفاقهما.

### كيف نتجنب الخلاف حول ما إذا كان مصروف معين "مشتركاً"؟
اتفقا مسبقاً على قائمة واضحة بأنواع المصاريف المشتركة قبل حدوثها، ووثّقا الاتفاق كتابياً، بدل مناقشة كل مصروف جديد بشكل منفصل بعد حدوثه.

## الخلاصة

تقسيم مصاريف الأطفال بين الأبوين المنفصلين لا يجب أن يكون مصدر توتر متكرر. اتفقا على نسبة عادلة، وثّقا القرار، واستخدما أداة شفافة تتابع كل مصروف بدل الجدال المستمر.

**جرب Diviso الآن ونظّم مصاريف أطفالكما بعدل وشفافية.**
    `,
    contentEn: `
## Quick Answer

The fairest way to split children's expenses between separated or divorced parents is **proportional-to-income splitting** instead of a plain 50/50 division, where each parent contributes a percentage equal to their share of the combined income. This applies to extra shared costs (school, medical, activities), not to a court-ordered or previously agreed base child support amount.

## Why Is Income-Proportional Splitting Fairer Than 50/50?

If one parent earns twice as much as the other, an equal split places a relatively heavier burden on the lower-earning parent:

- **Proportional fairness**: each parent contributes in line with their actual financial capacity
- **Stability for the child**: reduces recurring financial disputes that affect the child emotionally
- **Flexibility as income changes**: the ratio can be adjusted later if either parent's income changes

## How to Calculate Each Parent's Exact Percentage

### The Formula
**Parent's share = their income ÷ (parent A's income + parent B's income)**

### A Worked Example
The father earns 12,000 SAR monthly, and the mother earns 8,000 SAR monthly:

- **Combined income** = 12,000 + 8,000 = 20,000 SAR
- **Father's share** = 12,000 ÷ 20,000 = 60%
- **Mother's share** = 8,000 ÷ 20,000 = 40%

If the child's school tuition installment is 2,000 SAR, the father's share = 2,000 × 0.60 = 1,200 SAR, and the mother's share = 2,000 × 0.40 = 800 SAR.

## What's the Difference Between Child Support and Extra Shared Expenses?

- **Base child support**: a fixed amount set by agreement or court order to cover basic needs (housing, food, everyday clothing) — this usually isn't subject to this kind of proportional split
- **Extra shared expenses**: irregular or variable costs like school fees, medical bills not otherwise covered, sports activities, summer camps — this is what proportional-to-income splitting is usually applied to

## What Counts as a "Shared Expense" and What Doesn't?

- **Shared (split)**: school fees, school supplies, medical treatment, agreed-upon extracurricular activities
- **Personal (not split)**: purchases made during one parent's own custody time on their own initiative (clothes they bought, individual gifts), unless both parents agree otherwise

## A Practical System for Organizing Expense Splitting

### Step 1: Agree on the Splitting Method and Document It in Writing
Decide: income-proportional, 50/50, or another agreed ratio? Documenting it prevents later disputes.

### Step 2: Define in Advance Which Expenses Count as Shared
Agree on a clear list (school, medical, activities) to avoid arguing over every new expense.

### Step 3: Use a Neutral Tool to Log Expenses
Instead of relying on scattered text messages that are hard to track, use an app like Diviso to create a dedicated group between the two of you to log every expense.

### Step 4: Settle Shares Regularly
Don't let expenses pile up for months — periodic settlement (monthly, for example) reduces friction.

### Step 5: Revisit the Ratio When Income Changes
If either parent's income changes significantly, recalculate the percentage using the same formula.

## Common Mistakes When Splitting Children's Expenses

- **Confusing base child support with extra expenses**: causes confusion about what actually needs to be split
- **Not documenting the splitting method**: creates recurring disputes over "how much does each of us owe"
- **Relying on memory or scattered messages**: makes it hard to later prove who paid what
- **One parent unilaterally deciding an expense is "shared"**: agreement should happen before the purchase, not after

## How Diviso Helps Organize Children's Expenses

- ✅ Creates a neutral, dedicated group between parents to track only children's expenses
- ✅ Custom splitting by income ratio or any other agreed percentage
- ✅ Logs every expense
- ✅ A transparent record both parents can see, instead of negotiating over messages

## Frequently Asked Questions

### Should each parent pay exactly half of the child's expenses?
Not necessarily. The fairer approach is often to split expenses based on each parent's share of the combined income, so the higher earner contributes a larger percentage, unless both agree on an equal split.

### Is court-ordered child support the same as extra shared expenses?
No, base child support is a fixed amount covering daily needs, while extra expenses (school, medical, activities) are a separate category usually split by income proportion based on the parents' agreement.

### How do we avoid disputes over whether an expense counts as "shared"?
Agree in advance on a clear list of shared expense categories before they occur, and document the agreement in writing, instead of debating each new expense separately after it happens.

## Conclusion

Splitting children's expenses between separated parents shouldn't be a recurring source of tension. Agree on a fair ratio, document the decision, and use a transparent tool that tracks every expense instead of ongoing arguments.

**Try Diviso now and organize your children's expenses fairly and transparently.**
    `
  },
  {
    slug: "organize-office-coffee-snack-fund",
    title: "كيف تنظم صندوق القهوة والوجبات الخفيفة المشترك في المكتب؟",
    titleEn: "How to Organize a Shared Office Coffee and Snack Fund",
    description: "طريقة عملية لتنظيم صندوق مشترك للقهوة والوجبات الخفيفة بين الزملاء بمساهمة شهرية ثابتة بدل حساب كل استخدام، مع مثال حساب ومعالجة انضمام موظف جديد.",
    descriptionEn: "A practical way to run a shared office coffee and snack fund with a fixed monthly contribution instead of tracking every use, with a worked example and how to handle a new employee joining mid-month.",
    keywords: ["صندوق القهوة المشترك بالمكتب", "تنظيم مصاريف القهوة بين الزملاء", "اشتراك شهري لمستلزمات المكتب", "تقسيم تكلفة الوجبات الخفيفة بالعمل", "كم نصيبي في صندوق القهوة", "إدارة صندوق مصاريف المكتب"],
    keywordsEn: ["how to organize an office coffee fund", "splitting cost of office snacks with coworkers", "coffee fund tracker for coworkers", "shared office supplies contribution calculator", "monthly office pantry fund", "office coffee fund fair share"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-12",
    content: `
## الإجابة المختصرة

أفضل طريقة لتنظيم صندوق القهوة والوجبات الخفيفة المشترك بالمكتب هي مساهمة شهرية ثابتة من كل مشارك (وليس حساب كل كوب قهوة على حدة)، تُجمع في صندوق واحد يستخدمه شخص مسؤول لشراء المستلزمات، مع تتبع الرصيد المتبقي كل شهر. هذا يتجنب النقاشات المحرجة عن "مين يشرب قهوة أكثر" ويبسّط الإدارة لعدد كبير من الزملاء.

## ليش لا تُحسب كل استخدام على حدة؟

تتبع كل كوب قهوة أو كل قطعة بسكويت يستهلكها كل شخص أمر غير عملي:

- **صعوبة القياس الدقيقة**: من يقدر يحسب بالضبط كم كوب شرب كل زميل؟
- **يخلق جواً من الريبة**: تتبع دقيق لاستهلاك الزملاء يشعرهم بالحرج أو المراقبة
- **وقت إداري ضائع**: حساب كل استخدام يستغرق وقتاً أطول بكثير من فائدته

## كيف يعمل نظام المساهمة الشهرية الثابتة؟

### القاعدة
كل مشارك يدفع مبلغاً ثابتاً شهرياً (مثلاً 20 ريال)، بغض النظر عن استهلاكه الفعلي، ويُستخدم المجموع لشراء القهوة والسكر والحليب والوجبات الخفيفة المشتركة.

### مثال عملي
مكتب فيه 8 موظفين اشتركوا في صندوق القهوة بمساهمة 20 ريال شهرياً لكل واحد:

- **إجمالي الصندوق الشهري** = 20 × 8 = 160 ريال
- اشترى المسؤول عن الصندوق: قهوة، سكر، حليب، بسكويت بقيمة 140 ريال
- **الرصيد المتبقي** = 160 − 140 = 20 ريال، يُرحّل للشهر القادم

في الشهر التالي، يصبح الصندوق المتاح = 160 (مساهمات جديدة) + 20 (المتبقي) = 180 ريال، مما يعطي مرونة إذا زاد الاستهلاك أو أرادوا شراء شيء إضافي.

## ماذا لو لم يرغب الجميع بالمشاركة؟

اجعلوا الصندوق اختيارياً: من يشارك في المساهمة الشهرية له حق استخدام مستلزمات الصندوق، ومن لا يرغب لا يُجبر على الدفع ولا يُتوقع منه الاستخدام. هذا أعدل من فرض مساهمة إلزامية على من لا يشرب القهوة أصلاً.

## كيف تتعامل مع انضمام موظف جديد في منتصف الشهر؟

استخدم نفس منطق التقسيم بالتناسب: لو انضم موظف في اليوم 15 من شهر 30 يوماً، فمساهمته الأولى = 20 × (15 ÷ 30) = 10 ريال فقط، ثم يدفع المبلغ الكامل من الشهر التالي.

## خطوات عملية لإدارة صندوق المكتب

### الخطوة 1: حددوا مبلغ المساهمة الشهرية بالاتفاق الجماعي
اسألوا: كم نحتاج شهرياً لتغطية الاستهلاك المتوقع؟ ثم اقسموا على عدد المشاركين المتوقع.

### الخطوة 2: عيّنوا شخصاً مسؤولاً عن الشراء والتحصيل
شخص واحد يتولى الشراء الفعلي، لكن التحصيل يُفضّل أن يكون عبر تطبيق بدل جمع النقد يدوياً.

### الخطوة 3: سجّلوا كل عملية شراء بإيصالها
استخدم تطبيق مثل Diviso لتسجيل كل عملية شراء ومن دفعها، فتكون الأرصدة واضحة للجميع.

### الخطوة 4: راجعوا المساهمة كل ربع سنة
إذا زاد عدد المشاركين أو تغيّر الاستهلاك، عدّلوا المبلغ الشهري ليبقى كافياً بدون فائض كبير.

## أخطاء شائعة عند إدارة صندوق القهوة المشترك

- **عدم تحديد موعد ثابت للتحصيل الشهري**: يؤدي لتأخر المساهمات وتراكم الديون
- **خلط المشتريات الشخصية بمشتريات الصندوق**: يصعّب معرفة الرصيد الفعلي المتبقي
- **عدم الاحتفاظ بالإيصالات**: يخلق شكوكاً حول أين ذهبت الفلوس
- **إجبار الجميع على المشاركة حتى من لا يستخدم الصندوق**: يخلق استياءً غير ضروري

## كيف يساعدك Diviso في إدارة صندوق المكتب؟

- ✅ دعوة الزملاء المشاركين برابط واحد
- ✅ تسجيل الدفع وتأكيد الاستلام لكل مساهمة
- ✅ تسجيل كل عملية شراء كمصروف
- ✅ أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## أسئلة شائعة

### هل يجب حساب كل كوب قهوة يشربه كل موظف؟
لا، الأفضل استخدام مساهمة شهرية ثابتة بدل تتبع الاستهلاك الفردي، لأن الحساب الدقيق غير عملي ويخلق جواً محرجاً بين الزملاء.

### كم يجب أن تكون المساهمة الشهرية في صندوق القهوة؟
لا يوجد رقم ثابت — احسبوا متوسط تكلفة المستلزمات الشهرية (قهوة، حليب، سكر، وجبات خفيفة) واقسموها على عدد المشاركين المتوقع، مع هامش بسيط للاستهلاك الإضافي.

### كيف تُحسب مساهمة موظف انضم في منتصف الشهر؟
اقسم المساهمة الشهرية الكاملة على عدد أيام الشهر للحصول على المعدل اليومي، ثم اضربه في عدد الأيام المتبقية من الشهر منذ تاريخ انضمامه.

## الخلاصة

صندوق القهوة المشترك بالمكتب لا يحتاج تعقيداً أو حساباً دقيقاً لكل استخدام. حددوا مساهمة شهرية ثابتة، عيّنوا مسؤولاً للشراء، ودعوا التطبيق يتابع الرصيد بشفافية للجميع.

**جرب Diviso الآن ونظّم صندوق القهوة المشترك في مكتبك بسهولة.**
    `,
    contentEn: `
## Quick Answer

The best way to run a shared office coffee and snack fund is a fixed monthly contribution from each participant (not tracking every single cup of coffee), pooled into one fund that a designated person uses to buy supplies, with the remaining balance tracked each month. This avoids awkward arguments over "who drinks more coffee" and keeps management simple for a large group of coworkers.

## Why Not Track Every Individual Use?

Tracking every cup of coffee or every cookie each person consumes is impractical:

- **Hard to measure accurately**: who can precisely count how many cups each coworker drank?
- **Creates an atmosphere of suspicion**: closely tracking coworkers' consumption feels awkward or like surveillance
- **Wastes administrative time**: calculating every single use takes far more effort than it's worth

## How Does the Fixed Monthly Contribution System Work?

### The Rule
Each participant pays a fixed amount monthly (say, 20 SAR), regardless of their actual consumption, and the total is used to buy coffee, sugar, milk, and shared snacks.

### A Worked Example
An office with 8 employees who join the coffee fund, each contributing 20 SAR monthly:

- **Total monthly fund** = 20 × 8 = 160 SAR
- The fund manager buys coffee, sugar, milk, and cookies worth 140 SAR
- **Remaining balance** = 160 − 140 = 20 SAR, carried over to next month

The following month, the available fund becomes = 160 (new contributions) + 20 (leftover) = 180 SAR, giving flexibility if consumption increases or the group wants to buy something extra.

## What If Not Everyone Wants to Participate?

Make the fund opt-in: whoever contributes monthly has the right to use the fund's supplies, and whoever doesn't want to isn't forced to pay and isn't expected to use it. This is fairer than requiring a mandatory contribution from someone who doesn't drink coffee at all.

## How to Handle a New Employee Joining Mid-Month

Use the same proration logic: if an employee joins on day 15 of a 30-day month, their first contribution = 20 × (15 ÷ 30) = 10 SAR only, then they pay the full amount starting the following month.

## A Practical System for Managing the Office Fund

### Step 1: Agree on the Monthly Contribution Amount as a Group
Ask: how much do we need monthly to cover expected consumption? Then divide it by the expected number of participants.

### Step 2: Assign One Person to Handle Purchasing and Collection
One person handles the actual buying, but collection should go through an app rather than gathering cash manually.

### Step 3: Log Every Purchase With Its Receipt
Use an app like Diviso to log every purchase and who paid it, so balances stay clear for everyone.

### Step 4: Review the Contribution Every Quarter
If the number of participants or consumption changes, adjust the monthly amount to stay sufficient without a large surplus.

## Common Mistakes When Managing a Shared Coffee Fund

- **Not setting a fixed monthly collection date**: leads to delayed contributions and piling debts
- **Mixing personal purchases with fund purchases**: makes it hard to know the actual remaining balance
- **Not keeping receipts**: creates doubts about where the money went
- **Forcing everyone to participate even those who don't use the fund**: creates unnecessary resentment

## How Diviso Helps Manage an Office Fund

- ✅ Invite participating coworkers with one link
- ✅ Record each contribution and confirm receipt
- ✅ Logs every purchase as an expense
- ✅ Clear balances: who owes whom

## Frequently Asked Questions

### Should every employee's coffee consumption be tracked individually?
No, it's better to use a fixed monthly contribution instead of tracking individual consumption, since precise tracking is impractical and creates an awkward atmosphere among coworkers.

### How much should the monthly contribution to a coffee fund be?
There's no fixed number — calculate the average monthly cost of supplies (coffee, milk, sugar, snacks) and divide it by the expected number of participants, with a small margin for extra consumption.

### How is a new employee's contribution calculated if they join mid-month?
Divide the full monthly contribution by the number of days in the month to get a daily rate, then multiply it by the number of days remaining in the month since their join date.

## Conclusion

A shared office coffee fund doesn't need complexity or precise tracking of every use. Set a fixed monthly contribution, assign someone to handle purchasing, and let the app track the balance transparently for everyone.

**Try Diviso now and organize your office's shared coffee fund with ease.**
    `
  },
  {
    slug: "split-road-trip-rental-car-costs",
    title: "كيف تقسم تكلفة رحلة برية بسيارة مستأجرة مع الأصدقاء؟",
    titleEn: "How to Split the Cost of a Road Trip in a Rented Car With Friends",
    description: "طريقة عادلة لتقسيم تكلفة استئجار السيارة والبنزين والرسوم في الرحلة البرية الجماعية، مع توضيح من يدفع التأمين المسترد وكيف تتعامل مع أكثر من سيارة.",
    descriptionEn: "A fair way to split rental car, fuel, and toll costs on a group road trip, including who covers the refundable deposit and how to handle a trip with more than one car.",
    keywords: ["تقسيم تكلفة الرحلة البرية", "تقسيم إيجار السيارة بين الأصدقاء", "من يدفع تأمين السيارة المستأجرة", "تقسيم مصاريف البنزين والرسوم", "حساب تكلفة الرحلة بسيارة واحدة", "تقسيم تكلفة رحلة السيارة الجماعية"],
    keywordsEn: ["how to split rental car costs road trip", "splitting gas and tolls with friends", "who pays rental car deposit group trip", "road trip cost calculator per person", "fair way to split road trip expenses", "group road trip cost splitter"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-11",
    content: `
## الإجابة المختصرة

في الرحلة البرية بسيارة مستأجرة واحدة، تُقسّم التكلفة الإجمالية (إيجار السيارة + البنزين + الرسوم + مواقف السيارات) بالتساوي على جميع المسافرين، بغض النظر عن اسم من استأجر السيارة رسمياً، لأن الاستئجار باسم شخص واحد مجرد إجراء قانوني وليس مؤشراً على من استفاد أكثر. أما التأمين أو الوديعة القابلة للاسترداد، فيُجمع مقدماً من الجميع ويُعاد توزيعها بعد انتهاء الرحلة.

## ليش لا يتحمل المستأجر الرسمي تكلفة أكبر؟

استئجار السيارة يتطلب رخصة قيادة وبطاقة ائتمانية باسم شخص واحد، لكن هذا لا يعني أنه استفاد أكثر من الرحلة:

- **الجميع يستخدم السيارة بنفس القدر**: كل المسافرين يركبون نفس السيارة ويستفيدون من نفس الرحلة
- **المستأجر يتحمل مسؤولية إضافية**: المسؤولية القانونية والتأمين تقع عليه، فمن غير العدل أن يتحمل تكلفة أكبر أيضاً
- **الدفع المسبق لا يعني الاستحقاق**: من دفع بطاقته عند الحجز يجب أن يُعاد له المبلغ فوراً من البقية، لا أن يبقى الدين معلقاً لنهاية الرحلة

## كيف تحسب نصيب كل شخص بدقة؟

### القاعدة
**نصيب كل شخص = (إيجار السيارة + البنزين + الرسوم + المواقف) ÷ عدد المسافرين**

### مثال عملي
رحلة برية لـ4 أصدقاء لمدة 3 أيام:
- إيجار السيارة: 450 ريال
- البنزين: 300 ريال
- رسوم الطرق: 40 ريال
- مواقف السيارات: 60 ريال

**التكلفة الإجمالية** = 450 + 300 + 40 + 60 = 850 ريال

**نصيب كل شخص** = 850 ÷ 4 = 212.5 ريال

بغض النظر عن مين استأجر السيارة باسمه أو مين دفع البنزين في كل محطة — التكلفة الإجمالية تُقسّم بالتساوي على الأربعة.

## كيف تتعامل مع التأمين أو الوديعة المستردة؟

- **اجمعوها مع باقي التكلفة من البداية**: لا تتركوها على عاتق المستأجر وحده
- **سجّلوها كبند منفصل**: لأنها تُرد لاحقاً، بعكس الإيجار والبنزين اللذين يُعتبران تكلفة نهائية
- **وزّعوها فوراً بعد استردادها**: خلال أيام من انتهاء الرحلة، لا تتركوها معلقة

## ماذا لو احتجتم أكثر من سيارة؟

### الطريقة الأعدل: تجميع كل التكاليف ثم القسمة على الجميع
لو استأجرتم سيارتين لمجموعة من 8 أشخاص، اجمعوا تكلفة السيارتين معاً (إيجار + بنزين + رسوم لكل منهما)، ثم اقسموا المجموع الكلي على 8 أشخاص بالتساوي، بدل تقسيم كل سيارة على ركابها فقط.

### ليش هذا أعدل من التقسيم لكل سيارة على حدة؟
لأن اختيار من يركب في أي سيارة عشوائي غالباً، وقد تكون إحدى السيارتين أوفر من الأخرى (نوع أصغر، استهلاك بنزين أقل). التجميع يمنع أن يدفع ركاب السيارة الأرخص أقل من ركاب السيارة الأغلى بدون سبب منطقي.

## كيف تتعامل مع اختلاف مدة الحضور؟

لو انضم شخص للرحلة يوماً واحداً فقط من أصل ثلاثة أيام، يمكن تعديل نصيبه بنفس منطق "التكلفة لكل يوم-شخص": اجمعوا إجمالي أيام-الأشخاص، ثم احسبوا التكلفة لكل يوم-شخص، واضربوها بعدد أيام كل فرد الفعلية.

## خطوات عملية لتنظيم تكلفة الرحلة البرية

### الخطوة 1: اتفقوا على المستأجر مسبقاً
حددوا من سيحجز باسمه، واتفقوا على تحصيل التكلفة الكاملة من الجميع قبل الحجز أو فوراً بعده.

### الخطوة 2: سجّلوا كل مصروف فور حدوثه
البنزين، الرسوم، المواقف — سجّلوها فور حدوثها في تطبيق مثل Diviso بدل جمع الفواتير للنهاية.

### الخطوة 3: افصلوا الوديعة المستردة عن باقي التكلفة
تتبعوها كبند منفصل حتى تعرفوا بالضبط كم يجب أن يُرد وكيف يُوزّع.

### الخطوة 4: سوّوا الحساب فور استرداد الوديعة
لا تؤجلوا التسوية النهائية أكثر من أسبوع بعد انتهاء الرحلة.

## أخطاء شائعة عند تقسيم تكلفة الرحلة البرية

- **تحميل المستأجر الرسمي تكلفة أكبر**: غير منطقي، فهو يتحمل المسؤولية القانونية أصلاً بدون فائدة إضافية
- **تقسيم كل سيارة على ركابها فقط**: يخلق فروقات غير عادلة إذا اختلفت كفاءة السيارتين
- **نسيان فصل الوديعة عن التكلفة النهائية**: يصعّب معرفة المبلغ الفعلي المستحق لكل شخص
- **تأجيل التسوية لنهاية الرحلة**: يجعل المستأجر يتحمل العبء المالي لأيام أو أسابيع بدون داعٍ

## كيف يساعدك Diviso في تقسيم تكلفة الرحلة البرية؟

- ✅ تسجيل إيجار السيارة والبنزين والرسوم كبنود منفصلة أو مجمعة حسب رغبتكم
- ✅ تجميع تكلفة أكثر من سيارة وتقسيمها بالتساوي على كل المسافرين
- ✅ سجل واضح يوضح من دفع الحجز الأولي ومن عليه نصيبه

## أسئلة شائعة

### هل يدفع الشخص الذي استأجر السيارة باسمه تكلفة أقل؟
لا، الاستئجار باسم شخص واحد إجراء قانوني فقط ولا يعني استفادة أكبر من الرحلة. التكلفة الإجمالية تُقسّم بالتساوي على جميع المسافرين بغض النظر عن اسم المستأجر.

### كيف نقسم التكلفة إذا استأجرنا سيارتين لمجموعة كبيرة؟
اجمعوا تكلفة السيارتين معاً (إيجار وبنزين ورسوم) ثم اقسموا المجموع الكلي بالتساوي على جميع المسافرين، بدل تقسيم كل سيارة على ركابها فقط، لتجنب الفروقات الناتجة عن اختلاف كفاءة السيارتين.

### هل الوديعة المستردة تُحسب ضمن تكلفة الرحلة النهائية؟
لا، الوديعة تُجمع مقدماً كجزء من المبلغ المطلوب للحجز، لكنها تبقى بنداً منفصلاً لأنها تُرد لاحقاً، بعكس إيجار السيارة والبنزين اللذين يُعتبران تكلفة نهائية للرحلة.

## الخلاصة

تقسيم تكلفة الرحلة البرية بسيارة مستأجرة يجب أن يعتمد على من استفاد من الرحلة، لا على اسم المستأجر الرسمي. اجمعوا كل التكاليف، وزّعوها بالتساوي، وسوّوا الحساب فور استرداد الوديعة.

**جرب Diviso الآن وقسّم تكلفة رحلتكم البرية القادمة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

For a road trip in one rented car, the total cost (rental fee + fuel + tolls + parking) should be split equally among all travelers, regardless of whose name is on the rental agreement, since renting under one person is just a legal formality, not an indicator of who benefited more. The refundable deposit or insurance excess should be collected upfront from everyone and redistributed after the trip ends.

## Why Shouldn't the Official Renter Pay More?

Renting a car requires a driver's license and credit card under one person's name, but that doesn't mean they benefited more from the trip:

- **Everyone uses the car equally**: all travelers ride in the same car and benefit from the same trip
- **The renter takes on extra responsibility**: the legal liability and insurance fall on them, so it's unfair for them to also carry a bigger financial share
- **Paying upfront isn't the same as owing more**: whoever's card was charged at booking should be reimbursed immediately by the rest, not left carrying the debt until the trip ends

## How to Calculate Each Person's Exact Share

### The Formula
**Each person's share = (rental fee + fuel + tolls + parking) ÷ number of travelers**

### A Worked Example
A 3-day road trip for 4 friends:
- Car rental: 450 SAR
- Fuel: 300 SAR
- Toll fees: 40 SAR
- Parking: 60 SAR

**Total cost** = 450 + 300 + 40 + 60 = 850 SAR

**Each person's share** = 850 ÷ 4 = 212.5 SAR

Regardless of who rented the car under their name or who paid for gas at each stop — the total cost is split equally among all four.

## How to Handle the Refundable Deposit

- **Collect it together with the rest of the cost from the start**: don't leave it solely on the renter's shoulders
- **Log it as a separate line item**: since it's refunded later, unlike the rental fee and fuel, which are final costs
- **Redistribute it immediately once refunded**: within days of the trip ending, don't leave it pending

## What If You Need More Than One Car?

### The Fairest Method: Pool All Costs, Then Split Among Everyone
If you rent two cars for a group of 8, add up both cars' costs together (rental + fuel + tolls for each), then split that combined total equally among all 8 people, instead of splitting each car's cost only among its own riders.

### Why Is This Fairer Than Splitting Per Car?
Because who ends up in which car is often random, and one car might be more economical than the other (a smaller model, lower fuel consumption). Pooling prevents the cheaper car's riders from paying less than the pricier car's riders for no logical reason.

## How to Handle Different Lengths of Participation

If someone joins the trip for just one day out of three, their share can be adjusted using the same "cost per person-day" logic: calculate total person-days, work out the cost per person-day, and multiply it by each individual's actual number of days.

## A Practical System for Organizing Road Trip Costs

### Step 1: Agree on the Renter in Advance
Decide who will book under their name, and agree to collect the full cost from everyone before or immediately after booking.

### Step 2: Log Every Expense as It Happens
Fuel, tolls, parking — log them right away in an app like Diviso instead of collecting receipts until the end.

### Step 3: Separate the Refundable Deposit From the Rest of the Cost
Track it as a distinct line item so you know exactly how much should come back and how to redistribute it.

### Step 4: Settle Up as Soon as the Deposit Is Refunded
Don't delay the final settlement more than a week after the trip ends.

## Common Mistakes When Splitting Road Trip Costs

- **Making the official renter pay a bigger share**: illogical, since they already carry the legal liability with no extra benefit
- **Splitting each car's cost only among its own riders**: creates unfair differences if the two cars have different efficiency
- **Forgetting to separate the deposit from the final cost**: makes it hard to know each person's actual amount owed
- **Delaying settlement until the trip ends**: leaves the renter carrying the financial burden for days or weeks unnecessarily

## How Diviso Helps Split Road Trip Costs

- ✅ Logs the rental fee, fuel, and tolls as separate or combined line items, however you prefer
- ✅ Pools the cost of more than one car and splits it equally among all travelers
- ✅ A clear record of who paid the initial booking and who still owes their share

## Frequently Asked Questions

### Does the person who rented the car under their name pay less?
No, renting under one name is just a legal formality and doesn't mean they benefited more from the trip. The total cost is split equally among all travelers regardless of whose name is on the rental agreement.

### How do we split the cost if we rented two cars for a large group?
Add both cars' costs together (rental, fuel, and tolls) and then split that combined total equally among all travelers, instead of splitting each car's cost only among its own riders, to avoid differences caused by the two cars' different efficiency.

### Is the refundable deposit included in the trip's final cost?
No, the deposit is collected upfront as part of the amount needed for booking, but it stays a separate line item since it's refunded later, unlike the car rental and fuel, which are final trip costs.

## Conclusion

Splitting the cost of a road trip in a rented car should be based on who benefited from the trip, not on whose name is on the rental agreement. Pool all the costs, split them equally, and settle up as soon as the deposit is refunded.

**Try Diviso now and split your next road trip's costs with complete fairness.**
    `
  },
  {
    slug: "split-grocery-costco-run-roommates",
    title: "كيف تقسم تكلفة تسوق البقالة (كوستكو) بين شركاء السكن بعدل؟",
    titleEn: "How to Split a Shared Grocery or Costco Run Cost Fairly Between Roommates",
    description: "طريقة عادلة لتقسيم فاتورة التسوق الجماعي بين شركاء السكن: المستلزمات المشتركة تُقسّم بالتساوي، والأصناف الشخصية يدفعها من طلبها فقط. مثال حساب عملي.",
    descriptionEn: "A fair way to split a shared grocery or Costco run between roommates: communal household items split equally, personal items paid individually. A worked example.",
    keywords: ["تقسيم تكلفة البقالة بين الشركاء", "تقسيم فاتورة كوستكو", "من يدفع مستلزمات المنزل المشتركة", "تقسيم مصاريف التسوق الجماعي", "كم نصيبي من فاتورة البقالة", "تقسيم الأصناف المشتركة والشخصية"],
    keywordsEn: ["how to split grocery costs with roommates", "splitting costco run cost between roommates", "shared grocery shopping fair split", "who pays for shared pantry items", "split household supplies cost roommates", "grocery bill splitter for roommates"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-10",
    content: `
## الإجابة المختصرة

عند تسوق البقالة الجماعي (كوستكو أو أي سوبرماركت)، الطريقة الأعدل هي فصل الفاتورة إلى قسمين: **المستلزمات المشتركة** (مناديل، مواد تنظيف، أرز، زيت، قهوة) التي يستفيد منها الجميع وتُقسّم بالتساوي على عدد شركاء السكن، و**الأصناف الشخصية** (وجبات خفيفة معينة، مستلزمات شخصية) التي يدفعها فقط من طلبها ولا تُقسّم على الباقين.

## ليش لا تُقسّم فاتورة البقالة كاملة بالتساوي؟

فاتورة التسوق الجماعي تحتوي عادة على نوعين مختلفين من الأصناف:

- **أصناف يستخدمها الجميع**: ورق التواليت، سائل الأطباق، الأرز، الزيت، القهوة، مواد التنظيف
- **أصناف شخصية يستهلكها شخص واحد فقط**: نوع معين من الوجبات الخفيفة، منتجات عناية شخصية، مكملات غذائية

لو قسّمتم الفاتورة كاملة بالتساوي، سيدفع من لا يستخدم صنفاً شخصياً معيناً نصيباً من تكلفته، وهذا غير عادل ويخلق استياءً متكرراً.

## كيف تفصل الفاتورة إلى قسمين بدقة؟

### الخطوة 1: صنّفوا كل صنف عند الدفع
أثناء التسوق أو عند مراجعة الفاتورة، حددوا لكل صنف: "مشترك" أم "شخصي".

### الخطوة 2: اجمعوا تكلفة الأصناف المشتركة فقط
هذا المجموع يُقسّم بالتساوي على عدد شركاء السكن، بغض النظر عمّن ذهب للتسوق فعلياً.

### الخطوة 3: حمّلوا كل صنف شخصي على من طلبه
لا يُقسّم، بل يُضاف بالكامل لحساب الشخص الذي طلبه فقط.

### مثال عملي
رحلة تسوق لكوستكو بفاتورة إجمالية 450 ريال، بين 3 شركاء سكن (أحمد، سارة، خالد):

**الأصناف المشتركة** (ورق تواليت، أرز، زيت، قهوة، مواد تنظيف) = 300 ريال
**الأصناف الشخصية**:
- أحمد: بروتين بار خاص به = 60 ريال
- سارة: وجبات خفيفة ومستلزمات عناية شخصية = 90 ريال
- خالد: لم يطلب أصنافاً شخصية هذه المرة = 0 ريال

**نصيب كل واحد من الأصناف المشتركة** = 300 ÷ 3 = 100 ريال

**الحساب النهائي**:
- أحمد يدفع: 100 (نصيبه من المشترك) + 60 (شخصي) = 160 ريال
- سارة تدفع: 100 + 90 = 190 ريال
- خالد يدفع: 100 + 0 = 100 ريال

**التحقق**: 160 + 190 + 100 = 450 ريال، مطابق تماماً للفاتورة الإجمالية.

## ماذا لو كان أحد الشركاء نباتياً أو له نظام غذائي خاص؟

الأصناف الغذائية الخاصة بنظام معين (بروتين نباتي، منتجات خالية من الغلوتين) تُصنّف كأصناف شخصية إذا لم يستخدمها باقي الشركاء، حتى لو كانت من فئة "طعام" التي تبدو مشتركة عادة.

## من يذهب للتسوق فعلياً؟

طريقة الدفع لا تتغير بغض النظر عمّن قاد السيارة أو دفع في الكاشير — الشخص الذي دفع الفاتورة يُسجّلها في التطبيق، ثم يُحصّل نصيب كل شخص حسب التصنيف، لا حسب من كان حاضراً في المتجر.

## خطوات عملية لتنظيم تسوق البقالة الجماعي

### الخطوة 1: اتفقوا على قائمة الأصناف المشتركة الثابتة
حددوا مسبقاً أي فئات تُعتبر مشتركة دائماً (تنظيف، مستلزمات مطبخ أساسية) لتسريع التصنيف كل مرة.

### الخطوة 2: صوّروا الفاتورة فور الشراء
تساعد على مراجعة الأصناف وتصنيفها بدقة لاحقاً بدل الاعتماد على الذاكرة.

### الخطوة 3: سجّلوا الفاتورة في تطبيق تقسيم فوراً
استخدم تطبيق مثل Diviso لتسجيل الأصناف المشتركة كمصروف مقسّم بالتساوي، والأصناف الشخصية كمصروف فردي لكل شخص.

### الخطوة 4: راجعوا القائمة المشتركة كل بضعة أشهر
إذا تغيّرت احتياجات المنزل، عدّلوا تصنيف الأصناف حسب الاستخدام الفعلي.

## أخطاء شائعة عند تقسيم فاتورة البقالة

- **تقسيم الفاتورة كاملة بالتساوي بدون تصنيف**: يظلم من لا يستخدم الأصناف الشخصية لغيره
- **عدم توثيق التصنيف عند الشراء**: يصعب تذكر أي الأصناف كانت شخصية بعد أيام
- **الخلط بين "من دفع" و"من يستحق"**: الشخص الذي دفع الكاشير قد يستحق أقل أو أكثر حسب التصنيف
- **تجاهل مراجعة الفاتورة قبل التسجيل**: يؤدي لتصنيف خاطئ يصعب تعديله لاحقاً

## كيف يساعدك Diviso في تقسيم فاتورة البقالة؟

- ✅ تسجيل الأصناف المشتركة كمصروف مقسّم بالتساوي على شركاء السكن
- ✅ تسجيل الأصناف الشخصية كمصروف فردي محمّل على شخص واحد فقط
- ✅ حساب تلقائي دقيق لنصيب كل شخص من الفاتورة المجمّعة
- ✅ سجل تراكمي لكل رحلات التسوق الجماعي مع نفس المجموعة
- ✅ تسجيل الدفع وتأكيد الاستلام بعد كل رحلة بدل تراكم عدة فواتير

## أسئلة شائعة

### هل تُقسّم فاتورة البقالة كاملة بالتساوي بين شركاء السكن؟
لا، الأعدل تقسيم الأصناف المشتركة فقط (تنظيف، مستلزمات أساسية) بالتساوي، بينما تُحمّل الأصناف الشخصية على من طلبها فقط دون تقسيمها على الباقين.

### كيف أصنّف الأصناف المشتركة من الشخصية؟
اسأل: هل يستخدم هذا الصنف كل شركاء السكن بشكل منتظم (كمواد التنظيف والأرز)؟ إذا كانت الإجابة نعم فهو مشترك، وإذا كان يخص شخصاً واحداً فقط فهو شخصي.

### من يدفع فاتورة الكاشير إذا ذهب شخص واحد للتسوق؟
لا فرق — الشخص الذي دفع يُسجّل الفاتورة كاملة في التطبيق، ثم يُحصّل نصيب كل شخص حسب تصنيف الأصناف المشتركة والشخصية، بغض النظر عمّن كان حاضراً في المتجر.

## الخلاصة

تسوق البقالة الجماعي لا يحتاج تعقيداً إذا فصلتم الأصناف المشتركة عن الشخصية من البداية. صنّفوا، سجّلوا فوراً، ودعوا التطبيق يحسب نصيب كل شخص بدقة.

**جرب Diviso الآن وقسّم فاتورة البقالة القادمة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

For a shared grocery or Costco run, the fairest approach is to split the bill into two parts: **communal household items** (paper towels, cleaning supplies, rice, oil, coffee) that everyone benefits from, split equally among all roommates, and **personal items** (specific snacks, personal care products) paid entirely by whoever requested them, without dividing that cost among the rest.

## Why Not Split the Whole Grocery Bill Equally?

A shared shopping trip usually mixes two different kinds of items:

- **Items everyone uses**: toilet paper, dish soap, rice, oil, coffee, cleaning supplies
- **Personal items only one person consumes**: a specific snack, personal care products, supplements

If you split the entire bill equally, whoever doesn't use a particular personal item still ends up paying a share of its cost, which is unfair and creates recurring resentment.

## How to Split the Bill Into Two Parts Precisely

### Step 1: Categorize Every Item at Checkout
While shopping or reviewing the receipt, mark each item as either "shared" or "personal."

### Step 2: Add Up the Shared Items Only
This subtotal gets split equally among all roommates, regardless of who actually went shopping.

### Step 3: Bill Each Personal Item to Whoever Requested It
It's not split — the full amount goes entirely to that one person's tab.

### A Worked Example
A Costco run with a total bill of 450 SAR, among 3 roommates (Ahmed, Sara, Khaled):

**Shared items** (toilet paper, rice, oil, coffee, cleaning supplies) = 300 SAR
**Personal items**:
- Ahmed: his own protein bars = 60 SAR
- Sara: snacks and personal care products = 90 SAR
- Khaled: didn't request any personal items this time = 0 SAR

**Each person's share of the shared items** = 300 ÷ 3 = 100 SAR

**Final calculation**:
- Ahmed pays: 100 (shared share) + 60 (personal) = 160 SAR
- Sara pays: 100 + 90 = 190 SAR
- Khaled pays: 100 + 0 = 100 SAR

**Check**: 160 + 190 + 100 = 450 SAR, matching the total bill exactly.

## What If a Roommate Is Vegetarian or Has a Special Diet?

Food items tied to a specific diet (vegetarian protein, gluten-free products) should be categorized as personal if the other roommates don't use them, even though they fall under "food," which usually seems communal.

## Who Actually Goes to the Store?

The payment method doesn't change based on who drove or paid at checkout — whoever paid logs the full receipt in the app, and each person's share is then calculated based on the item categorization, not on who was physically present at the store.

## A Practical System for Organizing Shared Grocery Runs

### Step 1: Agree on a Standing List of Shared Categories
Decide in advance which categories are always considered shared (cleaning, basic kitchen essentials) to speed up categorization every time.

### Step 2: Photograph the Receipt Right After Purchasing
It helps review and categorize items accurately later instead of relying on memory.

### Step 3: Log the Receipt in a Splitting App Immediately
Use an app like Diviso to log shared items as an expense split equally, and personal items as an individual expense billed to one person.

### Step 4: Review the Shared List Every Few Months
If the household's needs change, adjust the item categorization based on actual usage.

## Common Mistakes When Splitting a Grocery Bill

- **Splitting the whole bill equally without categorizing**: unfairly charges people for items they don't use
- **Not documenting the categorization at purchase time**: makes it hard to remember which items were personal days later
- **Confusing "who paid" with "who owes"**: whoever paid at checkout may owe less or more depending on the categorization
- **Skipping a receipt review before logging**: leads to miscategorization that's hard to fix later

## How Diviso Helps Split a Grocery Bill

- ✅ Logs shared items as an expense split equally among roommates
- ✅ Logs personal items as an individual expense billed to just one person
- ✅ Accurate automatic calculation of each person's share of the combined bill
- ✅ A running record of every shared shopping trip with the same group
- ✅ Record each payment and confirm receipt after every trip instead of letting several receipts pile up

## Frequently Asked Questions

### Should the whole grocery bill be split equally among roommates?
No, it's fairer to split only the shared items (cleaning supplies, basic essentials) equally, while personal items are billed entirely to whoever requested them, without dividing that cost among the rest.

### How do I categorize shared items versus personal ones?
Ask: does every roommate regularly use this item (like cleaning supplies and rice)? If yes, it's shared. If it belongs to just one person, it's personal.

### Who pays the checkout bill if only one roommate goes shopping?
It doesn't matter — whoever paid logs the full receipt in the app, and each person's share is then calculated based on the shared and personal item categorization, regardless of who was physically at the store.

## Conclusion

Shared grocery shopping doesn't need to be complicated if you separate shared items from personal ones from the start. Categorize, log immediately, and let the app calculate each person's exact share.

**Try Diviso now and split your next grocery bill with complete fairness.**
    `
  },
  {
    slug: "split-moving-costs-with-roommates",
    title: "كيف تقسم تكلفة نقل العفش عند الانتقال مع شركاء السكن؟",
    titleEn: "How to Split Moving Costs (Truck Rental, Movers) With New Roommates",
    description: "طريقة عادلة لتقسيم تكلفة استئجار شاحنة النقل والعمال بين شركاء السكن الجدد، حسب حجم عفش كل شخص بدل التقسيم المتساوي البحت، مع مثال حساب عملي.",
    descriptionEn: "A fair way to split truck rental and movers' costs among new roommates based on each person's volume of belongings instead of a plain equal split, with a worked example.",
    keywords: ["تقسيم تكلفة نقل العفش", "تقسيم فلوس شاحنة النقل بين الشركاء", "كم نصيبي من تكلفة النقل", "تقسيم أجرة العمال عند الانتقال", "مصاريف الانتقال مع شركاء السكن", "تقسيم تكلفة شاحنة نقل الأثاث"],
    keywordsEn: ["how to split moving costs with roommates", "splitting truck rental cost between roommates", "who pays for movers when moving in together", "fair way to split moving expenses", "moving cost calculator roommates", "split furniture moving cost by volume"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-09",
    updatedDate: "2026-12-27",
    content: `
## الإجابة المختصرة

عند الانتقال المشترك مع شركاء سكن جدد، الطريقة الأعدل لتقسيم تكلفة شاحنة النقل والعمال هي التقسيم حسب **حجم عفش كل شخص** (نسبة المساحة التي يشغلها في الشاحنة)، وليس التقسيم المتساوي البحت. من ينقل غرفة نوم كاملة يدفع أكثر ممن ينقل بضعة صناديق فقط.

## ليش التقسيم المتساوي غير عادل هنا؟

تكلفة النقل ليست كمصروف عادي يستفيد منه الجميع بالتساوي:

- **اختلاف كبير في حجم العفش**: أحدهم قادم بغرفة نوم كاملة، وآخر قادم من استوديو صغير ببضعة صناديق
- **رحلات متعددة أو شاحنة أكبر**: كلما زاد حجم العفش الكلي، زادت تكلفة الشاحنة أو عدد الرحلات
- **وقت العمال**: تفريغ وتحميل غرفة كاملة يستغرق وقتاً أطول من صندوقين، وأجرة العمال غالباً بالساعة

## متى يكفي التقسيم المتساوي؟

- **الجميع ينتقل بحجم عفش متقارب**: لو كلكم قادمين من استوديوهات بأحجام متشابهة
- **رحلة واحدة قصيرة بأجرة ثابتة بغض النظر عن الحجم**: بعض شركات النقل تُسعّر بالرحلة لا بالحجم

## كيف تحسب التقسيم حسب الحجم بدقة؟

### القاعدة
1. قدّروا نسبة مساحة الشاحنة التي يشغلها عفش كل شخص (تقدير تقريبي كافٍ، لا حاجة لقياس دقيق)
2. اضربوا التكلفة الإجمالية في نسبة كل شخص للحصول على نصيبه

### مثال عملي
3 شركاء سكن جدد استأجروا شاحنة نقل + عمال بتكلفة إجمالية 900 ريال:

- أحمد قادم بغرفة نوم كاملة (أثاث كبير): يشغل تقريباً 50% من حجم الشاحنة
- سالم قادم بعفش متوسط: يشغل تقريباً 30%
- خالد قادم من استوديو صغير ببضعة صناديق: يشغل تقريباً 20%

**نصيب كل شخص** = التكلفة الإجمالية × نسبته

- نصيب أحمد = 900 × 0.50 = 450 ريال
- نصيب سالم = 900 × 0.30 = 270 ريال
- نصيب خالد = 900 × 0.20 = 180 ريال

**التحقق**: 450 + 270 + 180 = 900 ريال، مطابق تماماً للتكلفة الإجمالية.

قارن هذا بالتقسيم المتساوي (300 ريال لكل واحد)، الذي كان سيجعل خالد يدفع حوالي 67% أكثر من نصيبه العادل بينما يوفّر أحمد جزءاً كبيراً من تكلفته الفعلية.

## ماذا عن الأثاث المشترك (كنب الصالة، أدوات المطبخ)؟

لو اشترى الشركاء أثاثاً مشتركاً للمسكن الجديد بشكل منفصل عن عفشهم الشخصي، يُقسّم نقله بالتساوي على الجميع بغض النظر عن حجم عفش كل شخص، لأن الكل يستفيد منه بنفس القدر.

## ماذا عن مستلزمات التغليف؟

- **صناديق وأدوات تغليف شخصية**: كل شخص يشتري احتياجه الخاص ويتحمل تكلفته
- **مستلزمات مشتركة (شريط لاصق، بطانيات حماية للأثاث المشترك)**: تُقسّم بالتساوي

## خطوات عملية لتنظيم تكلفة النقل

### الخطوة 1: قدّروا حجم عفش كل شخص مبكراً
قبل حجز الشاحنة، اتفقوا تقريبياً على نسبة مساهمة كل شخص في الحجم الكلي.

### الخطوة 2: احصلوا على عروض أسعار قبل الحجز
قارنوا بين شركات النقل للحصول على أفضل سعر قبل توزيع التكلفة.

### الخطوة 3: سجّلوا التكلفة النهائية فوراً
استخدم تطبيق مثل Diviso لتسجيل تكلفة النقل وقسمتها بالنسب المتفق عليها.

### الخطوة 4: افصلوا تكلفة الأثاث المشترك عن العفش الشخصي
سجّلوهما كبندين منفصلين لتجنب الخلط عند الحساب.

## أخطاء شائعة عند تقسيم تكلفة النقل

- **التقسيم المتساوي رغم فروقات كبيرة بالحجم**: يظلم من ينقل عفشاً أقل
- **عدم الاتفاق على النسب مسبقاً**: يخلق نقاشاً محرجاً بعد استلام فاتورة الشاحنة
- **خلط الأثاث المشترك بالعفش الشخصي في نفس الحساب**: يصعّب معرفة من يستحق ماذا
- **نسيان تسجيل من دفع الحجز الأولي**: يصعب التسوية لاحقاً

## كيف يساعدك Diviso في تقسيم تكلفة النقل؟

- ✅ تسجيل تكلفة النقل وقسمتها بالنسب التي تتفقون عليها حسب حجم عفش كل شخص
- ✅ فصل تكلفة الأثاث المشترك عن العفش الشخصي كبندين منفصلين
- ✅ حساب تلقائي دقيق يضمن مطابقة المجموع للتكلفة الإجمالية
- ✅ سجل واضح يوضح من دفع حجز الشاحنة ومن عليه نصيبه
- ✅ مجموعة مخصصة لمصاريف الانتقال منفصلة عن مصاريف السكن المستمرة

## أسئلة شائعة

### هل يجب أن يدفع الجميع نفس المبلغ عند استئجار شاحنة نقل مشتركة؟
ليس بالضرورة. إذا اختلف حجم عفش كل شخص بشكل كبير، فالأعدل تقسيم التكلفة حسب نسبة المساحة التي يشغلها عفش كل واحد في الشاحنة بدل التقسيم المتساوي.

### كيف أحسب نصيبي من تكلفة النقل بدقة؟
قدّر نسبة مساحة الشاحنة التي يشغلها عفشك تقريبياً، ثم اضرب هذه النسبة في التكلفة الإجمالية لشاحنة النقل والعمال للحصول على نصيبك.

### هل يُحسب الأثاث المشترك ضمن التقسيم حسب الحجم؟
لا، الأثاث الذي اشتراه الشركاء معاً للمسكن الجديد يُقسّم بالتساوي على الجميع، بينما التقسيم حسب الحجم يُطبّق فقط على العفش الشخصي لكل فرد.

## الخلاصة

الانتقال المشترك لا يجب أن يخلق خلافاً مالياً بسبب اختلاف حجم العفش. قدّروا النسب مسبقاً، افصلوا الأثاث المشترك عن الشخصي، ودعوا التطبيق يحسب نصيب كل شخص بدقة.

**جرب Diviso الآن وقسّم تكلفة انتقالكم القادم بعدل تام.**
    `,
    contentEn: `
## Quick Answer

When moving in together with new roommates, the fairest way to split truck rental and movers' costs is to divide it based on **each person's volume of belongings** (the proportion of space they take up in the truck), not a plain equal split. Whoever is moving a full bedroom set should pay more than someone bringing just a few boxes.

## Why an Equal Split Doesn't Work Here

Moving costs aren't like a regular expense that everyone benefits from equally:

- **A big difference in belongings**: one person arrives with a full bedroom set, another comes from a small studio with a few boxes
- **Multiple trips or a bigger truck**: the more total volume, the higher the truck cost or the more trips needed
- **Movers' time**: unloading and loading a full room takes much longer than two boxes, and movers are usually paid by the hour

## When Is an Equal Split Actually Fine?

- **Everyone is moving a similar amount**: if you're all coming from similarly sized studios
- **A single short trip at a flat rate regardless of volume**: some moving companies charge per trip, not by size

## How to Calculate a Volume-Based Split Precisely

### The Formula
1. Estimate the percentage of truck space each person's belongings take up (a rough estimate is enough — no need for exact measurement)
2. Multiply the total cost by each person's percentage to get their share

### A Worked Example
3 new roommates rent a moving truck plus movers for a total cost of 900 SAR:

- Ahmed is bringing a full bedroom set (large furniture): takes up roughly 50% of the truck
- Salem is bringing a medium amount of belongings: roughly 30%
- Khaled is coming from a small studio with a few boxes: roughly 20%

**Each person's share** = total cost × their percentage

- Ahmed's share = 900 × 0.50 = 450 SAR
- Salem's share = 900 × 0.30 = 270 SAR
- Khaled's share = 900 × 0.20 = 180 SAR

**Check**: 450 + 270 + 180 = 900 SAR, matching the total cost exactly.

Compare this to an equal split (300 SAR each), which would have made Khaled pay about 67% more than his fair share while Ahmed saved a big chunk of his actual cost.

## What About Shared Furniture (Living Room Sofa, Kitchen Items)?

If the roommates bought shared furniture for the new place separately from their personal belongings, its transport cost should be split equally among everyone regardless of each person's belongings volume, since everyone benefits from it equally.

## What About Packing Supplies?

- **Personal boxes and packing materials**: each person buys what they need and covers the cost themselves
- **Shared supplies (tape, protective blankets for shared furniture)**: split equally

## A Practical System for Organizing Moving Costs

### Step 1: Estimate Each Person's Volume Early
Before booking the truck, agree roughly on each person's percentage contribution to the total volume.

### Step 2: Get Quotes Before Booking
Compare moving companies to get the best price before distributing the cost.

### Step 3: Log the Final Cost Immediately
Use an app like Diviso to log the moving cost and split it by the agreed percentages.

### Step 4: Separate Shared Furniture Costs From Personal Belongings
Log them as two separate line items to avoid confusion when calculating.

## Common Mistakes When Splitting Moving Costs

- **An equal split despite big volume differences**: unfairly penalizes whoever is moving less
- **Not agreeing on percentages in advance**: creates an awkward conversation after the truck bill arrives
- **Mixing shared furniture with personal belongings in the same calculation**: makes it hard to know who owes what
- **Forgetting to log who paid the initial booking**: makes later settlement difficult

## How Diviso Helps Split Moving Costs

- ✅ Logs the moving cost and splits it by the percentages you agree on, based on each person's belongings
- ✅ Separates shared furniture costs from personal belongings as distinct line items
- ✅ Automatic, accurate calculation that ensures the total matches the actual cost
- ✅ A clear record of who paid the truck booking and who still owes their share
- ✅ A dedicated group for moving expenses, separate from ongoing housing costs

## Frequently Asked Questions

### Should everyone pay the same amount when renting a shared moving truck?
Not necessarily. If the volume of each person's belongings differs significantly, it's fairer to split the cost based on the proportion of truck space each person's items take up, instead of an equal split.

### How do I calculate my exact share of the moving cost?
Estimate the rough percentage of the truck's space your belongings take up, then multiply that percentage by the total cost of the truck rental and movers to get your share.

### Is shared furniture included in the volume-based split?
No, furniture the roommates bought together for the new place should be split equally among everyone, while the volume-based split applies only to each person's personal belongings.

## Conclusion

Moving in together shouldn't create a financial dispute over differing amounts of belongings. Estimate the percentages in advance, separate shared furniture from personal items, and let the app calculate each person's exact share.

**Try Diviso now and split your next move's costs with complete fairness.**
    `
  },
  {
    slug: "split-home-dinner-party-potluck-costs",
    title: "كيف تقسم تكلفة عشاء منزلي جماعي أو Potluck بعدل؟",
    titleEn: "How to Split the Cost of Hosting a Dinner Party or Potluck at Home",
    description: "هل يدفع الضيوف نصيبهم من مصاريف العشاء المنزلي؟ دليل عملي لتقسيم تكلفة البقالة بين الضيوف وتنظيم مساهمات الـPotluck بدون تكرار أو نقص.",
    descriptionEn: "Should guests pay the host back for a home-cooked dinner? A practical guide to splitting grocery costs among guests and organizing potluck contributions without duplicates or gaps.",
    keywords: ["تقسيم تكلفة العشاء المنزلي", "هل يدفع الضيوف نصيبهم", "تنظيم عشاء بوت لك", "تقسيم مصاريف الطبخ الجماعي", "كم يدفع كل ضيف للعشاء", "تقسيم تكلفة البقالة بين الضيوف"],
    keywordsEn: ["how much should guests pay host for dinner party", "splitting cost of home cooked group dinner", "potluck contribution calculator", "who pays for groceries at a dinner party", "organize potluck dish assignments", "split grocery cost among dinner guests"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-08",
    content: `
## الإجابة المختصرة

في العشاء المنزلي الذي يطبخه شخص واحد لضيوفه، العرف الشائع هو أن **يقسم الضيوف تكلفة البقالة فقط فيما بينهم، بينما لا يدفع المضيف نصيباً** لأنه ساهم بوقته ومطبخه وجهد الطبخ والتنظيف. أما في عشاء Potluck (كل شخص يحضر طبقاً)، فلا تحويل فلوس عادة، بل تنسيق واضح لتوزيع الأصناف (رئيسي، جانبي، حلا، مشروبات) لتجنب التكرار أو النقص.

## متى يدفع الضيوف نصيبهم في العشاء المنزلي؟

- **عشاء طبخه شخص واحد لضيوفه**: يُقسّم فاتورة البقالة فقط على الضيوف، لا على المضيف
- **عشاء بمناسبة خاصة (عيد ميلاد، ترحيب)**: المضيف يتحمل التكلفة كاملة عادة، ولا يُطلب من الضيوف الدفع
- **تجمع دوري بنظام التناوب**: كل مرة شخص مختلف يستضيف ويتحمل التكلفة، فتتعادل مع الوقت

## كيف تحسب نصيب كل ضيف بدقة؟

### القاعدة الأساسية
**نصيب كل ضيف = تكلفة البقالة الإجمالية ÷ عدد الضيوف** (باستثناء المضيف من القسمة)

### مثال عملي
مضيف طبخ عشاءً لـ6 ضيوف، وكانت فاتورة البقالة 240 ريال:

- نصيب كل ضيف = 240 ÷ 6 = 40 ريال
- المضيف لا يدفع شيئاً لأنه ساهم بالوقت والمطبخ والتنظيف

### ماذا لو أراد المضيف المشاركة في التكلفة أيضاً؟
بعض المضيفين يفضلون تقسيم التكلفة على الجميع بمن فيهم أنفسهم كبادرة كرم إضافية. في هذه الحالة: 240 ÷ 7 (6 ضيوف + المضيف) ≈ 34.3 ريال لكل شخص، لكن هذا اختياري وليس المعيار السائد.

## كيف تنظم عشاء Potluck بدون تكرار أو نقص؟

### الخطوة 1: صنّفوا الأصناف المطلوبة
حددوا فئات واضحة: طبق رئيسي، طبق جانبي، سلطة، حلا، مشروبات — بدل ترك الأمر عشوائياً.

### الخطوة 2: وزّعوا الفئات على الحاضرين
اطلبوا من كل شخص اختيار فئة واحدة يحضرها، مع التأكد من تغطية كل الفئات وعدم تكرار نفس الفئة بشكل مفرط.

### الخطوة 3: نسّقوا الكميات التقريبية
تجنبوا موقف "الكل جاب حلا وما أحد جاب طبق رئيسي" بالتنسيق المسبق ولو بشكل بسيط.

### ماذا عن التكاليف المشتركة الإضافية (ثلج، أكواب، مفارش)؟
هذه تُجمع كمبلغ صغير من الجميع أو يتطوع بها المضيف، ويمكن تسجيلها كمصروف منفصل يُقسّم بالتساوي.

## متى تختلط الطريقتان (نصف طبخ ونصف Potluck)؟

بعض التجمعات تدمج الطريقتين: المضيف يطبخ الطبق الرئيسي ويتحمل تكلفته، بينما يحضر الضيوف الأطباق الجانبية والحلا بأنفسهم. في هذه الحالة، لا حاجة لتحويل فلوس على الإطلاق — كل شخص يتحمل تكلفة ما أحضره فقط.

## خطوات عملية لتنظيم العشاء الجماعي

### الخطوة 1: حددوا نوع العشاء مسبقاً
اتفقوا: هل هو عشاء يطبخه شخص واحد ويُقسّم البقالة، أم Potluck كامل، أم مزيج بينهما؟

### الخطوة 2: أنشئوا مجموعة تنسيق قبل الموعد
استخدم تطبيق مثل Diviso لإنشاء مجموعة للعشاء، والتنسيق في محادثة المجموعة، وتسجيل أي مصاريف مشتركة إضافية.

### الخطوة 3: سجّلوا فاتورة البقالة فور الشراء
سجّلوا المبلغ ومن دفعه في التطبيق لحساب نصيب كل ضيف بدقة.

### الخطوة 4: حصّلوا الفلوس بعد العشاء مباشرة
لا تؤجلوا التحصيل — كل ما تأخرتم، زاد احتمال النسيان.

## أخطاء شائعة تفسد العشاء الجماعي

- **عدم تحديد نوع العشاء مسبقاً**: يسبب ارتباكاً — هل يجب أن أحضر شيئاً أم أدفع فلوساً؟
- **تحميل المضيف تكلفة البقالة كاملة رغم أنه طبخ لمجموعة كبيرة**: مرهق مالياً على المدى الطويل
- **عدم تنسيق أصناف الـPotluck**: يؤدي لتكرار الحلا وغياب الطبق الرئيسي
- **نسيان تحصيل نصيب البقالة فور العشاء**: يضيع وسط مصاريف الأسبوع

## كيف يساعدك Diviso في تنظيم العشاء الجماعي؟

- ✅ تسجيل فاتورة البقالة وتقسيمها على الضيوف تلقائياً باستثناء المضيف
- ✅ محادثة داخل المجموعة لتنسيق من يحضر أي صنف في عشاء الـPotluck
- ✅ تسجيل المصاريف المشتركة الإضافية (ثلج، أكواب) كبند منفصل
- ✅ تسجيل الدفع وتأكيد الاستلام بعد العشاء مباشرة بدل الانتظار
- ✅ سجل تراكمي لعشوات المجموعة المتكررة بنظام التناوب

## أسئلة شائعة

### هل يدفع المضيف نصيبه من فاتورة البقالة في العشاء المنزلي؟
عادة لا، لأن المضيف يساهم بوقته ومطبخه وجهد الطبخ والتنظيف. الضيوف يقسمون تكلفة البقالة فقط فيما بينهم، ما لم يفضّل المضيف المشاركة اختيارياً.

### كيف ننظم عشاء Potluck بدون تكرار الأصناف؟
صنّفوا الأصناف المطلوبة (رئيسي، جانبي، حلا، مشروبات) ووزّعوها على الحاضرين مسبقاً بدل ترك الاختيار عشوائياً، لضمان تغطية جميع الفئات دون تكرار مفرط.

### هل يُحسب طبق المضيف في عشاء Potluck ضمن التوزيع؟
غالباً لا يُطلب من المضيف إحضار صنف إضافي لأنه يوفر المكان والتنظيم، لكن بعض المضيفين يفضّلون المساهمة بصنف أيضاً كبادرة كرم.

## الخلاصة

العشاء الجماعي في المنزل لا يحتاج تعقيداً. حددوا نوعه من البداية، وزّعوا الأصناف أو قسّموا فاتورة البقالة بوضوح، وسجّلوا كل شيء فوراً لتجنّب النسيان.

**جرب Diviso الآن ونظّم عشاءك الجماعي القادم بعدل وسهولة.**
    `,
    contentEn: `
## Quick Answer

For a home dinner cooked by one person for their guests, the common convention is that **guests split only the grocery cost among themselves, while the host doesn't pay a share**, since they contributed their time, kitchen, cooking effort, and cleanup. For a potluck dinner (everyone brings a dish), no money usually changes hands — instead, dish categories (main, side, dessert, drinks) are coordinated clearly to avoid duplicates or gaps.

## When Do Guests Pay Their Share for a Home Dinner?

- **A dinner cooked by one person for their guests**: only the grocery bill is split among guests, not the host
- **A dinner for a special occasion (birthday, welcome party)**: the host usually covers the full cost, and guests aren't asked to pay
- **A recurring rotating gathering**: a different person hosts and covers the cost each time, balancing out over time

## How to Calculate Each Guest's Exact Share

### The Basic Formula
**Each guest's share = total grocery cost ÷ number of guests** (excluding the host from the split)

### A Worked Example
A host cooks dinner for 6 guests, and the grocery bill comes to 240 SAR:

- Each guest's share = 240 ÷ 6 = 40 SAR
- The host pays nothing since they contributed their time, kitchen, and cleanup

### What If the Host Wants to Contribute to the Cost Too?
Some hosts prefer to split the cost among everyone including themselves as an extra gesture of generosity. In that case: 240 ÷ 7 (6 guests + the host) ≈ 34.3 SAR per person, but this is optional, not the prevailing standard.

## How to Organize a Potluck Without Duplicates or Gaps

### Step 1: Categorize the Needed Dishes
Set clear categories: main dish, side dish, salad, dessert, drinks — instead of leaving it random.

### Step 2: Assign Categories to Attendees
Ask each person to pick one category to bring, making sure every category is covered without excessive overlap.

### Step 3: Coordinate Approximate Quantities
Avoid the "everyone brought dessert and nobody brought a main dish" situation by coordinating in advance, even loosely.

### What About Shared Extras (Ice, Cups, Tablecloths)?
Collect a small amount from everyone for these, or have the host volunteer them, and log it as a separate expense split equally.

## When the Two Methods Mix (Half Cooked, Half Potluck)

Some gatherings combine both approaches: the host cooks the main dish and covers its cost, while guests bring their own sides and desserts. In this case, no money needs to change hands at all — each person simply covers the cost of what they brought.

## A Practical System for Organizing a Group Dinner

### Step 1: Decide the Dinner Format in Advance
Agree on: a dinner cooked by one person with a grocery split, a full potluck, or a mix of both.

### Step 2: Create a Coordination Group Before the Date
Use an app like Diviso to create a group for the dinner, coordinate in the group chat, and log any additional shared expenses.

### Step 3: Log the Grocery Bill Right After Purchasing
Log the amount and who paid it in the app to calculate each guest's exact share.

### Step 4: Collect the Money Right After Dinner
Don't delay collection — the longer you wait, the more likely it is to be forgotten.

## Common Mistakes That Ruin a Group Dinner

- **Not deciding the dinner format in advance**: causes confusion — should I bring something or pay money?
- **Making the host cover the full grocery cost for a large group**: financially draining over time
- **Not coordinating potluck dishes**: leads to duplicate desserts and no main dish
- **Forgetting to collect the grocery share right after dinner**: it gets lost among the week's other expenses

## How Diviso Helps Organize a Group Dinner

- ✅ Logs the grocery bill and automatically splits it among guests, excluding the host
- ✅ In-group chat to coordinate who's bringing which dish for a potluck
- ✅ Logs shared extras (ice, cups) as a separate line item
- ✅ Record each payment and confirm receipt right after the dinner instead of waiting
- ✅ A running record of recurring group dinners on a rotating host system

## Frequently Asked Questions

### Does the host pay their share of the grocery bill for a home dinner?
Usually not, since the host contributes their time, kitchen, cooking effort, and cleanup. Guests split only the grocery cost among themselves, unless the host prefers to contribute voluntarily.

### How do we organize a potluck without duplicate dishes?
Categorize the needed dishes (main, side, dessert, drinks) and assign them to attendees in advance instead of leaving the choice random, to ensure every category is covered without excessive overlap.

### Is the host's dish counted in the potluck distribution?
Usually the host isn't asked to bring an additional dish since they provide the venue and organization, but some hosts prefer to contribute a dish too as a gesture of generosity.

## Conclusion

A group dinner at home doesn't need to be complicated. Decide the format upfront, coordinate dishes or split the grocery bill clearly, and log everything right away to avoid forgetting.

**Try Diviso now and organize your next group dinner fairly and easily.**
    `
  },
  {
    slug: "split-food-delivery-order-cost-friends",
    title: "كيف تقسم فاتورة طلب التوصيل (جاهز، هنقرستيشن) مع الأصدقاء بعدل؟",
    titleEn: "How to Split a Food Delivery Order Cost Fairly With Friends",
    description: "طريقة عادلة لتقسيم فاتورة طلب توصيل جماعي: كل شخص يدفع ثمن طلبه، بينما تُقسّم رسوم التوصيل والخدمة والبقشيش بالتساوي. مثال حساب عملي مع خصم الكوبون.",
    descriptionEn: "The fair way to split a group food delivery order: each person pays for their own items, while delivery fees, service fees, and tips are split equally. A worked example including promo code discounts.",
    keywords: ["تقسيم فاتورة طلب التوصيل", "تقسيم طلب جاهز بين الأصدقاء", "من يدفع رسوم التوصيل", "تقسيم فاتورة هنقرستيشن", "حساب فاتورة الطلب الجماعي", "تقسيم كوبون خصم الطلب"],
    keywordsEn: ["how to split a food delivery order with friends", "who pays delivery fee group order", "split jahez order cost calculator", "fair way to split food delivery bill", "splitting delivery tip among friends", "group food order cost splitter"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-07",
    content: `
## الإجابة المختصرة

عند تقسيم فاتورة طلب توصيل جماعي (جاهز، هنقرستيشن، مرسول)، يدفع كل شخص ثمن طلبه الخاص بالضبط، بينما تُقسّم رسوم التوصيل ورسوم الخدمة والبقشيش بالتساوي بين الجميع بغض النظر عن حجم طلب كل واحد. أما خصم الكوبون، فالأعدل توزيعه بنفس نسبة قيمة طلب كل شخص من إجمالي الفاتورة قبل الخصم.

## ليش طلب التوصيل يحتاج طريقة تقسيم مختلفة عن المطعم؟

طلب التوصيل الجماعي يختلف عن الجلوس في المطعم لأنه يحتوي على بنود لا علاقة لها بحجم طلب كل شخص:

- **رسوم التوصيل ثابتة**: نفس المبلغ بغض النظر عمّن طلب أكثر أو أقل
- **رسوم الخدمة**: غالباً نسبة مئوية من إجمالي الفاتورة، لا من طلب فرد معين
- **البقشيش**: يُحسب عادة كنسبة من الفاتورة الكلية
- **كوبونات الخصم**: تُطبّق على الفاتورة الكاملة، فيحتاج توزيعها منطقاً عادلاً

## كيف تقسم الفاتورة خطوة بخطوة؟

### الخطوة 1: كل شخص يدفع ثمن طلبه بالضبط
اجمعوا أسعار الأصناف التي طلبها كل شخص من قائمة الطلب — هذا الجزء واضح ولا يحتاج تعقيداً.

### الخطوة 2: اجمعوا التكاليف الإضافية المشتركة
رسوم التوصيل + رسوم الخدمة + البقشيش = "التكلفة الإضافية الإجمالية".

### الخطوة 3: قسّموا التكلفة الإضافية بالتساوي
اقسموا مجموع الرسوم على عدد المشاركين في الطلب، بغض النظر عن قيمة طلب كل واحد.

### مثال عملي
3 أصدقاء طلبوا معاً: أحمد بقيمة 45 ريال، سالم بقيمة 35 ريال، خالد بقيمة 20 ريال.
**المجموع الفرعي** = 45 + 35 + 20 = 100 ريال

رسوم التوصيل 15 ريال + رسوم الخدمة 5 ريال + بقشيش 10 ريال = **30 ريال تكلفة إضافية**

نصيب كل واحد من التكلفة الإضافية = 30 ÷ 3 = 10 ريال

- أحمد يدفع: 45 + 10 = 55 ريال
- سالم يدفع: 35 + 10 = 45 ريال
- خالد يدفع: 20 + 10 = 30 ريال

**التحقق**: 55 + 45 + 30 = 130 ريال = 100 (الطلبات) + 30 (الرسوم)، مطابق تماماً للفاتورة الكلية.

## كيف تتعامل مع خصم الكوبون؟

الطريقة الأعدل هي توزيع الخصم بنفس نسبة قيمة طلب كل شخص من المجموع الفرعي، وليس بالتساوي، لأن الخصم عادة نسبة مئوية من قيمة الطلبات.

### مثال مع خصم 20%
بنفس المثال السابق (مجموع فرعي 100 ريال)، لو طُبّق كوبون خصم 20%:

- أحمد بعد الخصم: 45 × 0.8 = 36 ريال
- سالم بعد الخصم: 35 × 0.8 = 28 ريال
- خالد بعد الخصم: 20 × 0.8 = 16 ريال

**مجموع بعد الخصم** = 36 + 28 + 16 = 80 ريال (بدل 100)

ثم يُضاف نصيب كل واحد من التكلفة الإضافية (30 ÷ 3 = 10 ريال لكل واحد):
- أحمد: 36 + 10 = 46 ريال
- سالم: 28 + 10 = 38 ريال
- خالد: 16 + 10 = 26 ريال

**المجموع النهائي** = 46 + 38 + 26 = 110 ريال = 80 + 30، مطابق تماماً.

## ماذا لو طلب شخص صنفاً يُشارك فيه الجميع (مثل مقبلات مشتركة)؟

اجمعوا سعر الصنف المشترك مع التكلفة الإضافية (رسوم التوصيل والخدمة والبقشيش) وقسّموه بالتساوي على الجميع، بدل تحميله لشخص واحد فقط.

## خطوات عملية لتسهيل تقسيم الطلب

### الخطوة 1: اطلبوا بحساب واحد موحّد
أسهل من تجميع عدة طلبات منفصلة، ويضمن رسوم توصيل واحدة فقط بدل تكرارها.

### الخطوة 2: صوّروا الفاتورة النهائية فور وصولها
تحتوي على تفصيل الأصناف والرسوم، وتُستخدم كمرجع عند الحساب.

### الخطوة 3: سجّلوا المصروف فوراً في تطبيق تقسيم
استخدم تطبيق مثل Diviso لتسجيل طلب كل شخص كمصروف يخصه، والرسوم المشتركة كمصروف يُقسّم بالتساوي.

### الخطوة 4: لا تؤجلوا التسوية
اطلبات التوصيل تتكرر كثيراً بين نفس المجموعة، فالتسوية الفورية تمنع تراكم عدة طلبات في حساب واحد معقد.

## أخطاء شائعة عند تقسيم فاتورة التوصيل

- **تقسيم كل شيء بالتساوي بغض النظر عن قيمة الطلب**: يجعل من طلب أقل يدفع أكثر من نصيبه الفعلي
- **تحميل رسوم التوصيل على شخص واحد فقط**: غير عادل لأن الجميع استفاد من التوصيل
- **توزيع الخصم بالتساوي بدل النسبة**: يعطي من طلب أقل خصماً أكبر من استحقاقه الفعلي
- **نسيان تسجيل من دفع فاتورة التطبيق الأصلية**: يصعب تتبع من يدين لمن لاحقاً

## كيف يساعدك Diviso في تقسيم طلبات التوصيل؟

- ✅ تسجيل طلب كل شخص كمصروف باختيار المشارك فيه
- ✅ توزيع تلقائي للرسوم المشتركة (توصيل، خدمة، بقشيش) بالتساوي
- ✅ أرصدة واضحة: من دفع فاتورة التطبيق ومن عليه نصيبه
- ✅ سجل تراكمي لكل طلبات التوصيل الجماعية مع نفس المجموعة

## أسئلة شائعة

### هل يُقسّم رسم التوصيل بالتساوي أم حسب حجم الطلب؟
بالتساوي دائماً، لأن رسم التوصيل مبلغ ثابت لا علاقة له بحجم طلب كل شخص — كل من استفاد من التوصيل يتحمل نفس النصيب.

### كيف أوزع خصم الكوبون بين المشاركين؟
وزّعه بنفس نسبة قيمة طلب كل شخص من المجموع الفرعي قبل الخصم، وليس بالتساوي، لأن الخصم عادة نسبة مئوية من قيمة الطلبات الفعلية.

### ماذا لو طلب أحد الأصدقاء صنفاً يشاركه فيه الجميع؟
اجمعوا سعر الصنف المشترك مع باقي التكاليف الإضافية (رسوم التوصيل والخدمة) وقسّموه بالتساوي على كل من شارك في تناوله.

## الخلاصة

طلب التوصيل الجماعي ما يحتاج يكون معقداً. كل شخص يدفع طلبه، وتُقسّم الرسوم بالتساوي، ويُوزّع الخصم بنسبة عادلة. سجّلوا كل شيء فور وصول الفاتورة ولا تتركوا الحسابات تتراكم.

**جرب Diviso الآن وقسّم فاتورة طلب التوصيل القادم بعدل.**
    `,
    contentEn: `
## Quick Answer

When splitting a group food delivery order (Jahez, HungerStation, Uber Eats), each person should pay exactly the cost of the items they ordered, while delivery fees, service fees, and tips get split equally among everyone regardless of order size. As for a promo code discount, the fairest approach is to distribute it in proportion to each person's share of the subtotal before the discount.

## Why a Delivery Order Needs a Different Splitting Method Than a Restaurant

A group food delivery order differs from dining in because it includes line items unrelated to the size of anyone's individual order:

- **Delivery fee is fixed**: the same amount regardless of who ordered more or less
- **Service fee**: usually a percentage of the total bill, not tied to any one person's order
- **Tip**: typically calculated as a percentage of the whole order
- **Promo code discounts**: applied to the full bill, so distributing them fairly needs a clear method

## How to Split the Bill Step by Step

### Step 1: Each Person Pays Exactly Their Own Order
Add up the prices of the items each person ordered from the menu — this part is straightforward and needs no complexity.

### Step 2: Add Up the Shared Extra Costs
Delivery fee + service fee + tip = "total shared extra cost."

### Step 3: Split the Extra Cost Equally
Divide the total fees by the number of people in the order, regardless of how much each person's items cost.

### A Worked Example
3 friends order together: Ahmed's items cost 45 SAR, Salem's cost 35 SAR, Khaled's cost 20 SAR.
**Subtotal** = 45 + 35 + 20 = 100 SAR

Delivery fee 15 SAR + service fee 5 SAR + tip 10 SAR = **30 SAR in extra costs**

Each person's share of the extra cost = 30 ÷ 3 = 10 SAR

- Ahmed pays: 45 + 10 = 55 SAR
- Salem pays: 35 + 10 = 45 SAR
- Khaled pays: 20 + 10 = 30 SAR

**Check**: 55 + 45 + 30 = 130 SAR = 100 (items) + 30 (fees), matching the total bill exactly.

## How to Handle a Promo Code Discount

The fairest method is to distribute the discount in proportion to each person's share of the subtotal, not equally, since discounts are usually a percentage of the order value.

### Example With a 20% Discount
Using the same example (100 SAR subtotal), if a 20% promo code is applied:

- Ahmed after discount: 45 × 0.8 = 36 SAR
- Salem after discount: 35 × 0.8 = 28 SAR
- Khaled after discount: 20 × 0.8 = 16 SAR

**Total after discount** = 36 + 28 + 16 = 80 SAR (instead of 100)

Then add each person's share of the extra cost (30 ÷ 3 = 10 SAR each):
- Ahmed: 36 + 10 = 46 SAR
- Salem: 28 + 10 = 38 SAR
- Khaled: 16 + 10 = 26 SAR

**Final total** = 46 + 38 + 26 = 110 SAR = 80 + 30, matching exactly.

## What If Someone Orders an Item Everyone Shares (Like a Shared Appetizer)?

Add the shared item's price to the extra costs (delivery, service fee, tip) and split it equally among everyone who's sharing it, instead of billing it to just one person.

## A Practical System for Splitting a Delivery Order

### Step 1: Order Through One Combined Cart
Easier than combining several separate orders, and it guarantees a single delivery fee instead of paying it multiple times.

### Step 2: Photograph the Final Receipt as Soon as It Arrives
It shows the item and fee breakdown, and serves as your reference for the calculation.

### Step 3: Log the Expense Immediately in a Splitting App
Use an app like Diviso to log each person's order as their own expense, and the shared fees as an expense split equally.

### Step 4: Don't Delay Settlement
Delivery orders repeat often within the same group, so settling immediately prevents multiple orders from piling up into one confusing tab.

## Common Mistakes When Splitting a Delivery Bill

- **Splitting everything equally regardless of order value**: makes whoever ordered less pay more than their fair share
- **Billing the delivery fee to just one person**: unfair since everyone benefited from the delivery
- **Distributing the discount equally instead of proportionally**: gives whoever ordered less a bigger discount than they're actually entitled to
- **Forgetting to log who paid the original app bill**: makes it hard to track who owes whom later

## How Diviso Helps Split Delivery Orders

- ✅ Logs each person's order as an expense, choosing who it belongs to
- ✅ Automatically distributes shared fees (delivery, service, tip) equally
- ✅ Clear balances: who paid the app bill and who still owes their share
- ✅ A running record of all group delivery orders with the same crew

## Frequently Asked Questions

### Is the delivery fee split equally or based on order size?
Always equally, since the delivery fee is a fixed amount unrelated to the size of anyone's individual order — everyone who benefited from the delivery bears the same share.

### How do I distribute a promo code discount among participants?
Distribute it in proportion to each person's share of the subtotal before the discount, not equally, since discounts are usually a percentage of the actual order value.

### What if a friend orders an item everyone shares?
Add the shared item's price to the rest of the extra costs (delivery and service fees) and split it equally among everyone who shared it.

## Conclusion

A group food delivery order doesn't have to be complicated. Everyone pays for their own items, the fees get split equally, and the discount gets distributed proportionally. Log everything as soon as the bill arrives and don't let the tabs pile up.

**Try Diviso now and split your next delivery order fairly.**
    `
  },
  {
    slug: "split-eid-al-adha-sacrifice-cost-family",
    title: "كيف تقسم تكلفة الأضحية بين الإخوة والعائلة في عيد الأضحى؟",
    titleEn: "How to Split the Cost of an Eid al-Adha Sacrifice (Udhiyah) Among Siblings or Family",
    description: "دليل عملي لتقسيم تكلفة الأضحية بين أفراد العائلة، مع شرح نظام الأسباع السبعة للبقر والإبل ومثال حساب لتنظيم جمع الفلوس قبل العيد.",
    descriptionEn: "A practical guide to splitting the cost of an Eid al-Adha sacrifice among family members, explaining the seven-share system for cows and camels with a worked example for organizing the collection before Eid.",
    keywords: ["تقسيم تكلفة الأضحية", "أسباع الأضحية", "تقسيم فلوس الأضحية بين الإخوة", "كم سعر سبع الأضحية", "جمع فلوس الأضحية العائلية", "تنظيم مصاريف عيد الأضحى"],
    keywordsEn: ["how to split cost of udhiyah among family", "seven shares cow sacrifice cost", "eid al-adha sacrifice cost calculator", "splitting qurbani cost with siblings", "cost per share cow sacrifice", "organize family udhiyah collection"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-06",
    content: `
## الإجابة المختصرة

يمكن تقسيم تكلفة أضحية البقر أو الإبل على 7 أشخاص كحد أقصى (نظام "الأسباع")، بحيث يمثل كل سُبع أضحية مستقلة لشخص أو أسرة. نصيب السُبع الواحد = تكلفة الأضحية الكاملة ÷ 7. أما الغنم والماعز، فتُحسب كل رأس أضحية واحدة فقط لشخص واحد ولا تُقسّم بين عدة أشخاص كأسباع.

## ليش تقسيم تكلفة الأضحية له نظام خاص؟

الأضحية عبادة سنوية متكررة، وتقسيم تكلفتها بين أفراد العائلة له خصوصيات لا تنطبق على المصاريف الجماعية العادية:

- **نظام الأسباع الشرعي**: البقر والإبل فقط يمكن تقسيمها لسبعة أسهم، كل سهم يُحسب أضحية كاملة لصاحبه
- **ارتفاع الأسعار قرب العيد**: أسعار الأضاحي ترتفع كلما اقترب موعد العيد، فالتخطيط المبكر يوفر فلوساً
- **تفاوت الرغبات**: البعض يفضل الغنم لسهولة التوزيع، والبعض يفضل المشاركة في بقرة لتقليل التكلفة الفردية
- **تكرار سنوي**: نفس المجموعة (الإخوة مثلاً) قد تكرر هذا الترتيب كل عام، فيستحق نظاماً ثابتاً

## كيف يعمل نظام الأسباع بالضبط؟

### القاعدة
البقرة أو الجمل يُحسب كسبع أضحيات مستقلة. يمكن لعائلة واحدة أن تشتري الأسباع السبعة كاملة لتغطية 7 أفراد، أو تشترك في بعض الأسباع فقط وتترك الباقي لعائلات أخرى.

### مثال عملي
لو سعر البقرة الكاملة 3500 ريال، وأراد 5 إخوة كل واحد يضحي عن نفسه وعائلته:

- تكلفة السُبع الواحد = 3500 ÷ 7 = 500 ريال
- نصيب كل أخ (سبع واحد لكل واحد) = 500 ريال
- المجموع لخمسة أسباع = 500 × 5 = 2500 ريال
- يبقى سبعان (1000 ريال) يمكن للعائلة شراؤهما إضافياً أو تركهما لأشخاص آخرين خارج العائلة

### ماذا عن الغنم والماعز؟
كل رأس غنم أو ماعز تُحسب أضحية واحدة كاملة لشخص واحد فقط، ولا يمكن تقسيمها على عدة أشخاص كأسهم. لو أراد 3 إخوة كل واحد أضحية غنم منفصلة، فالتكلفة الإجمالية = سعر الرأس الواحد × 3، ويدفع كل واحد سعر أضحيته بالكامل، لا ثلث التكلفة.

## كيف تنظم جمع فلوس الأضحية العائلية؟

### الخطوة 1: حددوا نوع الأضحية مبكراً
اتفقوا: بقرة بالأسباع، أم كل واحد غنمة منفصلة، أم مزيج بين الاثنين.

### الخطوة 2: احصروا عدد المشاركين والحصص
لو اخترتم البقرة، حددوا بالضبط من يأخذ كم سُبع، ووثّقوا ذلك حتى لا يحصل لبس عند التوزيع.

### الخطوة 3: اجمعوا الفلوس قبل موعد الذبح بوقت كافٍ
الحجز المبكر (قبل أسبوعين على الأقل من العيد) يضمن أسعاراً أفضل ويجنّب ضغط اللحظة الأخيرة.

### الخطوة 4: سجّلوا التحصيل في مجموعة واحدة
استخدم تطبيق مثل Diviso لإنشاء مجموعة "أضحية العائلة" وتتبع من دفع نصيبه ومن لم يدفع بعد.

### الخطوة 5: وثّقوا التكلفة الفعلية بعد الشراء
لو اختلف السعر النهائي عن التقدير الأولي (ارتفاع أو انخفاض)، عدّلوا نصيب كل شخص ووزّعوا الفرق بشفافية.

## نصائح لتوفير تكلفة الأضحية

- 🐄 **احجزوا مبكراً**: الأسعار ترتفع بشكل ملحوظ في آخر أسبوع قبل العيد
- 🤝 **شاركوا في بقرة بدل الغنم المنفصل**: التكلفة للفرد الواحد غالباً أقل في نظام الأسباع
- 📋 **اتفقوا على معايير الجودة مسبقاً**: تجنبوا خلاف "ليش اخترتوا هذا الحجم" بعد الشراء
- 💰 **افتحوا التحصيل بوقت كافٍ**: شهر كامل قبل العيد يعطي مرونة للجميع

## أخطاء شائعة عند تقسيم تكلفة الأضحية

- **الخلط بين نظام الأسباع والغنم**: الغنم لا يُقسّم كأسهم، كل رأس أضحية كاملة لشخص واحد
- **التأخر في الحجز**: يرفع التكلفة ويقلل الخيارات المتاحة
- **عدم توثيق من أخذ أي سُبع**: يسبب لبساً عند توزيع اللحم لاحقاً
- **نسيان تسوية فرق السعر النهائي**: التقدير المبدئي قد يختلف عن السعر الفعلي وقت الشراء

## كيف يساعدك Diviso في تنظيم أضحية العائلة؟

- ✅ مجموعة لأضحية العائلة تدعون لها الجميع برابط واحد
- ✅ تسجيل نصيب كل شخص حسب نوع مشاركته (سبع كامل، نصف سبع، غنم منفصلة)
- ✅ تتبع من دفع نصيبه قبل موعد الحجز
- ✅ سجل واضح يوثّق من شارك وبأي حصة

## أسئلة شائعة

### كم سعر سبع الأضحية إذا كانت البقرة بـ3500 ريال؟
سعر السبع الواحد = 3500 ÷ 7 = 500 ريال. هذا يمثل أضحية كاملة ومستقلة لشخص واحد أو أسرة واحدة.

### هل يمكن تقسيم أضحية الغنم بين شخصين؟
لا، الغنم والماعز تُحسب أضحية واحدة كاملة لشخص واحد فقط، على عكس البقر والإبل التي يمكن تقسيمها إلى 7 أسهم مستقلة.

### متى الأفضل نبدأ جمع فلوس الأضحية من العائلة؟
يُفضّل البدء قبل شهر تقريباً من العيد، لأن الحجز المبكر يضمن أسعاراً أفضل ويعطي وقتاً كافياً لتحصيل نصيب كل فرد بدون ضغط اللحظة الأخيرة.

## الخلاصة

تقسيم تكلفة الأضحية بين العائلة أسهل بكثير مع فهم نظام الأسباع وتنظيم واضح للتحصيل. حددوا نوع الأضحية مبكراً، وثّقوا الحصص، ودعوا التطبيق يتابع من دفع.

**جرب Diviso الآن ونظّم جمع فلوس الأضحية مع عائلتك بسهولة.**
    `,
    contentEn: `
## Quick Answer

The cost of a cow or camel sacrifice can be split among up to 7 people (the "seven-share" system), where each share counts as one complete, independent sacrifice for a person or household. The cost per share = total sacrifice cost ÷ 7. Sheep and goats, on the other hand, each count as a single complete sacrifice for one person and cannot be divided into shares among multiple people.

## Why Splitting Udhiyah Costs Has Its Own System

The Eid al-Adha sacrifice is a recurring yearly act of worship, and splitting its cost among family members has quirks that don't apply to ordinary group expenses:

- **The religious seven-share system**: only cows and camels can be split into seven shares, each counting as one complete sacrifice for its owner
- **Prices rise closer to Eid**: sacrifice animal prices climb the closer it gets to Eid, so early planning saves money
- **Different preferences**: some prefer a separate sheep for easier distribution, others prefer sharing a cow to lower the individual cost
- **A yearly repeat**: the same group (siblings, for example) may repeat this arrangement every year, making a consistent system worthwhile

## How the Seven-Share System Works Exactly

### The Rule
A cow or camel counts as seven independent sacrifices. One family can buy all seven shares to cover 7 people, or take just some shares and leave the rest for other families.

### A Worked Example
If a full cow costs 3,500 SAR, and 5 siblings each want to perform their own sacrifice:

- Cost per share = 3,500 ÷ 7 = 500 SAR
- Each sibling's share (one share each) = 500 SAR
- Total for five shares = 500 × 5 = 2,500 SAR
- The remaining two shares (1,000 SAR) can be bought additionally by the family or left for other people outside the family

### What About Sheep and Goats?
Each sheep or goat counts as one complete sacrifice for a single person only, and cannot be divided into shares among multiple people. If 3 siblings each want a separate sheep sacrifice, the total cost = price per head × 3, and each person pays the full price of their own sacrifice, not a third of the total.

## How to Organize a Family Udhiyah Collection

### Step 1: Decide the Type of Sacrifice Early
Agree on: a cow split into shares, separate sheep for each person, or a mix of both.

### Step 2: List the Participants and Their Shares
If you choose the cow, determine exactly who takes how many shares, and document it clearly to avoid confusion at distribution time.

### Step 3: Collect the Money With Enough Lead Time Before Slaughter
Booking early (at least two weeks before Eid) secures better prices and avoids last-minute pressure.

### Step 4: Log the Collection in One Group
Use an app like Diviso to create a "Family Udhiyah" group and track who has paid their share and who hasn't yet.

### Step 5: Document the Actual Cost After Purchase
If the final price differs from the initial estimate (higher or lower), adjust each person's share and distribute the difference transparently.

## Tips to Save on Udhiyah Costs

- 🐄 **Book early**: prices rise noticeably in the final week before Eid
- 🤝 **Share a cow instead of buying separate sheep**: the per-person cost is usually lower with the seven-share system
- 📋 **Agree on quality standards in advance**: avoid a "why did you pick this size" argument after the purchase
- 💰 **Open the collection with enough lead time**: a full month before Eid gives everyone flexibility

## Common Mistakes When Splitting Udhiyah Costs

- **Confusing the share system with sheep**: sheep aren't divided into shares — each head is one complete sacrifice for one person
- **Booking too late**: raises the cost and reduces available options
- **Not documenting who took which share**: causes confusion later when distributing the meat
- **Forgetting to settle the final price difference**: the initial estimate may differ from the actual price at purchase time

## How Diviso Helps Organize a Family Udhiyah

- ✅ A group for the family sacrifice that everyone joins with one link
- ✅ Logs each person's share based on their participation type (full share, half share, separate sheep)
- ✅ Tracks who has paid their share before the booking deadline
- ✅ A clear record documenting who participated and with what share

## Frequently Asked Questions

### How much does one share of a cow sacrifice cost if the cow is 3,500 SAR?
The cost per share = 3,500 ÷ 7 = 500 SAR. This represents one complete, independent sacrifice for one person or household.

### Can a sheep sacrifice be split between two people?
No, sheep and goats each count as one complete sacrifice for a single person only, unlike cows and camels, which can be divided into 7 independent shares.

### When is the best time to start collecting udhiyah money from the family?
It's best to start about a month before Eid, since booking early secures better prices and gives enough time to collect each person's share without last-minute pressure.

## Conclusion

Splitting the cost of the Eid al-Adha sacrifice among family becomes much easier once you understand the seven-share system and set up a clear collection process. Decide the type of sacrifice early, document the shares, and let the app track who has paid.

**Try Diviso now and organize your family's udhiyah collection with ease.**
    `
  },
  {
    slug: "split-electricity-water-bills-by-usage",
    title: "كيف تقسم فاتورة الكهرباء والماء بعدل بين شركاء السكن حسب الاستهلاك؟",
    titleEn: "How to Split Electricity and Water Bills Fairly Among Roommates by Actual Usage",
    description: "لماذا التقسيم المتساوي لفاتورة الكهرباء ظالم أحياناً؟ تعرف على طريقة تقسيم الفواتير حسب الاستهلاك الفعلي بدل عدد الأشخاص فقط، مع مثال حساب عملي.",
    descriptionEn: "Why an equal split of the electricity bill can be unfair — learn how to divide utility bills based on actual usage instead of just headcount, with a worked example.",
    keywords: ["تقسيم فاتورة الكهرباء بين السكان", "تقسيم فاتورة الماء بعدل", "تقسيم فواتير الاستهلاك", "كيف اقسم فاتورة الكهرباء", "خلاف فاتورة الكهرباء بين الشركاء", "تقسيم المرافق حسب الاستخدام"],
    keywordsEn: ["how to split electricity bill fairly roommates", "fair way to split utility bills", "split water bill by usage", "electricity bill dispute roommates", "utility cost splitting formula", "divide shared bills by actual usage"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-05",
    updatedDate: "2026-12-27",
    content: `
## الإجابة المختصرة

تقسيم فاتورة الكهرباء بالتساوي بين شركاء السكن قد يكون ظالماً إذا اختلف استهلاكهم الفعلي بشكل كبير (مثلاً شخص يعمل من المنزل بالتكييف طوال اليوم مقابل شخص يقضي معظم وقته خارج المنزل). الحل الأعدل هو تقسيم الفاتورة حسب **مؤشر استهلاك تقريبي** لكل شخص — عدد الساعات التي يقضيها في المنزل مع تشغيل الأجهزة — بدل القسمة المتساوية البحتة على عدد الأشخاص.

## ليش التقسيم المتساوي لا يكفي دائماً؟

بعض الفواتير (كالإنترنت) لا تتأثر بمن يستخدمها أكثر، لكن الكهرباء والماء مختلفان:

- **تكييف الهواء**: الشخص الذي يعمل من المنزل يشغّل المكيف ساعات أطول من زميله الذي يخرج طوال النهار
- **السفر المتكرر**: شريك يسافر نصف الشهر يستهلك أقل بكثير ممن يبقى في المسكن دائماً
- **أجهزة شخصية**: جهاز ألعاب يعمل 24 ساعة، أو غسالة تُستخدم يومياً من شخص واحد فقط
- **اختلاف عدد ساعات الاستحمام**: بعض الأشخاص يستهلكون ماء ساخن أكثر من غيرهم

## متى يكفي التقسيم المتساوي؟

- **جدول حياة متشابه**: إذا كان الجميع يعمل بنفس الساعات تقريباً ويقضي وقتاً متقارباً في المنزل
- **فواتير لا تتأثر بالاستخدام الفردي**: مثل الإنترنت أو رسوم الصيانة الثابتة
- **فرق ضئيل لا يستحق التعقيد**: أحياناً الفرق بالريالات صغير جداً بحيث لا يستحق حساباً دقيقاً

## كيف تحسب التقسيم حسب الاستهلاك الفعلي؟

### الطريقة الأدق: عداد فرعي أو قارئ استهلاك ذكي
لو أمكن تركيب مقياس استهلاك ذكي (Smart Plug) على غرفة كل شخص أو جهازه الرئيسي (مكيف الغرفة مثلاً)، يمكن قراءة الاستهلاك الفعلي بالكيلوواط/ساعة لكل شخص وتقسيم الفاتورة بنفس النسبة تماماً.

### الطريقة التقريبية: مؤشر ساعات الوجود مع التشغيل
إذا لم يتوفر عداد فرعي، استخدم تقديراً معقولاً: عدد الساعات اليومية التي يقضيها كل شخص في المنزل مع تشغيل الأجهزة الرئيسية (تكييف، أجهزة كهربائية).

### مثال عملي
فاتورة كهرباء شهرية 450 ريال بين 3 شركاء سكن:
- أحمد يعمل من المنزل، يشغّل المكيف تقريباً 10 ساعات يومياً
- سالم يخرج للعمل، يشغّله تقريباً 6 ساعات يومياً (المساء والليل)
- خالد يسافر كثيراً لعمله، متواجد نصف الشهر فقط، بمعدل 3 ساعات يومياً تقريباً على كامل الشهر

**حساب "ساعات الاستخدام الشهرية" لكل شخص** (× 30 يوم):
- أحمد: 10 × 30 = 300 ساعة
- سالم: 6 × 30 = 180 ساعة
- خالد: 3 × 30 = 90 ساعة

**مجموع الساعات** = 300 + 180 + 90 = 570 ساعة
**تكلفة الساعة الواحدة** = 450 ÷ 570 ≈ 0.79 ريال

- نصيب أحمد = 300 × 0.79 ≈ 237 ريال
- نصيب سالم = 180 × 0.79 ≈ 142 ريال
- نصيب خالد = 90 × 0.79 ≈ 71 ريال

قارن هذا بالتقسيم المتساوي (150 ريال لكل واحد)، الذي كان سيجعل خالد يدفع أكثر من ضعف استهلاكه الفعلي رغم غيابه المتكرر.

## هل يمكن تقسيم فاتورة الكهرباء بين الساكنين على عداد واحد؟

نعم، يمكن تقسيم فاتورة كهرباء واحدة بين ساكنين أو أكثر على عداد مشترك بثلاث طرق مختصرة: **التقسيم بالتساوي**، **التقسيم حسب عدد وحدات التكييف أو الغرف المستخدمة**، أو **التقسيم حسب فترات الاستخدام** (نهاري مقابل ليلي). اختيار الطريقة يعتمد على مدى تشابه استخدام كل ساكن للكهرباء.

### الطريقة 1: التقسيم بالتساوي
مناسبة فقط إذا كان الساكنان يستخدمان المنزل والأجهزة بساعات متقاربة تقريباً.

### الطريقة 2: حسب عدد وحدات التكييف أو الغرف المستخدمة
كل ساكن يُحسب له نصيب حسب عدد مكيفات غرفته وساعات تشغيلها، بدل الاعتماد على عدد الأشخاص فقط.

### الطريقة 3: حسب فترات الاستخدام (نهاري أم ليلي)
إذا كان أحدهما يعمل من المنزل نهاراً والآخر يعمل خارجاً ويستخدم المنزل ليلاً فقط، يمكن تقسيم الفاتورة حسب نسبة ساعات كل فترة.

### مثال بالنسب
ساكنان يتشاركان فاتورة كهرباء واحدة. الساكن أ يعمل من المنزل، فمكيف غرفته يعمل تقريباً 14 ساعة يومياً. الساكن ب يخرج للعمل، فمكيف غرفته يعمل تقريباً 6 ساعات يومياً فقط (ليلاً).

**إجمالي ساعات تشغيل المكيفات** = 14 + 6 = 20 ساعة.
- نصيب الساكن أ = (14 ÷ 20) × 100 = **70%** من الفاتورة
- نصيب الساكن ب = (6 ÷ 20) × 100 = **30%** من الفاتورة

بهذه الطريقة يدفع الساكن أ 70% والساكن ب 30%، بدل 50% لكل واحد في التقسيم المتساوي الذي كان سيجعل الساكن ب يدفع حوالي 67% أكثر من نصيبه الفعلي.

## ماذا عن فاتورة الماء؟

الماء أصعب في القياس الفردي من الكهرباء، لذا الطرق الشائعة:

- **التقسيم بالتساوي**: مقبول إذا كان الاستهلاك متقارباً بين الجميع
- **حسب عدد أيام الوجود الفعلي بالشهر**: نفس منطق الكهرباء، لكن بعدد الأيام بدل الساعات
- **استثناء استخدامات خاصة**: مثل شخص يغسل سيارته بانتظام بخرطوم المسكن — يمكن الاتفاق على مساهمة إضافية منه

## كيف تقسم فاتورة المياه على الوحدات لما العمارة فيها عداد واحد؟

هذا موقف مختلف عن تقسيم الفاتورة بين شركاء سكن داخل شقة واحدة: هنا عداد ماء واحد يغذي **عدة وحدات مستقلة** في نفس العمارة (شقق مختلفة، لكل واحدة سكانها الخاصون)، بدون عداد فرعي لكل وحدة. الطريقتان الأكثر استخداماً هما **عدد السكان في كل وحدة** أو **مساحة الوحدة** كنسبة من إجمالي مساحة العمارة.

### مثال عملي: عمارة من 4 وحدات

عمارة بها 4 وحدات تتشارك عداد ماء واحد. بيانات الوحدات:

- **الوحدة 1**: 30% من إجمالي مساحة العمارة، يسكنها 4 أشخاص
- **الوحدة 2**: 25% من المساحة، يسكنها 2 أشخاص
- **الوحدة 3**: 25% من المساحة، يسكنها 3 أشخاص
- **الوحدة 4**: 20% من المساحة، يسكنها شخص واحد

**إجمالي عدد السكان في العمارة** = 4 + 2 + 3 + 1 = 10 أشخاص.

**التقسيم حسب عدد السكان**: نصيب كل وحدة = (عدد سكانها ÷ 10) × 100
- الوحدة 1: 40% | الوحدة 2: 20% | الوحدة 3: 30% | الوحدة 4: 10%

**التقسيم حسب مساحة الوحدة**: نصيب كل وحدة = نسبة مساحتها كما هي
- الوحدة 1: 30% | الوحدة 2: 25% | الوحدة 3: 25% | الوحدة 4: 20%

لاحظوا الفرق: الوحدة 4 (شخص واحد لكن مساحة كبيرة نسبياً) تدفع 10% فقط حسب عدد السكان، لكن 20% حسب المساحة. الوحدات الكبيرة غالباً فيها استهلاك ماء أعلى (حدائق، عدة حمامات) حتى لو عدد سكانها قليل، فلهذا كثير من العمارات تعتمد التقسيم حسب مساحة الوحدة أو مزيجاً بين المساحة وعدد السكان، لا عدد السكان فقط.

## خطوات عملية لتطبيق هذا النظام

### الخطوة 1: اتفقوا على طريقة القياس قبل أول فاتورة
حددوا: هل ستستخدمون عداداً فرعياً، أم مؤشر الساعات التقريبي، أم تقسيماً متساوياً بسيطاً؟

### الخطوة 2: سجّلوا جدول الحضور التقريبي لكل شخص
لا يحتاج دقة زائدة — تقدير عام لساعات الوجود في المنزل كافٍ لمعظم الحالات.

### الخطوة 3: سجّلوا كل فاتورة بالنسب المتفق عليها
استخدم تطبيق مثل Diviso لتسجيل فاتورة الكهرباء وقسمتها بالنسب المتفق عليها بدل القسمة المتساوية.

### الخطوة 4: راجعوا النسب كل بضعة أشهر
إذا تغيّر جدول أحد الشركاء (بدأ العمل من المنزل مثلاً)، عدّلوا النسب المتفق عليها.

## أخطاء شائعة عند تقسيم فواتير المرافق

- **التقسيم المتساوي رغم فروقات كبيرة بالاستهلاك**: يخلق استياءً متكرراً كل شهر
- **عدم توثيق طريقة الحساب**: يصعب تذكر الاتفاق الأصلي بعد أشهر
- **تجاهل التغيرات الموسمية**: استهلاك الصيف (تكييف) يختلف جذرياً عن الشتاء
- **الخلط بين فواتير مختلفة الطبيعة**: الإنترنت يُقسّم بالتساوي دائماً، بينما الكهرباء قد تحتاج تقسيماً مختلفاً

## كيف يساعدك Diviso في هذا الموقف؟

- ✅ تسجيل كل فاتورة (كهرباء، ماء، إنترنت) كبند منفصل بطريقة تقسيم مختلفة لكل واحدة
- ✅ سجل شهري واضح يوضح كيف حُسب نصيب كل شخص
- ✅ تسجيل الدفع وتأكيد الاستلام لكل فاتورة

## أسئلة شائعة

### هل يجب تقسيم فاتورة الكهرباء بالتساوي بين شركاء السكن؟
ليس بالضرورة. إذا اختلف استهلاك الأجهزة (خصوصاً التكييف) بشكل كبير بسبب اختلاف ساعات الوجود في المنزل، فالأعدل تقسيم الفاتورة حسب مؤشر استهلاك تقريبي لكل شخص بدل التقسيم المتساوي.

### كيف أحسب نصيبي من فاتورة الكهرباء بدون عداد فرعي؟
استخدم تقديراً معقولاً لعدد الساعات اليومية التي تقضيها في المنزل مع تشغيل الأجهزة الرئيسية، ثم اقسم الفاتورة الإجمالية على مجموع ساعات كل الشركاء مجتمعة، واضرب الناتج في ساعاتك الفعلية.

### هل تُقسّم فاتورة الإنترنت بنفس طريقة الكهرباء؟
لا، الإنترنت عادة يُقسّم بالتساوي بين الجميع لأن الاستخدام الفردي لا يزيد التكلفة الإجمالية بشكل ملموس، بعكس الكهرباء والماء اللذين يرتبطان مباشرة بالاستهلاك الفعلي.

### كيف اقسم فاتورة الكهرباء بين شخصين؟
احسبوا نسبة استخدام كل شخص (حسب ساعات تشغيل المكيف، أو فترات الوجود نهاراً وليلاً)، واقسموا الفاتورة بنفس هذه النسبة بدل 50% لكل واحد، إلا إذا كان الاستخدام متقارباً بالفعل فالتقسيم المتساوي يكفي.

## الخلاصة

فواتير المرافق المشتركة لا يجب أن تكون مصدر خلاف شهري متكرر. اتفقوا على طريقة قياس معقولة للاستهلاك، وثّقوها، ودعوا التطبيق يتابع الحسابات بدل الجدال كل شهر.

**جرب Diviso الآن وقسّم فواتير الكهرباء والماء بعدل حسب الاستهلاك الفعلي.**
    `,
    contentEn: `
## Quick Answer

Splitting the electricity bill equally among roommates can be unfair when actual usage differs significantly — for example, someone who works from home with the AC running all day versus someone who's out of the house most of the time. The fairer solution is to split the bill based on an **approximate usage indicator** for each person — the hours they spend at home with appliances running — instead of a plain equal split by headcount.

## Why an Equal Split Doesn't Always Work

Some bills (like internet) aren't affected by who uses them more, but electricity and water are different:

- **Air conditioning**: someone working from home runs the AC far longer than a roommate who's out all day
- **Frequent travel**: a roommate who travels half the month uses far less than one who's always home
- **Personal devices**: a gaming PC running 24 hours, or a washing machine used daily by just one person
- **Different shower habits**: some people use noticeably more hot water than others

## When Is an Equal Split Actually Fine?

- **Similar life schedules**: if everyone works roughly the same hours and spends similar time at home
- **Bills unaffected by individual usage**: like internet or fixed maintenance fees
- **A negligible difference**: sometimes the difference in riyals is too small to justify a complex calculation

## How to Calculate a Split Based on Actual Usage

### The Most Accurate Method: A Sub-Meter or Smart Plug
If you can install a smart plug or sub-meter on each person's room or main appliance (like a room AC unit), you can read the actual kWh consumption per person and split the bill in exactly that proportion.

### The Approximate Method: A "Hours Present With Usage" Indicator
Without a sub-meter, use a reasonable estimate: the daily hours each person spends at home with major appliances running (AC, electronics).

### A Worked Example
A monthly electricity bill of 450 SAR split among 3 roommates:
- Ahmed works from home, running the AC about 10 hours a day
- Salem goes out to work, running it about 6 hours a day (evenings and night)
- Khaled travels frequently for work, home only half the month, averaging about 3 hours a day across the full month

**Calculating "monthly usage hours" for each person** (× 30 days):
- Ahmed: 10 × 30 = 300 hours
- Salem: 6 × 30 = 180 hours
- Khaled: 3 × 30 = 90 hours

**Total hours** = 300 + 180 + 90 = 570 hours
**Cost per hour** = 450 ÷ 570 ≈ 0.79 SAR

- Ahmed's share = 300 × 0.79 ≈ 237 SAR
- Salem's share = 180 × 0.79 ≈ 142 SAR
- Khaled's share = 90 × 0.79 ≈ 71 SAR

Compare this to an equal split (150 SAR each), which would have made Khaled pay more than double his actual usage despite his frequent absences.

## Can You Split One Electricity Bill Between Housemates on a Single Meter?

Yes, a single electricity bill shared by two or more housemates on one meter can be split with three short methods: **an equal split**, **by the number of AC units or rooms actually used**, or **by usage periods** (daytime vs. nighttime). Which one fits depends on how similar each housemate's electricity use actually is.

### Method 1: An Equal Split
Only fair if both housemates use the home and its appliances for roughly similar hours.

### Method 2: By the Number of AC Units or Rooms Used
Each housemate's share is calculated by how many AC units their room has and how many hours they run, instead of relying on headcount alone.

### Method 3: By Usage Periods (Daytime vs. Nighttime)
If one works from home during the day and the other is out and only uses the home at night, the bill can be split by the ratio of hours in each period.

### A Percentage Example
Two housemates share one electricity bill. Housemate A works from home, so their room's AC runs about 14 hours a day. Housemate B goes out to work, so their room's AC only runs about 6 hours a day (at night).

**Total AC-running hours** = 14 + 6 = 20 hours.
- Housemate A's share = (14 ÷ 20) × 100 = **70%** of the bill
- Housemate B's share = (6 ÷ 20) × 100 = **30%** of the bill

This way, Housemate A pays 70% and Housemate B pays 30%, instead of 50% each under an equal split — which would have made Housemate B pay about 67% more than their actual share.

## What About the Water Bill?

Water is harder to measure individually than electricity, so the common approaches are:

- **Equal split**: acceptable if usage is roughly similar across everyone
- **By actual days present in the month**: the same logic as electricity, but using days instead of hours
- **Excluding special usage**: like someone regularly washing their car with the house hose — the group can agree on an extra contribution from them

## How Do You Split One Building Water Meter Across Units?

This is a different situation from splitting a bill among roommates inside one apartment: here, a single water meter feeds **several independent units** in the same building (separate apartments, each with its own residents), with no sub-meter per unit. The two most common approaches are splitting by **the number of residents in each unit** or by **each unit's size** as a percentage of the building's total area.

### A Worked Example: A 4-Unit Building

A building with 4 units sharing one water meter. The units' data:

- **Unit 1**: 30% of the building's total area, home to 4 people
- **Unit 2**: 25% of the area, home to 2 people
- **Unit 3**: 25% of the area, home to 3 people
- **Unit 4**: 20% of the area, home to 1 person

**Total residents in the building** = 4 + 2 + 3 + 1 = 10 people.

**Splitting by number of residents**: each unit's share = (its resident count ÷ 10) × 100
- Unit 1: 40% | Unit 2: 20% | Unit 3: 30% | Unit 4: 10%

**Splitting by unit size**: each unit's share = its area percentage as-is
- Unit 1: 30% | Unit 2: 25% | Unit 3: 25% | Unit 4: 20%

Notice the difference: Unit 4 (one person, but a relatively large area) pays only 10% by resident count, but 20% by area. Larger units often have higher water usage (gardens, multiple bathrooms) even with fewer residents, which is why many buildings split by unit size, or a mix of size and resident count, rather than resident count alone.

## A Practical System for Applying This

### Step 1: Agree on the Measurement Method Before the First Bill
Decide: will you use a sub-meter, an approximate hours indicator, or a simple equal split?

### Step 2: Log Each Person's Approximate Presence Schedule
No need for excessive precision — a general estimate of hours at home is enough for most cases.

### Step 3: Log Each Bill With the Agreed Percentages
Use an app like Diviso to log the electricity bill and split it by the agreed percentages instead of an equal split.

### Step 4: Review the Ratios Every Few Months
If someone's schedule changes (say, they start working from home), adjust the agreed-upon ratios.

## Common Mistakes When Splitting Utility Bills

- **An equal split despite large usage differences**: creates recurring monthly resentment
- **Not documenting the calculation method**: makes it hard to remember the original agreement months later
- **Ignoring seasonal changes**: summer usage (AC) differs drastically from winter
- **Mixing up different bill types**: internet should always split equally, while electricity may need a different split

## How Diviso Helps in This Situation

- ✅ Logs each bill (electricity, water, internet) as a separate line item with its own splitting method
- ✅ A clear monthly record showing how each person's share was calculated
- ✅ Record each payment and confirm receipt for every bill

## Frequently Asked Questions

### Should the electricity bill always be split equally among roommates?
Not necessarily. If appliance usage (especially AC) differs significantly due to different hours spent at home, it's fairer to split the bill based on an approximate usage indicator for each person instead of a plain equal split.

### How do I calculate my share of the electricity bill without a sub-meter?
Use a reasonable estimate of the daily hours you spend at home with major appliances running, then divide the total bill by the combined hours of all roommates, and multiply the result by your own actual hours.

### Is the internet bill split the same way as electricity?
No, internet is usually split equally among everyone because individual usage doesn't meaningfully increase the total cost, unlike electricity and water, which are directly tied to actual consumption.

### How do I split the electricity bill between two people?
Calculate each person's usage ratio (based on AC-running hours, or daytime vs. nighttime presence), then split the bill by that same ratio instead of 50/50 — unless usage is already similar, in which case an equal split is fine.

## Conclusion

Shared utility bills shouldn't be a recurring monthly source of conflict. Agree on a reasonable usage measurement method, document it, and let the app track the numbers instead of arguing every month.

**Try Diviso now and split your electricity and water bills fairly based on actual usage.**
    `
  },
  {
    slug: "split-airbnb-cost-by-room-type",
    title: "كيف تقسم تكلفة شقة إير بي إن بي (Airbnb) بعدل حسب نوع الغرفة؟",
    titleEn: "How to Split an Airbnb or Vacation Rental Cost Fairly by Room Type",
    description: "طريقة عادلة لتقسيم تكلفة شقة أو فيلا مستأجرة بين مجموعة عندما تختلف جودة الغرف، مع مثال حساب باستخدام أوزان نسبية لكل غرفة بدل التقسيم المتساوي البحت.",
    descriptionEn: "A fair way to split a rented Airbnb or vacation home among a group when the rooms differ in quality, using a weighted formula instead of a plain equal split.",
    keywords: ["تقسيم تكلفة إير بي إن بي", "تقسيم إيجار شقة مشتركة للرحلة", "من يدفع أكثر للغرفة الرئيسية", "تقسيم تكلفة الفيلا بين الأصدقاء", "حساب نصيب الغرفة في الرحلة", "تقسيم سكن الرحلة الجماعية"],
    keywordsEn: ["how to split airbnb cost by room", "fair way to split vacation rental cost", "who pays more for the master bedroom split", "split villa rental cost with friends", "weighted room cost splitting", "group trip accommodation cost calculator"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-04",
    content: `
## الإجابة المختصرة

عندما تختلف جودة الغرف في شقة أو فيلا مستأجرة (غرفة رئيسية بحمام خاص مقابل غرفة أطفال بأسرّة بطابقين)، فالتقسيم المتساوي البحت غير عادل. الطريقة الأعدل هي **التقسيم الموزون**: تُعطى كل غرفة "وزناً نسبياً" حسب جودتها، ثم تُقسّم التكلفة الإجمالية على مجموع الأوزان، بحيث يدفع نزلاء الغرفة الأفضل نصيباً أعلى قليلاً من نزلاء الغرف الأبسط.

## ليش التقسيم المتساوي لا يكفي هنا؟

لو 6 أشخاص استأجروا فيلا فيها 3 غرف مختلفة الجودة (غرفة رئيسية بحمام خاص، غرفة عادية، غرفة بأسرّة بطابقين)، والتقسيم المتساوي يعني أن من ينام في الغرفة الرئيسية يدفع نفس مبلغ من ينام في الغرفة الأبسط رغم الفرق الواضح في الراحة والخصوصية. هذا يخلق شعوراً بعدم العدالة، خصوصاً إذا تكررت هذه الرحلات مع نفس المجموعة.

## كيف تحسب التقسيم الموزون بدقة؟

### الخطوة 1: حدد وزناً نسبياً لكل غرفة
أعط كل غرفة رقماً يعكس جودتها النسبية (1.0 = المستوى القياسي، أعلى = أفضل، أقل = أبسط). حدد هذه الأوزان بالاتفاق الجماعي قبل الحجز.

### الخطوة 2: اجمع "وزن كل شخص" بناءً على غرفته
كل نزيل في غرفة معينة يأخذ نفس وزن الغرفة، بغض النظر عن عدد من يشاركونه الغرفة.

### الخطوة 3: اقسم التكلفة الإجمالية على مجموع الأوزان
هذا يعطيك "قيمة الوحدة الواحدة من الوزن"، ثم تضربها في وزن كل شخص للحصول على نصيبه.

### مثال عملي
فيلا بتكلفة إجمالية 2400 ريال لثلاث ليالٍ، بها 6 نزلاء موزعين على 3 غرف:
- الغرفة الرئيسية (حمام خاص، 2 أشخاص): وزن 1.3 لكل شخص
- الغرفة العادية (2 أشخاص): وزن 1.0 لكل شخص
- غرفة الأسرّة بطابقين (2 أشخاص): وزن 0.7 لكل شخص

**مجموع الأوزان** = (2 × 1.3) + (2 × 1.0) + (2 × 0.7) = 2.6 + 2 + 1.4 = 6

**قيمة وحدة الوزن** = 2400 ÷ 6 = 400 ريال

- نصيب كل شخص في الغرفة الرئيسية = 400 × 1.3 = 520 ريال
- نصيب كل شخص في الغرفة العادية = 400 × 1.0 = 400 ريال
- نصيب كل شخص في غرفة الأسرّة = 400 × 0.7 = 280 ريال

**التحقق**: (520 × 2) + (400 × 2) + (280 × 2) = 1040 + 800 + 560 = 2400 ريال، مطابق تماماً للتكلفة الإجمالية.

قارن هذا بالتقسيم المتساوي (400 ريال لكل شخص بغض النظر عن الغرفة)، الذي كان سيجعل نزلاء الغرفة الرئيسية يدفعون أقل من قيمتها الفعلية على حساب نزلاء الغرفة الأبسط.

## كيف تحدد الأوزان بشكل عادل؟

- **اسألوا: كم كانت لتكلف هذه الغرفة لو حُجزت منفردة؟** استخدموا فرق الأسعار كدليل تقريبي للوزن
- **راعوا الخصوصية**: حمام خاص أو شرفة يستحق وزناً أعلى من الميزات المشتركة
- **لا تبالغوا في الدقة**: أوزان بسيطة مثل 0.7 / 1.0 / 1.3 كافية، لا داعي لحسابات معقدة

## ماذا عن المصاريف المشتركة غير المرتبطة بالغرف؟

الطعام، النقل، والأنشطة الجماعية تُقسّم بالتساوي على الجميع بغض النظر عن الغرفة، لأن الجميع يستفيد منها بالتساوي. فقط تكلفة الإقامة نفسها هي التي تخضع للتقسيم الموزون.

## خطوات عملية لتطبيق هذه الطريقة

### الخطوة 1: اتفقوا على الأوزان قبل الحجز
ناقشوا توزيع الغرف والأوزان المناسبة قبل تأكيد الحجز، لتجنب أي خلاف لاحق.

### الخطوة 2: سجّلوا نصيب كل شخص كنسبة متفق عليها
استخدم تطبيق مثل Diviso لتسجيل مصروف الإقامة وقسمته بالنسب المتفق عليها حسب غرفة كل نزيل بدل القسمة المتساوية.

### الخطوة 3: افصلوا مصاريف الإقامة عن باقي مصاريف الرحلة
سجّلوا الطعام والأنشطة كمصاريف منفصلة تُقسّم بالتساوي، حتى لا تختلط بحساب الغرف.

### الخطوة 4: راجعوا الحساب النهائي قبل السفر
تأكدوا أن الجميع موافق على الأوزان والنصيب النهائي قبل تحويل الدفعة الأولى.

## أخطاء شائعة عند تقسيم تكلفة السكن الجماعي

- **التقسيم المتساوي البحت رغم اختلاف الغرف**: يظلم نزلاء الغرف الأبسط أو يفضّل نزلاء الغرف الأفضل بشكل غير عادل
- **عدم الاتفاق على الأوزان مسبقاً**: يخلق نقاشاً محرجاً بعد الوصول للسكن
- **خلط تكلفة الغرف بمصاريف الطعام والأنشطة**: يصعّب التسوية النهائية
- **تجاهل حجم الغرفة عند تساوي عدد النزلاء**: غرفة كبيرة لشخصين تستحق وزناً أعلى من غرفة صغيرة لنفس العدد

## كيف يساعدك Diviso في هذا الموقف؟

- ✅ تسجيل مصروف الإقامة وقسمته بالنسب المتفق عليها حسب غرفة كل شخص
- ✅ فصل تكلفة الغرف عن باقي مصاريف الرحلة المشتركة
- ✅ حساب تلقائي دقيق يضمن مطابقة المجموع للتكلفة الإجمالية
- ✅ سجل واضح يوضح النصيب المتفق عليه لكل شخص

## أسئلة شائعة

### هل يجب أن يدفع الجميع نفس المبلغ في شقة Airbnb المشتركة؟
لا، إذا اختلفت جودة الغرف (حمام خاص، حجم، خصوصية)، فالأعدل تطبيق تقسيم موزون يجعل نزلاء الغرف الأفضل يدفعون نصيباً أعلى قليلاً من نزلاء الغرف الأبسط.

### كيف أحدد وزن كل غرفة في الحساب؟
استخدم فرق الأسعار التقريبي لو حُجزت كل غرفة منفردة كدليل، أو اتفقوا جماعياً على أرقام بسيطة (مثل 0.7 للغرفة الأبسط و1.3 للغرفة الأفضل) قبل الحجز.

### هل يشمل التقسيم الموزون مصاريف الطعام والأنشطة أيضاً؟
لا، التقسيم الموزون يُطبّق فقط على تكلفة الإقامة نفسها. المصاريف المشتركة الأخرى كالطعام والنقل تُقسّم بالتساوي على الجميع لأن الكل يستفيد منها بنفس القدر.

## الخلاصة

تقسيم تكلفة السكن الجماعي بعدل يحتاج مراعاة اختلاف جودة الغرف، لا فقط عدد النزلاء. استخدموا نظام الأوزان البسيط، اتفقوا عليه مسبقاً، ودعوا التطبيق يحسب النصيب الدقيق لكل شخص.

**جرب Diviso الآن وقسّم تكلفة سكن رحلتكم القادمة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

When a rented Airbnb or vacation home has rooms of different quality (a master suite with a private bathroom versus a bunk room for kids), a plain equal split isn't fair. The better approach is a **weighted split**: assign each room a relative weight based on its quality, then divide the total cost by the sum of those weights, so guests in the nicer room pay a slightly higher share than guests in the simpler rooms.

## Why an Equal Split Doesn't Work Here

If 6 people rent a villa with 3 rooms of different quality (a master suite with a private bathroom, a standard room, and a bunk room), an equal split means whoever sleeps in the master suite pays the same amount as whoever sleeps in the simpler room, despite the obvious difference in comfort and privacy. This creates a sense of unfairness, especially if the same group takes trips like this repeatedly.

## How to Calculate a Weighted Split Precisely

### Step 1: Assign a Relative Weight to Each Room
Give each room a number reflecting its relative quality (1.0 = standard level, higher = better, lower = simpler). Agree on these weights as a group before booking.

### Step 2: Determine Each Person's Weight Based on Their Room
Every guest in a given room takes that room's weight, regardless of how many people share the room.

### Step 3: Divide the Total Cost by the Sum of All Weights
This gives you the "value per weight unit," which you then multiply by each person's weight to get their share.

### A Worked Example
A villa with a total cost of 2,400 SAR for three nights, with 6 guests split across 3 rooms:
- Master suite (private bathroom, 2 people): weight 1.3 per person
- Standard room (2 people): weight 1.0 per person
- Bunk room (2 people): weight 0.7 per person

**Sum of weights** = (2 × 1.3) + (2 × 1.0) + (2 × 0.7) = 2.6 + 2 + 1.4 = 6

**Value per weight unit** = 2,400 ÷ 6 = 400 SAR

- Each master suite guest's share = 400 × 1.3 = 520 SAR
- Each standard room guest's share = 400 × 1.0 = 400 SAR
- Each bunk room guest's share = 400 × 0.7 = 280 SAR

**Check**: (520 × 2) + (400 × 2) + (280 × 2) = 1,040 + 800 + 560 = 2,400 SAR, matching the total cost exactly.

Compare this to an equal split (400 SAR per person regardless of room), which would have let the master suite guests underpay for its actual value at the expense of the guests in the simpler room.

## How to Set the Weights Fairly

- **Ask: what would this room have cost booked separately?** Use the price difference as a rough guide for the weight
- **Factor in privacy**: a private bathroom or balcony deserves a higher weight than shared amenities
- **Don't overthink the precision**: simple weights like 0.7 / 1.0 / 1.3 are enough — no need for complex math

## What About Shared Costs Unrelated to Rooms?

Food, transportation, and group activities should be split equally among everyone regardless of room, since everyone benefits from them equally. Only the accommodation cost itself gets the weighted split treatment.

## A Practical System for Applying This Method

### Step 1: Agree on the Weights Before Booking
Discuss the room assignments and appropriate weights before confirming the booking, to avoid any dispute later.

### Step 2: Log Each Person's Share as an Agreed Percentage
Use an app like Diviso to log the accommodation expense and split it by the agreed percentages based on each guest's room instead of an equal split.

### Step 3: Separate Accommodation Costs From the Rest of the Trip's Expenses
Log food and activities as separate expenses split equally, so they don't get mixed up with the room calculation.

### Step 4: Review the Final Numbers Before Traveling
Make sure everyone agrees on the weights and final shares before the first payment is transferred.

## Common Mistakes When Splitting Shared Accommodation Costs

- **A plain equal split despite different rooms**: unfairly penalizes guests in simpler rooms or unfairly favors guests in nicer ones
- **Not agreeing on weights in advance**: creates an awkward conversation after arriving at the property
- **Mixing room costs with food and activity expenses**: makes the final settlement harder to untangle
- **Ignoring room size when occupancy is equal**: a large room for two deserves a higher weight than a small room for the same number of people

## How Diviso Helps in This Situation

- ✅ Logs the accommodation expense and splits it by agreed percentages based on each person's room
- ✅ Keeps room costs separate from the rest of the trip's shared expenses
- ✅ Automatic, accurate calculation that ensures the total matches the actual cost
- ✅ A clear record of the agreed share for each person

## Frequently Asked Questions

### Should everyone pay the same amount in a shared Airbnb?
Not necessarily. If the rooms differ in quality (private bathroom, size, privacy), the fairer approach is a weighted split that has guests in the nicer rooms pay a slightly higher share than those in simpler rooms.

### How do I determine the weight for each room?
Use the approximate price difference if each room were booked separately as a guide, or agree as a group on simple numbers (like 0.7 for the simplest room and 1.3 for the best one) before booking.

### Does the weighted split also apply to food and activity costs?
No, the weighted split applies only to the accommodation cost itself. Other shared expenses like food and transportation should be split equally among everyone, since everyone benefits from them the same amount.

## Conclusion

Splitting shared accommodation costs fairly means accounting for the difference in room quality, not just the number of guests. Use a simple weighting system, agree on it in advance, and let the app calculate each person's exact share.

**Try Diviso now and split your next trip's accommodation costs with complete fairness.**
    `
  },
  {
    slug: "split-bachelor-bachelorette-party-costs",
    title: "كيف تقسم مصاريف رحلة توديع العزوبية بين المدعوين؟",
    titleEn: "How to Split Bachelor or Bachelorette Party Costs (Including the Guest of Honor's Share)",
    description: "دليل عملي لتقسيم مصاريف رحلة أو حفلة توديع العزوبية بين المدعوين بعدل، مع توضيح هل يدفع صاحب المناسبة نصيبه أم لا وكيف تُدار الدفعات المقدمة.",
    descriptionEn: "A practical guide to splitting bachelor or bachelorette party costs fairly among attendees, including whether the guest of honor pays their share and how to manage upfront deposits.",
    keywords: ["تقسيم مصاريف توديع العزوبية", "رحلة توديع العزوبية", "هل تدفع العروس نصيبها", "مصاريف حفلة العزابة", "تنظيم رحلة وداع العزوبية", "تقسيم فلوس رحلة الصديقات"],
    keywordsEn: ["how to split bachelorette party costs", "does the bride pay for her own bachelorette", "bachelor party expense splitting", "bachelorette trip cost calculator", "who pays for the bachelor party", "splitting costs for a bridal party trip"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-03",
    content: `
## الإجابة المختصرة

العرف السائد في رحلات توديع العزوبية هو أن **صاحب المناسبة (العروس أو العريس) لا يدفع نصيبه من تكلفة الإقامة والأنشطة**، بل يتقاسم باقي المدعوين التكلفة الكاملة فيما بينهم. أي أن نصيب الفرد = التكلفة الإجمالية ÷ (عدد الحاضرين ناقص واحد). المنظم عادة يجمع دفعة مقدمة من الجميع قبل الحجز لتغطية العربون، ويُسوّى الحساب النهائي بعد الرحلة.

## ليش تقسيم مصاريف توديع العزوبية مختلف عن أي رحلة عادية؟

هذا النوع من المناسبات له ديناميكية خاصة لا تنطبق على رحلات الأصدقاء العادية:

- **صاحب المناسبة لا يدفع (عادة)**: التقليد المتعارف عليه أن يتحمل باقي المدعوين تكلفته كهدية غير مباشرة
- **منظم واحد يتحمل العبء الإداري**: عادة صديقة مقربة أو أخت تتولى الحجوزات والدفع المقدم
- **مصاريف إضافية خاصة**: ملابس متطابقة، ديكورات، هدايا ترحيبية، كيك — تُضاف فوق تكلفة الإقامة والأنشطة
- **حساسية الميزانية**: بعض المدعوات قد تكون ميزانيتهن محدودة، فيحتاج المنظم مراعاة ذلك عند اختيار مستوى الفعاليات

## كيف تحسب نصيب كل مدعو بدقة؟

### القاعدة الأساسية
**نصيب الفرد = التكلفة الإجمالية للرحلة ÷ (عدد الحاضرين − 1)**

الناقص واحد هنا يمثل صاحب المناسبة الذي لا يُحسب ضمن من يدفع.

### مثال عملي
رحلة توديع عزوبية لعروس مع 6 صديقات (7 حاضرات بالمجموع، منهن العروس)، والتكلفة الإجمالية للإقامة والأنشطة 3500 ريال:

- عدد من يدفع فعلياً = 7 − 1 = 6 أشخاص
- نصيب كل واحدة = 3500 ÷ 6 ≈ 583 ريال

لو قُسّمت التكلفة على الجميع بمن فيهن العروس (تقسيم خاطئ شائع)، كان نصيب كل واحدة سينخفض إلى 500 ريال، لكن هذا يخالف عرف المناسبة الذي يقوم على "الإهداء الجماعي" لصاحبة المناسبة.

### ماذا عن المصاريف الإضافية (ملابس، ديكور، هدايا)؟
تُضاف هذه المصاريف إلى التكلفة الإجمالية قبل القسمة، ما لم يتفق المدعوون على استثنائها (مثلاً: كل واحدة تشتري ملابسها الخاصة على حسابها الشخصي بدل تحميلها للمجموعة).

## كيف تُدار الدفعات المقدمة (العربون)؟

- **حدد مبلغاً ثابتاً مقدماً**: يطلب المنظم من الجميع تحويل مبلغ محدد قبل الحجز (مثلاً 200 ريال) لتأمين العربون
- **وثّق من دفع العربون**: حتى لا يضطر المنظم لتغطية نصيب أحد لم يحوّل بعد
- **اربط العربون بالتسوية النهائية**: يُخصم من نصيب كل شخص عند التسوية بعد الرحلة، لا يُضاف كمبلغ منفصل

## متى يُستثنى صاحب المناسبة من "عدم الدفع"؟

- **ميزانية المجموعة محدودة**: أحياناً يتفق الجميع على تقسيم متساوٍ يشمل صاحب المناسبة إذا كانت الميزانية ضيقة
- **صاحب المناسبة يصرّ على المشاركة**: بعض العرسان يفضلون دفع نصيبهم تجنباً للشعور بالمديونية للمجموعة
- **الأنشطة الفردية الإضافية**: لو أضاف صاحب المناسبة نشاطاً شخصياً خارج البرنامج المتفق عليه، يدفعه بنفسه

## خطوات عملية لتنظيم رحلة توديع العزوبية

### الخطوة 1: حدد الميزانية والحاضرين مبكراً
اجمع قائمة نهائية بالمدعوين قبل الحجز، لأن أي إضافة أو انسحاب لاحق يغيّر نصيب الجميع.

### الخطوة 2: أنشئ مجموعة تحصيل واحدة
استخدم تطبيق مثل Diviso لإنشاء مجموعة خاصة بالرحلة، مستثنياً صاحب المناسبة من قائمة من يدفع.

### الخطوة 3: اجمع الدفعة المقدمة قبل الحجز بمهلة كافية
حدد موعداً نهائياً واضحاً للتحويل حتى لا يتأخر الحجز بسبب انتظار أحد المدعوين.

### الخطوة 4: سجّلوا كل مصروف إضافي أثناء الرحلة
الطعام، المواصلات، الأنشطة العفوية — كلها تُضاف للحساب الجماعي وتُسوّى في النهاية.

### الخطوة 5: سوّوا الحساب النهائي بعد الرحلة
راجعوا الفرق بين ما دُفع مقدماً والتكلفة الفعلية، ووزّعوا الفائض أو العجز على الجميع.

## أخطاء شائعة تفسد تنظيم الرحلة

- **عدم الاتفاق مسبقاً على قاعدة "من يدفع"**: يخلق حرجاً عند وصول الفاتورة
- **تحميل المنظم كل العبء المالي منفرداً**: يجب توزيع الدفعات المقدمة على الجميع من البداية
- **نسيان تحديث القائمة عند الانسحاب**: يغيّر نصيب الباقين ويحتاج إعادة حساب فورية
- **خلط مصاريف الملابس الشخصية بمصاريف المجموعة**: يفضّل الفصل الواضح بينهما

## كيف يساعدك Diviso في تنظيم رحلة توديع العزوبية؟

- ✅ استثناء صاحب المناسبة من قسمة التكلفة باختيار المشاركين في كل مصروف
- ✅ تسجيل كل مصروف إضافي أثناء الرحلة
- ✅ سجل واضح يوضح من دفع ومن عليه نصيبه بعد الرحلة

## أسئلة شائعة

### هل تدفع العروس نصيبها في رحلة توديع العزوبية؟
عادة لا، فالعرف السائد أن باقي المدعوات يتقاسمن تكلفة إقامتها وأنشطتها كهدية جماعية، إلا إذا اتفقت المجموعة على خلاف ذلك بسبب ضيق الميزانية.

### كيف أحسب نصيب كل شخص إذا كانت العروس لا تدفع؟
اقسم التكلفة الإجمالية للرحلة على عدد الحاضرين ناقص واحد (باستثناء صاحبة المناسبة)، للحصول على نصيب كل مدعوة تدفع فعلياً.

### ماذا لو انسحب أحد المدعوين بعد دفع العربون؟
اتفقوا مسبقاً على سياسة الاسترجاع، وأعيدوا حساب نصيب الباقين بناءً على العدد الجديد، مع مراعاة أن بعض تكاليف الحجز (كالعربون) قد لا تكون قابلة للاسترداد من الجهة المستضيفة.

## الخلاصة

رحلة توديع العزوبية مناسبة سعيدة، ولا يجب أن تتحول لصداع مالي. اتفقوا على قاعدة "من يدفع" من البداية، وزّعوا الدفعة المقدمة بعدل، ودعوا التطبيق يتابع الحسابات بدل التخمين اليدوي.

**جرب Diviso الآن ونظّم مصاريف رحلة توديع العزوبية بعدل تام.**
    `,
    contentEn: `
## Quick Answer

The common convention for bachelor and bachelorette parties is that **the guest of honor (the bride or groom-to-be) does not pay their own share** of accommodation and activities — the rest of the group splits the full cost among themselves. That means each attendee's share = total cost ÷ (number of attendees minus one). The organizer usually collects an upfront deposit from everyone before booking, and the final bill is settled after the trip.

## Why Splitting Bachelor/Bachelorette Costs Is Different From a Regular Trip

This type of event has a dynamic that doesn't apply to a regular friend trip:

- **The guest of honor typically doesn't pay**: it's a customary group gift covered by everyone else
- **One organizer carries the administrative load**: usually a close friend or sibling handles bookings and fronts the deposit
- **Special extra costs**: matching outfits, decorations, welcome bags, a cake — all added on top of accommodation and activities
- **Budget sensitivity**: some attendees may have a tighter budget, so the organizer needs to factor that in when choosing the activity level

## How to Calculate Each Attendee's Exact Share

### The Basic Formula
**Each person's share = total trip cost ÷ (number of attendees − 1)**

The "minus one" represents the guest of honor, who isn't counted among those paying.

### A Worked Example
A bachelorette trip for a bride with 6 friends (7 people total, including the bride), with a total accommodation and activities cost of 3,500 SAR:

- Number of people actually paying = 7 − 1 = 6
- Each person's share = 3,500 ÷ 6 ≈ 583 SAR

If the cost were split among everyone including the bride (a common mistake), each person's share would drop to 500 SAR — but that contradicts the tradition of the group collectively gifting the trip to the guest of honor.

### What About Extra Costs (Outfits, Decor, Gifts)?
These get added to the total cost before dividing, unless the group agrees to exclude them (for example: everyone buys their own outfit personally instead of billing it to the group).

## How to Manage the Upfront Deposit

- **Set a fixed upfront amount**: the organizer asks everyone to transfer a set amount (e.g., 200 SAR) before booking to secure the deposit
- **Track who paid the deposit**: so the organizer doesn't have to cover someone's share who hasn't transferred yet
- **Tie the deposit to the final settlement**: it gets deducted from each person's total share at settlement, not added as a separate amount

## When Is the Guest of Honor Exempted From "Doesn't Pay"?

- **The group's budget is tight**: sometimes everyone agrees on an equal split that includes the guest of honor if the budget is limited
- **The guest of honor insists on paying**: some brides or grooms prefer to pay their share to avoid feeling indebted to the group
- **Extra personal activities**: if the guest of honor adds a personal activity outside the agreed program, they cover that themselves

## A Practical System for Organizing the Trip

### Step 1: Set the Budget and Finalize Attendees Early
Get a final guest list before booking, since any later addition or dropout changes everyone's share.

### Step 2: Create One Collection Group
Use an app like Diviso to create a group dedicated to the trip, excluding the guest of honor from the list of people who pay.

### Step 3: Collect the Deposit With Enough Lead Time
Set a clear deadline for transfers so the booking isn't delayed waiting on one attendee.

### Step 4: Log Every Extra Expense During the Trip
Food, transportation, spontaneous activities — all get added to the shared bill and settled at the end.

### Step 5: Settle the Final Bill After the Trip
Review the difference between what was collected upfront and the actual cost, and distribute any surplus or shortfall among everyone.

## Common Mistakes That Ruin the Organization

- **Not agreeing on the "who pays" rule upfront**: creates awkwardness once the bill arrives
- **Putting the entire financial burden on the organizer alone**: deposits should be spread across everyone from the start
- **Forgetting to update the list when someone drops out**: changes the remaining attendees' shares and needs an immediate recalculation
- **Mixing personal outfit costs with group expenses**: it's better to keep them clearly separate

## How Diviso Helps Organize a Bachelor or Bachelorette Trip

- ✅ Excludes the guest of honor from the cost split by choosing who's in each expense
- ✅ Logs every extra expense during the trip
- ✅ A clear record of who has paid and who still owes after the trip

## Frequently Asked Questions

### Does the bride pay her own share on a bachelorette trip?
Usually not — the common convention is that the rest of the attendees split her accommodation and activity costs as a collective gift, unless the group agrees otherwise due to a tight budget.

### How do I calculate each person's share if the bride doesn't pay?
Divide the total trip cost by the number of attendees minus one (excluding the guest of honor) to get the share for each attendee who actually pays.

### What if someone drops out after paying the deposit?
Agree in advance on a refund policy, and recalculate the remaining attendees' shares based on the new headcount, keeping in mind that some booking costs (like the deposit) may not be refundable from the venue or host.

## Conclusion

A bachelor or bachelorette trip is a happy occasion, and it shouldn't turn into a financial headache. Agree on the "who pays" rule upfront, distribute the deposit fairly, and let the app track the numbers instead of guessing manually.

**Try Diviso now and organize your bachelor or bachelorette party costs with complete fairness.**
    `
  },
  {
    slug: "prorated-rent-roommate-moves-out-mid-month",
    title: "كيف تقسم الإيجار بعدل إذا انتقل أحد الشركاء في منتصف الشهر؟",
    titleEn: "How to Split Rent Fairly When a Roommate Moves Out Mid-Month",
    description: "طريقة حساب نصيب الإيجار بالتناسب عند مغادرة أحد شركاء السكن في منتصف الشهر، مع مثال حساب دقيق لتوزيع الفرق على باقي الشركاء.",
    descriptionEn: "How to calculate a prorated rent share when a roommate moves out mid-month, with a worked example showing exactly how to redistribute the difference among the remaining roommates.",
    keywords: ["تقسيم الإيجار عند الانتقال", "حساب الإيجار بالتناسب", "انتقال شريك السكن منتصف الشهر", "كيف احسب نصيب الإيجار", "تقسيم فاتورة الإيجار بين الشركاء", "خروج شريك سكن قبل نهاية العقد"],
    keywordsEn: ["prorated rent calculator roommates", "how to split rent when someone moves out mid-month", "roommate leaving early rent share", "prorate rent formula", "fair rent split when roommate leaves", "calculate partial month rent"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-09-02",
    content: `
## الإجابة المختصرة

عند مغادرة أحد شركاء السكن في منتصف الشهر، يُحسب نصيبه بالتناسب مع عدد الأيام الفعلية التي سكنها فقط، وليس شهراً كاملاً. القاعدة: **نصيب اليوم الواحد = (الإيجار الشهري ÷ عدد أشخاص المسكن) ÷ عدد أيام الشهر**، ثم يُضرب في عدد الأيام التي بقي فيها فعلياً. الفرق المتبقي من نصيبه يُوزَّع على الشركاء الباقين لبقية الشهر.

## ليش تحتاج حساب الإيجار بالتناسب أصلاً؟

عقد الإيجار عادة شهري بمبلغ ثابت، لكن سكن الأشخاص بداخله ليس دائماً متزامناً مع بداية ونهاية الشهر:

- **مغادرة مفاجئة**: شريك ينتقل لعمل جديد في مدينة أخرى في منتصف الشهر
- **انضمام لاحق**: شريك جديد ينضم للسكن بعد بداية الشهر بأيام
- **فترة إشعار قصيرة**: العقد يتطلب إشعاراً بشهر، لكن الشريك يترك المفروشات ويغادر فعلياً قبل ذلك
- **غموض من يتحمل الفرق**: هل يدفع المغادر الشهر كاملاً أم فقط الأيام التي سكنها؟

## كيف تحسب النصيب بالتناسب بدقة؟

### القاعدة
1. احسب نصيب الشخص الشهري العادي (الإيجار الإجمالي ÷ عدد السكان)
2. اقسم هذا النصيب على عدد أيام الشهر للحصول على "تكلفة اليوم الواحد"
3. اضرب تكلفة اليوم الواحد في عدد الأيام التي سكنها الشخص فعلياً هذا الشهر

### مثال عملي
سكن مشترك بإيجار شهري 3000 ريال بين 3 شركاء (أحمد، سالم، فهد)، ونصيب كل واحد عادة 1000 ريال. غادر فهد في اليوم 15 من شهر مكوّن من 30 يوماً.

- تكلفة اليوم الواحد لنصيب فهد = 1000 ÷ 30 ≈ 33.3 ريال
- نصيب فهد الفعلي هذا الشهر = 33.3 × 15 ≈ 500 ريال

**الفرق المتبقي** = 1000 − 500 = 500 ريال، يجب توزيعه على أحمد وسالم لتغطية بقية الشهر (15 يوماً بدون فهد):
- 500 ÷ 2 = 250 ريال إضافية لكل واحد منهما

**النتيجة النهائية لهذا الشهر**: فهد يدفع 500 ريال، وأحمد وسالم يدفعان 1250 ريال لكل واحد (1000 + 250). المجموع = 500 + 1250 + 1250 = 3000 ريال، مطابق تماماً للإيجار الإجمالي.

## ماذا لو انضم شريك جديد بدل المغادر في نفس الشهر؟

نفس المنطق يُطبّق بالعكس: الشريك الجديد يدفع فقط عن الأيام التي سكن فيها فعلياً بنفس طريقة الحساب، ويُخصم نصيبه من العبء الإضافي الذي كان يتحمله الباقون.

### مثال
لو انضم شريك بديل بدءاً من اليوم 16 حتى نهاية الشهر (15 يوماً)، فنصيبه = 33.3 × 15 ≈ 500 ريال، وتنخفض المساهمة الإضافية لأحمد وسالم من 250 ريال لكل واحد إلى 125 ريال فقط لكل واحد (لأن الفراغ صار 15 يوماً بس بدل 15 يوماً كاملة بدون أي بديل).

## ماذا عن فواتير الكهرباء والماء والإنترنت؟

لا تُقسّم هذه الفواتير بنفس منطق الإيجار دائماً، لأنها تعتمد على الاستهلاك الفعلي لا على عدد الأيام فقط:

- **الإنترنت والاشتراكات الثابتة**: تُقسّم بالتناسب مثل الإيجار تماماً
- **الكهرباء والماء**: إذا أمكن قراءة العداد عند المغادرة، احسب الاستهلاك الفعلي بدل التقسيم بالأيام فقط

## ماذا عن التأمين (الوديعة) عند المغادرة؟

التأمين المدفوع مقدماً يُرد للمغادر بعد التأكد من عدم وجود أضرار، وليس له علاقة بحساب الإيجار الشهري. سجّلوه كبند منفصل حتى لا يختلط بحساب النصيب الشهري.

## خطوات عملية لتجنب الخلاف

### الخطوة 1: أعلنوا موعد المغادرة أو الانضمام بوضوح
حددوا التاريخ بالضبط (وليس "منتصف الشهر تقريباً") لتجنب الخلاف على عدد الأيام.

### الخطوة 2: سجّلوا الحساب فوراً
استخدم تطبيق مثل Diviso لتسجيل الإيجار وقسمته بالنسب التي حسبتموها لكل شخص بدل الاعتماد على الحساب الذهني.

### الخطوة 3: وثّقوا الاتفاق كتابياً
رسالة واتساب بسيطة تحدد "فهد يدفع 500 ريال عن أيام 1-15" تكفي لتوثيق الاتفاق ومنع الجدال لاحقاً.

### الخطوة 4: راجعوا فاتورة الإيجار التالية معاً
تأكدوا إن التقسيم الجديد (بدون المغادر أو مع البديل) واضح للجميع قبل بداية الشهر التالي.

## أخطاء شائعة عند حساب الإيجار بالتناسب

- **تقسيم الشهر إلى نصفين تلقائياً**: قد لا يكون يوم المغادرة بالضبط في منتصف الشهر
- **نسيان تعديل نصيب الباقين**: المغادر يدفع أقل، لكن أحداً يجب أن يغطي الفرق
- **الخلط بين التأمين والإيجار الشهري**: يجب معالجتهما كبندين منفصلين تماماً
- **عدم توثيق الاتفاق**: يصعب إثبات الاتفاق لاحقاً عند وجود خلاف

## كيف يساعدك Diviso في هذا الموقف؟

- ✅ تسجيل مصروف الإيجار وقسمته بالنسب التي تحسبونها حسب عدد أيام كل شريك
- ✅ أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين
- ✅ تسجيل الدفع وتأكيد الاستلام

## أسئلة شائعة

### كيف أحسب نصيب شريك غادر السكن في منتصف الشهر؟
اقسم نصيبه الشهري العادي على عدد أيام الشهر للحصول على تكلفة اليوم الواحد، ثم اضربها في عدد الأيام التي سكنها فعلياً قبل المغادرة.

### من يدفع الفرق المتبقي من نصيب المغادر؟
الشركاء الباقون يقسمون الفرق فيما بينهم بالتساوي (أو حسب نفس نسبة تقسيمهم الأصلية) لتغطية بقية أيام الشهر بعد مغادرة الشريك.

### هل يُحسب التأمين ضمن حساب الإيجار بالتناسب؟
لا، التأمين بند منفصل تماماً يُرد للمغادر بعد التأكد من سلامة الوحدة السكنية، ولا علاقة له بحساب نصيب الإيجار الشهري بالأيام.

## الخلاصة

انتقال أحد شركاء السكن في منتصف الشهر لا يجب أن يخلق خلافاً مالياً. احسبوا النصيب بالتناسب مع عدد الأيام الفعلية، وثّقوا الاتفاق كتابياً، ودعوا التطبيق يحسب الأرصدة بدل الحساب اليدوي.

**جرب Diviso الآن واحسب نصيب الإيجار بالتناسب بدقة تامة.**
    `,
    contentEn: `
## Quick Answer

When a roommate moves out mid-month, their rent share should be calculated proportionally to the actual number of days they lived there, not a full month. The formula: **daily rate = (monthly rent ÷ number of roommates) ÷ number of days in the month**, then multiply that by the number of days they actually stayed. The remaining difference from their share gets redistributed among the remaining roommates for the rest of the month.

## Why You Need Prorated Rent Calculations at All

A lease is usually a fixed monthly amount, but people's actual residency inside it doesn't always line up with the start and end of the month:

- **A sudden departure**: a roommate takes a new job in another city mid-month
- **A later move-in**: a new roommate joins the household a few days after the month started
- **A short notice period**: the lease requires a month's notice, but the roommate moves their furniture out and actually leaves before then
- **Ambiguity over who covers the gap**: does the departing roommate pay for the full month, or only the days they lived there?

## How to Calculate a Prorated Share Precisely

### The Formula
1. Calculate the person's normal monthly share (total rent ÷ number of residents)
2. Divide that share by the number of days in the month to get the "daily rate"
3. Multiply the daily rate by the number of days the person actually lived there that month

### A Worked Example
A shared apartment with 3,000 SAR monthly rent split among 3 roommates (Ahmed, Salem, Fahad), each normally paying 1,000 SAR. Fahad moves out on day 15 of a 30-day month.

- Daily rate for Fahad's share = 1,000 ÷ 30 ≈ 33.3 SAR
- Fahad's actual share this month = 33.3 × 15 ≈ 500 SAR

**The remaining difference** = 1,000 − 500 = 500 SAR, which needs to be split between Ahmed and Salem to cover the rest of the month (15 days without Fahad):
- 500 ÷ 2 = an extra 250 SAR each

**The final result for this month**: Fahad pays 500 SAR, and Ahmed and Salem each pay 1,250 SAR (1,000 + 250). Total = 500 + 1,250 + 1,250 = 3,000 SAR, matching the total rent exactly.

## What If a New Roommate Replaces the One Who Left the Same Month?

The same logic applies in reverse: the new roommate pays only for the days they actually lived there, using the same calculation, and their share offsets some of the extra burden the remaining roommates would otherwise carry.

### Example
If a replacement roommate joins starting day 16 through the end of the month (15 days), their share = 33.3 × 15 ≈ 500 SAR, and Ahmed and Salem's extra contribution drops from 250 SAR each to just 125 SAR each (since the gap is now covered for those 15 days instead of being entirely uncovered).

## What About Electricity, Water, and Internet Bills?

These bills don't always follow the same day-based logic as rent, since they depend on actual usage, not just days present:

- **Internet and fixed subscriptions**: prorate them exactly like rent
- **Electricity and water**: if a meter reading is possible at move-out, calculate actual usage instead of a pure day-based split

## What About the Security Deposit at Move-Out?

The deposit paid upfront is refunded to the departing roommate after confirming no damage, and it's unrelated to the monthly rent calculation. Log it as a completely separate line item so it doesn't get mixed up with the monthly share calculation.

## A Practical System to Avoid Disputes

### Step 1: Announce the Move-Out or Move-In Date Clearly
Pin down the exact date (not "roughly mid-month") to avoid disagreement over the number of days.

### Step 2: Log the Calculation Immediately
Use an app like Diviso to log the rent and split it by the percentages you calculated for each person instead of relying on mental math.

### Step 3: Document the Agreement in Writing
A simple message stating "Fahad pays 500 SAR for days 1-15" is enough to document the agreement and prevent later disputes.

### Step 4: Review the Next Rent Bill Together
Confirm the new split (without the departed roommate, or with the replacement) is clear to everyone before the next month starts.

## Common Mistakes When Calculating Prorated Rent

- **Automatically splitting the month into two halves**: the move-out date may not actually fall exactly mid-month
- **Forgetting to adjust the remaining roommates' shares**: the departing person pays less, but someone has to cover the difference
- **Mixing up the deposit with the monthly rent**: they need to be handled as two completely separate line items
- **Not documenting the agreement**: makes it hard to prove later if a dispute arises

## How Diviso Helps in This Situation

- ✅ Logs the rent expense and splits it by the percentages you calculate from each roommate's days
- ✅ Clear balances: who owes whom
- ✅ Record each payment and confirm receipt

## Frequently Asked Questions

### How do I calculate the share for a roommate who moved out mid-month?
Divide their normal monthly share by the number of days in the month to get a daily rate, then multiply that by the number of days they actually lived there before moving out.

### Who pays the remaining difference from the departing roommate's share?
The remaining roommates split the difference among themselves (equally, or in the same ratio as their original split) to cover the rest of the month after the roommate leaves.

### Is the security deposit included in the prorated rent calculation?
No, the deposit is a completely separate line item refunded to the departing roommate after confirming the unit's condition, and it has nothing to do with the day-based monthly rent calculation.

## Conclusion

A roommate moving out mid-month shouldn't create a financial dispute. Calculate the share proportionally to the actual number of days, document the agreement in writing, and let the app work out the balances instead of doing the math by hand.

**Try Diviso now and calculate prorated rent shares with complete accuracy.**
    `
  },
  {
    slug: "split-uber-careem-fare-multiple-stops",
    title: "كيف تقسم تكلفة الأوبر أو كريم بعدل لما يكون فيه أكثر من نقطة نزول؟",
    titleEn: "How to Split an Uber or Careem Fare Fairly When Everyone's Dropped Off at Different Stops",
    description: "الطريقة العادلة لتقسيم تكلفة رحلة الأوبر أو كريم بين الأصدقاء عند تعدد نقاط النزول، مع مثال حساب حسب المسافة الفعلية بدل التقسيم المتساوي.",
    descriptionEn: "The fair way to split an Uber or Careem fare among friends when everyone gets dropped off at a different stop, with a worked example splitting cost by actual distance instead of splitting equally.",
    keywords: ["تقسيم تكلفة الأوبر", "تقسيم فلوس كريم", "تقسيم أجرة التاكسي بين الأصدقاء", "كيف اقسم الأوبر", "تقسيم أجرة الرحلة المشتركة", "من يدفع أكثر في الأوبر"],
    keywordsEn: ["how to split uber fare with friends", "split careem cost multiple stops", "fair way to split taxi fare", "split ride cost calculator", "who pays more in a shared uber", "divide ride-hailing fare by distance"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-09-01",
    content: `
## الإجابة المختصرة

تقسيم أجرة الأوبر أو كريم بالتساوي غير عادل إذا كان الركاب ينزلون في نقاط مختلفة، لأن من يركب المسافة الأطول يستفيد أكثر من الرحلة. الطريقة الأعدل هي تقسيم الأجرة حسب نسبة المسافة الفعلية التي قطعها كل راكب، لا حسب عدد الركاب فقط. من ينزل أولاً (مسافة أقصر) يدفع أقل، ومن يبقى للنهاية (مسافة أطول) يدفع أكثر.

## ليش التقسيم المتساوي غير عادل هنا؟

لو 3 أصدقاء ركبوا أوبر واحد، ونزل أحدهم بعد ربع الطريق بينما استمر الباقون للنهاية، فالتقسيم المتساوي يعني أن من نزل مبكراً دفع نفس مبلغ من ركب الرحلة كاملة رغم أنه استفاد من جزء بسيط منها فقط. هذا يخلق شعوراً بالظلم، خصوصاً في الرحلات المتكررة مع نفس المجموعة.

## كيف تحسب النصيب العادل حسب المسافة؟

### القاعدة
1. احسب المسافة الإجمالية للرحلة الكاملة
2. احسب المسافة الفعلية التي ركبها كل شخص (من نقطة الصعود حتى نقطة نزوله)
3. اجمع "مسافات الأشخاص" كلها معاً
4. تكلفة الكيلومتر الواحد = الأجرة الإجمالية ÷ مجموع مسافات الأشخاص
5. نصيب كل شخص = مسافته الفعلية × تكلفة الكيلومتر الواحد

### مثال عملي
رحلة أوبر بأجرة إجمالية 60 ريال، بمسافة كلية 20 كم، وفيها 3 ركاب:
- خالد نزل بعد 6 كم (أول نقطة نزول)
- سارة نزلت بعد 12 كم
- أحمد بقي للنهاية 20 كم كاملة

**مجموع مسافات الأشخاص** = 6 + 12 + 20 = 38 كم-شخص
**تكلفة الكيلومتر الواحد** = 60 ÷ 38 ≈ 1.58 ريال

- نصيب خالد = 6 × 1.58 ≈ 9.5 ريال
- نصيب سارة = 12 × 1.58 ≈ 18.9 ريال
- نصيب أحمد = 20 × 1.58 ≈ 31.6 ريال

قارن هذا بالتقسيم المتساوي (20 ريال لكل واحد) الذي كان سيجعل خالد يدفع أكثر من ضعف نصيبه العادل رغم نزوله المبكر.

## متى يكون التقسيم المتساوي مقبولاً؟

- **الجميع ينزل في نفس النقطة تقريباً**: الفرق في المسافة ضئيل ولا يستحق حساباً معقداً
- **رحلة قصيرة جداً**: الفرق بالريالات بسيط جداً بحيث لا يستحق النقاش
- **اتفاق مسبق بين المجموعة**: أحياناً يفضل الأصدقاء البساطة على الدقة المطلقة

## طريقة بديلة أبسط: التقسيم حسب ترتيب النزول

إذا كان حساب المسافة الدقيقة صعباً (ما فيه تفاصيل GPS واضحة)، استخدم تقريباً بسيطاً: من ينزل أولاً يدفع أقل نسبة من الأجرة، ومن يبقى للنهاية يدفع أكبر نسبة، بناءً على تقدير تقريبي للمسافة النسبية بدل الحساب الدقيق بالكيلومتر.

## خطوات عملية لتقسيم أجرة الرحلة المشتركة

### الخطوة 1: اتفقوا على طريقة التقسيم قبل الرحلة
حددوا مسبقاً: تقسيم متساوٍ أم حسب المسافة، خصوصاً إذا كانت نقاط النزول معروفة مسبقاً.

### الخطوة 2: احتفظوا بلقطة شاشة لتفاصيل الرحلة
تطبيقات الأوبر وكريم تعرض المسافة والأجرة الإجمالية في نهاية الرحلة — احتفظوا بها للرجوع إليها عند الحساب.

### الخطوة 3: سجّلوا المصروف فوراً
استخدم تطبيق مثل Diviso لتسجيل أجرة الرحلة وتقسيمها بالنسب المتفق عليها بدلاً من القسمة المتساوية.

### الخطوة 4: حوّلوا الفلوس بنفس الوقت
لا تتركوا الرحلات تتراكم كديون متفرقة — سوّوا الحساب بعد كل رحلة أو في نهاية الليلة.

## أخطاء شائعة عند تقسيم أجرة الأوبر

- **التقسيم المتساوي دائماً بغض النظر عن نقاط النزول**: يظلم من ينزل مبكراً في الرحلات الطويلة
- **نسيان تسجيل الرحلة كمصروف**: يضيع وسط رحلات الليلة المتعددة
- **عدم الاتفاق مسبقاً**: نقاش محرج بعد وصول الفاتورة في نهاية الرحلة
- **تجاهل رسوم الذروة (Surge)**: يجب تقسيمها بنفس منطق تقسيم الأجرة الأساسية

## كيف يساعدك Diviso في تقسيم رحلات الأوبر؟

- ✅ تسجيل أجرة الرحلة ومن دفعها
- ✅ قسمة الأجرة بالنسب التي تتفقون عليها حسب المسافة أو نقطة النزول
- ✅ تجميع كل رحلات الليلة في مجموعة واحدة وتسويتها دفعة واحدة
- ✅ سجل واضح يوضح من دفع الرحلة الفعلية ومن عليه نصيبه

## أسئلة شائعة

### هل يجب أن يدفع الجميع نفس المبلغ في رحلة الأوبر المشتركة؟
لا بالضرورة. إذا كان الركاب ينزلون في نقاط مختلفة، فالأعدل تقسيم الأجرة حسب نسبة المسافة الفعلية التي قطعها كل شخص بدلاً من التقسيم المتساوي.

### كيف أحسب نصيبي إذا نزلت قبل نهاية الرحلة؟
اقسم الأجرة الإجمالية على مجموع مسافات كل الركاب مجتمعة (بالكيلومتر)، ثم اضرب الناتج في المسافة الفعلية التي ركبتها أنت فقط، من نقطة الصعود إلى نقطة نزولك.

### ماذا لو كانت هناك رسوم ذروة (Surge) على الرحلة؟
اجمع رسوم الذروة مع الأجرة الأساسية لتكوين الأجرة الإجمالية، ثم طبّق نفس طريقة التقسيم حسب المسافة على المجموع الكلي.

## الخلاصة

تقسيم أجرة الأوبر أو كريم بعدل يحتاج التفكير في نقاط النزول، لا فقط عدد الركاب. استخدموا طريقة المسافة الفعلية للحالات ذات الفروقات الكبيرة، وسجّلوا كل رحلة فوراً لتجنّب تراكم الحسابات.

**جرب Diviso الآن وقسّم أجرة رحلاتكم المشتركة بعدل تام.**
    `,
    contentEn: `
## Quick Answer

Splitting an Uber or Careem fare equally is unfair when passengers get dropped off at different stops, because whoever rides the longer distance benefits more from the trip. The fairer method is to split the fare based on the actual distance each rider traveled, not just the headcount. Whoever gets dropped off first (a shorter distance) pays less, and whoever stays until the end (the full distance) pays more.

## Why an Equal Split Doesn't Work Here

If 3 friends share one Uber and one of them gets dropped off after a quarter of the route while the others ride to the very end, an equal split means the person who got off early paid the same amount as someone who rode the entire trip, despite benefiting from only a small portion of it. This creates a sense of unfairness, especially on recurring rides with the same group.

## How to Calculate a Fair Distance-Based Share

### The Formula
1. Calculate the total distance of the full trip
2. Calculate the actual distance each person rode (from pickup to their own drop-off point)
3. Add up all these "person-distances" together
4. Cost per km = total fare ÷ sum of person-distances
5. Each person's share = their actual distance × cost per km

### A Worked Example
An Uber trip with a total fare of 60 SAR, covering 20 km total, with 3 passengers:
- Khaled gets dropped off after 6 km (first stop)
- Sara gets dropped off after 12 km
- Ahmed rides the full 20 km

**Total person-distance** = 6 + 12 + 20 = 38 person-km
**Cost per km** = 60 ÷ 38 ≈ 1.58 SAR

- Khaled's share = 6 × 1.58 ≈ 9.5 SAR
- Sara's share = 12 × 1.58 ≈ 18.9 SAR
- Ahmed's share = 20 × 1.58 ≈ 31.6 SAR

Compare this to an equal split (20 SAR each), which would have made Khaled pay more than double his fair share despite getting off early.

## When Is an Equal Split Actually Fine?

- **Everyone drops off at roughly the same point**: the distance difference is negligible and doesn't justify a complex calculation
- **A very short trip**: the difference in riyals is too small to be worth discussing
- **A prior agreement within the group**: sometimes friends prefer simplicity over perfect precision

## A Simpler Alternative: Split by Drop-Off Order

If calculating the exact distance is difficult (no clear GPS breakdown available), use a simple approximation: whoever gets dropped off first pays a smaller share of the fare, and whoever stays until the end pays a larger share, based on a rough estimate of relative distance instead of an exact kilometer calculation.

## A Practical System for Splitting Shared Ride Fares

### Step 1: Agree on the Splitting Method Before the Ride
Decide in advance: equal split or distance-based split, especially if the drop-off points are already known.

### Step 2: Keep a Screenshot of the Trip Details
Uber and Careem show the distance and total fare at the end of the trip — save it for reference when calculating the split.

### Step 3: Log the Expense Immediately
Use an app like Diviso to log the ride fare and split it by the agreed percentages instead of an equal split.

### Step 4: Settle Up Around the Same Time
Don't let multiple rides pile up as scattered debts — settle the bill after each ride or at the end of the night.

## Common Mistakes When Splitting Uber Fares

- **Always splitting equally regardless of drop-off points**: unfairly penalizes whoever gets off early on longer trips
- **Forgetting to log the ride as an expense**: it gets lost among multiple rides in one night
- **Not agreeing in advance**: leads to an awkward conversation once the fare shows up
- **Ignoring surge pricing**: surge fees should be split using the same logic as the base fare

## How Diviso Helps Split Uber and Careem Rides

- ✅ Logs the ride fare and who paid it
- ✅ Splits the fare by the percentages you agree on, based on distance or drop-off point
- ✅ Groups all of a night's rides together and settles them in one go
- ✅ A clear record of who paid for the actual ride and who still owes their share

## Frequently Asked Questions

### Should everyone pay the same amount on a shared Uber ride?
Not necessarily. If passengers are dropped off at different stops, the fairer approach is to split the fare based on the proportion of the actual distance each person rode, instead of an equal split.

### How do I calculate my share if I got off before the end of the trip?
Divide the total fare by the combined distance of all riders (in kilometers), then multiply the result by the actual distance you personally rode, from pickup to your drop-off point.

### What if there was surge pricing on the ride?
Add the surge fee to the base fare to get the total fare, then apply the same distance-based splitting method to that combined total.

## Conclusion

Splitting an Uber or Careem fare fairly means thinking about drop-off points, not just the number of riders. Use the distance-based method for cases with big differences, and log every ride immediately to avoid piling up scattered debts.

**Try Diviso now and split your shared ride fares with complete fairness.**
    `
  },
  {
    slug: "minimum-transactions-to-settle-group-debts",
    title: "كم تحويلة تحتاج لتسوية ديون المجموعة؟ طريقة تبسيط الديون",
    titleEn: "How Many Transactions Do You Need to Settle a Group's Debts? The Debt Simplification Method",
    description: "لماذا لا يجب أن يحوّل كل شخص لكل شخص عند تسوية مصاريف الرحلة؟ تعرف على طريقة تبسيط الديون التي تقلل عدد التحويلات المطلوبة لتسوية حسابات المجموعة إلى أقل عدد ممكن.",
    descriptionEn: "Why shouldn't everyone in a group pay everyone else individually? Learn the debt simplification method that reduces the number of transfers needed to settle a group's shared expenses to the minimum possible.",
    keywords: ["تسوية ديون المجموعة", "تبسيط الديون", "أقل عدد تحويلات لتسوية الحساب", "تسوية حسابات الرحلة", "خوارزمية تسوية المصاريف", "من يدفع لمن في المجموعة"],
    keywordsEn: ["minimum transactions to settle group debts", "debt simplification algorithm", "how to settle group expenses with fewer payments", "settle up algorithm explained", "minimal cash flow method", "who pays whom in a group expense"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-08-31",
    content: `
## الإجابة المختصرة

عند تسوية مصاريف مجموعة، لا يحتاج كل شخص أن يحوّل لكل شخص آخر. الطريقة الصحيحة هي حساب "الرصيد الصافي" لكل فرد (كم دفع مقابل كم يفترض أن يدفع)، ثم مطابقة من عليه فلوس مع من له فلوس مباشرة، بحيث يصل عدد التحويلات المطلوبة إلى أقل رقم ممكن — غالباً عدد الأشخاص الذين عليهم رصيد ناقص من واحد. هذا يسمى "تبسيط الديون" (Debt Simplification)، وهو ما يقوم به تطبيق تقسيم المصاريف الجيد تلقائياً بدلاً منك.

## ما معنى "تبسيط الديون"؟

تبسيط الديون هو حساب رياضي يحوّل شبكة معقدة من "مين يدين لمين" داخل مجموعة، إلى أقل عدد ممكن من التحويلات المالية اللازمة لتصفير كل الأرصدة. بدل تتبع كل معاملة على حدة (فلان دفع كذا لفلان، وفلان دفع كذا لفلان ثاني)، يُحسب **الرصيد الصافي** لكل شخص فقط: الفرق بين ما دفعه فعلياً وما يفترض أنه يتحمله من إجمالي المصاريف.

## ليش التسوية العشوائية تضيّع فلوس ووقت؟

لو مجموعة من 5 أشخاص سجّلت مصاريف متبادلة طوال رحلة، فبدون تبسيط قد تحتاجون نظرياً حتى 10 تحويلات مختلفة (كل شخص مع كل شخص). لكن أغلب هذه التحويلات غير ضرورية إطلاقاً، لأنها تُلغي بعضها البعض حسابياً.

### مثال بسيط يوضح المشكلة
لو أحمد يدين لسارة 100 ريال، وسارة تدين لخالد 100 ريال، وخالد يدين لأحمد 100 ريال — هذه حلقة مقفلة. لو حوّل كل واحد فعلاً، تحركت 300 ريال في 3 تحويلات، لكن النتيجة النهائية أن **لا أحد يدين لأحد**! رصيد كل شخص صافي = صفر، فلا حاجة لأي تحويلة أصلاً.

## كيف تحسب أقل عدد تحويلات بدقة؟

### الخطوة 1: احسب الرصيد الصافي لكل شخص
الرصيد الصافي = (إجمالي ما دفعه الشخص) − (إجمالي نصيبه من كل المصاريف).

- رصيد موجب = له فلوس عند المجموعة (دفع أكثر من نصيبه)
- رصيد سالب = عليه فلوس للمجموعة (دفع أقل من نصيبه)

### الخطوة 2: طابق أصحاب الأرصدة السالبة مع أصحاب الأرصدة الموجبة
حوّل من صاحب أكبر رصيد سالب إلى صاحب أكبر رصيد موجب، بمبلغ يساوي الأصغر بينهما، وكرر العملية حتى تتصفر كل الأرصدة.

### مثال عملي كامل
مجموعة من 5 أشخاص بعد رحلة، أرصدتهم الصافية:
- أحمد: +120 ريال (له عند المجموعة)
- سارة: +80 ريال (لها عند المجموعة)
- خالد: −50 ريال (عليه للمجموعة)
- نورة: −70 ريال (عليها للمجموعة)
- فهد: −80 ريال (عليه للمجموعة)

بدل أن يحوّل كل واحد من الثلاثة لكل واحد من الاثنين (ما قد يصل لـ6 تحويلات)، تكفي 3 تحويلات فقط:
- نورة تحوّل 70 ريال لأحمد → يتصفر رصيد نورة، ويتبقى لأحمد 50 ريال
- خالد يحوّل 50 ريال لأحمد → يتصفر رصيد أحمد وخالد معاً
- فهد يحوّل 80 ريال لسارة → يتصفر الجميع

**النتيجة: 3 تحويلات بدل 6، بنفس المبالغ الصحيحة تماماً.**

## القاعدة العامة لعدد التحويلات الأدنى

في أغلب الحالات، أقل عدد تحويلات ممكن = (عدد الأشخاص الذين لهم رصيد غير صفري) − 1. كلما زاد عدد أعضاء المجموعة وتشابكت المدفوعات، زاد الفرق بين "التسوية العشوائية" و"التسوية المبسطة".

## متى تحتاج تبسيط الديون فعلياً؟

- **رحلات جماعية طويلة**: كل شخص دفع لأشياء مختلفة (فندق، طعام، مواصلات)
- **سكن مشترك**: فواتير متفرقة يدفعها أشخاص مختلفون كل شهر
- **مصاريف متكررة**: اشتراكات أو حجوزات أسبوعية بمدفوعات متغيرة
- **أي مجموعة تتجاوز 3 أشخاص**: كلما زاد العدد، زادت فائدة التبسيط

## أخطاء شائعة عند التسوية اليدوية

- **تتبع كل معاملة على حدة بدل الرصيد الصافي**: يضيع الوقت في تحويلات غير ضرورية
- **الاعتماد على الذاكرة**: يصعب حساب الرصيد الصافي يدوياً لمجموعة كبيرة
- **تجاهل الحلقات المقفلة**: تحويلات فعلية لديون تُلغي بعضها رياضياً
- **عدم توثيق من دفع فعلاً**: يصعب التحقق لاحقاً من اكتمال التسوية

## كيف يساعدك Diviso في تسوية ديون المجموعة؟

- ✅ يحسب الرصيد الصافي لكل عضو في المجموعة تلقائياً
- ✅ يعرض لكل شخص بالضبط لمن يحوّل وكم المبلغ
- ✅ يوثّق كل تحويلة مؤكدة من الطرفين لتجنب الجدال

## أسئلة شائعة

### هل يجب أن يحوّل كل شخص لكل شخص عليه دين له؟
لا، هذا غير ضروري ومضيعة للوقت والتحويلات. الطريقة الصحيحة هي حساب الرصيد الصافي لكل شخص أولاً، ثم مطابقة أصحاب الأرصدة السالبة مع أصحاب الأرصدة الموجبة مباشرة.

### ما أقل عدد تحويلات ممكن لتسوية مجموعة من 5 أشخاص؟
في أغلب الحالات، أقل عدد تحويلات = عدد الأشخاص الذين لهم رصيد غير صفري ناقص واحد. لمجموعة من 5 أشخاص كلهم لهم أرصدة غير صفرية، الحد الأقصى النظري هو 4 تحويلات، وقد يكون أقل حسب توزيع المبالغ.

### كيف أعرف الرصيد الصافي لشخص في المجموعة؟
اطرح إجمالي نصيبه من كل مصاريف المجموعة من إجمالي ما دفعه فعلياً. إذا كان الناتج موجباً فله فلوس عند المجموعة، وإذا كان سالباً فهو مدين للمجموعة بهذا المبلغ.

## الخلاصة

تسوية مصاريف المجموعة لا يجب أن تعني عشرات التحويلات المتبادلة. احسبوا الرصيد الصافي لكل شخص، طابقوا الديون والمستحقات، واتركوا التطبيق يوضح لكل شخص لمن يحوّل وكم.

**جرب Diviso الآن واعرف بوضوح مين يحوّل لمين في مجموعتك.**
    `,
    contentEn: `
## Quick Answer

When settling a group's shared expenses, nobody needs to transfer money to everyone they technically owe. The correct method is to calculate each person's **net balance** (how much they paid versus how much they should have paid), then match people who owe money directly with people who are owed money, so the total number of transfers needed is as small as possible — usually the number of people with a non-zero balance, minus one. This is called **debt simplification**, and it's exactly what a good expense-splitting app calculates automatically instead of you doing it by hand.

## What Does "Debt Simplification" Mean?

Debt simplification is a calculation that turns a tangled web of "who owes whom" inside a group into the smallest possible number of money transfers needed to zero out every balance. Instead of tracking every individual transaction separately (person A paid person B this much, person C paid person D that much), you calculate each person's **net balance** only: the difference between what they actually paid and what they should have contributed based on the total expenses.

## Why Settling Debts Randomly Wastes Money and Time

If a group of 5 people logged expenses back and forth throughout a trip, settling without simplification could theoretically require up to 10 separate transfers (everyone paying everyone). But most of those transfers are completely unnecessary because they mathematically cancel each other out.

### A Simple Example That Shows the Problem
Say Ahmed owes Sara 100 SAR, Sara owes Khaled 100 SAR, and Khaled owes Ahmed 100 SAR — that's a closed loop. If everyone actually transferred the money, 300 SAR would move across 3 transactions, but the final result is that **nobody owes anybody anything**! Each person's net balance is zero, so no transfer was needed in the first place.

## How to Calculate the Minimum Number of Transactions

### Step 1: Calculate Each Person's Net Balance
Net balance = (total amount the person paid) − (total amount they should have contributed based on their share of all expenses).

- A positive balance means the group owes them money (they paid more than their share)
- A negative balance means they owe the group money (they paid less than their share)

### Step 2: Match Negative Balances With Positive Balances
Have the person with the largest negative balance pay the person with the largest positive balance, in an amount equal to whichever is smaller, and repeat until every balance reaches zero.

### A Full Worked Example
A group of 5 people after a trip, with these net balances:
- Ahmed: +120 SAR (the group owes him)
- Sara: +80 SAR (the group owes her)
- Khaled: −50 SAR (he owes the group)
- Noura: −70 SAR (she owes the group)
- Fahad: −80 SAR (he owes the group)

Instead of each of the three debtors paying each of the two creditors (which could reach 6 transfers), just 3 transfers are enough:
- Noura transfers 70 SAR to Ahmed → Noura's balance hits zero, Ahmed has 50 SAR left owed to him
- Khaled transfers 50 SAR to Ahmed → both Ahmed and Khaled's balances hit zero
- Fahad transfers 80 SAR to Sara → everyone is settled

**Result: 3 transfers instead of 6, with exactly the right amounts.**

## The General Rule for the Minimum Number of Transactions

In most cases, the minimum possible number of transactions equals (the number of people with a non-zero balance) minus 1. The larger the group and the more tangled the payments, the bigger the gap between "settling randomly" and "settling with simplification."

## When You Actually Need Debt Simplification

- **Long group trips**: everyone paid for different things (hotel, food, transport)
- **Shared housing**: scattered bills paid by different roommates each month
- **Recurring expenses**: subscriptions or weekly bookings with varying payments
- **Any group larger than 3 people**: the bigger the group, the more simplification helps

## Common Mistakes When Settling Manually

- **Tracking every individual transaction instead of the net balance**: wastes time on unnecessary transfers
- **Relying on memory**: calculating net balances by hand becomes hard for a large group
- **Ignoring closed loops**: making real transfers for debts that mathematically cancel out
- **Not documenting who actually paid**: makes it hard to verify the settlement is complete later

## How Diviso Helps Settle a Group's Debts

- ✅ Automatically calculates every group member's net balance
- ✅ Shows each person exactly who to pay and how much
- ✅ Records each transfer as confirmed by both sides to avoid disputes

## Frequently Asked Questions

### Does everyone need to pay everyone they technically owe money to?
No, that's unnecessary and wastes time and transfers. The correct approach is to calculate each person's net balance first, then match those with negative balances directly against those with positive balances.

### What's the minimum number of transactions to settle a group of 5 people?
In most cases, the minimum equals the number of people with a non-zero balance minus one. For a group of 5 people who all have non-zero balances, the theoretical maximum is 4 transfers, and it can be fewer depending on how the amounts line up.

### How do I find a person's net balance in a group?
Subtract their total share of all group expenses from the total amount they actually paid. A positive result means the group owes them money; a negative result means they owe the group that amount.

## Conclusion

Settling a group's expenses shouldn't mean dozens of back-and-forth transfers. Calculate each person's net balance, match debts against credits, and let the app show each person who to pay and how much.

**Try Diviso now and see clearly who pays whom in your group.**
    `
  },
  {
    slug: "collect-money-for-group-gift",
    title: "كيف تجمع فلوس هدية جماعية من الزملاء أو الأصدقاء بسهولة؟",
    titleEn: "How to Collect Money for a Group Gift From Friends or Coworkers",
    description: "دليل عملي لتنظيم جمع الفلوس لهدية جماعية (زواج، مولود، وداع زميل) بدون ملاحقة أحد، مع طريقة تحديد نصيب الفرد ومتابعة من دفع ومن لم يدفع بعد.",
    descriptionEn: "A practical guide to collecting money for a group gift — a wedding, a newborn, a coworker's farewell — without chasing anyone down, including how to set each person's share and track who's paid.",
    keywords: ["تجميع فلوس هدية", "جمع فلوس من الزملاء", "هدية جماعية للزميل", "تنظيم جمع تبرعات هدية", "كم نصيبي في الهدية", "جمع فلوس هدية زواج"],
    keywordsEn: ["how to collect money for a group gift", "gift pool calculator", "collect money from coworkers for a gift", "group gift contribution app", "pooling money for a wedding gift", "organize a group gift collection"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-08-30",
    content: `
## الإجابة المختصرة

أفضل طريقة لجمع فلوس هدية جماعية هي تحديد ميزانية الهدية الإجمالية أولاً، ثم قسمتها على عدد المشاركين المتوقع للوصول لنصيب الفرد المقترح، وتحصيلها عبر رابط أو مجموعة واحدة قبل موعد الشراء بيومين على الأقل. هذا يمنع الشخص المسؤول عن الهدية من دفع الفرق من جيبه أو ملاحقة الزملاء يومياً للسؤال "حولت لي؟".

## ليش جمع فلوس الهدية الجماعية محرج ومعقد؟

جمع فلوس هدية يختلف عن تقسيم مصروف عادي لأنه **تحصيل مسبق قبل الشراء، وليس تسوية بعد الدفع**:

- **الحرج من التذكير**: ما أحد يحب يرسل "بالمرة ما نسيت تحويل نصيبك؟" أكثر من مرة
- **غموض المبلغ المطلوب**: كثير من الزملاء ما يعرفون كم يفترض يدفعون بالضبط
- **تفاوت المشاركة**: البعض يبي يشارك بأكثر، والبعض ميزانيته محدودة
- **ضغط الوقت**: الهدية لها موعد محدد (حفل، وداع)، فما فيه وقت للتأجيل

## كيف تحدد نصيب كل شخص بدقة؟

القاعدة البسيطة: **ميزانية الهدية الإجمالية ÷ عدد المشاركين المتوقع = نصيب الفرد المقترح**.

### مثال عملي
لو فريق العمل قرر إهداء زميل مسافر هدية وداع بميزانية 800 ريال، والفريق 8 أشخاص، فنصيب كل واحد المقترح = 800 ÷ 8 = 100 ريال.

لو انضم شخصان إضافيان لاحقاً (زملاء من قسم ثاني)، يعاد الحساب: 800 ÷ 10 = 80 ريال للفرد، وتُرد الفروقات لمن دفع 100 ريال بالفعل.

### ماذا لو أراد البعض المساهمة بمبلغ أكبر؟
اجعلوا "نصيب الفرد المقترح" رقماً إرشادياً لا إلزامياً، وأتيحوا لمن يرغب المساهمة بأكثر أن يفعل ذلك بحرية دون إحراج من دفع الحد الأدنى فقط.

## خطوات عملية لتنظيم جمع فلوس الهدية

### الخطوة 1: حددوا الميزانية والمناسبة بوضوح
اتفقوا من البداية: ما المناسبة (زواج، مولود، وداع)، وكم الميزانية التقريبية للهدية.

### الخطوة 2: أنشئوا مجموعة تحصيل واحدة
بدل رسائل واتساب متفرقة يصعب تتبعها، استخدم تطبيق مثل Diviso لإنشاء مجموعة خاصة بالهدية يشوفها الجميع.

### الخطوة 3: حددوا موعداً نهائياً للتحصيل
اطلبوا التحويل قبل موعد الشراء بيومين على الأقل، حتى يتسع الوقت لمتابعة المتأخرين بدون ضغط اللحظة الأخيرة.

### الخطوة 4: تابعوا من دفع ومن لم يدفع بشفافية
بدل الرسائل الفردية المحرجة، سجّلوا كل دفعة في التطبيق مع تأكيد الاستلام، فتكون الأرصدة واضحة للجميع والمتابعة غير شخصية.

### الخطوة 5: اشتروا الهدية وسجّلوا الفرق
بعد الشراء، سجّلوا السعر الفعلي. لو زاد أو نقص عن المتوقع، وزّعوا الفرق أو ردّوه بشفافية.

## كيف تتعامل مع من لا يستجيب؟

- **ذكّروا بلطف عبر المجموعة العامة** بدل الرسالة الشخصية المباشرة أول مرة
- **حددوا مهلة واضحة**: "التحصيل يقفل يوم الخميس"
- **لا تنتظروا الجميع**: لو اقترب الموعد ونقص التمويل، اشتروا هدية بالميزانية المتوفرة فعلياً
- **لا تفترضوا سوء النية**: كثير من التأخير سببه النسيان لا التهرب

## أخطاء شائعة تفسد جمع فلوس الهدية

- **عدم تحديد نصيب واضح من البداية**: يخلي كل شخص يحوّل مبلغاً عشوائياً
- **الاعتماد على شخص واحد يتذكر كل التحويلات يدوياً**: عرضة للخطأ والنسيان
- **تأجيل التحصيل لآخر لحظة**: يضطر المسؤول لدفع الفرق من جيبه
- **عدم تسجيل من دفع بالضبط**: يصعب تتبع المتأخرين لاحقاً لو الهدية تكررت

## كيف يساعدك Diviso في تنظيم جمع فلوس الهدية؟

- ✅ إنشاء مجموعة مؤقتة مخصصة لكل مناسبة هدية
- ✅ دعوة المشاركين برابط واحد
- ✅ تتبع من دفع ومن لم يدفع بعد دون رسائل شخصية محرجة
- ✅ تسجيل الدفع وتأكيد الاستلام لكل مساهمة

## أسئلة شائعة

### كيف أحدد كم يجب أن يدفع كل شخص في الهدية الجماعية؟
اقسم الميزانية الإجمالية للهدية على عدد المشاركين المتوقع للحصول على نصيب إرشادي لكل فرد، مع السماح لمن يرغب بالمساهمة بأكثر أن يفعل ذلك اختيارياً.

### ماذا أفعل إذا لم يدفع بعض الزملاء في الوقت المحدد؟
ذكّرهم بلطف عبر رسالة جماعية بدل رسائل شخصية، وحددوا مهلة نهائية واضحة. إذا اقترب موعد الشراء، اشتروا الهدية بالميزانية المتوفرة فعلياً بدل الانتظار إلى ما لا نهاية.

### هل يجب أن يدفع الجميع نفس المبلغ بالضبط؟
لا، النصيب المقترح إرشادي فقط. من يرغب بالمساهمة بأكثر يمكنه ذلك، والمهم أن يعرف الجميع المبلغ الأدنى المتوقع منهم بوضوح.

## الخلاصة

جمع فلوس الهدية الجماعية لا يجب أن يكون مصدر إحراج أو عبء على شخص واحد. حددوا الميزانية، أنشئوا مجموعة تحصيل واضحة، وخلّوا التطبيق يتابع من دفع بدل ما تصير أنت "شرطي التحصيل".

**جرب Diviso الآن ونظّم جمع فلوس الهدية القادمة بدون ملاحقة أحد.**
    `,
    contentEn: `
## Quick Answer

The best way to collect money for a group gift is to set the total gift budget first, then divide it by the expected number of contributors to get a suggested per-person amount, and collect it through one shared link or group at least two days before you need to buy the gift. This stops the person organizing the gift from covering the shortfall out of pocket or chasing coworkers every day asking "did you send it yet?"

## Why Collecting Money for a Group Gift Is Awkward and Messy

Collecting for a group gift is different from splitting a regular expense because it's **money collected upfront before a purchase, not a settlement after the fact**:

- **The awkwardness of reminding people**: nobody enjoys sending "just a reminder, did you transfer your share?" more than once
- **Unclear expected amount**: many coworkers genuinely don't know how much they're supposed to contribute
- **Uneven willingness to contribute**: some people want to give more, others are on a tighter budget
- **A hard deadline**: the gift has a fixed occasion (a party, a farewell), so there's no room to delay

## How to Set Each Person's Fair Share

The simple formula: **total gift budget ÷ expected number of contributors = suggested per-person share**.

### Worked Example
If a team decides to give a departing coworker a farewell gift budgeted at 800 SAR, split among 8 people, the suggested share per person is 800 ÷ 8 = 100 SAR.

If two more people from another department join later, recalculate: 800 ÷ 10 = 80 SAR per person, and refund the difference to anyone who already sent 100 SAR.

### What If Some People Want to Contribute More?
Treat the "suggested per-person share" as a guideline, not a mandatory fixed amount, and let anyone who wants to contribute more do so freely without singling out those who only pay the minimum.

## A Practical System for Collecting Gift Money

### Step 1: Define the Budget and Occasion Clearly
Agree upfront: what's the occasion (wedding, newborn, farewell), and what's the rough gift budget.

### Step 2: Create One Collection Group
Instead of scattered WhatsApp messages that are hard to track, use an app like Diviso to create a dedicated group for the gift that everyone can see.

### Step 3: Set a Collection Deadline
Ask for transfers at least two days before the purchase date, so there's time to follow up on stragglers without last-minute pressure.

### Step 4: Track Who's Paid Transparently
Instead of awkward individual messages, record each payment in the app and confirm receipt, so balances are clear to everyone and follow-up isn't personal.

### Step 5: Buy the Gift and Log the Actual Cost
After purchasing, record the real price. If it came in higher or lower than expected, distribute or refund the difference transparently.

## How to Handle Non-Responders

- **Send a gentle reminder in the shared group first**, not a direct personal message
- **Set a clear deadline**: "Collection closes Thursday"
- **Don't wait for everyone**: if the deadline is near and funding is short, buy the gift with whatever's actually been collected
- **Don't assume bad intent**: most delays are forgetfulness, not avoidance

## Common Mistakes That Ruin a Group Gift Collection

- **Not setting a clear share upfront**: everyone ends up transferring a random amount
- **Relying on one person to remember every transfer manually**: prone to errors and forgotten payments
- **Waiting until the last minute to collect**: forces the organizer to cover the shortfall themselves
- **Not tracking exactly who paid**: makes it hard to follow up if the gift collection repeats later

## How Diviso Helps Organize a Group Gift Collection

- ✅ Creates a temporary group dedicated to each gift occasion
- ✅ Invite contributors with one link
- ✅ Tracks who has and hasn't paid without awkward personal messages
- ✅ Record each contribution and confirm receipt

## Frequently Asked Questions

### How do I figure out how much each person should pay for a group gift?
Divide the total gift budget by the expected number of contributors to get a suggested per-person share, while letting anyone who wants to contribute more do so voluntarily.

### What if some coworkers don't pay by the deadline?
Send a gentle reminder through the shared group instead of individual messages, and set a clear final deadline. If the purchase date is close, buy the gift with whatever has actually been collected instead of waiting indefinitely.

### Does everyone need to pay the exact same amount?
No, the suggested share is just a guideline. Anyone who wants to contribute more can, as long as everyone clearly knows the minimum amount expected of them.

## Conclusion

Collecting money for a group gift shouldn't be a source of awkwardness or a burden on one person. Set the budget, create a clear collection group, and let the app track who's paid instead of you becoming the "collection police."

**Try Diviso now and organize your next group gift collection without chasing anyone down.**
    `
  },
  {
    slug: "split-carpool-gas-costs",
    title: "كيف تقسم تكلفة البنزين مع زملاء التوصيل اليومي؟",
    titleEn: "How to Split Gas Money for a Daily Carpool — A Fair Cost-Per-Trip Method",
    description: "طريقة عملية لحساب وتقسيم تكلفة البنزين بين زملاء التوصيل اليومي للعمل أو الجامعة، مع مثال حساب دقيق ونظام تناوب السواقة بدون فلوس.",
    descriptionEn: "A practical formula for calculating and splitting daily carpool gas costs with coworkers or classmates, with a worked example and a no-cash driving-rotation alternative.",
    keywords: ["تقسيم تكلفة البنزين", "تقسيم فلوس التوصيل", "توصيل مع الزملاء", "حساب تكلفة البنزين للسيارة", "تقسيم مصاريف السيارة المشتركة", "تكلفة التوصيل اليومي للعمل"],
    keywordsEn: ["how to split gas money for carpool", "carpool cost calculator", "split fuel cost with coworkers", "daily commute expense splitter", "fair way to split gas money", "carpool gas cost per person"],
    category: "tips",
    readTime: 6,
    publishDate: "2026-08-29",
    content: `
## الإجابة المختصرة

أفضل طريقة لتقسيم تكلفة البنزين في التوصيل اليومي هي حساب تكلفة الرحلة الفعلية (كمية البنزين المستهلكة × سعر اللتر)، ثم قسمتها على عدد الركاب في السيارة بمن فيهم السائق، وتحصيلها أسبوعياً بدل يومياً. البديل الأسهل بدون أي تحويل فلوس هو نظام "تناوب السواقة" — كل واحد يسوق أسبوعاً بسيارته، فتتعادل التكلفة تلقائياً مع الوقت.

## ليش تقسيم تكلفة البنزين مختلف عن مصاريف الرحلة العادية؟

التوصيل اليومي مصروف متكرر يومياً وليس مرة واحدة، وهذا يخلق تحديات خاصة:

- **يتكرر 5 أيام أسبوعياً**: حتى الفرق البسيط باليوم يتراكم بسرعة على شهر كامل
- **السائق يتحمل تكلفة إضافية**: البنزين، الصيانة، الإطارات — مو بس وقت السواقة
- **غياب متقطع**: أحدهم يأخذ إجازة أو يوصّل نفسه أحياناً
- **تجنّب الإحراج اليومي**: ما أحد يبغى يذكّر زميله بالفلوس كل صباح

## كيف تحسب تكلفة الرحلة بدقة؟

القاعدة: **تكلفة الرحلة = المسافة (كم) ÷ 100 × معدل استهلاك السيارة (لتر/100كم) × سعر اللتر**.

### مثال عملي
لو الرحلة ذهاباً وإياباً للعمل 30 كم، والسيارة تستهلك تقريباً 7 لترات لكل 100 كم، وسعر اللتر 2.33 ريال:

- كمية البنزين المستهلكة = 30 ÷ 100 × 7 = 2.1 لتر
- تكلفة الرحلة اليومية = 2.1 × 2.33 ≈ 4.9 ريال
- التكلفة الأسبوعية (5 أيام عمل) ≈ 24.5 ريال

لو السيارة فيها 4 أشخاص (السائق + 3 ركاب)، فنصيب كل واحد أسبوعياً = 24.5 ÷ 4 ≈ 6.1 ريال، أي حوالي 24-25 ريال شهرياً للشخص.

### هل يدفع السائق نصيبه أيضاً؟
الأعدل أن يُحسب نصيب السائق ضمن القسمة مثل الباقين تماماً، لأن تكلفة البنزين تُصرف بغض النظر عن مين يسوق. بعض المجموعات تضيف نسبة بسيطة إضافية (10-15%) تُدفع للسائق فقط كتعويض عن الصيانة والإطارات.

## طريقتان لتنظيم توصيل الزملاء

### الطريقة 1: تحصيل أسبوعي أو شهري ثابت
شخص واحد يسوق دائماً، والباقون يحوّلون له مبلغاً ثابتاً كل أسبوع أو شهر بدل حساب كل يوم على حدة.

**مناسبة لـ**: مجموعة عندها سيارة واحدة موثوقة وسائق ثابت.

### الطريقة 2: تناوب السواقة بدون فلوس
كل شخص يسوق بسيارته أسبوعاً كاملاً بالتناوب. النتيجة: كل واحد يدفع بنزين سيارته بنفس عدد الأسابيع تقريباً، فتتعادل التكلفة بدون أي تحويلات مالية.

**مناسبة لـ**: مجموعة كل أفرادها عندهم سيارات ويفضلون تجنب حسابات الفلوس اليومية.

## خطوات عملية لتقسيم تكلفة التوصيل

### الخطوة 1: احسبوا التكلفة الأسبوعية الفعلية
استخدموا معدل استهلاك السيارة الحقيقي (تقدر تشوفه من عداد السيارة أو تطبيق الوقود) بدل التخمين.

### الخطوة 2: سجّلوا البنزين كل أسبوع
استخدم تطبيق مثل Diviso لتسجيل مصروف البنزين كل أسبوع بين أعضاء مجموعة التوصيل، بدل ما تعتمدون على الذاكرة.

### الخطوة 3: اتفقوا على التعامل مع الغياب
حددوا مسبقاً: هل الغائب يدفع نصيبه كامل، أم يُخصم يوم الغياب من حسابه؟

### الخطوة 4: راجعوا الاتفاق كل شهر
أسعار الوقود ومعدلات الاستهلاك قد تتغير، فراجعوا الحساب دورياً للتأكد إن التقسيم لسا عادل.

## أخطاء شائعة تفسد توصيل الزملاء

- **الاعتماد على تقدير تقريبي**: "خلنا نقول 20 ريال بس" بدون حساب فعلي يخلي أحداً يدفع أكثر من نصيبه
- **عدم تسجيل من دفع**: بعد شهر محد يتذكر مين حوّل ومين لأ
- **تجاهل تكلفة الصيانة**: البنزين مو التكلفة الوحيدة، والسائق يتحمل استهلاك إضافي في السيارة
- **عدم وجود سياسة غياب واضحة**: نقاش متكرر كل ما غاب أحد

## كيف يساعدك Diviso في تنظيم توصيل الزملاء؟

- ✅ تسجيل تكلفة البنزين كل أسبوع ومن دفعها
- ✅ تقسيم دقيق على عدد ركاب كل رحلة بمن فيهم السائق
- ✅ سجل واضح يوضح من دفع نصيبه ومن لم يدفع بعد
- ✅ مجموعة منفصلة لكل خط توصيل (عمل، جامعة)

## أسئلة شائعة

### كم تكلفة البنزين لتوصيل يومي مسافته 30 كم؟
باستهلاك 7 لترات لكل 100 كم وسعر لتر 2.33 ريال، تكلفة الرحلة اليومية تقريباً 4.9 ريال، أي حوالي 24.5 ريال أسبوعياً لكل سيارة.

### هل يدفع السائق نفس مبلغ الراكب في التوصيل اليومي؟
غالباً نعم بنفس النسبة، لأن تكلفة البنزين واحدة بغض النظر عن مين يسوق. بعض المجموعات تضيف نسبة صغيرة إضافية للسائق تعويضاً عن صيانة السيارة.

### ما البديل إذا ما حبينا نتعامل بالفلوس كل أسبوع؟
نظام تناوب السواقة — كل شخص يسوق بسيارته أسبوعاً بالتناوب — يلغي الحاجة لأي تحويلات مالية لأن التكلفة تتعادل تلقائياً مع الوقت.

## الخلاصة

توصيل الزملاء اليومي يوفر فلوس ووقت، لكنه يحتاج نظام واضح لحساب البنزين حتى لا يتحول لمصدر إحراج يومي. احسبوا التكلفة الفعلية، سجّلوها كل أسبوع، أو اعتمدوا نظام التناوب لتجنّبوا الحسابات نهائياً.

**جرب Diviso الآن ونظّم تكلفة التوصيل اليومي مع زملائك بدون صداع.**
    `,
    contentEn: `
## Quick Answer

The fairest way to split daily carpool gas money is to calculate the actual trip cost (fuel consumed × price per liter) and divide it by the number of people in the car, including the driver, then collect it weekly instead of daily. The simplest cash-free alternative is a driving rotation — each person drives their own car for a week at a time, which balances out the cost automatically over time.

## Why Carpool Gas Splitting Is Different From a Trip Expense

A daily commute is a recurring cost that repeats every single day, not a one-time trip, and that creates its own challenges:

- **It repeats 5 days a week**: even a small daily difference adds up quickly over a month
- **The driver bears extra costs**: fuel, maintenance, and tire wear, not just their driving time
- **Attendance is irregular**: someone takes a day off, drives themselves occasionally, or works from home
- **Nobody wants the daily awkwardness**: reminding a coworker about money every morning gets old fast

## How to Calculate the Trip Cost Accurately

The formula: **trip cost = distance (km) ÷ 100 × car's fuel consumption rate (liters/100km) × price per liter**.

### Worked Example
Say the round-trip commute is 30 km, the car consumes about 7 liters per 100 km, and fuel costs 2.33 SAR per liter:

- Fuel used = 30 ÷ 100 × 7 = 2.1 liters
- Daily trip cost = 2.1 × 2.33 ≈ 4.9 SAR
- Weekly cost (5 working days) ≈ 24.5 SAR

With 4 people in the car (driver + 3 passengers), each person's weekly share is 24.5 ÷ 4 ≈ 6.1 SAR, or roughly 24-25 SAR per month per person.

### Does the Driver Pay a Share Too?
The fairest approach is to include the driver's share in the split just like everyone else, since the fuel cost is spent regardless of who's driving. Some groups add a small extra percentage (10-15%) paid only to the driver as compensation for maintenance and tire wear.

## Two Ways to Organize Coworker Carpooling

### Method 1: Fixed Weekly or Monthly Collection
One person always drives, and everyone else transfers a fixed amount weekly or monthly instead of calculating each day separately.

**Best for**: a group with one reliable car and a consistent driver.

### Method 2: Cash-Free Driving Rotation
Each person drives their own car for a full week, taking turns. The result: everyone ends up paying for their own car's fuel roughly the same number of weeks, so the cost balances out with no money changing hands.

**Best for**: a group where everyone owns a car and prefers to avoid daily money math entirely.

## A Practical System for Splitting Commute Costs

### Step 1: Calculate the Real Weekly Cost
Use the car's actual fuel consumption rate (check the car's display or a fuel-tracking app) instead of guessing.

### Step 2: Log the Gas Cost Every Week
Use an app like Diviso to log the gas cost every week among the carpool group instead of relying on memory.

### Step 3: Agree on How to Handle Absences
Decide in advance: does an absent person still pay their full share, or is that day deducted from their total?

### Step 4: Review the Agreement Monthly
Fuel prices and consumption rates can change, so revisit the calculation periodically to make sure the split is still fair.

## Common Mistakes That Ruin Coworker Carpooling

- **Relying on a rough guess**: "let's just say 20 SAR" without a real calculation means someone ends up overpaying
- **Not tracking who paid**: after a month, nobody remembers who transferred money and who didn't
- **Ignoring maintenance costs**: fuel isn't the only cost — the driver's car takes on extra wear
- **No clear absence policy**: a repeated argument every time someone misses a day

## How Diviso Helps Organize Coworker Carpooling

- ✅ Logs the gas cost every week and who paid it
- ✅ Splits it precisely by the number of riders in each trip, including the driver
- ✅ A clear record of who has and hasn't paid their share
- ✅ A separate group for each commute route (work, university)

## Frequently Asked Questions

### How much does gas cost for a daily 30 km commute?
At a consumption rate of 7 liters per 100 km and 2.33 SAR per liter, the daily trip costs roughly 4.9 SAR, or about 24.5 SAR per week for the car.

### Does the driver pay the same amount as a passenger?
Usually yes, at the same rate, since the fuel cost is the same regardless of who's driving. Some groups add a small extra percentage for the driver to cover maintenance.

### What's the alternative if we don't want to deal with money every week?
A driving rotation — each person drives their own car for a week at a time — eliminates the need for any money transfers because the cost balances out automatically over time.

## Conclusion

A daily coworker carpool saves money and time, but it needs a clear system for calculating gas costs so it doesn't turn into a daily source of awkwardness. Calculate the real cost, log it every week, or switch to a driving rotation to avoid the math altogether.

**Try Diviso now and organize your daily carpool costs with zero hassle.**
    `
  },
  {
    slug: "split-chalet-istirahah-rental-costs",
    title: "كيف تقسم تكلفة استئجار الشاليه أو الاستراحة مع الشباب؟",
    titleEn: "How to Split the Cost of Renting a Chalet or Istirahah With Your Group",
    description: "دليل عملي لتقسيم تكلفة استئجار الشاليه أو الاستراحة بين الشباب، وكيف تتعامل مع التأمين القابل للاسترداد ونصيب من يحضر ليلة واحدة فقط.",
    descriptionEn: "A practical guide to splitting the cost of renting a chalet or istirahah among a group, including how to handle the refundable deposit and members who only stay one night.",
    keywords: ["تقسيم تكلفة الشاليه", "حجز استراحة مع الشباب", "كم نصيبي في الشاليه", "تقسيم فلوس الاستراحة", "مصاريف تأجير شاليه", "حجز شاليه جماعي"],
    keywordsEn: ["how to split chalet rental cost", "split istirahah rental with friends", "group chalet booking expense calculator", "vacation rental deposit split", "weekend getaway cost splitter", "split cabin rental cost with friends"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-08-28",
    content: `
## الإجابة المختصرة

أفضل طريقة لتقسيم تكلفة استئجار الشاليه أو الاستراحة هي جمع تكلفة الإيجار الكامل + التأمين القابل للاسترداد، ثم قسمتها على عدد الحاضرين الفعليين، مع تعديل نصيب من يحضر ليلة واحدة فقط بدل الليالي كاملة. التأمين يُعاد توزيعه على الجميع بعد استرجاعه من المالك، ولا يُحسب كمصروف نهائي إلا إذا اقتُطع منه بسبب أضرار.

## ليش تقسيم تكلفة الشاليه مختلف عن الكشتة أو الفندق؟

استئجار الشاليه أو الاستراحة له خصوصية عن باقي أنواع الرحلات الجماعية:

- **دفعة مقدمة كبيرة**: عادة يُطلب دفع كامل المبلغ أو نسبة كبيرة منه مقدماً لحجز التاريخ
- **تأمين قابل للاسترداد**: مبلغ إضافي (عادة 200-500 ريال) يُرد بعد التأكد من سلامة الشاليه
- **اختلاف مدة الحضور**: البعض يحضر الليلتين، والبعض يجي ليلة وحدة بس
- **مصاريف إضافية مشتركة**: فحم، طعام، ألعاب مائية إذا فيه مسبح — تُضاف فوق إيجار الشاليه نفسه

## كيف تحسب نصيب كل شخص بدقة؟

### مثال 1: الجميع يحضر نفس المدة
لو الشاليه بـ900 ريال لليلة الواحدة، والحجز ليلتين = 1800 ريال، بالإضافة إلى تأمين 300 ريال قابل للاسترداد، فالمجموع المطلوب مقدماً = 2100 ريال. لو المجموعة 6 أشخاص وكلهم باقون الليلتين، فنصيب كل واحد = 2100 ÷ 6 = 350 ريال.

بعد انتهاء الإقامة وإرجاع التأمين كاملاً من المالك، يُعاد توزيع الـ300 ريال على الجميع = 50 ريال لكل شخص، فتصبح التكلفة الفعلية النهائية لكل واحد = 300 ريال فقط (نصيبه من الإيجار بدون التأمين).

### مثال 2: حضور متفاوت
لو 4 أشخاص حضروا الليلتين و2 حضروا ليلة وحدة فقط من أصل نفس الشاليه بـ1800 ريال إيجار:
احسب "ليالي الشخص" الإجمالية: (4 × 2) + (2 × 1) = 10 ليالي-شخص.
تكلفة الليلة-شخص = 1800 ÷ 10 = 180 ريال.
من حضر الليلتين يدفع 360 ريال، ومن حضر ليلة وحدة يدفع 180 ريال فقط.

## كيف تدير التأمين القابل للاسترداد بذكاء؟

- **اجمعه مع الإيجار من البداية** ولا تتركه لآخر لحظة
- **سجّله كبند منفصل** في تطبيق تتبع المصاريف حتى تعرف بالضبط كم يجب أن يُرد
- **وزّعه فوراً بعد استرداده** من المالك خلال أيام من انتهاء الإقامة
- **إذا اقتُطع جزء منه** بسبب ضرر، وضّح من المسؤول قبل قسمة الخصم على الجميع

## خطوات عملية لتنظيم حجز الشاليه

### قبل الحجز
1. حددوا الميزانية التقريبية للفرد
2. اجمعوا المبلغ من كل شخص مسبقاً قبل الدفع للمالك
3. حددوا من سيحضر كم ليلة بالضبط

### أثناء الإقامة
1. سجّلوا أي مصروف إضافي فوراً (فحم، طعام، تنظيف)
2. صوروا حالة الشاليه عند الوصول لحماية التأمين

### بعد المغادرة
1. تابعوا استرداد التأمين من المالك
2. وزّعوا التأمين المُسترد على الجميع
3. راجعوا كل المصاريف الإضافية وسوّوا الحسابات النهائية

## أخطاء شائعة تفسد حجز الشاليه الجماعي

- **نسيان تتبع التأمين**: يضيع وسط باقي المصاريف ولا أحد يتابع استرداده
- **القسمة بالتساوي رغم اختلاف عدد الليالي**: يشعر من حضر ليلة وحدة بالظلم
- **عدم تسجيل المصاريف الإضافية فوراً**: الفحم والطعام يُنسى ولا يُحتسب
- **الاعتماد على شخص واحد يحفظ كل الفواتير**: يصعب المراجعة لاحقاً

## كيف يساعدك Diviso في تنظيم حجز الشاليه؟

- ✅ تسجيل الإيجار والتأمين كبندين منفصلين واضحين
- ✅ قسمة الإيجار بالنسب حسب عدد ليالي كل شخص وليس بالتساوي فقط
- ✅ سجل واضح يوضح من دفع ومن باقي عليه مبلغ

## أسئلة شائعة

### هل يدفع التأمين نفسه من حضر الشاليه أم يُحسب ضمن الإيجار؟
التأمين يُجمع مع الإيجار مقدماً كجزء من المبلغ المطلوب، لكنه يبقى منفصلاً محاسبياً لأنه يُرد لاحقاً، بعكس الإيجار الذي يُعتبر مصروفاً نهائياً.

### كيف أحسب نصيب شخص حضر ليلة واحدة فقط من أصل ليلتين؟
اقسم إجمالي الإيجار على مجموع "ليالي الشخص" (عدد الأشخاص × الليالي لكل واحد)، ثم اضرب الناتج في عدد الليالي التي حضرها كل فرد فعلياً.

### ماذا يحدث لو اقتُطع جزء من التأمين بسبب ضرر في الشاليه؟
حدّدوا أولاً إن كان الضرر بسبب شخص معين يتحمله وحده، أو ضرر عام يُقسّم على الجميع بنفس نسبة تقسيم الإيجار الأصلية.

## الخلاصة

استئجار الشاليه أو الاستراحة يفسده غالباً سوء تتبع التأمين واختلاف عدد الليالي بين الحاضرين، لا الإيجار نفسه. اجمعوا المبلغ مقدماً، سجّلوا كل بند بوضوح، ووزّعوا التأمين فور استرداده.

**جرب Diviso الآن ونظّم حجز الشاليه القادم بدون أي التباس في الحسابات.**
    `,
    contentEn: `
## Quick Answer

The fairest way to split the cost of renting a chalet or istirahah is to add the full rental price plus the refundable security deposit, then divide that by the number of actual attendees, adjusting the share for anyone who only stays one night instead of the full booking. The deposit should be redistributed among everyone once it's returned by the owner, and only counts as a real cost if part of it is withheld for damages.

## Why Splitting a Chalet Rental Is Different From Camping or a Hotel

Renting a chalet or istirahah has quirks that other group getaways don't:

- **A large upfront payment**: owners typically require the full amount, or a large portion of it, paid in advance to hold the date
- **A refundable security deposit**: an extra amount (commonly 200-500 SAR) returned after the property is confirmed undamaged
- **Uneven length of stay**: some people stay both nights, others come for just one
- **Shared extra costs**: charcoal, food, and pool activities add on top of the base rental price

## How to Calculate Each Person's Exact Share

### Example 1: Everyone Stays the Same Length
If the chalet costs 900 SAR per night and you book two nights = 1,800 SAR, plus a refundable deposit of 300 SAR, the total due upfront is 2,100 SAR. With a group of 6 people all staying both nights, each person's share is 2,100 ÷ 6 = 350 SAR.

Once the stay ends and the owner returns the full deposit, redistribute that 300 SAR among everyone (50 SAR each), bringing the actual final cost per person down to 300 SAR — just their share of the rental, minus the deposit.

### Example 2: Uneven Attendance
Say 4 people stay both nights and 2 people stay just one night, out of the same 1,800 SAR rental:
Calculate total "person-nights": (4 × 2) + (2 × 1) = 10 person-nights.
Cost per person-night = 1,800 ÷ 10 = 180 SAR.
Those staying both nights pay 360 SAR, and those staying one night pay just 180 SAR.

## How to Manage the Refundable Deposit Properly

- **Collect it together with the rental upfront** — don't leave it until the last minute
- **Log it as a separate line item** in your expense tracker so you know exactly how much should come back
- **Redistribute it immediately** once the owner returns it, within days of checkout
- **If part of it is withheld** for damage, determine who's responsible before splitting the deduction among everyone

## A Practical System for Booking a Chalet

### Before Booking
1. Agree on a rough per-person budget
2. Collect the money from everyone before paying the owner
3. Confirm exactly how many nights each person will stay

### During the Stay
1. Log any extra expense immediately (charcoal, food, cleaning)
2. Photograph the chalet's condition on arrival to protect the deposit

### After Checkout
1. Follow up on the deposit refund from the owner
2. Redistribute the returned deposit among everyone
3. Review all extra expenses and do the final settlement

## Common Mistakes That Ruin a Group Chalet Booking

- **Forgetting to track the deposit**: it gets lost among other expenses and nobody follows up on getting it back
- **Splitting equally despite different lengths of stay**: whoever stayed one night feels shortchanged
- **Not logging extras immediately**: charcoal and food get forgotten and never counted
- **Relying on one person to keep every receipt**: makes reviewing the bill later difficult

## How Diviso Helps Organize a Chalet Booking

- ✅ Logs the rental and the deposit as two clear, separate line items
- ✅ Splits the rental by percentages based on each person's nights, not just equally
- ✅ A clear record of who paid and who still owes

## Frequently Asked Questions

### Does the person who stays pay the deposit themselves, or is it counted with the rental?
The deposit is collected upfront together with the rental as part of the total due, but it stays accounted for separately since it's refundable later, unlike the rental which is a final cost.

### How do I calculate the share for someone who only stayed one night out of two?
Divide the total rental cost by the sum of "person-nights" (number of people × nights each stayed), then multiply that per-person-night rate by the number of nights each individual actually stayed.

### What happens if part of the deposit is withheld for damage?
First determine whether the damage was caused by one specific person, who bears it alone, or if it's general wear split among everyone using the same ratio as the original rental split.

## Conclusion

A chalet or istirahah rental usually gets messed up by poor deposit tracking and uneven lengths of stay, not the rental cost itself. Collect the money upfront, log every line item clearly, and redistribute the deposit as soon as it's refunded.

**Try Diviso now and organize your next chalet booking without any confusion over the money.**
    `
  },
  {
    slug: "split-padel-court-booking-costs",
    title: "كيف تقسم تكلفة حجز ملعب البادل أو كرة القدم الأسبوعي مع الشلة؟",
    titleEn: "How to Split the Cost of a Weekly Padel or Football Court Booking With Your Group",
    description: "دليل عملي لتقسيم تكلفة حجز ملعب البادل أو كرة القدم الأسبوعي بين أعضاء الشلة، مع طريقة عادلة للتعامل مع الغياب وحساب نصيب كل شخص بدقة.",
    descriptionEn: "A practical guide to splitting the weekly cost of a padel or football court booking among your group, including a fair way to handle no-shows and calculate everyone's share.",
    keywords: ["تقسيم تكلفة حجز الملعب", "حجز ملعب بادل أسبوعي", "تقسيم فلوس الملعب", "من يدفع إذا ما حضر", "تكلفة حجز كرة القدم", "تقسيم مصاريف الرياضة الجماعية"],
    keywordsEn: ["how to split padel court cost", "split football court booking cost", "weekly sports court expense splitter", "who pays if someone misses booking", "recurring court booking cost calculator", "group sports expense tracker app"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-08-27",
    content: `
## الإجابة المختصرة

أفضل طريقة لتقسيم تكلفة حجز ملعب البادل أو كرة القدم الأسبوعي هي قسمة سعر الساعة على عدد اللاعبين الثابتين في المجموعة، وليس على عدد من حضر فعلياً في كل مرة. الغائب يدفع نصيبه كاملاً لأنه "يحجز مكانه" في الفريق، إلا إذا وجد بديلاً يدفع عنه. هذا النظام يمنع خلافات "ليش أدفع وأنا ما جيت؟" ويخلي الحجز الأسبوعي مستمراً بدون توقف.

## ليش حجز الملعب الأسبوعي يحتاج نظام تقسيم خاص؟

حجز الملعب يختلف عن مصروف العشاء أو الرحلة لأنه **مصروف متكرر بحضور متغير**:

- **الحجز ثابت لكن الحضور متذبذب**: تحجزون كل خميس، لكن ما يحضر نفس العدد كل مرة
- **الملعب يُدفع كامل بغض النظر عن الحضور**: لو حجزتوا لـ10 وحضر 7، السعر ما يتغير
- **الغياب المفاجئ**: أحدهم يعتذر قبل ساعة، والحجز صار ملزماً
- **البدلاء**: أحياناً يجيب شخص غائب بديلاً عنه من برا المجموعة

## كيف تحسب نصيب كل شخص بدقة؟

### الطريقة الأساسية: القسمة على عدد اللاعبين الثابتين
لو تكلفة ساعة ملعب البادل 200 ريال، والمجموعة الثابتة 4 لاعبين، فنصيب كل واحد = 200 ÷ 4 = 50 ريال أسبوعياً، بغض النظر عمّن حضر فعلياً.

### مثال ملعب كرة القدم (خماسي)
تكلفة الساعة 250 ريال، والمجموعة 8 لاعبين ثابتين → نصيب كل واحد = 250 ÷ 8 ≈ 31.25 ريال أسبوعياً.

### إذا انضم لاعب إضافي لمرة واحدة
لو صديق زائر لعب معكم مرة واحدة، يمكن تحصيل نصيبه فقط لتلك الجلسة وتخفيف نصيب الباقين قليلاً لنفس الأسبوع، بدل تعديل النظام الثابت بالكامل.

## سياسات التعامل مع الغياب

### السياسة 1: الغائب يدفع كامل نصيبه (الأكثر شيوعاً)
لأن الحجز يُدفع للملعب سواء حضر أو لا، فمن العدل أن يدفع كل عضو ثابت نصيبه كل أسبوع، حتى لو غاب.

### السياسة 2: إعفاء بشرط الإشعار المسبق
لو أعلن الغائب قبل 24 ساعة على الأقل، يُعفى من نصيبه ويُعاد توزيعه على الحاضرين فقط.

### السياسة 3: البديل يدفع بدل الغائب
لو جاب الغائب شخص بديل، فالبديل يدفع النصيب وليس الغائب.

اختاروا سياسة واحدة واثبتوها من البداية لتجنب الجدال الأسبوعي.

## خطوات عملية لتنظيم حجز الملعب الأسبوعي

### الخطوة 1: حددوا المجموعة الثابتة
اتفقوا من البداية على عدد اللاعبين الأساسيين اللي يتقاسمون التكلفة كل أسبوع.

### الخطوة 2: سجّلوا الحجز كل أسبوع
استخدم تطبيق مثل Diviso لتسجيل حجز الملعب كل أسبوع ومن دفعه، فتبقى الأرصدة واضحة للجميع.

### الخطوة 3: اتفقوا على سياسة الغياب مسبقاً
سواء دفع كامل، إعفاء بإشعار، أو بديل يدفع — اكتبوها في محادثة المجموعة حتى ما ينساها أحد.

### الخطوة 4: راجعوا الأرصدة شهرياً
تأكدوا إن كل الأعضاء دافعين نصيبهم أولاً بأول، ولا تخلّوا المتأخرات تتراكم لشهرين أو ثلاثة.

## أخطاء شائعة تفسد حجز الملعب الأسبوعي

- **القسمة على عدد الحاضرين فقط**: يخلي نصيب كل شخص يتغير كل أسبوع ويصير محيّر
- **عدم وجود سياسة غياب واضحة**: كل أسبوع نقاش جديد "أنا ما جيت ليش أدفع؟"
- **الاعتماد على شخص واحد يحصّل الفلوس يدوياً**: يتعب ويصير عرضة للنسيان
- **عدم تسجيل من دفع فعلاً**: يصعب معرفة المتأخرين بعد شهر

## كيف يساعدك Diviso في تنظيم حجز الملعب؟

- ✅ تسجيل حجز الملعب كل أسبوع ومن دفعه
- ✅ حساب نصيب كل عضو ثابت بدقة دون الحاجة لإعادة القسمة يدوياً
- ✅ تتبع من دفع ومن لم يدفع بعد لكل أسبوع
- ✅ سجل واضح يوضح كل حجز ومن شارك فيه

## أسئلة شائعة

### هل يدفع الغائب نفس مبلغ الحاضر في حجز الملعب الأسبوعي؟
نعم في أغلب المجموعات، لأن الملعب يُدفع بالكامل بغض النظر عن الحضور. الاستثناء الوحيد هو لو اتفقتم مسبقاً على إعفاء الغياب المُعلن قبل مدة كافية.

### كيف نحسب نصيب كل لاعب في حجز ملعب البادل؟
اقسم سعر الساعة الكامل على عدد اللاعبين الثابتين في المجموعة، وليس على عدد من حضر تلك الجلسة بالذات، إلا إذا اتفقتم على نظام إعفاء واضح.

### ماذا لو أحضر أحد اللاعبين ضيفاً معه لمرة واحدة؟
حصّلوا نصيب الضيف لتلك الجلسة فقط، ويمكن تخفيف نصيب باقي الأعضاء الثابتين قليلاً لنفس الأسبوع دون تغيير النظام الأساسي.

## الخلاصة

حجز الملعب الأسبوعي يستمر بدون مشاكل لما تتفقون على قاعدة واضحة لتقسيم التكلفة وسياسة ثابتة للغياب من أول يوم. سجّلوه كل أسبوع في تطبيق يوضح الأرصدة، وخلّوا كل تركيزكم على اللعب لا على الحسابات.

**جرب Diviso الآن ونظّم حجز ملعبكم الأسبوعي بدون صداع الحسابات.**
    `,
    contentEn: `
## Quick Answer

The fairest way to split a recurring weekly padel or football court booking is to divide the hourly cost by the number of regular players in the group, not by however many actually show up each week. Someone who's absent still pays their full share because they're holding a spot on the team, unless they send a substitute who pays instead. This system stops the recurring "why do I have to pay if I didn't come?" argument and keeps the weekly booking running smoothly.

## Why a Weekly Court Booking Needs Its Own Splitting System

Booking a court is different from a one-off dinner or trip expense because it's a **recurring cost with variable attendance**:

- **The booking is fixed, but attendance fluctuates**: you book every Thursday, but the same number of people rarely show up
- **The court gets paid in full regardless of attendance**: if you booked for 10 and only 7 show up, the price stays the same
- **Last-minute cancellations happen**: someone bails an hour before, but the booking is already committed
- **Substitutes**: sometimes an absent player brings in a replacement from outside the group

## How to Calculate Each Player's Exact Share

### The Basic Method: Divide by the Number of Regular Players
If an hour on a padel court costs 200 SAR and the regular group is 4 players, each person's share is 200 ÷ 4 = 50 SAR per week, regardless of who actually shows up.

### Football (Five-a-Side) Example
The court costs 250 SAR per hour with a group of 8 regular players → each person's share is 250 ÷ 8 ≈ 31.25 SAR per week.

### When an Extra Player Joins for One Session
If a visiting friend plays with you just once, you can collect their share only for that session and slightly reduce everyone else's share for that week, instead of overhauling the fixed system.

## Policies for Handling No-Shows

### Policy 1: The Absent Player Pays Their Full Share (Most Common)
Since the court is paid in full whether someone attends or not, it's fair for every regular member to pay their share every week, even when absent.

### Policy 2: Exemption With Advance Notice
If a player gives at least 24 hours' notice, they're exempted from that week's share, and the cost is redistributed only among those who attend.

### Policy 3: The Substitute Pays Instead of the Absent Player
If the absent player brings in a replacement, the substitute pays the share instead of the original player.

Pick one policy and set it in stone from day one to avoid a weekly argument.

## A Practical System for Running the Weekly Booking

### Step 1: Define the Regular Group
Agree upfront on the core group of players who share the cost every week.

### Step 2: Log the Booking Every Week
Use an app like Diviso to log the court booking every week and who paid it, so balances stay clear for everyone.

### Step 3: Agree on the No-Show Policy in Advance
Whether it's full payment, notice-based exemption, or substitute-pays — write it in the group chat so nobody forgets it.

### Step 4: Review Balances Monthly
Make sure every member is paying their share on time, and don't let unpaid balances pile up for two or three months.

## Common Mistakes That Ruin a Weekly Court Booking

- **Splitting only among those who showed up**: makes each person's share change every week and becomes confusing
- **No clear no-show policy**: a fresh argument every week — "I didn't come, why should I pay?"
- **Relying on one person to collect money manually**: exhausting and prone to being forgotten
- **Not tracking who actually paid**: hard to figure out who's behind after a month

## How Diviso Helps Organize Your Court Booking

- ✅ Logs the court booking every week and who paid it
- ✅ Calculates each regular member's share precisely without manual re-splitting
- ✅ Tracks who has and hasn't paid for each week
- ✅ A clear record of every booking and who was included

## Frequently Asked Questions

### Does an absent player pay the same amount as someone who showed up?
Yes, in most groups, because the court is paid in full regardless of attendance. The only exception is if the group has agreed in advance to exempt players who cancel with enough notice.

### How do I calculate each player's share for a padel court booking?
Divide the full hourly rate by the number of regular players in the group, not by however many attended that specific session, unless you've agreed on a clear exemption policy.

### What if a player brings a one-time guest to the session?
Collect the guest's share for that single session only, and you can slightly reduce the regular members' shares for that week without changing the core system.

## Conclusion

A weekly court booking runs smoothly once your group agrees on a clear cost-splitting rule and a fixed no-show policy from day one. Log it every week in an app that shows clear balances, and keep your focus on the game instead of the math.

**Try Diviso now and run your weekly court booking without the payment headaches.**
    `
  },
  {
    slug: "split-streaming-subscription-costs",
    title: "كيف تقسم اشتراكات نتفلكس وسبوتيفاي مع العائلة والأصدقاء؟",
    titleEn: "How to Split Netflix, Spotify, and Streaming Subscription Costs With Friends and Family",
    description: "أفضل طريقة لتقسيم تكلفة اشتراكات نتفلكس وسبوتيفاي وشاهد VIP بين أفراد العائلة أو الأصدقاء، مع أمثلة حساب دقيقة لنصيب كل شخص وطرق لتجنب نسيان الدفع الشهري.",
    descriptionEn: "Learn the fairest way to split Netflix, Spotify, and other streaming subscription costs with family or friends, with exact per-person math and tips to never miss a monthly payment.",
    keywords: ["تقسيم اشتراك نتفلكس", "تقسيم اشتراكات مشتركة", "اشتراك عائلي مشترك", "تقسيم اشتراك سبوتيفاي", "حساب نصيب الاشتراك الشهري", "اشتراكات مشتركة مع الأصدقاء", "تقسيم اشتراك شاهد VIP"],
    keywordsEn: ["how to split netflix subscription cost", "split streaming subscriptions with friends", "shared family plan cost calculator", "split spotify family plan cost", "recurring subscription expense splitter", "how much does each person pay for shared netflix", "shared subscription tracker app"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-08-26",
    content: `
## الإجابة المختصرة

أفضل طريقة لتقسيم اشتراكات نتفلكس وسبوتيفاي وغيرها من الاشتراكات المشتركة هي قسمة تكلفة الاشتراك الشهري على عدد المستخدمين الفعليين، ثم تحصيل نصيب كل شخص في نفس تاريخ التجديد كل شهر وتسجيله في تطبيق يوضح من دفع ومن عليه. هذا يمنع نسيان الدفع، ويوقف الجدال المتكرر حول "مين دفع الشهر هذا؟".

## ليش تقسيم الاشتراكات صعب أكثر من مصاريف الطلعة العادية؟

المصروف العادي (عشاء، رحلة) يحصل مرة وينتهي. لكن الاشتراك المشترك يتكرر كل شهر، وهذا يخلق مشاكل خاصة:

- **النسيان الشهري**: الشخص المسؤول عن الدفع ينسى يطالب الباقين
- **تغيّر عدد المستخدمين**: شخص يخرج من المجموعة وما يحدّث أحد النصيب
- **اختلاف الاستخدام**: البعض يستخدم شاشتين والبعض شاشة وحدة
- **تراكم عدة اشتراكات**: نتفلكس + سبوتيفاي + شاهد = 3 حسابات منفصلة تحتاج تتبع

## أنواع الاشتراكات اللي يتم تقسيمها عادة

### 1. خدمات المشاهدة (نتفلكس، شاهد VIP، OSN+)
عادة تُشترى بخطة "عائلية" أو "بريميوم" تسمح بعدة شاشات في نفس الوقت.

### 2. خدمات الموسيقى (سبوتيفاي عائلي، أنغامي)
خطة العائلة تسمح لعدد محدد من الحسابات المنفصلة بسعر أقل من الاشتراك الفردي المكرر.

### 3. الاشتراكات الرياضية (نادي جيم، حجز ملعب أسبوعي)
مصروف شهري ثابت يُقسّم على عدد أعضاء المجموعة الثابتين.

### 4. التخزين السحابي والألعاب (iCloud+، Xbox Game Pass، PlayStation Plus)
خطط عائلية تُشارك بين عدة حسابات بسعر موحّد.

## كيف تحسب نصيب كل شخص بدقة؟

القاعدة بسيطة: **تكلفة الاشتراك الشهري ÷ عدد المستخدمين = نصيب الفرد**.

مثال: لو خطة نتفلكس العائلية تكلف 65 ريال شهرياً ويستخدمها 4 أشخاص (شاشات)، فنصيب كل واحد = 65 ÷ 4 = 16.25 ريال شهرياً.

مثال آخر: خطة سبوتيفاي العائلية تكلف تقريباً 35 ريال شهرياً وتُشارك بين 6 أشخاص، فنصيب كل واحد = 35 ÷ 6 ≈ 5.8 ريال شهرياً.

إذا كان الاستخدام غير متساوٍ (مثلاً شخص يستخدم شاشتين من أصل 4)، يمكن تعديل القسمة حسب عدد الشاشات المستخدمة بدلاً من القسمة المتساوية.

## خطوات عملية لتقسيم الاشتراكات بدون صداع

### الخطوة 1: اتفقوا على المسؤول عن الدفع
شخص واحد يدفع فاتورة الاشتراك كل شهر من بطاقته، والباقون يحوّلون له نصيبهم.

### الخطوة 2: سجّلوا الاشتراك كل شهر
استخدم تطبيق مثل Diviso لتسجيل الاشتراك كل شهر في تاريخ التجديد ومن دفعه، وتسجيل تحويل كل شخص لنصيبه.

### الخطوة 3: حدّدوا طريقة القسمة من البداية
متساوية بين الجميع، أو حسب عدد الشاشات/الحسابات الفعلية لكل شخص.

### الخطوة 4: راجعوا القائمة كل 3 أشهر
تأكدوا إن كل من يدفع لسا يستخدم الاشتراك، وأزيلوا أي شخص انسحب من المجموعة.

## أخطاء شائعة عند تقسيم الاشتراكات

- **الاعتماد على الذاكرة**: بعد شهرين الكل ينسى مين دفع ومين لأ
- **عدم تحديث القائمة**: شخص ترك الشلة لكن لسا مسجل في التقسيم
- **خلط عدة اشتراكات مع بعض**: نتفلكس وسبوتيفاي والجيم بدون فصل واضح لكل واحد
- **تأجيل التحصيل**: كل ما تأخرت المطالبة، زاد الإحراج

## كيف يساعدك Diviso في تتبع الاشتراكات المشتركة؟

- ✅ تسجيل الاشتراك كل شهر ومن دفعه
- ✅ حساب نصيب كل شخص تلقائياً حتى لو كان الاستخدام غير متساوٍ
- ✅ سجل واضح يوضح من دفع ومن عليه مبلغ
- ✅ مجموعة منفصلة لكل نوع اشتراك (ترفيه، رياضة، تخزين)

## أسئلة شائعة

### كم نصيبي إذا كنا 4 أشخاص في اشتراك نتفلكس بـ65 ريال؟
نصيبك الشهري = 65 ÷ 4 = 16.25 ريال، ما لم تتفقوا على قسمة غير متساوية حسب عدد الشاشات المستخدمة.

### هل يجب أن يدفع الجميع نفس المبلغ حتى لو استخدم أحدهم شاشتين؟
لا بالضرورة. يمكنكم قسمة التكلفة حسب عدد الشاشات أو الحسابات الفرعية التي يستخدمها كل شخص بدلاً من التقسيم المتساوي البحت.

### كيف أتجنب نسيان تحصيل نصيب الاشتراك كل شهر؟
اتفقوا على تاريخ التجديد كموعد ثابت للتحويل، وسجّلوا الاشتراك كل شهر في تطبيق تقسيم مصاريف مثل Diviso، فيكون واضحاً للجميع من دفع ومن عليه.

## الخلاصة

الاشتراكات المشتركة توفر فلوس، لكنها تحتاج نظام واضح حتى لا تتحول إلى مصدر إزعاج شهري. اتفقوا على طريقة القسمة، سجّلوا الاشتراك كل شهر، وخلّوا التطبيق يوضح من دفع ومن عليه بدل ما تصير أنت المسؤول عن المطالبة كل شهر.

**جرب Diviso الآن وسجّل اشتراكاتك المشتركة بوضوح: من دفع ومن عليه.**
    `,
    contentEn: `
## Quick Answer

The fairest way to split Netflix, Spotify, and other shared subscriptions is to divide the monthly subscription cost by the number of actual users, then collect each person's share on the same renewal date every month and log it in an app that shows who paid and who owes. This removes the guesswork and stops the monthly "wait, did I already pay for this?" awkwardness.

## Why Splitting Subscriptions Is Harder Than a One-Time Bill

A restaurant bill or a trip expense happens once and is done. A shared subscription repeats every single month, which creates its own set of problems:

- **Monthly forgetfulness**: the person who pays the bill forgets to collect from everyone else
- **Changing group size**: someone leaves the group, but nobody updates the split
- **Uneven usage**: some people use two screens, others use one
- **Multiple subscriptions stacking up**: Netflix + Spotify + a shared gym membership become three separate things to track

## Common Types of Subscriptions People Split

### 1. Streaming Video (Netflix, Shahid VIP, OSN+)
Usually bought as a "Family" or "Premium" plan that allows several simultaneous screens.

### 2. Music Streaming (Spotify Family, Anghami)
A family plan lets several separate accounts join at a lower combined cost than paying individually.

### 3. Fitness Memberships and Recurring Bookings
A gym membership or a weekly sports-court booking is a fixed monthly cost split across a set group.

### 4. Cloud Storage and Gaming (iCloud+, Xbox Game Pass, PlayStation Plus)
Family plans let multiple accounts share one subscription at a single combined price.

## How to Calculate Each Person's Exact Share

The formula is simple: **monthly subscription cost ÷ number of users = each person's share**.

Example: if a Netflix family plan costs 65 SAR per month and is shared by 4 people (screens), each person's share is 65 ÷ 4 = 16.25 SAR per month.

Another example: a Spotify family plan costing roughly 35 SAR per month split across 6 people works out to 35 ÷ 6 ≈ 5.8 SAR per person, per month.

If usage isn't equal (say, one person uses two of the four available screens), you can adjust the split proportionally by screens used instead of splitting it perfectly evenly.

## A Practical Step-by-Step System

### Step 1: Agree on Who Pays the Provider
One person's card is charged by Netflix or Spotify each month, and everyone else transfers their share to that person.

### Step 2: Log the Subscription Every Month
Use an app like Diviso to log the subscription every month on the renewal date along with who paid it, and record each person's transfer of their share.

### Step 3: Decide the Split Method Upfront
Equal split among everyone, or proportional based on the number of screens or sub-accounts each person actually uses.

### Step 4: Review the Group Every Few Months
Confirm everyone still paying is still using the service, and remove anyone who has dropped out of the group.

## Common Mistakes When Splitting Subscriptions

- **Relying on memory**: after a couple of months, nobody remembers who paid and who didn't
- **Not updating the list**: someone leaves the friend group but stays listed in the split
- **Mixing multiple subscriptions together**: Netflix, Spotify, and gym costs blended with no clear per-service breakdown
- **Delaying collection**: the longer you wait to ask, the more awkward it becomes

## How Diviso Helps Track Shared Subscriptions

- ✅ Log the subscription every month and who paid it
- ✅ Calculates each person's share automatically, even with uneven usage
- ✅ A clear record of who paid and who still owes
- ✅ Separate groups for each subscription type (entertainment, fitness, storage)

## Frequently Asked Questions

### How much do I owe if 4 people share a 65 SAR Netflix plan?
Your monthly share is 65 ÷ 4 = 16.25 SAR, unless you've agreed on an uneven split based on how many screens each person actually uses.

### Should everyone pay the same amount even if one person uses two screens?
Not necessarily. You can split the cost proportionally by the number of screens or sub-accounts each person uses instead of a strictly equal split.

### How do I stop forgetting to collect the subscription payment every month?
Agree on the renewal date as a fixed transfer day, and log the subscription every month in a splitting app like Diviso, so everyone can see who paid and who still owes.

## Conclusion

Shared subscriptions save money, but without a clear system they turn into a monthly annoyance. Agree on a split method, log the subscription every month, and let the app show who paid and who owes instead of you being the one who has to ask for money every month.

**Try Diviso now and log your shared subscriptions clearly: who paid and who owes.**
    `
  },
  {
    slug: "travel-expenses-guide",
    title: "كيف تقسم مصاريف السفر مع الأصدقاء بذكاء",
    titleEn: "How to Split Travel Expenses with Friends Smartly",
    description: "دليل شامل لتقسيم مصاريف الرحلات والسفر بين الأصدقاء بدون مشاكل أو إحراج",
    descriptionEn: "A comprehensive guide to splitting travel expenses among friends without issues",
    keywords: ["تقسيم مصاريف السفر", "مصاريف الرحلات", "حساب المصاريف", "السفر مع الأصدقاء", "تقسيم الفاتورة"],
    keywordsEn: ["split travel expenses", "trip costs calculator", "travel with friends expenses", "expense sharing app", "how to split travel costs with friends", "group travel expense tracker", "travel budget splitter"],
    category: "guides",
    readTime: 8,
    publishDate: "2026-01-07",
    content: `
## مقدمة

السفر مع الأصدقاء من أجمل التجارب، لكن تقسيم المصاريف قد يكون مصدر إحراج وخلافات. في هذا الدليل، نشرح كيف تتجنب هذه المشاكل.

## لماذا تقسيم المصاريف مهم؟

- **تجنب الإحراج**: لا أحد يحب المواقف المحرجة عند الدفع
- **العدالة**: الجميع يدفع نصيبه العادل
- **الحفاظ على الصداقة**: المال قد يفسد العلاقات إذا لم يُدار بشكل صحيح

## 5 طرق لتقسيم مصاريف السفر

### 1. التقسيم المتساوي
أبسط طريقة - قسّم المجموع على عدد الأشخاص. مناسبة عندما تكون المصاريف متقاربة.

### 2. كل شخص يدفع ما استهلكه
مناسبة عندما تختلف الاستهلاكات بشكل كبير (مثلاً: غرفة مفردة vs مشتركة).

### 3. صندوق مشترك
يضع الجميع مبلغاً متساوياً في صندوق مشترك ويُصرف منه.

### 4. التناوب على الدفع
كل شخص يدفع وجبة أو نشاط معين بالتناوب.

### 5. استخدام تطبيق ذكي
الطريقة الأسهل - تطبيق يتتبع كل شيء تلقائياً.

## كيف يساعدك Diviso؟

- ✅ تسجيل كل مصروف ومين دفعه
- ✅ حساب تلقائي لنصيب كل شخص
- ✅ دعم كامل للعربية والريال السعودي

## نصائح ذهبية

1. **اتفقوا مسبقاً** على طريقة التقسيم
2. **سجلوا كل مصروف** فور حدوثه
3. **سووا الحسابات يومياً** لتجنب التراكم
4. **استخدموا تطبيق موحد** يراه الجميع

## الخلاصة

تقسيم المصاريف لا يجب أن يكون معقداً. مع التخطيط المسبق والأداة المناسبة، ستستمتع برحلتك بدون قلق مالي.

**جرب Diviso** وابدأ رحلتك القادمة بدون هموم مالية!
    `,
    contentEn: `
## Introduction

Traveling with friends is one of the best experiences, but splitting expenses can be a source of awkwardness and disputes. In this guide, we explain how to avoid these problems.

## Why is Expense Splitting Important?

- **Avoid embarrassment**: No one likes awkward payment situations
- **Fairness**: Everyone pays their fair share
- **Preserve friendships**: Money can ruin relationships if not managed properly

## 5 Ways to Split Travel Expenses

### 1. Equal Split
The simplest method - divide the total by the number of people. Suitable when expenses are similar.

### 2. Pay What You Consume
Suitable when consumption differs significantly (e.g., single room vs shared).

### 3. Shared Fund
Everyone puts an equal amount in a shared fund and spends from it.

### 4. Taking Turns
Each person pays for a meal or activity in turns.

### 5. Using a Smart App
The easiest method - an app that tracks everything automatically.

## How Diviso Helps

- ✅ Record each expense and who paid it
- ✅ Automatic calculation of each person's share
- ✅ Full support for Arabic and Saudi Riyal

## Golden Tips

1. **Agree in advance** on the splitting method
2. **Record every expense** as it happens
3. **Settle daily** to avoid accumulation
4. **Use a unified app** that everyone can see

## Conclusion

Splitting expenses doesn't have to be complicated. With advance planning and the right tool, you'll enjoy your trip without financial worries.

**Try Diviso** and start your next trip worry-free!
    `
  },
  {
    slug: "best-splitting-apps-saudi",
    title: "تطبيقات تقسيم الفاتورة في السعودية 2026: مقارنة بالعربية والريال وآيفون",
    titleEn: "Bill Splitting Apps in Saudi Arabia 2026: Compared on Arabic, SAR and iPhone",
    description: "مقارنة محايدة بين تطبيقات تقسيم المصاريف في السعودية حسب 3 معايير: واجهة عربية، والريال، وتطبيق آيفون، ومتى يناسبك كل واحد.",
    descriptionEn: "A neutral comparison of expense-splitting apps in Saudi Arabia on three criteria — Arabic interface, SAR, and an iPhone app — and when each one fits.",
    keywords: ["تطبيقات تقسيم الفاتورة", "تطبيقات السعودية", "Splitwise بديل"],
    keywordsEn: ["bill splitting apps comparison", "expense sharing app review"],
    category: "comparisons",
    readTime: 6,
    publishDate: "2026-01-05",
    content: `
## مقدمة

هل تبحث عن أفضل تطبيق لتقسيم المصاريف في السعودية؟ في هذا المقال نقارن بين أشهر التطبيقات المتاحة.

## معايير المقارنة

- دعم اللغة العربية
- دعم الريال السعودي
- سهولة الاستخدام
- الميزات المتاحة
- السعر

## التطبيقات المتاحة

### Diviso

| الميزة | التقييم |
|--------|---------|
| دعم العربية | ✅ كامل |
| الريال السعودي | ✅ افتراضي |
| واجهة سهلة | ✅ |

**المميزات:**
- مصمم خصيصاً للسوق السعودي
- واجهة عربية 100%

### Splitwise

| الميزة | التقييم |
|--------|---------|
| واجهة سهلة | ✅ جيدة |

### Tricount

| الميزة | التقييم |
|--------|---------|
| واجهة سهلة | ✅ جيدة |

لمعرفة اللغات والعملات المتاحة في Splitwise و Tricount، راجع صفحتهما في متجر التطبيقات.

## لماذا Diviso يناسب السعودية؟

1. **اللغة**: واجهة عربية كاملة
2. **العملة**: الريال السعودي افتراضياً
3. **الثقافة**: مصمم لفهم احتياجات المستخدم السعودي

## الخلاصة

إذا كنت في السعودية، Diviso يتيح لك تقسيم المصاريف مع أصدقائك وعائلتك بالعربية والريال السعودي.

**حمّل Diviso الآن** وجرب الفرق!
    `,
    contentEn: `
## Introduction

Looking for the best expense splitting app in Saudi Arabia? In this article, we compare the most popular available apps.

## Comparison Criteria

- Arabic language support
- Saudi Riyal support
- Ease of use
- Available features
- Price

## Available Apps

### Diviso

| Feature | Rating |
|---------|--------|
| Arabic Support | ✅ Full |
| Saudi Riyal | ✅ Default |
| Easy Interface | ✅ |

**Features:**
- Designed specifically for the Saudi market
- 100% Arabic interface

### Splitwise

| Feature | Rating |
|---------|--------|
| Easy Interface | ✅ Good |

### Tricount

| Feature | Rating |
|---------|--------|
| Easy Interface | ✅ Good |

To see the languages and currencies available in Splitwise and Tricount, check their App Store pages.

## Why Diviso Fits Saudi Arabia?

1. **Language**: A complete Arabic interface
2. **Currency**: Saudi Riyal by default
3. **Culture**: Designed to understand Saudi user needs

## Conclusion

If you're in Saudi Arabia, Diviso lets you split expenses with friends and family in Arabic and Saudi Riyal.

**Download Diviso now** and experience the difference!
    `
  },
  {
    slug: "shared-housing-expenses",
    title: "دليل إدارة مصاريف السكن المشترك",
    titleEn: "Guide to Managing Shared Housing Expenses",
    description: "كيف تدير مصاريف السكن المشترك مع الشركاء بدون مشاكل - الإيجار والفواتير والمصاريف اليومية",
    descriptionEn: "How to manage shared housing expenses with roommates - rent, bills, and daily expenses",
    keywords: ["مصاريف السكن المشترك", "تقسيم الإيجار", "فواتير الشقة", "شركاء السكن"],
    keywordsEn: ["shared housing expenses app", "split rent with roommates", "apartment bills tracker", "roommate expense calculator", "how to split bills with roommates"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-01-03",
    content: `
## مقدمة

السكن المشترك خيار اقتصادي ممتاز، لكن إدارة المصاريف المشتركة قد تكون تحدياً. هذا الدليل يساعدك على تنظيم كل شيء.

## أنواع المصاريف في السكن المشترك

### 1. المصاريف الثابتة
- الإيجار الشهري
- فاتورة الكهرباء
- فاتورة الماء
- الإنترنت
- رسوم الصيانة

### 2. المصاريف المتغيرة
- مستلزمات التنظيف
- أدوات المطبخ المشتركة
- الطعام المشترك

## طرق تقسيم الإيجار

### التقسيم المتساوي
الأبسط والأكثر شيوعاً - كل شخص يدفع نفس المبلغ.

### حسب مساحة الغرفة
إذا كانت الغرف مختلفة الحجم:
- غرفة كبيرة = نسبة أعلى
- غرفة صغيرة = نسبة أقل

### حسب عدد المستخدمين
غرفة بشخصين = ضعف غرفة بشخص واحد.

## كيف تدير الفواتير؟

1. **حدد مسؤولاً** عن كل فاتورة
2. **استخدم تطبيق مشترك** لتتبع الدفعات
3. **حدد موعداً شهرياً** للتسوية
4. **احتفظ بسجل** لكل المعاملات

## نصائح لتجنب المشاكل

- ✅ اكتب اتفاقية واضحة من البداية
- ✅ استخدم تطبيق Diviso لتتبع كل شيء
- ✅ تواصل بشفافية عند أي مشكلة
- ✅ سوِّ الحسابات بانتظام

## كيف يساعدك Diviso؟

- إنشاء مجموعة للسكن المشترك
- قسمة الإيجار والفواتير بالتساوي أو بالنسب
- أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## الخلاصة

السكن المشترك الناجح يحتاج تنظيماً جيداً. مع Diviso، لن تقلق أبداً بشأن من دفع ماذا.

**ابدأ الآن** وسهّل حياتك مع شركاء السكن!
    `,
    contentEn: `
## Introduction

Shared housing is an excellent economic choice, but managing shared expenses can be challenging. This guide helps you organize everything.

## Types of Shared Housing Expenses

### 1. Fixed Expenses
- Monthly rent
- Electricity bill
- Water bill
- Internet
- Maintenance fees

### 2. Variable Expenses
- Cleaning supplies
- Shared kitchen tools
- Shared food

## Ways to Split Rent

### Equal Split
The simplest and most common - everyone pays the same amount.

### By Room Size
If rooms are different sizes:
- Large room = higher percentage
- Small room = lower percentage

### By Number of Users
Room with two people = double a single-person room.

## How to Manage Bills?

1. **Assign a responsible person** for each bill
2. **Use a shared app** to track payments
3. **Set a monthly date** for settlement
4. **Keep a record** of all transactions

## Tips to Avoid Problems

- ✅ Write a clear agreement from the start
- ✅ Use Diviso app to track everything
- ✅ Communicate transparently about any issue
- ✅ Settle accounts regularly

## How Diviso Helps

- Create a shared housing group
- Split rent and bills equally or by percentages
- Clear balances: who owes whom

## Conclusion

Successful shared housing needs good organization. With Diviso, you'll never worry about who paid what.

**Start now** and simplify your life with roommates!
    `
  },
  {
    slug: "camping-budget-guide",
    title: "دليل ميزانية رحلات الكشتة والتخييم",
    titleEn: "Camping and Desert Trip Budget Guide",
    description: "كيف تخطط ميزانية رحلة الكشتة وتقسم المصاريف مع المجموعة - دليل شامل للسعودية",
    descriptionEn: "How to plan your camping trip budget and split expenses with the group",
    keywords: ["ميزانية الكشتة", "مصاريف التخييم", "رحلات البر", "تخطيط الرحلات"],
    keywordsEn: ["camping budget planner", "camping trip expenses", "desert camping costs", "outdoor trip expense splitter", "group camping budget app"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-01-01",
    updatedDate: "2026-12-06",
    content: `
## مقدمة

الكشتة من أجمل الأنشطة في السعودية، خاصة في فصل الشتاء. لكن التخطيط المالي الجيد يضمن رحلة ممتعة بدون مفاجآت.

## قائمة مصاريف الكشتة

### المعدات (تُشترى مرة واحدة)
- خيمة: 500 - 2000 ريال
- أكياس نوم: 100 - 300 ريال/قطعة
- كراسي وطاولات: 200 - 500 ريال
- أدوات الطبخ: 300 - 800 ريال
- إضاءة: 100 - 300 ريال

### مصاريف كل رحلة
- الوقود: 200 - 500 ريال
- الطعام والمشروبات: 50 - 100 ريال/شخص/يوم
- الفحم والحطب: 50 - 150 ريال
- الثلج: 30 - 50 ريال
- مستلزمات متنوعة: 100 ريال

## تقدير الميزانية الكاملة

### رحلة ليوم واحد (4 أشخاص)
| البند | التكلفة |
|-------|---------|
| الوقود | 200 ريال |
| الطعام | 200 ريال |
| الفحم | 50 ريال |
| متنوعات | 50 ريال |
| **المجموع** | **500 ريال** |
| **للشخص** | **125 ريال** |

### رحلة يومين (4 أشخاص)
| البند | التكلفة |
|-------|---------|
| الوقود | 350 ريال |
| الطعام | 400 ريال |
| الفحم | 100 ريال |
| متنوعات | 100 ريال |
| **المجموع** | **950 ريال** |
| **للشخص** | **238 ريال** |

## كيف تقسمون قطّة الكشتة؟

قطّة الكشتة غالباً لا تُدفع من شخص واحد: كل واحد يتحمل بنداً مختلفاً (بقالة، حطب وبنزين، استئجار خيمة)، فتختلف المبالغ المدفوعة فعلياً عن نصيب كل شخص العادل. الطريقة الأعدل هي حساب نصيب كل شخص أولاً، ثم مقارنته بما دفعه فعلياً لتحديد أقل عدد تحويلات يسوّي الحساب.

### مثال عملي: 5 أصدقاء في رحلة كشتة

5 أصدقاء في رحلة كشتة واحدة. ثلاثة منهم تحمّلوا بنوداً مختلفة:
- **الصديق الأول**: اشترى البقالة، بما يمثل **35%** من إجمالي تكلفة الرحلة
- **الصديق الثاني**: دفع الحطب والبنزين، بما يمثل **25%** من الإجمالي
- **الصديق الثالث**: استأجر الخيمة، بما يمثل **40%** من الإجمالي
- **الصديقان الرابع والخامس**: لم يدفعا شيئاً مباشرة

**نصيب كل شخص العادل** = 100% ÷ 5 = **20% من الإجمالي**، بغض النظر عن من دفع ماذا.

بمقارنة ما دفعه كل شخص بنصيبه العادل:
- الصديق الأول: دفع 35%، نصيبه 20% → له فائض **15%**
- الصديق الثاني: دفع 25%، نصيبه 20% → له فائض **5%**
- الصديق الثالث: دفع 40%، نصيبه 20% → له فائض **20%**
- الصديقان الرابع والخامس: دفعا 0%، نصيب كل واحد 20% → على كل واحد منهما **20%**

**من يدفع لمن؟** بأقل عدد تحويلات: الصديق الرابع يحوّل 20% كاملة للصديق الثالث (يُسوَّى حسابهما بالكامل). الصديق الخامس يحوّل 15% للصديق الأول (يُسوَّى حساب الأول)، ثم يحوّل 5% المتبقية للصديق الثاني (يُسوَّى حساب الاثنين الباقيين). **3 تحويلات فقط** تكفي لتسوية حساب الخمسة، بدل أن يحوّل كل شخص لكل شخص آخر.

## كيف تقسم المصاريف؟

### قبل الرحلة
1. حدد الميزانية المتوقعة
2. اجمع مبلغاً من كل شخص مقدماً
3. عيّن شخصاً مسؤولاً عن الصندوق

### أثناء الرحلة
1. سجل كل مصروف فور حدوثه
2. احتفظ بالفواتير
3. استخدم Diviso لتتبع كل شيء

### بعد الرحلة
1. راجع المصاريف الفعلية
2. احسب نصيب كل شخص
3. سوِّ الفروقات

## نصائح للتوفير

- 🔸 اشترِ المعدات في موسم التخفيضات
- 🔸 استأجر بدلاً من الشراء للرحلة الأولى
- 🔸 اشترِ الطعام بالجملة
- 🔸 شارك المعدات بين المجموعة
- 🔸 خطط للوجبات مسبقاً

## كيف يساعدك Diviso؟

- إنشاء مجموعة خاصة بالرحلة
- حساب تلقائي لنصيب كل شخص
- تسجيل من دفع ماذا
- تسوية سهلة بعد الرحلة

## أسئلة شائعة

### كيف تقسمون مصاريف رحلة الكشتة مع الأصدقاء؟
احسبوا نصيب كل شخص العادل (الإجمالي ÷ عدد المشاركين)، ثم قارنوه بما دفعه كل شخص فعلياً لتحديد أقل عدد تحويلات يسوّي الحساب، بدل أن يحوّل كل شخص لكل شخص آخر.

## الخلاصة

التخطيط المالي الجيد = رحلة ممتعة. استخدم Diviso واستمتع بكشتتك بدون هموم مالية!

**حمّل Diviso الآن** وخطط لرحلتك القادمة!
    `,
    contentEn: `
## Introduction

Camping is one of the best activities in Saudi Arabia, especially in winter. Good financial planning ensures an enjoyable trip without surprises.

## Camping Expense List

### Equipment (One-time Purchase)
- Tent: 500 - 2000 SAR
- Sleeping bags: 100 - 300 SAR/piece
- Chairs and tables: 200 - 500 SAR
- Cooking tools: 300 - 800 SAR
- Lighting: 100 - 300 SAR

### Per Trip Expenses
- Fuel: 200 - 500 SAR
- Food and drinks: 50 - 100 SAR/person/day
- Charcoal and firewood: 50 - 150 SAR
- Ice: 30 - 50 SAR
- Miscellaneous: 100 SAR

## Full Budget Estimate

### One Day Trip (4 people)
| Item | Cost |
|------|------|
| Fuel | 200 SAR |
| Food | 200 SAR |
| Charcoal | 50 SAR |
| Misc | 50 SAR |
| **Total** | **500 SAR** |
| **Per Person** | **125 SAR** |

### Two Day Trip (4 people)
| Item | Cost |
|------|------|
| Fuel | 350 SAR |
| Food | 400 SAR |
| Charcoal | 100 SAR |
| Misc | 100 SAR |
| **Total** | **950 SAR** |
| **Per Person** | **238 SAR** |

## How Do You Split a Camping Trip's Costs?

A camping trip's costs usually aren't paid by one person: each person typically covers a different item (groceries, firewood and gas, renting a tent), so what each person actually paid ends up differing from their fair share. The fairer approach is to calculate each person's fair share first, then compare it to what they actually paid to find the minimum number of transfers needed to settle up.

### A Worked Example: 5 Friends on a Camping Trip

5 friends on one camping trip. Three of them each covered a different item:
- **Friend 1**: bought the groceries, representing **35%** of the trip's total cost
- **Friend 2**: paid for firewood and gas, representing **25%** of the total
- **Friend 3**: rented the tent, representing **40%** of the total
- **Friends 4 and 5**: didn't pay for anything directly

**Each person's fair share** = 100% ÷ 5 = **20% of the total**, regardless of who paid for what.

Comparing what each person actually paid to their fair share:
- Friend 1: paid 35%, fair share 20% → owed back **15%**
- Friend 2: paid 25%, fair share 20% → owed back **5%**
- Friend 3: paid 40%, fair share 20% → owed back **20%**
- Friends 4 and 5: paid 0%, fair share 20% each → each owes **20%**

**Who pays whom?** With the minimum number of transfers: Friend 4 transfers the full 20% to Friend 3 (fully settling both of their balances). Friend 5 transfers 15% to Friend 1 (settling Friend 1's balance), then transfers the remaining 5% to Friend 2 (settling the last two balances). **Just 3 transfers** are enough to settle all five balances, instead of everyone transferring to everyone else.

## How to Split Expenses?

### Before the Trip
1. Set the expected budget
2. Collect an amount from each person in advance
3. Assign someone responsible for the fund

### During the Trip
1. Record every expense as it happens
2. Keep receipts
3. Use Diviso to track everything

### After the Trip
1. Review actual expenses
2. Calculate each person's share
3. Settle the differences

## Money-Saving Tips

- 🔸 Buy equipment during sale season
- 🔸 Rent instead of buy for the first trip
- 🔸 Buy food in bulk
- 🔸 Share equipment among the group
- 🔸 Plan meals in advance

## How Diviso Helps

- Create a trip-specific group
- Automatic calculation of each person's share
- Record who paid what
- Easy settlement after the trip

## Frequently Asked Questions

### How do you split camping trip costs with friends?
Calculate each person's fair share (the total divided by the number of participants), then compare it to what each person actually paid to find the minimum number of transfers that settles the balance, instead of everyone transferring to everyone else.

## Conclusion

Good financial planning = enjoyable trip. Use Diviso and enjoy your camping without financial worries!

**Download Diviso now** and plan your next trip!
    `
  },
  {
    slug: "restaurant-bill-etiquette",
    title: "إتيكيت تقسيم فاتورة المطعم مع الأصدقاء",
    titleEn: "Restaurant Bill Splitting Etiquette with Friends",
    description: "كيف تتجنب الإحراج عند تقسيم فاتورة المطعم مع الأصدقاء - قواعد الإتيكيت والنصائح العملية",
    descriptionEn: "How to avoid awkwardness when splitting restaurant bills with friends - etiquette rules and practical tips",
    keywords: ["تقسيم فاتورة المطعم", "إتيكيت الدفع", "الحساب في المطعم", "تقسيم الحساب"],
    keywordsEn: ["how to split restaurant bill with friends", "payment etiquette restaurant", "restaurant check splitting app", "bill splitting tips", "who pays the bill etiquette"],
    category: "tips",
    readTime: 5,
    publishDate: "2026-01-06",
    content: `
## مقدمة

لحظة وصول الفاتورة في المطعم قد تكون من أكثر اللحظات إحراجاً مع الأصدقاء. من يدفع؟ كيف نقسم؟ هل ندفع بالتساوي أم كل واحد يدفع طلبه؟

## المشكلة الشائعة

كم مرة حصلت معك هذه المواقف؟
- صمت محرج عند وصول الفاتورة
- شخص طلب أغلى طبق والباقي يدفعون معه بالتساوي
- أحدهم "نسي" محفظته
- خلافات حول من يدفع البقشيش

## 5 قواعد ذهبية للإتيكيت

### 1. اتفق مسبقاً
قبل الطلب، حدد طريقة الدفع:
- "كل واحد يدفع طلبه"
- "نقسم بالتساوي"
- "أنا عازمكم اليوم"

### 2. لا تطلب الأغلى إذا التقسيم بالتساوي
إذا اتفقتم على التقسيم المتساوي، راعِ الآخرين في اختياراتك.

### 3. الداعي يدفع
إذا دعوت أصدقاءك، توقع أن تدفع الفاتورة كاملة.

### 4. لا تحسب بالهللة
لا تكن الشخص الذي يحسب "أنا طلبي ب47 ريال وأنت ب52"، هذا يفسد الجو.

### 5. البقشيش من الجميع
البقشيش يُضاف قبل التقسيم، ليس بعده.

## متى تدفع الفاتورة كاملة؟

- 🎂 عيد ميلاد أحد الأصدقاء
- 🎉 مناسبة خاصة (ترقية، نجاح)
- 👋 وداع أو استقبال
- 🙏 شخص ساعدك بشيء كبير

## كيف يحل Diviso هذه المشكلة؟

- ✅ سجّل الفاتورة ومين دفعها
- ✅ قسّم بالتساوي أو بالنسب
- ✅ تتبع من دفع ومن لم يدفع

## نصيحة أخيرة

لا تخلي المال يفسد صداقاتك. استخدم Diviso وخلي الحساب شفاف وواضح للجميع.

**جرب Diviso الآن** وقل وداعاً للإحراج!
    `,
    contentEn: `
## Introduction

The moment the bill arrives at a restaurant can be one of the most awkward moments with friends. Who pays? How do we split? Do we pay equally or each pays for their order?

## The Common Problem

How many times have these situations happened to you?
- Awkward silence when the bill arrives
- Someone ordered the most expensive dish and everyone pays equally
- Someone "forgot" their wallet
- Arguments about who pays the tip

## 5 Golden Etiquette Rules

### 1. Agree in Advance
Before ordering, decide the payment method:
- "Everyone pays for their order"
- "We split equally"
- "I'm treating today"

### 2. Don't Order the Most Expensive if Splitting Equally
If you agreed to split equally, consider others in your choices.

### 3. The Inviter Pays
If you invited your friends, expect to pay the full bill.

### 4. Don't Count Every Cent
Don't be the person who calculates "my order was 47 SAR and yours was 52", this ruins the mood.

### 5. Tip from Everyone
The tip is added before splitting, not after.

## When to Pay the Full Bill?

- 🎂 Friend's birthday
- 🎉 Special occasion (promotion, success)
- 👋 Farewell or welcome
- 🙏 Someone helped you with something big

## How Diviso Solves This Problem

- ✅ Record the bill and who paid it
- ✅ Split equally or by percentages
- ✅ Track who paid and who didn't

## Final Tip

Don't let money ruin your friendships. Use Diviso and keep the bill transparent and clear for everyone.

**Try Diviso now** and say goodbye to awkwardness!
    `
  },
  {
    slug: "wedding-costs-splitting",
    title: "تكاليف العرس والزواج - كيف تقسم المصاريف؟",
    titleEn: "Wedding Costs - How to Split Expenses?",
    description: "دليل شامل لتقسيم تكاليف الزواج بين العائلتين وتتبع مصاريف العرس في السعودية",
    descriptionEn: "Comprehensive guide to splitting wedding costs between families and tracking wedding expenses in Saudi Arabia",
    keywords: ["تكاليف الزواج", "مصاريف العرس", "ميزانية الزواج السعودية", "تخطيط العرس"],
    keywordsEn: ["wedding cost calculator", "wedding expense tracker", "split wedding costs between families", "wedding budget planner app", "wedding planning expenses"],
    category: "guides",
    readTime: 10,
    publishDate: "2026-01-04",
    content: `
## مقدمة

الزواج من أهم المناسبات في حياتنا، لكنه أيضاً من أكثرها تكلفة. التخطيط المالي الجيد يضمن بداية حياة زوجية مريحة.

## تكاليف الزواج في السعودية 2026

### قبل العرس
| البند | التكلفة التقديرية |
|-------|-------------------|
| المهر | 30,000 - 100,000 ريال |
| الشبكة (الذهب) | 15,000 - 50,000 ريال |
| أثاث المنزل | 50,000 - 150,000 ريال |
| الأجهزة الكهربائية | 20,000 - 40,000 ريال |

### حفل الزفاف
| البند | التكلفة التقديرية |
|-------|-------------------|
| قاعة الأفراح | 30,000 - 100,000 ريال |
| الضيافة | 50,000 - 150,000 ريال |
| التصوير والفيديو | 5,000 - 20,000 ريال |
| الزهور والديكور | 10,000 - 30,000 ريال |
| فرقة موسيقية/دي جي | 5,000 - 15,000 ريال |

### ملابس ومستلزمات
| البند | التكلفة التقديرية |
|-------|-------------------|
| فستان العروس | 5,000 - 30,000 ريال |
| بدلة العريس | 2,000 - 10,000 ريال |
| المكياج والشعر | 2,000 - 8,000 ريال |

## كيف تقسم التكاليف؟

### الطريقة التقليدية
- **أهل العريس**: المهر، الشبكة، قاعة الرجال، شهر العسل
- **أهل العروس**: قاعة النساء، فستان العروس، جهاز العروس

### الطريقة الحديثة
- تقسيم بالتساوي بين العائلتين
- أو حسب القدرة المالية لكل عائلة
- أو الزوجان يتحملان جزءاً من التكاليف

## نصائح للتوفير

1. **حدد ميزانية واضحة** من البداية
2. **قارن الأسعار** بين عدة موردين
3. **احجز مبكراً** للحصول على خصومات
4. **تجنب الموسم الذروة** (الإجازات والأعياد)
5. **ركز على الأساسيات** وتجنب الكماليات

## كيف يساعدك Diviso؟

- 👨‍👩‍👧‍👦 مجموعة خاصة لكل عائلة
- 💰 تتبع المصاريف الفعلية
- ⚖️ قسمة كل مصروف بالتساوي أو بالنسب
- 💳 أرصدة واضحة: كم لك وكم عليك، ومين يحوّل لمين

## خطوات عملية

### الشهر الأول
1. حدد الميزانية الإجمالية
2. قسّمها على البنود الرئيسية
3. أنشئ مجموعة Diviso للعرس

### الأشهر 2-6
1. سجل كل دفعة ومصروف
2. تابع الميزانية المتبقية
3. عدّل الخطة إذا لزم الأمر

### الشهر الأخير
1. راجع كل المصاريف
2. سوِّ الحسابات بين العائلتين
3. احتفظ بسجل للذكريات

## الخلاصة

التخطيط المالي الجيد للعرس = بداية مريحة للحياة الزوجية. لا تبدأ حياتك بديون!

**استخدم Diviso الآن** وخطط لعرسك بذكاء!
    `,
    contentEn: `
## Introduction

Marriage is one of the most important occasions in our lives, but it's also one of the most expensive. Good financial planning ensures a comfortable start to married life.

## Wedding Costs in Saudi Arabia 2026

### Before the Wedding
| Item | Estimated Cost |
|------|----------------|
| Mahr (Dowry) | 30,000 - 100,000 SAR |
| Shabka (Gold) | 15,000 - 50,000 SAR |
| Home Furniture | 50,000 - 150,000 SAR |
| Appliances | 20,000 - 40,000 SAR |

### Wedding Ceremony
| Item | Estimated Cost |
|------|----------------|
| Wedding Venue | 30,000 - 100,000 SAR |
| Catering | 50,000 - 150,000 SAR |
| Photography & Video | 5,000 - 20,000 SAR |
| Flowers & Decor | 10,000 - 30,000 SAR |
| Band/DJ | 5,000 - 15,000 SAR |

### Clothing & Accessories
| Item | Estimated Cost |
|------|----------------|
| Wedding Dress | 5,000 - 30,000 SAR |
| Groom's Suit | 2,000 - 10,000 SAR |
| Makeup & Hair | 2,000 - 8,000 SAR |

## How to Split Costs?

### Traditional Method
- **Groom's Family**: Mahr, Shabka, men's venue, honeymoon
- **Bride's Family**: Women's venue, wedding dress, trousseau

### Modern Method
- Split equally between families
- Or according to each family's financial ability
- Or the couple bears part of the costs

## Money-Saving Tips

1. **Set a clear budget** from the start
2. **Compare prices** from multiple vendors
3. **Book early** for discounts
4. **Avoid peak season** (holidays and Eids)
5. **Focus on essentials** and avoid luxuries

## How Diviso Helps

- 👨‍👩‍👧‍👦 Separate group for each family
- 💰 Track actual expenses
- ⚖️ Split each expense equally or by percentages
- 💳 Clear balances: who owes whom

## Practical Steps

### Month 1
1. Set the total budget
2. Divide it into main categories
3. Create a Diviso group for the wedding

### Months 2-6
1. Record every payment and expense
2. Track remaining budget
3. Adjust the plan if needed

### Final Month
1. Review all expenses
2. Settle accounts between families
3. Keep a record for memories

## Conclusion

Good financial planning for the wedding = comfortable start to married life. Don't start your life in debt!

**Use Diviso now** and plan your wedding smartly!
    `
  },
  {
    slug: "umrah-trip-budget",
    title: "كيف تدير ميزانية رحلة العمرة مع العائلة؟",
    titleEn: "How to Manage Your Family Umrah Trip Budget?",
    description: "دليل شامل لتخطيط ميزانية رحلة العمرة وتقسيم المصاريف بين أفراد العائلة",
    descriptionEn: "Comprehensive guide to planning Umrah trip budget and splitting expenses among family members",
    keywords: ["ميزانية العمرة", "تكاليف العمرة", "رحلة العمرة العائلية", "مصاريف العمرة"],
    keywordsEn: ["Umrah budget planner", "Umrah trip costs 2026", "family Umrah trip expenses", "Umrah expense calculator", "how much does Umrah cost"],
    category: "guides",
    readTime: 8,
    publishDate: "2026-01-02",
    content: `
## مقدمة

رحلة العمرة من أجمل الرحلات الروحانية، والتخطيط المالي الجيد يضمن لك التركيز على العبادة بدون قلق.

## تكاليف رحلة العمرة المتوقعة

### السفر
| البند | التكلفة التقديرية |
|-------|-------------------|
| تذاكر الطيران (من الرياض) | 800 - 1,500 ريال/شخص |
| السفر بالسيارة | 300 - 500 ريال (بنزين ذهاب وإياب) |
| باص أو حافلة | 200 - 400 ريال/شخص |

### الإقامة (لليلة الواحدة)
| الفئة | مكة | المدينة |
|-------|------|---------|
| اقتصادي | 200 - 400 ريال | 150 - 300 ريال |
| متوسط | 400 - 800 ريال | 300 - 600 ريال |
| فاخر | 800 - 2,000 ريال | 600 - 1,500 ريال |

### المصاريف اليومية
| البند | التكلفة |
|-------|---------|
| الطعام | 100 - 200 ريال/شخص/يوم |
| المواصلات الداخلية | 50 - 100 ريال/يوم |
| الهدايا والتسوق | 500 - 2,000 ريال |
| متفرقات | 50 - 100 ريال/يوم |

## مثال: ميزانية رحلة 5 أيام (عائلة 4 أشخاص)

| البند | التكلفة |
|-------|---------|
| السفر (سيارة) | 400 ريال |
| الفندق (4 ليالي × 500) | 2,000 ريال |
| الطعام (5 أيام × 400) | 2,000 ريال |
| المواصلات الداخلية | 300 ريال |
| الهدايا والتسوق | 1,000 ريال |
| متفرقات | 300 ريال |
| **المجموع** | **6,000 ريال** |
| **للشخص** | **1,500 ريال** |

## كيف تقسم المصاريف بين العائلة؟

### إذا كانت عائلة واحدة
- الأب والأم يتحملان التكاليف
- أو يساهم الأبناء العاملون

### إذا كانت عائلات متعددة
- **الطريقة 1**: كل عائلة تدفع مصاريفها
- **الطريقة 2**: تقسيم بالتساوي على عدد الأشخاص
- **الطريقة 3**: حسب القدرة المالية

## نصائح للتوفير

1. 📅 **احجز مبكراً** - الأسعار ترتفع في المواسم
2. 🏨 **اختر فندق بعيد قليلاً** - أرخص وتمشي للحرم
3. 🍽️ **كل في المطاعم الشعبية** - ألذ وأرخص
4. 🚗 **اذهب بالسيارة** - أوفر للعائلات الكبيرة
5. 🛍️ **حدد ميزانية الهدايا** - لا تفرط في التسوق

## كيف يساعدك Diviso؟

- 👨‍👩‍👧‍👦 إنشاء مجموعة للعائلة
- 💵 تسجيل كل مصروف ومين دفعه
- 📊 ميزانية الرحلة لمتابعة الصرف
- ⚖️ حساب نصيب كل شخص بدقة
- 💳 تسوية سهلة بعد الرحلة

## خطة عملية

### قبل الرحلة
1. حدد الميزانية الكاملة
2. اجمع المبلغ من المشاركين
3. احجز الفندق والسفر

### أثناء الرحلة
1. سجل كل مصروف في Diviso
2. تابع الميزانية المتبقية
3. التقط صور الفواتير

### بعد الرحلة
1. راجع كل المصاريف
2. احسب نصيب كل شخص
3. سوِّ الحسابات

## الخلاصة

رحلة العمرة يجب أن تكون تجربة روحانية، لا قلق مالي. خطط جيداً واستمتع بعبادتك.

**حمّل Diviso الآن** وخطط لعمرتك بسلام!
    `,
    contentEn: `
## Introduction

The Umrah trip is one of the most beautiful spiritual journeys, and good financial planning ensures you focus on worship without worry.

## Expected Umrah Trip Costs

### Travel
| Item | Estimated Cost |
|------|----------------|
| Flights (from Riyadh) | 800 - 1,500 SAR/person |
| By Car | 300 - 500 SAR (fuel round trip) |
| Bus | 200 - 400 SAR/person |

### Accommodation (per night)
| Category | Makkah | Madinah |
|----------|--------|---------|
| Budget | 200 - 400 SAR | 150 - 300 SAR |
| Mid-range | 400 - 800 SAR | 300 - 600 SAR |
| Luxury | 800 - 2,000 SAR | 600 - 1,500 SAR |

### Daily Expenses
| Item | Cost |
|------|------|
| Food | 100 - 200 SAR/person/day |
| Local Transport | 50 - 100 SAR/day |
| Gifts & Shopping | 500 - 2,000 SAR |
| Miscellaneous | 50 - 100 SAR/day |

## Example: 5-Day Trip Budget (Family of 4)

| Item | Cost |
|------|------|
| Travel (car) | 400 SAR |
| Hotel (4 nights × 500) | 2,000 SAR |
| Food (5 days × 400) | 2,000 SAR |
| Local Transport | 300 SAR |
| Gifts & Shopping | 1,000 SAR |
| Miscellaneous | 300 SAR |
| **Total** | **6,000 SAR** |
| **Per Person** | **1,500 SAR** |

## How to Split Expenses Among Family?

### If One Family
- Parents cover the costs
- Or working children contribute

### If Multiple Families
- **Method 1**: Each family pays their expenses
- **Method 2**: Split equally by number of people
- **Method 3**: According to financial ability

## Money-Saving Tips

1. 📅 **Book early** - prices rise in seasons
2. 🏨 **Choose a hotel slightly farther** - cheaper and you walk to Haram
3. 🍽️ **Eat at local restaurants** - tastier and cheaper
4. 🚗 **Go by car** - cheaper for large families
5. 🛍️ **Set a gift budget** - don't overspend shopping

## How Diviso Helps

- 👨‍👩‍👧‍👦 Create a family group
- 💵 Record every expense and who paid it
- 📊 A trip budget to keep spending in view
- ⚖️ Calculate each person's share accurately
- 💳 Easy settlement after the trip

## Practical Plan

### Before the Trip
1. Set the total budget
2. Collect the amount from participants
3. Book hotel and travel

### During the Trip
1. Record every expense in Diviso
2. Track remaining budget
3. Take photos of receipts

### After the Trip
1. Review all expenses
2. Calculate each person's share
3. Settle accounts

## Conclusion

The Umrah trip should be a spiritual experience, not financial stress. Plan well and enjoy your worship.

**Download Diviso now** and plan your Umrah peacefully!
    `
  },
  {
    slug: "weekly-hangouts-expenses",
    title: "دليل مصاريف الطلعات والتجمعات الأسبوعية",
    titleEn: "Weekly Hangouts and Gatherings Expense Guide",
    description: "كيف تدير مصاريف طلعات الشلة الأسبوعية وتتجنب مشاكل 'من يدفع اليوم؟'",
    descriptionEn: "How to manage weekly friend hangout expenses and avoid 'who pays today?' problems",
    keywords: ["مصاريف الطلعات", "تقسيم حساب الشلة", "مصاريف التجمعات", "طلعات الأصدقاء"],
    keywordsEn: ["hangout expenses tracker", "friend group bill splitter", "group gathering costs app", "split dinner with friends", "who pays for dinner app"],
    category: "tips",
    readTime: 6,
    publishDate: "2025-12-28",
    content: `
## مقدمة

الطلعات الأسبوعية مع الشلة من أجمل الأوقات، لكن سؤال "من يدفع اليوم؟" قد يفسد المتعة. خلنا نحل هذه المشكلة!

## المشاكل الشائعة

- 😬 "أنا دفعت المرة الماضية!"
- 🤔 "مين اللي ما دفع أبداً؟"
- 😤 "فلان دايماً يطلب الأغلى"
- 💸 "الحساب راح ضخم ومحد يبي يدفع"

## أنظمة تقسيم الطلعات

### 1. نظام التناوب
كل أسبوع شخص مختلف يدفع الحساب كامل.

**المميزات:**
- ✅ بسيط وواضح
- ✅ لا حسابات معقدة

**العيوب:**
- ❌ غير عادل إذا اختلفت الطلبات
- ❌ مشكلة إذا غاب أحدهم

### 2. كل واحد يدفع طلبه
الأكثر عدالة، كل شخص يدفع ما طلبه.

**المميزات:**
- ✅ عادل 100%
- ✅ لا خلافات

**العيوب:**
- ❌ يحتاج حساب كل مرة
- ❌ قد يكون بخيل شوي

### 3. التقسيم بالتساوي
المجموع ÷ عدد الأشخاص = نصيب كل واحد.

**المميزات:**
- ✅ سريع وسهل
- ✅ يعزز روح الجماعة

**العيوب:**
- ❌ غير عادل إذا اختلفت الطلبات كثيراً

### 4. الصندوق المشترك (الأفضل!)
كل شخص يحول مبلغ ثابت شهرياً، والطلعات تُصرف منه.

**المميزات:**
- ✅ لا حسابات كل مرة
- ✅ ميزانية محددة
- ✅ يشجع على طلعات أكثر

## كيف يساعدك Diviso؟

### إنشاء مجموعة الشلة
1. أنشئ مجموعة باسم الشلة
2. ادعُ جميع الأصدقاء برابط واحد
3. المبالغ بالريال السعودي

### تسجيل المصاريف
1. بعد كل طلعة، سجل المصروف
2. حدد من دفع
3. اختر طريقة التقسيم

### تتبع الأرصدة
- شوف من عليه فلوس
- شوف من له فلوس
- سجّل الدفع وأكّد الاستلام

## نصائح ذهبية

1. 🗓️ **حدد يوم ثابت** للطلعة (مثلاً: كل خميس)
2. 📍 **اختر أماكن متنوعة** بأسعار مختلفة
3. 📱 **سجل فوراً** لا تأجل
4. 💬 **تواصل بشفافية** إذا كان المبلغ كبير
5. ⚖️ **سوِّ شهرياً** لا تخلي الحسابات تتراكم

## مثال عملي

### الشلة: 5 أصدقاء
### الطلعة: مطعم + قهوة

| البند | المبلغ | من دفع |
|-------|--------|--------|
| عشاء المطعم | 350 ريال | أحمد |
| القهوة | 120 ريال | خالد |
| **المجموع** | **470 ريال** | - |
| **نصيب كل واحد** | **94 ريال** | - |

### التسوية:
- أحمد يستحق: 350 - 94 = 256 ريال
- خالد يستحق: 120 - 94 = 26 ريال
- الباقين يدفعون: 94 ريال لكل واحد

## الخلاصة

الصداقة أهم من المال. استخدم Diviso وخل طلعاتكم ممتعة بدون هموم مالية!

**جرب Diviso الآن** وسهّل حياتك مع الشلة!
    `,
    contentEn: `
## Introduction

Weekly hangouts with friends are some of the best times, but the question "who pays today?" can ruin the fun. Let's solve this problem!

## Common Problems

- 😬 "I paid last time!"
- 🤔 "Who never pays?"
- 😤 "That guy always orders the most expensive"
- 💸 "The bill got huge and no one wants to pay"

## Hangout Splitting Systems

### 1. Rotation System
Each week a different person pays the full bill.

**Pros:**
- ✅ Simple and clear
- ✅ No complex calculations

**Cons:**
- ❌ Unfair if orders differ
- ❌ Problem if someone is absent

### 2. Everyone Pays Their Own
The most fair, each person pays what they ordered.

**Pros:**
- ✅ 100% fair
- ✅ No disputes

**Cons:**
- ❌ Needs calculation every time
- ❌ Can seem stingy

### 3. Equal Split
Total ÷ number of people = each person's share.

**Pros:**
- ✅ Quick and easy
- ✅ Promotes group spirit

**Cons:**
- ❌ Unfair if orders differ significantly

### 4. Shared Fund (Best!)
Everyone transfers a fixed amount monthly, hangouts are paid from it.

**Pros:**
- ✅ No calculations each time
- ✅ Fixed budget
- ✅ Encourages more hangouts

## How Diviso Helps

### Creating the Friend Group
1. Create a group with your crew's name
2. Invite all friends with one link
3. Amounts are in Saudi Riyal

### Recording Expenses
1. After each hangout, record the expense
2. Specify who paid
3. Choose splitting method

### Tracking Balances
- See who owes money
- See who is owed money
- Record a payment and confirm receipt

## Golden Tips

1. 🗓️ **Set a fixed day** for hangouts (e.g., every Thursday)
2. 📍 **Choose varied places** with different prices
3. 📱 **Record immediately** don't delay
4. 💬 **Communicate transparently** if the amount is large
5. ⚖️ **Settle monthly** don't let accounts pile up

## Practical Example

### The Crew: 5 friends
### The Hangout: Restaurant + Coffee

| Item | Amount | Who Paid |
|------|--------|----------|
| Restaurant dinner | 350 SAR | Ahmed |
| Coffee | 120 SAR | Khaled |
| **Total** | **470 SAR** | - |
| **Each person's share** | **94 SAR** | - |

### Settlement:
- Ahmed is owed: 350 - 94 = 256 SAR
- Khaled is owed: 120 - 94 = 26 SAR
- Others pay: 94 SAR each

## Conclusion

Friendship is more important than money. Use Diviso and make your hangouts enjoyable without financial worries!

**Try Diviso now** and simplify your life with friends!
    `
  },
  {
    slug: "manage-existing-debts",
    title: "عندك ديون مع أصدقائك؟ كيف تسجلها في Diviso",
    titleEn: "Have Debts with Friends? How to Record Them in Diviso",
    description: "تعرف كيف تسجل الديون القديمة بين الأصدقاء في Diviso كمصروف بمبلغه ومين دفعه، وتبدأ صفحة جديدة منظمة",
    descriptionEn: "Learn how to record old debts between friends in Diviso as an expense with its amount and who paid, and start a fresh organized page",
    keywords: ["ديون الأصدقاء", "تسجيل ديون قديمة", "إدارة الديون", "تسوية الحسابات"],
    keywordsEn: ["record old debts between friends", "debt management app", "settle old accounts", "track who owes you money"],
    category: "guides",
    readTime: 6,
    publishDate: "2026-03-03",
    content: `
## المشكلة: ديون قديمة بدون سجل

كلنا مررنا بهالموقف — أصدقاء يتبادلون الدفع في الطلعات والرحلات بدون تسجيل، وبعد فترة ما أحد يتذكر المبالغ بالضبط. النتيجة؟ إحراج، خلافات، أو حتى خسارة صداقات.

## الحل: سجّل الدين القديم كمصروف في Diviso

Diviso يتيح لك تسجيل أي دين قديم بين الأصدقاء حتى لو حصل قبل ما تستخدم التطبيق.

### كيف تسجل الدين القديم؟

1. **ادخل المجموعة** أو أنشئ مجموعة جديدة
2. **أضف مصروف** بمبلغ الدين
3. **حدد مين دفع** (صاحب الدين)
4. **اختر المشارك في المصروف** (الشخص اللي عليه الدين)

بعدها يظهر الدين في الأرصدة: كم لك وكم عليك، ومين يحوّل لمين.

## ميزات إضافية تساعدك



### تأكيد التسويات المزدوج

لما عضو يسجل إنه دفع لشخص آخر، المستلم يؤكد الاستلام من التطبيق. كذا ما في مجال للخلاف.



## أمثلة عملية

### مثال 1: شلة السفر
محمد دفع عن أحمد 300 ريال في رحلة سابقة. يفتح Diviso، يضيف مصروف بـ 300 ريال دفعه محمد والمشارك فيه أحمد. خلاص، تظهر في الأرصدة إن أحمد عليه 300 ريال لمحمد.

### مثال 2: شركاء السكن
سارة وفاطمة ساكنين مع بعض من 6 شهور. سارة دافعة فواتير كثير. تسجل الفرق كمصروف دفعته هي والمشاركة فيه فاطمة، وتبدأ من اليوم بسجل نظيف.

## الخلاصة

لا تخلي الديون القديمة تأثر على علاقاتك. سجلها في Diviso، سجّل الدفع وأكّد الاستلام، وابدأ صفحة جديدة.

**جرب Diviso الآن** وسجل ديونك القديمة!
    `,
    contentEn: `
## The Problem: Old Debts Without Records

We've all been there — friends paying for each other during outings and trips without keeping track, and after a while nobody remembers the exact amounts. The result? Awkwardness, disputes, or even lost friendships.

## The Solution: Record the Old Debt as an Expense in Diviso

Diviso lets you record any old debt between friends, even if it happened before you started using the app.

### How to Record an Old Debt

1. **Enter the group** or create a new one
2. **Add an expense** for the debt amount
3. **Select who paid** (the person who is owed)
4. **Choose the participant** (the person who owes)

The debt then shows in the balances: who owes whom and how much.

## Additional Features That Help



### Dual Settlement Confirmation

When a member records that they paid someone, the recipient confirms receipt in the app. This eliminates any room for disputes.



## Practical Examples

### Example 1: Travel Group
Mohammed paid 300 SAR for Ahmed on a previous trip. He opens Diviso and adds a 300 SAR expense paid by Mohammed, with Ahmed as the only participant. Done: the balances show Ahmed owes Mohammed 300 SAR.

### Example 2: Roommates
Sara and Fatima have been roommates for 6 months. Sara paid many bills. She records the difference as an expense she paid, with Fatima as the participant, and starts fresh from today.

## Conclusion

Don't let old debts affect your relationships. Record them in Diviso, record the payment and confirm receipt, and start a new page.

**Try Diviso now** and record your old debts!
    `
  },
  {
    slug: "split-restaurant-bill",
    title: "تقسيم حساب المطعم: 7 طرق ذكية تنهي الإحراج نهائياً",
    titleEn: "Splitting the Restaurant Bill: 7 Smart Ways to End Awkwardness",
    description: "دليلك الشامل لتقسيم حساب المطعم مع الأصدقاء بدون إحراج. اكتشف أفضل الطرق والتطبيقات لتقسيم الفاتورة بعدل.",
    descriptionEn: "Your complete guide to splitting restaurant bills with friends without awkwardness. Discover the best methods and apps.",
    keywords: ["تقسيم حساب المطعم", "تقسيم الفاتورة", "حساب المطعم بين الأصدقاء", "تقسيم فاتورة المطعم", "من يدفع الحساب", "حساب المطعم"],
    keywordsEn: ["how to split restaurant bill with friends app", "splitting the check fairly", "restaurant bill calculator app", "who pays the bill etiquette", "bill splitting app for restaurants"],
    category: "guides",
    readTime: 7,
    publishDate: "2026-03-10",
    content: `
## المشكلة اللي يعرفها الكل

وصل الحساب... وبدأ الصمت المحرج. مين يدفع؟ نقسم بالتساوي ولا كل واحد يدفع اللي طلبه؟ هذا الموقف يتكرر يومياً في مطاعم السعودية.

## لماذا تقسيم حساب المطعم صعب؟

- **اختلاف الطلبات**: واحد طلب ستيك بـ 200 وواحد طلب سلطة بـ 35
- **الإحراج الاجتماعي**: ما أحد يبغى يطلع بخيل
- **عدم وجود فكة**: خاصة مع الدفع الإلكتروني
- **المجاملة الزائدة**: "لا لا أنا أدفع" ثم ما أحد يدفع

## 7 طرق ذكية لتقسيم الحساب

### 1. التقسيم المتساوي البسيط
قسّم المبلغ ÷ عدد الأشخاص. مناسب لما الطلبات متقاربة.

### 2. كل شخص يدفع اللي طلبه
الأعدل لكن يحتاج حساب دقيق. هنا يجي دور التطبيقات الذكية.

### 3. نظام الدور (التناوب)
كل مرة واحد يدفع. عدل على المدى الطويل مع نفس المجموعة.

### 4. التقسيم حسب النسبة
اللي طلب أكثر يدفع نسبة أعلى. Diviso يحسبها تلقائياً.

### 5. صندوق المجموعة
كل شخص يحول مبلغ ثابت شهرياً لصندوق الطلعات.

### 6. شخص يدفع والباقي يحولون
واحد يدفع الكل ويسجلها في Diviso، والتطبيق يحسب نصيب كل شخص.

### 7. التقسيم الذكي بالتطبيق
سجل المصروف في Diviso واختر طريقة التقسيم: متساوي أو بالنسبة.

## كيف Diviso يحل المشكلة نهائياً؟

- ✅ سجل المصروف ومين دفعه
- ✅ اختر طريقة التقسيم المناسبة
- ✅ كل شخص يشوف كم له وكم عليه
- ✅ بالعربي وبالريال السعودي

## نصيحة ذهبية

اتفقوا على طريقة التقسيم **قبل** ما تطلبون. كذا ما أحد يحس بالإحراج.

## الخلاصة

تقسيم حساب المطعم ما يحتاج يكون محرج. مع Diviso، سجل وقسم وسوِّ الحساب بوضوح.

**جرب Diviso** — خلك ذكي وقسّم بذكاء!
    `,
    contentEn: `
## The Problem Everyone Knows

The bill arrives... and the awkward silence begins. Who pays? Split equally or each pays what they ordered? This happens daily in restaurants worldwide.

## Why is Splitting Restaurant Bills Hard?

- **Different orders**: One person orders a 200 SAR steak, another orders a 35 SAR salad
- **Social pressure**: Nobody wants to look cheap
- **No change**: Especially with digital payments
- **Over-politeness**: "No no, I'll pay" then nobody pays

## 7 Smart Ways to Split the Bill

### 1. Simple Equal Split
Divide total ÷ number of people. Good when orders are similar.

### 2. Pay What You Ordered
Fairest but requires precise calculation. Smart apps shine here.

### 3. Rotation System
Each person pays for a full meal in turns. Fair long-term with the same group.

### 4. Proportional Split
Whoever ordered more pays a higher percentage. Diviso calculates automatically.

### 5. Group Fund
Everyone contributes a fixed monthly amount for group outings.

### 6. One Pays, Others Transfer
One person pays everything, logs it in Diviso, and the app calculates each share.

### 7. Smart App Splitting
Log the expense in Diviso and choose: equal or proportional split.

## How Diviso Solves This Permanently

- ✅ Log each expense and who paid
- ✅ Choose the right splitting method
- ✅ Everyone sees what they owe or are owed
- ✅ Full Arabic & Saudi Riyal support

## Golden Tip

Agree on the splitting method **before** ordering. No awkwardness that way.

## Conclusion

Splitting restaurant bills doesn't have to be awkward. With Diviso, log, split, and settle clearly.

**Try Diviso** — be smart, split smart!
    `
  },
  {
    slug: "trip-expenses-app",
    title: "تطبيق مصاريف الرحلة 2026: نظّم رحلتك بدون فوضى",
    titleEn: "Trip Expenses App 2026: Organize Your Trip Without Chaos",
    description: "تبحث عن تطبيق مصاريف الرحلة؟ اكتشف كيف تنظم مصاريف رحلتك مع الأصدقاء وتتابع كل ريال بسهولة.",
    descriptionEn: "Looking for a trip expenses app? Discover how to organize your travel expenses with friends and track every riyal easily.",
    keywords: ["تطبيق مصاريف الرحلة", "تطبيق مصاريف السفر", "حساب مصاريف الرحلة", "تقسيم مصاريف الرحلة", "ميزانية الرحلة", "مصاريف السفر مع الأصدقاء"],
    keywordsEn: ["travel expense tracker for groups", "trip cost calculator app", "split travel costs with friends"],
    category: "guides",
    readTime: 8,
    publishDate: "2026-03-08",
    content: `
## كل رحلة تبدأ بميزانية

سواء كانت رحلة عمرة، سفر لدبي، أو كشتة مع الشباب — تنظيم المصاريف من البداية يخليك تستمتع بدون قلق.

## ليش تحتاج تطبيق مصاريف الرحلة؟

### المشاكل بدون تطبيق:
- **النسيان**: "مين دفع البنزين أمس؟"
- **الحسابات الخاطئة**: "أنا دفعت أكثر!" 
- **الإحراج بعد الرحلة**: المطالبة بالفلوس تحرج
- **ضياع الفواتير**: ما تقدر تتذكر كل شيء

### الحل مع التطبيق:
- ✅ كل مصروف مسجل ومعروف مين دفعه
- ✅ الكل يشوف الحسابات
- ✅ التسوية واضحة ودقيقة
- ✅ ما فيه مجال للنسيان

## مقارنة تطبيقات مصاريف الرحلة

### Diviso
- **اللغة**: عربي كامل
- **العملة**: ريال سعودي
- **المميز**: مصمم للسعودية، واجهة عربية

### Splitwise
- **المميز**: شهرة عالمية
- **السعر**: مدفوع للميزات الكاملة

### Excel / الملاحظات
- **اللغة**: حسب إعداداتك
- **المميز**: مرونة كاملة
- **المشكلة**: يحتاج وقت ومجهود كبير

## كيف تستخدم Diviso في رحلتك؟

### قبل الرحلة
1. أنشئ مجموعة بالتطبيق
2. أضف أعضاء الرحلة عبر رابط
3. حدد طريقة التقسيم

### أثناء الرحلة
1. أي شخص يدفع يسجل المصروف فوراً
2. التطبيق يحسب الأرصدة تلقائياً

### بعد الرحلة
1. راجع المصاريف والأرصدة
2. شوف من يدين لمن
3. سجّل الدفع وأكّد الاستلام

## 5 نصائح لرحلة بدون مشاكل مالية

1. **افتح المجموعة قبل الرحلة** — لا تنتظر
2. **سجل كل مصروف فوراً** — ما تنسى بعدين
3. **صوروا الفواتير** — دليل للجميع
4. **اتفقوا على طريقة التقسيم** — متساوي ولا بالاستهلاك
5. **سووا الحسابات خلال الرحلة** — لا تراكمون

## الخلاصة

تطبيق مصاريف الرحلة الصح يحول رحلتك من فوضى مالية إلى تنظيم تام. Diviso صُمم لهذا بالضبط.

**حمّل Diviso** وابدأ رحلتك القادمة صح!
    `,
    contentEn: `
## Every Trip Starts With a Budget

Whether it's Umrah, a Dubai trip, or camping with friends — organizing expenses from the start lets you enjoy worry-free.

## Why You Need a Trip Expenses App

### Problems Without an App:
- **Forgetting**: "Who paid for gas yesterday?"
- **Wrong calculations**: "I paid more!"
- **Post-trip awkwardness**: Asking for money is uncomfortable
- **Lost receipts**: Can't remember everything

### Solution With an App:
- ✅ Every expense logged with who paid it
- ✅ Everyone sees the accounts
- ✅ Settlement is clear and accurate
- ✅ No room for forgetting

## Comparing Trip Expense Apps

### Diviso
- **Language**: Full Arabic
- **Currency**: Saudi Riyal
- **Highlight**: Designed for Saudi Arabia, Arabic interface

### Splitwise
- **Highlight**: Global popularity
- **Price**: Paid for full features

### Excel / Notes
- **Language**: Depends on your settings
- **Highlight**: Full flexibility
- **Problem**: Takes too much time and effort

## How to Use Diviso on Your Trip

### Before the Trip
1. Create a group in the app
2. Add trip members via link
3. Set splitting method

### During the Trip
1. Whoever pays logs the expense instantly
2. App calculates balances automatically

### After the Trip
1. Review expenses and balances
2. See who owes whom
3. Record payments and confirm receipt

## 5 Tips for a Financially Smooth Trip

1. **Open the group before the trip** — don't wait
2. **Log every expense immediately** — you'll forget later
3. **Photo receipts** — proof for everyone
4. **Agree on splitting method** — equal or by consumption
5. **Settle during the trip** — don't accumulate

## Conclusion

The right trip expenses app transforms your trip from financial chaos to total organization. Diviso was built for exactly this.

**Download Diviso** and start your next trip right!
    `
  },
  {
    slug: "monthly-expense-calculator",
    title: "كيف أحسب مصاريفي الشهرية؟ دليل عملي خطوة بخطوة",
    titleEn: "How to Calculate Monthly Expenses: A Step-by-Step Guide",
    description: "تعلم كيف تحسب مصاريفك الشهرية وتنظم ميزانيتك بطريقة بسيطة. دليل شامل مع أدوات لتتبع النفقات.",
    descriptionEn: "Learn how to calculate your monthly expenses and organize your budget simply. Comprehensive guide with tracking tools.",
    keywords: ["كيف احسب مصاريفي الشهرية", "حساب المصاريف", "ميزانية شهرية", "تتبع المصاريف", "إدارة المصاريف الشخصية", "تطبيق حساب مصاريف"],
    keywordsEn: ["how to calculate monthly expenses", "monthly budget calculator","personal finance tracker", "budget calculator for beginners"],
    category: "tips",
    readTime: 9,
    publishDate: "2026-03-05",
    content: `
## هل تحس فلوسك تضيع بدون ما تدري؟

أغلب الناس ما يعرفون وين تروح رواتبهم. الخطوة الأولى للسيطرة المالية هي **معرفة مصاريفك الفعلية**.

## خطوات حساب مصاريفك الشهرية

### الخطوة 1: اجمع كل مصادر الدخل
- الراتب الأساسي
- دخل إضافي
- بدلات وحوافز

### الخطوة 2: صنّف مصاريفك
**مصاريف ثابتة (ما تتغير):**
- إيجار / قسط المنزل
- فواتير الجوال والإنترنت
- تأمين السيارة
- اشتراكات (نتفلكس، صالة رياضية)

**مصاريف متغيرة (تتغير كل شهر):**
- البقالة والأكل
- البنزين والمواصلات
- الترفيه والطلعات
- الملابس والتسوق

**مصاريف مشتركة (مع آخرين):**
- إيجار السكن المشترك
- مصاريف الرحلات
- العشاء مع الأصدقاء
- هدايا المناسبات

### الخطوة 3: تتبع لمدة شهر كامل
سجل **كل** مصروف مهما كان صغير. القهوة اليومية بـ 15 ريال = 450 ريال شهرياً!

### الخطوة 4: حلل النتائج
- وين تصرف أكثر شيء؟
- هل فيه مصاريف ممكن تقللها؟
- كم تحتاج تدخر؟

## قاعدة 50/30/20 للميزانية

- **50%** للاحتياجات (إيجار، فواتير، أكل)
- **30%** للرغبات (ترفيه، تسوق، طلعات)
- **20%** للادخار والاستثمار

### مثال براتب 10,000 ريال:
| الفئة | المبلغ |
|-------|--------|
| احتياجات | 5,000 ريال |
| رغبات | 3,000 ريال |
| ادخار | 2,000 ريال |

## أين يدخل Diviso؟

المصاريف المشتركة (الثلث اللي مع ناس) هي الأصعب في التتبع. Diviso يساعدك:

- ✅ تتبع كل مصروف مشترك
- ✅ تعرف بالضبط كم لك وكم عليك
- ✅ تسوي حسابات واضحة

## أدوات مفيدة لحساب المصاريف

1. **Diviso** — للمصاريف المشتركة والجماعية
2. **جداول Excel** — للميزانية الشخصية الشاملة
3. **تطبيق البنك** — لمراجعة العمليات

## 5 عادات تغير حياتك المالية

1. **سجل مصاريفك يومياً** — خذ 30 ثانية بس
2. **راجع ميزانيتك أسبوعياً** — تأكد إنك ماشي صح
3. **حدد سقف للإنفاق** — خاصة الترفيه
4. **ادخر أول الراتب** — مو آخره
5. **شارك أهدافك** — المحاسبة الجماعية تساعد

## الخلاصة

حساب مصاريفك الشهرية مو صعب — يحتاج بس التزام بسيط. ابدأ اليوم وشوف الفرق خلال شهر.

**حمّل Diviso** وابدأ تتبع مصاريفك المشتركة!
    `,
    contentEn: `
## Do You Feel Like Your Money Disappears?

Most people don't know where their salary goes. The first step to financial control is **knowing your actual expenses**.

## Steps to Calculate Your Monthly Expenses

### Step 1: Gather All Income Sources
- Base salary
- Side income
- Allowances and bonuses

### Step 2: Categorize Your Expenses
**Fixed (don't change):**
- Rent / mortgage
- Phone and internet bills
- Car insurance
- Subscriptions (Netflix, gym)

**Variable (change monthly):**
- Groceries and food
- Gas and transportation
- Entertainment and outings
- Shopping and clothes

**Shared (with others):**
- Shared housing rent
- Trip expenses
- Dinner with friends
- Occasion gifts

### Step 3: Track for One Full Month
Record **every** expense no matter how small. Daily coffee at 15 SAR = 450 SAR monthly!

### Step 4: Analyze Results
- Where do you spend the most?
- Are there expenses you can reduce?
- How much should you save?

## The 50/30/20 Budget Rule

- **50%** for needs (rent, bills, food)
- **30%** for wants (entertainment, shopping, outings)
- **20%** for savings and investment

### Example with 10,000 SAR salary:
| Category | Amount |
|----------|--------|
| Needs | 5,000 SAR |
| Wants | 3,000 SAR |
| Savings | 2,000 SAR |

## Where Does Diviso Fit?

Shared expenses (the third that involves others) are hardest to track. Diviso helps you:

- ✅ Track every shared expense
- ✅ Know exactly what you owe and are owed
- ✅ Clear settlements

## Useful Expense Tracking Tools

1. **Diviso** — for shared and group expenses
2. **Excel spreadsheets** — for comprehensive personal budgeting
3. **Bank app** — for reviewing transactions

## 5 Habits That Change Your Financial Life

1. **Log expenses daily** — takes just 30 seconds
2. **Review budget weekly** — ensure you're on track
3. **Set spending limits** — especially entertainment
4. **Save at paycheck start** — not the end
5. **Share your goals** — group accountability helps

## Conclusion

Calculating monthly expenses isn't hard — it just needs simple commitment. Start today and see the difference in a month.

**Download Diviso** and start tracking your shared expenses!
    `
  },
  {
    slug: "best-money-splitting-app-2026",
    title: "تطبيقات تقسيم الفلوس 2026: مقارنة شاملة",
    titleEn: "Money Splitting Apps 2026: Comprehensive Comparison",
    description: "مقارنة بين أفضل تطبيقات تقسيم الفلوس والمصاريف في 2026. اكتشف أي تطبيق يناسبك ويناسب أصدقائك.",
    descriptionEn: "Comparison of the best money splitting apps in 2026. Discover which app suits you and your friends.",
    keywords: ["تطبيق تقسيم المصاريف", "بديل Splitwise عربي", "تطبيق تقسيم الحساب", "تقسيم الفلوس بين الأصدقاء"],
    keywordsEn: ["bill splitting app comparison"],
    category: "comparisons",
    readTime: 10,
    publishDate: "2026-03-01",
    content: `
## لماذا تحتاج تطبيق تقسيم فلوس؟

كل ما طلعت مع الشباب أو سافرت مع العائلة، تقسيم المصاريف يصير مشكلة. تطبيق واحد يحل كل هالفوضى.

## المعايير اللي قيّمنا عليها

1. **دعم العربية** — أساسي للمستخدم السعودي
2. **سهولة الاستخدام** — مو كل الناس تقنيين
3. **المزايا** — تقسيم ذكي، تقارير، تذكيرات
4. **السعر** — مجاني ولا مدفوع؟
5. **الخصوصية** — بياناتك آمنة؟

## المقارنة الشاملة

### Diviso — مصمم للمستخدم العربي

**المميزات:**
- واجهة عربية 100% مع دعم RTL كامل
- ريال سعودي
- تقسيم ذكي (متساوي، نسبي)
- دعوة الأصدقاء برابط
- ديفيزو متوفر على [App Store](https://apps.apple.com/app/id6761329043) لأجهزة iPhone وiPad، وعلى [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) لأجهزة أندرويد

**العيوب:**
- جديد نسبياً في السوق

### Splitwise ⭐⭐⭐⭐

**المميزات:**
- الأشهر عالمياً
- تاريخ طويل ومستقر
- تكامل مع PayPal وVenmo

**العيوب:**
- النسخة المجانية محدودة جداً
- الإعلانات مزعجة

**السعر:** $4.99/شهر للنسخة الكاملة

### Tricount ⭐⭐⭐

**المميزات:**
- بسيط ومباشر
- مجاني بالكامل
- بدون تسجيل

**العيوب:**
- ميزات محدودة
- بدون إشعارات ذكية

**السعر:** مجاني

### ملاحظات الجوال / Excel ⭐⭐

**المميزات:**
- مرونة كاملة
- ما يحتاج تطبيق إضافي

**العيوب:**
- يحتاج وقت ومجهود كبير
- خطأ بشري في الحسابات
- مو مشترك — شخص واحد يشوفه
- ما فيه تذكيرات

## جدول المقارنة السريع

| الميزة | Diviso | Splitwise | Tricount |
|--------|--------|-----------|----------|
| تقسيم ذكي | ✅ | ✅ | ⚠️ |
| تذكيرات | — | ✅ | ❌ |
| تقارير | — | ✅ | ⚠️ |

## التوصية النهائية

**إذا كنت في السعودية أو الخليج**: Diviso يناسبك — عربي، ومصمم لاحتياجاتك.

**إذا كنت تسافر مع أجانب**: Splitwise خيار جيد لأنهم يعرفونه.

**إذا تبغى البساطة**: Tricount يكفي للاستخدام البسيط.

## الخلاصة

أفضل تطبيق تقسيم فلوس هو اللي يستخدمه كل أعضاء المجموعة. Diviso يسهّل هالشيء بواجهته العربية وسهولة دعوة الأصدقاء.

**جرب Diviso اليوم**!
    `,
    contentEn: `
## Why Do You Need a Money Splitting App?

Every time you go out with friends or travel with family, splitting expenses becomes a problem. One app solves all this chaos.

## Our Evaluation Criteria

1. **Arabic support** — essential for Saudi users
2. **Ease of use** — not everyone is tech-savvy
3. **Features** — smart splitting, reports, reminders
4. **Price** — free or paid?
5. **Privacy** — is your data safe?

## Comprehensive Comparison

### Diviso — Built for Arabic Users

**Pros:**
- 100% Arabic interface with full RTL support
- Saudi Riyal
- Smart splitting (equal, proportional)
- Invite friends via link
- Diviso is available on the [App Store](https://apps.apple.com/app/id6761329043) for iPhone and iPad, and on [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) for Android

**Cons:**
- Relatively new in the market

### Splitwise ⭐⭐⭐⭐

**Pros:**
- Most popular globally
- Long stable history
- PayPal and Venmo integration

**Cons:**
- Very limited free version
- Annoying ads

**Price:** $4.99/month for full version

### Tricount ⭐⭐⭐

**Pros:**
- Simple and direct
- Completely free
- No registration required

**Cons:**
- Limited features
- No smart notifications

**Price:** Free

### Phone Notes / Excel ⭐⭐

**Pros:**
- Full flexibility
- No extra app needed

**Cons:**
- Takes lots of time and effort
- Human calculation errors
- Not shared — only one person sees it
- No reminders

## Quick Comparison Table

| Feature | Diviso | Splitwise | Tricount |
|---------|--------|-----------|----------|
| Smart Split | ✅ | ✅ | ⚠️ |
| Reminders | — | ✅ | ❌ |
| Reports | — | ✅ | ⚠️ |

## Final Recommendation

**If you're in Saudi Arabia or the Gulf**: Diviso fits you — Arabic, and designed for your needs.

**If traveling with international friends**: Splitwise is good since they know it.

**If you want simplicity**: Tricount is enough for basic use.

## Conclusion

The best money splitting app is the one all group members actually use. Diviso makes this easy with its Arabic interface and simple friend invitations.

**Try Diviso today**!
    `
  },
  {
    slug: "ramadan-group-expenses",
    title: "مصاريف رمضان مع الأصدقاء: كيف تنظمها بدون صداع",
    titleEn: "Ramadan Group Expenses: How to Organize Without Headaches",
    description: "دليل تنظيم مصاريف رمضان الجماعية: الإفطارات، العزومات، الهدايا، والصدقات. نظّم كل شيء مع أصدقائك بسهولة.",
    descriptionEn: "Guide to organizing group Ramadan expenses: iftar, gatherings, gifts, and charity. Organize everything with friends easily.",
    keywords: ["مصاريف رمضان", "تقسيم مصاريف رمضان", "إفطار جماعي", "عزومات رمضان", "مصاريف رمضان مع الأصدقاء", "ميزانية رمضان"],
    keywordsEn: ["Ramadan group expense manager", "split Ramadan costs with friends", "group iftar expenses tracker", "Ramadan budget planner", "Ramadan gathering expenses app"],
    category: "tips",
    readTime: 7,
    publishDate: "2026-02-25",
    content: `
## رمضان = مصاريف جماعية كثيرة

رمضان شهر الكرم والتجمعات. بس المصاريف الجماعية تتراكم بسرعة: إفطارات، عزومات، هدايا، وصدقات مشتركة.

## أنواع المصاريف الجماعية في رمضان

### 1. إفطارات المطاعم
الشباب يتجمعون على إفطار كل يوم أو يومين. الحساب يتراكم!

### 2. العزومات المنزلية
كل واحد يعزم مرة. بس المصاريف مو متساوية — عزومة بحري غير عزومة بسيطة.

### 3. القرقيعان والهدايا
تجهيزات القرقيعان للأطفال، هدايا العيد — تحتاج تنسيق.

### 4. الصدقات الجماعية
إفطار صائم، سلال رمضانية — المجموعة تساهم سوا.

### 5. تجهيزات العيد
ملابس، حلويات، زينة — بعضها مشترك.

## كيف تنظم مصاريف رمضان؟

### أسبوع قبل رمضان
1. أنشئ مجموعة "رمضان" في Diviso
2. ادعُ كل الأصدقاء برابط واحد
3. اتفقوا على الميزانية التقريبية
4. حددوا جدول العزومات

### خلال رمضان
1. سجل كل مصروف فوراً
2. حدد مين دفع ومين شارك في كل مصروف
3. تابع الأرصدة أسبوعياً
4. سوّ حسابات مرحلية

### بعد العيد
1. راجع إجمالي المصاريف
2. سوِّ الحسابات النهائية
3. خطط لرمضان الجاي

## نصائح ذهبية لرمضان اقتصادي

- 🌙 **حددوا سقف** للإفطارات الخارجية
- 🌙 **تناوبوا** على العزومات — كل واحد يوم
- 🌙 **اشتروا بالجملة** — أرخص بكثير
- 🌙 **استخدموا Diviso** — لا تضيّعون وقت رمضان بالحسابات
- 🌙 **خصصوا ميزانية للصدقة** — ما تضغط على المصاريف الأخرى

## كيف Diviso يخلي رمضانك أسهل؟

- ✅ مجموعة خاصة لرمضان
- ✅ أرصدة واضحة — الكل يشوف كم له وكم عليه
- ✅ تسوية سهلة بعد العيد

## الخلاصة

رمضان شهر العبادة والكرم، مو شهر القلق المالي. مع التنظيم الصح وتطبيق Diviso، استمتع بالشهر الكريم وخلِّ التطبيق يحسب.

**سجل في Diviso** واستعد لرمضان!
    `,
    contentEn: `
## Ramadan = Lots of Group Expenses

Ramadan is the month of generosity and gatherings. But group expenses pile up fast: iftars, dinner invitations, gifts, and shared charity.

## Types of Group Expenses in Ramadan

### 1. Restaurant Iftars
Friends gather for iftar every day or two. The bill accumulates!

### 2. Home Dinner Invitations
Everyone hosts once. But expenses aren't equal — a seafood dinner isn't a simple one.

### 3. Gifts and Celebrations
Children's celebration preparations, Eid gifts — need coordination.

### 4. Group Charity
Feeding fasting people, Ramadan food baskets — the group contributes together.

### 5. Eid Preparations
Clothes, sweets, decorations — some are shared.

## How to Organize Ramadan Expenses

### Week Before Ramadan
1. Create a "Ramadan" group in Diviso
2. Invite all friends with one link
3. Agree on approximate budget
4. Set dinner hosting schedule

### During Ramadan
1. Log every expense immediately
2. Set who paid and who's included in each expense
3. Review balances weekly
4. Do interim settlements

### After Eid
1. Review total expenses
2. Final settlements
3. Plan for next Ramadan

## Golden Tips for an Economical Ramadan

- 🌙 **Set a cap** for eating out
- 🌙 **Take turns** hosting — one person per day
- 🌙 **Buy in bulk** — much cheaper
- 🌙 **Use Diviso** — don't waste Ramadan time on calculations
- 🌙 **Allocate charity budget** — so it doesn't pressure other expenses

## How Diviso Makes Your Ramadan Easier

- ✅ Dedicated Ramadan group
- ✅ Clear balances — everyone sees what they owe and are owed
- ✅ Easy settlement after Eid

## Conclusion

Ramadan is a month of worship and generosity, not financial stress. With proper organization and Diviso, enjoy the holy month and let the app calculate.

**Sign up for Diviso** and get ready for Ramadan!
    `
  },
  // ===== NEW SEO-TARGETED ENGLISH ARTICLES =====
  {
    slug: "how-to-split-expenses-with-friends",
    title: "كيف تقسم المصاريف مع أصدقائك بعدالة",
    titleEn: "How to Split Expenses with Friends — The Complete Guide",
    description: "دليل شامل لتقسيم المصاريف بين الأصدقاء بدون مشاكل",
    descriptionEn: "Learn proven methods to split expenses with friends fairly. From dinners to trips, here's how to avoid awkwardness and keep friendships strong.",
    keywords: ["تقسيم مصاريف", "مصاريف الأصدقاء", "تقسيم الحساب"],
    keywordsEn: ["how to split expenses with friends", "split expenses fairly", "expense sharing tips", "divide costs with friends", "fair expense splitting methods", "share bills with friends app"],
    category: "guides",
    readTime: 10,
    publishDate: "2026-03-13",
    content: `
## مقدمة

تقسيم المصاريف مع الأصدقاء مهم للحفاظ على العلاقات. إليك أفضل الطرق.

## طرق التقسيم

### 1. التقسيم المتساوي
الطريقة الأسهل — قسّم على الجميع بالتساوي.

### 2. حسب الاستهلاك
كل شخص يدفع ما استهلكه بالضبط.

### 3. استخدم تطبيق ذكي
Diviso يحسب تلقائياً ويتابع الأرصدة.

## الخلاصة

استخدم Diviso لتقسيم المصاريف بسهولة وبدون إحراج.
    `,
    contentEn: `
## Introduction

Splitting expenses with friends is one of those things that sounds simple but can quickly become complicated — and even damage relationships if handled poorly. Whether you're sharing a dinner bill, splitting costs on a group vacation, or managing ongoing expenses with roommates, having a clear system makes all the difference.

This guide covers everything you need to know about splitting expenses fairly, avoiding common pitfalls, and using the right tools to make the process painless.

## Why Splitting Expenses Gets Awkward

Money is emotional. Even among close friends, conversations about who owes what can feel uncomfortable. Here are the most common reasons expense splitting goes wrong:

- **Unequal spending**: One person orders the expensive dish, another just has a salad
- **The "I'll pay you back" trap**: Verbal promises that are forgotten
- **Mental math errors**: Manual calculations that don't add up
- **Tracking fatigue**: Losing track of who paid for what over multiple days
- **Avoidance**: Nobody wants to be "that person" who brings up money

## 5 Proven Methods to Split Expenses Fairly

### 1. Equal Split
The simplest approach: divide the total equally. This works best when everyone's spending is roughly similar — like splitting a pizza or a shared Uber.

**Best for**: Group dinners with similar orders, shared transportation, group activity tickets.

### 2. Pay for What You Ordered
Each person pays exactly what they consumed. This is the fairest method when spending varies significantly.

**Best for**: Restaurant meals with different price points, trips where some people do more expensive activities.

### 3. Rotating Payment
Take turns paying for the group. Over time, it evens out — and it's the simplest to execute in the moment.

**Best for**: Regular friend groups that meet weekly, recurring coffee runs, lunch groups.

### 4. Proportional Split
Split based on income or ability to pay. This is common among friend groups with different financial situations.

**Best for**: Mixed-income friend groups, couples with salary differences.

### 5. Use an Expense Splitting App
The modern solution: everyone logs expenses in an app, and the app calculates who owes whom. No mental math, no forgotten payments, no awkwardness.

**Best for**: Any group that wants transparency and accuracy. Especially useful for trips and ongoing shared expenses.

## How Diviso Makes Expense Splitting Effortless

[Diviso](/split-expenses) is designed specifically for group expense management. Here's how it works:

1. **Create a group** — Invite your friends with one link
2. **Log expenses as they happen** — "Ahmed paid 120 SAR for dinner": add the amount and who paid
3. **See clear balances** — Everyone knows exactly who owes what
4. **Settle up** — Record a payment and the recipient confirms receipt

Unlike spreadsheets or group chats, Diviso gives everyone visibility and removes the burden of tracking from any single person.

## Common Mistakes to Avoid

- **Don't wait until the end**: Track expenses as they happen, not from memory later
- **Don't assume equal is always fair**: Different people have different consumption — use the right method
- **Don't rely on memory**: Use an app or at least a shared note
- **Don't avoid the conversation**: The longer you wait, the more awkward it gets
- **Don't over-complicate it**: Sometimes an equal split is good enough

## Tips for Different Scenarios

### Group Trips
Create a dedicated trip group in Diviso. Assign one person per major expense (hotel, car rental, restaurants) and log everything as it happens. At the end of the trip, check who pays whom and settle up.

### Roommates
Log rent and utilities each month, and log shared groceries and household items as they happen. Review balances monthly.

### Regular Friend Meetups
Use a persistent group that carries balances forward. Over time, the rotating payments and shared expenses balance out naturally.

## Conclusion

The key to splitting expenses without awkwardness is transparency and consistency. Pick a method that works for your group, use a tool like [Diviso](/split-expenses) to track everything, and settle up regularly.

**[Try Diviso](/auth?mode=signup)** — split your next expense with your group.
    `
  },
  {
    slug: "best-apps-to-split-bills",
    title: "أفضل تطبيقات تقسيم الفاتورة",
    titleEn: "Best Apps to Split Bills in 2026 — Honest Comparison",
    description: "مقارنة شاملة بين أفضل تطبيقات تقسيم الفواتير",
    descriptionEn: "We compared the top bill splitting apps of 2026 — features, pricing, and user experience.",
    keywords: ["تطبيقات تقسيم الفاتورة"],
    keywordsEn: ["best apps to split bills", "bill splitting app comparison","splitwise vs diviso", "top bill splitter apps"],
    category: "comparisons",
    readTime: 12,
    publishDate: "2026-03-13",
    content: `
## مقدمة

مقارنة بين أفضل تطبيقات تقسيم الفواتير المتاحة.

## التطبيقات

### Diviso
تطبيق لتقسيم المصاريف بالتساوي أو بالنسب.

### Splitwise
تطبيق شهير لكن بعض الميزات خلف الدفع.

## الخلاصة

Diviso يقدم تجربة سهلة لتقسيم الفواتير.
    `,
    contentEn: `
## Introduction

Looking for the best app to split bills with friends? With dozens of options on the market, it's hard to know which one actually delivers. We tested the most popular bill splitting apps in 2026 and compared them on features, ease of use, pricing, and overall experience.

Here's what we found.

## What Makes a Great Bill Splitting App?

Before diving into specific apps, here's what matters most:

- **Speed of entry**: How fast can you log an expense?
- **Split flexibility**: Equal, custom, percentage — does it support your needs?
- **Group management**: Can you handle multiple groups easily?
- **Multi-currency**: Essential for international travel
- **Settlement tracking**: Does it show who owes whom clearly?
- **Free vs. paid**: Which features require a subscription?

## The Top Bill Splitting Apps of 2026

### Diviso

[Diviso](/split-expenses) lets you add expenses, split them equally or by percentage, and see who pays whom.

**Pros:**
- ✅ Clean, modern interface
- ✅ Available on the [App Store](https://apps.apple.com/app/id6761329043) for iPhone and iPad, and on [Google Play](https://play.google.com/store/apps/details?id=app.diviso&referrer=utm_source%3Dblog%26utm_medium%3Darticle%26utm_campaign%3Dblog_inline) for Android

**Cons:**
- ❌ Newer app — smaller user base than Splitwise

### Splitwise
**Rating: 4.2/5**

The pioneer of expense splitting. Splitwise has a large user base and solid functionality, but many essential features now require a Pro subscription ($4.99/month).

**Pros:**
- ✅ Large user base
- ✅ Available on iOS (App Store), Android (Google Play) and web
- ✅ Good group management

**Cons:**
- ❌ Itemized splits require Pro
- ❌ Multi-currency requires Pro
- ❌ Interface feels dated
- ❌ Ads in free version

**Best for**: Users already invested in the Splitwise ecosystem.

### Tricount
**Rating: 4.0/5**

A simple option for basic expense splitting. Good for occasional use but lacks advanced features.

**Pros:**
- ✅ Very simple interface
- ✅ Works offline

**Cons:**
- ❌ Limited customization
- ❌ No smart settlements
- ❌ Basic reporting

**Best for**: Occasional, simple splits with small groups.

### Settle Up
**Rating: 3.8/5**

Open-source expense sharing app with decent features but less polish.

**Pros:**
- ✅ Open source
- ✅ Multi-currency support

**Cons:**
- ❌ Dated interface
- ❌ Fewer users
- ❌ Slower development

**Best for**: Users who prioritize open-source software.

## Feature Comparison Table

| Feature | Diviso | Splitwise | Tricount | Settle Up |
|---------|--------|-----------|----------|-----------|
| Smart settlements | — | ✅ | ❌ | ✅ |
| Expense categories | — | ❌ (Pro) | ❌ | ✅ |
| Real-time sync | — | ✅ | ✅ | ✅ |

## Our Verdict

If you're starting fresh or considering switching from another app, **[Diviso](/split-expenses)** is worth a try in 2026.

**[Try Diviso](/auth?mode=signup)**.
    `
  },
  {
    slug: "how-to-track-group-expenses",
    title: "كيف تتبع مصاريف المجموعة بسهولة",
    titleEn: "How to Track Group Expenses Easily — Step-by-Step Guide",
    description: "دليل خطوة بخطوة لتتبع المصاريف الجماعية",
    descriptionEn: "Tracking group expenses doesn't have to be complicated. Learn the step-by-step process to manage shared costs with any group — friends, roommates, or travel buddies.",
    keywords: ["تتبع مصاريف المجموعة", "مصاريف مشتركة"],
    keywordsEn: ["how to track group expenses", "group expense tracker", "track shared expenses", "manage group costs", "group money management", "shared expense tracking app"],
    category: "guides",
    readTime: 9,
    publishDate: "2026-03-13",
    content: `
## مقدمة

تتبع مصاريف المجموعة لا يجب أن يكون معقداً. إليك الطريقة.

## الخطوات

1. أنشئ مجموعة في Diviso
2. أضف المصاريف فوراً
3. راجع الأرصدة بانتظام
4. سوّي الحسابات

## الخلاصة

Diviso يجعل تتبع المصاريف سهلاً وشفافاً.
    `,
    contentEn: `
## Introduction

Whether you're managing a group trip budget, splitting household expenses with roommates, or tracking costs for a sports team — group expense tracking is a universal need. And while it should be simple, most people either avoid it entirely or cobble together a messy spreadsheet that nobody updates.

This guide shows you exactly how to track group expenses effectively using modern tools.

## Why Group Expense Tracking Matters

Without proper tracking:

- **Money gets lost**: Small expenses add up and are easily forgotten
- **People overpay**: The most generous person ends up subsidizing the group
- **Conflicts arise**: "I thought you paid for that" conversations ruin relationships
- **Settling up is chaos**: End-of-trip settlements become guesswork

## The 5-Step System for Tracking Group Expenses

### Step 1: Choose Your Tool
Forget spreadsheets. Use a purpose-built app like [Diviso](/group-expense-tracker) that everyone in the group can access. Key requirements:

- Everyone can add expenses (not just one person)
- Clear balances: who owes whom
- Support for different split types

### Step 2: Create Your Group
Set up a group with all members. In Diviso:

1. Open the app
2. Tap "Create Group"
3. Name it (e.g., "Bali Trip 2026" or "Apartment 4B")
4. Invite members via link

### Step 3: Log Expenses as They Happen
This is the critical habit. Every time someone pays for something shared, log it immediately. Don't save it for later — you'll forget details.

In Diviso:
- Tap the "+" button
- Enter amount and description
- Select who paid and who benefits

### Step 4: Review Balances Regularly
Check group balances at natural checkpoints:

- **Trips**: At the end of each day
- **Roommates**: At the end of each week or month
- **Events**: Before the event ends

This catches any missing expenses early.

### Step 5: Settle Up Efficiently
When it's time to settle, check who pays whom in the app.

## Best Practices for Group Expense Tracking

- **Designate a "tracker champion"**: One person who reminds others to log expenses
- **Use categories**: Tag expenses (food, transport, accommodation) for better visibility
- **Set spending expectations early**: Agree on budget ranges before the trip or month
- **Settle regularly**: Don't let balances build up for months
- **Take photos of receipts**: Helpful for large purchases and disputes

## Common Group Expense Tracking Mistakes

1. **Waiting to log expenses**: Memory fades fast — log immediately
2. **One person doing all the tracking**: This creates resentment
3. **Ignoring small expenses**: They add up significantly
4. **Not using categories**: You lose insight into spending patterns
5. **Avoiding settlement conversations**: The longer you wait, the harder it gets

## How Diviso Makes Group Tracking Simple

[Diviso](/group-expense-tracker) is built specifically for group expense management:

- **Expense logging** — Add the amount and who paid
- **Balances** — Everyone sees who owes what

## Conclusion

Group expense tracking doesn't have to be a chore. With the right tool and a simple system, you can keep finances transparent, avoid conflicts, and settle up with minimal friction.

**[Start tracking with Diviso](/auth?mode=signup)** — create your group and invite everyone with one link.
    `
  },
  {
    slug: "best-splitwise-alternatives",
    title: "أفضل بدائل Splitwise",
    titleEn: "Best Splitwise Alternatives in 2026 — Free & Paid Options",
    description: "أفضل البدائل لتطبيق Splitwise مع مقارنة شاملة",
    descriptionEn: "Looking for Splitwise alternatives? We compared the best options — free and paid — to help you find the right expense splitting app for your needs.",
    keywords: ["بدائل Splitwise", "بديل سبليتوايز"],
    keywordsEn: ["best splitwise alternatives", "apps like splitwise", "splitwise competitor", "splitwise replacement 2026"],
    category: "comparisons",
    readTime: 11,
    publishDate: "2026-03-13",
    content: `
## الإجابة المختصرة

Splitwise تطبيق مشهور لتتبع وتقسيم المصاريف الجماعية، لكن كثيراً من المستخدمين العرب يبحثون عن بديل يدعم اللغة العربية بشكل كامل، ويتعامل بالريال السعودي مباشرة. Diviso أحد هذه البدائل، مصمم بواجهة عربية أصلية من الأساس، لا كترجمة لاحقة لواجهة إنجليزية.

## ما هو بديل Splitwise بالعربي؟

بالنسبة لمن يبحث عن تجربة عربية كاملة، Diviso أحد بدائل Splitwise المتاحة، لأنه بُني بواجهة عربية أصلية (اتجاه RTL طبيعي، لا مجرد انعكاس لتصميم إنجليزي)، ويدعم الريال السعودي.

### لماذا يبحث المستخدمون العرب عن بديل لـ Splitwise؟

- **سيناريوهات تقسيم محلية مألوفة** (كالنقوط في الأعراس أو الجمعيات الدورية) لا تجد دائماً قالباً جاهزاً يناسبها

## مزايا محايدة لبديل عربي مثل Diviso

- واجهة عربية كاملة بتصميم RTL أصلي منذ البداية
- دعم مباشر للريال السعودي

## أسئلة شائعة

### هل يوجد بديل لـ Splitwise يدعم اللغة العربية بالكامل؟
نعم، تطبيقات مثل Diviso مصممة بواجهة عربية أصلية منذ البداية، لا كترجمة إضافية لواجهة إنجليزية، وهذا يجعل تجربة الاستخدام أكثر طبيعية للمستخدم العربي.

### هل يدعم بديل Splitwise العربي التعامل بالريال السعودي؟
نعم، التطبيقات المصممة خصيصاً للسوق الخليجي والعربي تدعم الريال السعودي مباشرة، دون الحاجة لتحويل يدوي أو إعدادات إضافية معقدة.

### ما الفرق الأساسي بين بديل عربي وتطبيق مترجم فقط؟
التطبيق المترجم فقط ينقل النصوص للعربية دون تغيير بنية الواجهة نفسها (اتجاه العرض، ترتيب العناصر)، بينما البديل المصمم عربياً من الأساس يبني تجربة RTL طبيعية منذ التصميم الأول.

## الخلاصة

إذا كنت تبحث عن بديل لـ Splitwise يفهم احتياجاتك كمستخدم عربي — من واجهة RTL طبيعية إلى دعم الريال السعودي — فإن Diviso خيار يستحق التجربة.

**[جرب Diviso الآن](/auth?mode=signup)** وقسّم مصاريفك مع أصدقائك بواجهة عربية كاملة.
    `,
    contentEn: `
## Introduction

Splitwise has been the go-to expense splitting app for years, and for good reason — it popularized the concept of group expense tracking. But as the app has matured, users increasingly cite frustrations: essential features locked behind a $4.99/month paywall, a cluttered interface, and slow performance.

If you've been thinking about switching, you're not alone. Here are the best Splitwise alternatives in 2026.

## Why People Switch from Splitwise

The most common reasons users look for alternatives:

- **Paywall creep**: Features like itemized splits, multi-currency, and expense search now require Splitwise Pro
- **Interface clutter**: The UI hasn't been modernized and feels overwhelming
- **Ad experience**: Free users see ads that disrupt the experience
- **Performance**: The app can feel sluggish, especially with many groups
- **Limited customization**: Split types and categories are restricted in the free tier

## The Best Splitwise Alternatives

### Diviso
**Why switch**: A full Arabic experience.

[Diviso](/splitwise-alternative) offers:

- **Modern, clean interface** — Designed for speed and clarity

### Tricount
**Why consider**: Ultra-simple interface for basic needs.

Tricount strips expense splitting down to the basics. If you only need occasional, simple splits, it gets the job done.

- Simple UI with minimal learning curve
- Works offline
- Limited customization and features

**Price**: Free with optional Pro
**Best for**: Very casual users who split expenses rarely.

### Settle Up
**Why consider**: Open-source and privacy-focused.

Settle Up is an open-source alternative that appeals to privacy-conscious users.

- Open-source codebase
- Multi-currency support
- Dated interface and slower updates

**Price**: Free
**Best for**: Users who prioritize open-source software.

### Tab
**Why consider**: Quick restaurant bill splitting.

Tab focuses specifically on splitting restaurant bills by scanning receipts and assigning items.

- Receipt scanning
- Item-level assignment
- Limited to restaurant scenarios

**Price**: Free
**Best for**: Only splitting restaurant checks.

## How to Switch from Splitwise to Diviso

Making the switch is straightforward:

1. **[Sign up for Diviso](/auth?mode=signup)**
2. **Create your groups** — Recreate your active Splitwise groups
3. **Invite members** — Send invite links to your group members
4. **Start logging** — Begin tracking new expenses in Diviso
5. **Settle old Splitwise balances** — Clear your Splitwise history separately

## Conclusion

Splitwise deserves credit for pioneering the expense-splitting category. [Diviso](/splitwise-alternative) offers a modern alternative with a full Arabic experience.

**[Try Diviso](/auth?mode=signup)**.
    `
  },
  {
    slug: "how-to-split-travel-expenses",
    title: "كيف تقسم مصاريف السفر بدون إحراج",
    titleEn: "How to Split Travel Expenses Without Awkwardness",
    description: "دليل لتقسيم مصاريف السفر الجماعي بدون مشاكل",
    descriptionEn: "Group trips are amazing — until it's time to settle expenses. Here's how to split travel costs fairly, avoid conflicts, and keep the good vibes going.",
    keywords: ["تقسيم مصاريف السفر", "سفر جماعي"],
    keywordsEn: ["how to split travel expenses", "split travel costs", "group trip expense splitting", "travel expense tracker", "divide travel costs with friends", "vacation expense splitting app"],
    category: "guides",
    readTime: 10,
    publishDate: "2026-03-13",
    content: `
## مقدمة

مصاريف السفر الجماعي تحتاج تنظيم. إليك الطريقة المثالية.

## النصائح

1. اتفقوا على الميزانية مسبقاً
2. سجّلوا كل مصروف فوراً
3. استخدموا Diviso للتتبع

## كيف تشتغل حاسبة تقسيم مصاريف الرحلة؟

حاسبة تقسيم مصاريف الرحلة تعمل بخطوتين: أولاً تحسب **نصيب كل شخص العادل** (الإجمالي ÷ عدد المشاركين، بافتراض استخدام متساوٍ)، ثم تقارنه بما دفعه كل شخص فعلياً لتحدد **أقل عدد تحويلات** يسوّي الحساب بين الجميع.

### مثال رقمي: 4 أصدقاء، رحلة 3 أيام

رحلة لـ4 أصدقاء لمدة 3 أيام: شخص واحد حجز الطيران للجميع، شخص آخر حجز الفندق، والأكل تُدفع فيه بالتناوب يومياً. توزيع التكلفة على الإجمالي:

- **الطيران** (حجزه الشخص أ لجميع الأربعة): 45% من إجمالي الرحلة
- **الفندق** (حجزه الشخص ب لجميع الأربعة): 34% من الإجمالي
- **الأكل** (3 دفعات يومية بالتناوب: ج اليوم الأول، د اليوم الثاني، أ اليوم الثالث): 7% من الإجمالي لكل يوم (21% بالمجموع)

**نصيب كل شخص العادل** = 100% ÷ 4 = **25% من الإجمالي**، بغض النظر عن من دفع ماذا.

بمقارنة ما دفعه كل شخص بنصيبه العادل:
- الشخص أ دفع 52% (طيران + يوم أكل) → له فائض **27%**
- الشخص ب دفع 34% (الفندق) → له فائض **9%**
- الشخص ج دفع 7% فقط → عليه **18%**
- الشخص د دفع 7% فقط → عليه **18%**

**أقل عدد تحويلات لتسوية الحساب = 3 تحويلات فقط**: يحوّل ج للشخص أ 18%، يحوّل د للشخص أ 9% (يُسوَّى حساب أ بالكامل)، ثم يحوّل د للشخص ب 9% المتبقية. بهذه الطريقة يُسوّى حساب الأربعة بأقل عدد ممكن من التحويلات، لا بتحويل كل شخص لكل شخص آخر.

## الخلاصة

Diviso يجعل تقسيم مصاريف السفر سهلاً ومريحاً، ويحسب لكم أقل عدد تحويلات لتسوية الحساب تلقائياً.

## أسئلة شائعة

### ما أسهل طريقة لتقسيم مصاريف السفر مع الأصدقاء؟
أسهل طريقة عملية هي تسجيل كل مصروف فور حدوثه (من دفعه ومن استفاد منه)، وترك حساب النصيب العادل وأقل عدد التحويلات للتطبيق بدلاً من حسابه يدوياً بعد الرحلة.

**سوّ مجموعتك في Diviso الآن وأضف أول مصروف.**
    `,
    contentEn: `
## Introduction

Group travel is one of life's greatest joys — new places, shared experiences, and memories that last forever. But there's one thing that can sour even the best trip: money. Specifically, the messy, awkward, often-avoided process of splitting travel expenses.

This guide will show you exactly how to handle travel expenses so the only thing you remember about the trip is the adventure.

## Why Travel Expense Splitting Goes Wrong

Travel expenses are uniquely challenging because:

- **Expenses pile up fast**: Flights, hotels, meals, activities, taxis, tips, souvenirs
- **Different people pay for different things**: One person books the hotel, another pays for dinners
- **Currencies change**: International trips add exchange rate complexity
- **Not everyone participates in everything**: Some skip activities, some leave early
- **Nobody wants to be the accountant**: Tracking expenses feels like a chore

## The Pre-Trip Setup (5 Minutes That Save Hours)

### 1. Set Expectations
Before the trip, have a quick group conversation about:
- Rough budget range per person
- What's shared vs. personal
- How you'll split (equally? by consumption?)
- When you'll settle up

### 2. Create a Trip Group
Open [Diviso](/travel-expense-splitter) and create a group for the trip. Invite all travelers with one link. A few minutes now saves hours of post-trip accounting.

### 3. Assign Roles
Designate who's booking what:
- Person A: Hotels
- Person B: Car rental
- Person C: Activity tickets
- Everyone: Meals

This prevents duplicate bookings and ensures all major expenses are covered.

## During the Trip: Log It Right Away

Every time someone pays for something shared, log it in Diviso right away. This is the single most important habit:

1. Open the app
2. Enter amount and description
3. Select who's included
4. Done

At the end of each day, do a quick check: "Did we log everything today?" This catches any missed expenses while the memory is fresh.

## Handling Common Travel Expense Scenarios

### Scenario 1: Different Hotel Rooms
Person A has a single room ($150/night), Persons B and C share a double ($100/night).

**Solution**: Log each room separately. A's expense is personal. B and C split their room equally.

### Scenario 2: Group Dinners with Different Orders
Everyone eats at the same restaurant but orders at different price points.

**Solution**: Either split equally (if the difference is small) or log per-person amounts.

### Scenario 3: Some People Skip an Activity
4 out of 6 people go snorkeling ($50/person).

**Solution**: When logging, only include the 4 people who participated.

### Scenario 4: Tips and Small Cash Expenses
Taxis, tips, market purchases — all cash.

**Solution**: Log them immediately via phone. Even $5 expenses add up over a week-long trip.

## The Post-Trip Settlement

At the end of the trip:

1. **Review all expenses** — Check the group's expenses in Diviso for completeness
2. **Verify balances** — Everyone should confirm their balance looks right
3. **Check who pays whom** — Diviso shows who pays whom
4. **Transfer the money** — Bank transfer, Venmo, whatever works for your group
5. **Record the payment** — The recipient confirms receipt in the app

This process takes 10 minutes instead of the usual hours of spreadsheet wrangling.

## Pro Tips from Experienced Group Travelers

- 🎒 **Log immediately**: Logging right away prevents 90% of expense tracking problems
- 🧾 **Photo receipts**: For big expenses, snap a photo as backup
- 📊 **Review daily**: A 2-minute daily check catches everything
- 🤝 **Be generous**: Don't nickel-and-dime on small amounts — it's not worth the friction
- 📱 **Everyone uses the app**: Make sure all group members have access

## Why Diviso Works for Travel Expenses

[Diviso](/travel-expense-splitter) was designed with group travel in mind:

- **Trip budget, clear balances, and in-group chat** — Everything the trip needs in one group

## How Does a Trip Expense Splitter Work?

A trip expense splitter works in two steps: first it calculates **each person's fair share** (the total ÷ number of participants, assuming equal use), then compares that to what each person actually paid to find **the minimum number of transfers** needed to settle up between everyone.

### Worked Example: 4 Friends, a 3-Day Trip

A 3-day trip for 4 friends: one person booked the flights for everyone, another booked the hotel, and food was paid for in turns each day. The cost breakdown of the total trip:

- **Flights** (booked by Person A for all 4): 45% of the trip total
- **Hotel** (booked by Person B for all 4): 34% of the total
- **Food** (3 daily payments in turns: C on day 1, D on day 2, A on day 3): 7% of the total per day (21% combined)

**Each person's fair share** = 100% ÷ 4 = **25% of the total**, regardless of who paid for what.

Comparing what each person actually paid to their fair share:
- Person A paid 52% (flights + one day of food) → owed back **27%**
- Person B paid 34% (the hotel) → owed back **9%**
- Person C paid only 7% → owes **18%**
- Person D paid only 7% → owes **18%**

**The minimum number of transfers to settle up = just 3 transfers**: C transfers 18% to A, D transfers 9% to A (fully settling A's balance), then D transfers the remaining 9% to B. This settles all four balances with as few transfers as possible, instead of everyone transferring to everyone else.

## Conclusion

Splitting travel expenses doesn't have to be awkward or stressful. With the right preparation, a simple logging habit, and a good app, you can handle the money side of group travel in minutes instead of hours — including working out the minimum transfers needed to settle up.

## Frequently Asked Questions

### What is the easiest way to split travel expenses with friends?
The easiest practical approach is logging every expense the moment it happens (who paid and who benefited), and letting the app calculate each person's fair share and the minimum transfers instead of working it out by hand after the trip.

**Create your group in Diviso now and add your first expense.**
    `
  },
];

export const getArticleBySlug = (slug: string): BlogArticle | undefined => {
  return blogArticles.find(article => article.slug === slug);
};

export const getArticlesByCategory = (category: string): BlogArticle[] => {
  return blogArticles.filter(article => article.category === category);
};
