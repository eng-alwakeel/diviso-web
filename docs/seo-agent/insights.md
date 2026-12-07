# Insights — 2026-12-07
Written by the weekly SEO analyst. Sources: Search Console property `https://www.diviso.app/` (owner, data_state=all) and GA4 property `properties/521241115` "Diviso App".

Week 2026-11-30 → 12-06 (12-06 incomplete): 875 impressions, 27 clicks, CTR 3.09%, avg position 5.3. Previous week 2026-11-23 → 11-29 (updated): 747 impressions, 20 clicks, CTR 2.68%, avg position 5.3. Clicks by country: Egypt 7, Saudi Arabia 5 (238 impressions, the largest market), Iran 3, Algeria 2, Jordan 2.

GA4: 47 sessions this week vs 16 last week (direct 25, google/organic 20, facebook 1); app_store_click 2 vs 0 (one on /, one on an /i/ invite page). No app_store_click from any blog landing page this week, although ask-friend alone brought 11 GA4 sessions / 14 Search Console clicks. gtag is still deferred in index.html ("Deferred Third-Party Scripts"), and `customEvent:ct` is still not a registered dimension (API 400), so clicks cannot be split by ct.

Pages (Search Console): ask-friend-to-pay-back-money-politely is now the #1 page — 393 imp, 14 clicks, CTR 3.6%, pos 4.2 (the 11-24 retitle worked: CTR was 1.9%). / 121 imp, 8 clicks. split-electricity-water-bills-by-usage 61 imp, 3 clicks, pos 6.1 (was 0 clicks before the 11-29 strengthen). split-school-van-driver-cost-between-families 26 imp, 0 clicks, pos 6.7 (retitled 12-03, too early). split-shared-car-ownership-expenses 26 imp, 0 clicks, pos 7.2; query «تقاسم السيارة» sits at pos 12.2. how-to-split-expenses-with-friends-guide 25 imp, 0 clicks, pos 6.4. split-henna-night… 24 imp, 0 clicks. best-splitting-apps-saudi 11 imp, 0 clicks, pos 3.8 (retitled 12-01, too early).

Visible queries: «أسلوب طلب فلوس» 29 imp, 3 clicks, pos 3.6; «رسالة لشخص اطلبه فلوس» pos 2.6; «كيف اقسم فاتورة الكهرباء» pos 9.5; «تقاسم السيارة» pos 12.2; brand «ديفيزو / diviso» still surfaces /download?ct=blog_split_shared_drinking_water_gallons&utm_… (14 imp) even though Download.tsx now sets a canonical — expect it to fade.

Sitemap: 246 URLs, 0 errors (the 1 error from last week is gone), last downloaded 2026-12-06.

**No new article since 2026-11-22.** The last six slots (11-24 → 12-06) all went to insights items. Resume new articles first this week.

Note for the blog writer / QA (Q2): ask-friend and split-shared-drinking-water-gallons-roommates both open their short answer with «أفضل طريقة» ("The best way" in EN).

GEO note (web search, 2026-12-07): diviso.app is absent for all four tracked questions (PayPal / Splitwise App Store / moneycrashers; Split Bill / e-Bills / miqatona / hijri-calendars; alternativeto / european-alternatives / producthunt / tricount blog / tabb; trulia / rentcafe / chime / moneyhelper / lemonade / iroomit / rightmove / shelter).

## Open items
- [ ] new topic: split-group-flight-booking-one-card | شخص حجز طيران المجموعة ببطاقته (أو بالتقسيط): كيف تُسترد الحصص والرسوم، مع مثال بالنسب | guides — backlog row 6. **Do this first** (no new article for 2 weeks). Carried over from 2026-11-23.
- [ ] strengthen ask-friend-to-pay-back-money-politely: it is now the top page (393 imp, 14 clicks, pos 4.2) but sent 0 app_store_click. Add, right after the 5 messages, a short H2 «سجّلها قبل ما تطلبها» / "Log it before you ask" that turns the situation into the app step («سوّ مجموعتك وأضف أول مصروف») with the existing ct download link (`blog_ask_friend_to_pay_back_money_polite`). Every sentence about what Diviso does must be copied from معرفة-ديفيزو.md (Q4). In the same edit, replace «أفضل طريقة» / "The best way" in the short answer with neutral wording (Q2). Do not change the title or description (the retitle is working).
- [ ] strengthen split-shared-car-ownership-expenses: 26 imp, pos 7.2, 0 clicks; query «تقاسم السيارة» at pos 12.2. Add an H2 «تقاسم السيارة بين صديقين: من يدفع البنزين والتأمين؟» / "Car sharing between two friends: who pays fuel and insurance?" with one monthly worked example (fixed costs by ownership %, fuel by km — compute every comparison word from the example's own numbers, Q6), plus one FAQ item «كيف نتقاسم مصاريف السيارة؟». Keep slug and title.
- [ ] retitle how-to-split-expenses-with-friends-guide: title «كيف أقسم المصاريف مع أصدقائي؟ 3 طرق عادلة بمثال رحلة وسكن» / titleEn "How to Split Expenses With Friends: 3 Fair Methods With a Trip and Flat Example"; description «بالتساوي، أو بالنسبة، أو حسب الاستهلاك؟ متى تناسب كل طريقة، مع مثال بالأرقام لرحلة وسكن مشترك، ومين يحوّل لمين في النهاية.» / descriptionEn "Equal, proportional or by usage? When each method fits, with a worked trip and shared-flat example and who pays whom at the end." Keep slug. Reason: hub page for the core query «كيف اقسم المصاريف مع اصدقائي», 25 imp at pos 6.4, 0 clicks; current description is long and generic. No «أفضل»/"best", no «أقل تحويلات» (Q2/Q4).
- [ ] new topic: split-shared-online-grocery-cart-roommates | سلة طلبات واحدة للسكن المشترك (بقالة أونلاين أو توصيل): كيف تقسمونها حسب ما طلب كل واحد، ومن يدفع رسوم التوصيل | tips — backlog row 20. Carried over from 2026-11-16.

Outside the blog writer's scope (raised to the site owner, not for the blog agent): (1) load gtag on page load, or send app_store_click with `transport_type: 'beacon'`, so early download clicks are counted; (2) register `ct` as a GA4 event-scoped custom dimension (Admin → Custom definitions → Create custom dimension, scope Event, parameter `ct`).
