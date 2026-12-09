# 기존 URL → 신규 URL 대응표

- 작성일: 2026-12-09
- 규칙: 제거된 15개 언어의 칼럼 URL은 `_redirects`(Cloudflare Workers 정적 에셋)로 301 이동합니다. 홈페이지로 일괄 이동하지 않습니다.
- 대상 선택: 영어·일본어 대응 글이 게시 중이면 그쪽으로(zh-CN/zh-TW는 일본어 우선, 그 외는 영어 우선), 둘 다 없으면 한국어 원본으로 보냅니다.
- 각 URL은 슬래시 있는 형태와 없는 형태를 모두 등록했습니다(총 360줄 + 일본어 철회분 4줄).
- 이 15개 언어에는 언어 허브·카테고리 페이지가 없었고(칼럼 URL만 존재), 변경 전 `dist` 기준 URL 229개 중 180개가 해당합니다.
- Google Search Console의 실제 색인 상태는 확인하지 못했습니다(접근 권한 없음).

## 일본어 번역 철회분

원본(한국어)이 Phase B에서 version 2로 개정되었으나 일본어 번역은 개정 전 내용(version 1)이라, 지시서 규칙(sourceVersion 불일치 = 업데이트 필요)에 따라 `draft`로 내렸습니다.

| 이전 URL | 새 URL |
|---|---|
| `/ja/blog/mbti-preferences-four-pairs/` | `/blog/mbti-preferences-four-pairs/` |
| `/ja/blog/relationship-conversation-start/` | `/blog/relationship-conversation-start/` |

일본어 번역본이 다시 검수·게시되면 해당 줄을 `_redirects`에서 제거하고, 제거된 언어 리디렉션의 대상도 일본어 페이지로 바꿀 수 있습니다.

## 제거된 15개 언어 (180 URL)

| 이전 URL | 새 URL | 대상 언어 |
|---|---|---|
| `/ar/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/ar/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/ar/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/ar/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/ar/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/ar/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/ar/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/ar/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/ar/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/ar/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/ar/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/ar/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/de/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/de/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/de/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/de/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/de/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/de/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/de/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/de/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/de/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/de/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/de/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/de/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/es/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/es/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/es/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/es/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/es/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/es/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/es/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/es/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/es/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/es/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/es/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/es/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/fr/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/fr/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/fr/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/fr/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/fr/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/fr/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/fr/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/fr/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/fr/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/fr/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/fr/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/fr/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/hi/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/hi/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/hi/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/hi/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/hi/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/hi/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/hi/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/hi/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/hi/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/hi/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/hi/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/hi/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/id/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/id/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/id/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/id/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/id/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/id/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/id/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/id/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/id/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/id/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/id/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/id/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/it/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/it/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/it/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/it/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/it/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/it/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/it/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/it/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/it/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/it/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/it/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/it/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/nl/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/nl/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/nl/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/nl/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/nl/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/nl/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/nl/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/nl/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/nl/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/nl/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/nl/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/nl/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/pl/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/pl/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/pl/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/pl/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/pl/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/pl/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/pl/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/pl/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/pl/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/pl/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/pl/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/pl/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/pt-BR/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/pt-BR/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/pt-BR/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/pt-BR/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/pt-BR/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/pt-BR/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/pt-BR/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/pt-BR/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/pt-BR/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/pt-BR/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/pt-BR/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/pt-BR/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/ru/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/ru/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/ru/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/ru/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/ru/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/ru/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/ru/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/ru/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/ru/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/ru/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/ru/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/ru/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/tr/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/tr/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/tr/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/tr/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/tr/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/tr/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/tr/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/tr/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/tr/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/tr/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/tr/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/tr/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/vi/blog/alone-time-together-time/` | `/en/blog/alone-time-together-time/` | en |
| `/vi/blog/comfort-or-solutions/` | `/en/blog/comfort-or-solutions/` | en |
| `/vi/blog/contact-frequency-expectations/` | `/en/blog/contact-frequency-expectations/` | en |
| `/vi/blog/date-planning-differences/` | `/en/blog/date-planning-differences/` | en |
| `/vi/blog/first-conversation-questions/` | `/en/blog/first-conversation-questions/` | en |
| `/vi/blog/household-tasks-fairly/` | `/en/blog/household-tasks-fairly/` | en |
| `/vi/blog/long-distance-relationship-rhythm/` | `/en/blog/long-distance-relationship-rhythm/` | en |
| `/vi/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/vi/blog/money-conversations-together/` | `/en/blog/money-conversations-together/` | en |
| `/vi/blog/reconnect-after-conflict/` | `/en/blog/reconnect-after-conflict/` | en |
| `/vi/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/vi/blog/when-mbti-result-feels-wrong/` | `/en/blog/when-mbti-result-feels-wrong/` | en |
| `/zh-CN/blog/alone-time-together-time/` | `/ja/blog/alone-time-together-time/` | ja |
| `/zh-CN/blog/comfort-or-solutions/` | `/ja/blog/comfort-or-solutions/` | ja |
| `/zh-CN/blog/contact-frequency-expectations/` | `/ja/blog/contact-frequency-expectations/` | ja |
| `/zh-CN/blog/date-planning-differences/` | `/ja/blog/date-planning-differences/` | ja |
| `/zh-CN/blog/first-conversation-questions/` | `/ja/blog/first-conversation-questions/` | ja |
| `/zh-CN/blog/household-tasks-fairly/` | `/ja/blog/household-tasks-fairly/` | ja |
| `/zh-CN/blog/long-distance-relationship-rhythm/` | `/ja/blog/long-distance-relationship-rhythm/` | ja |
| `/zh-CN/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/zh-CN/blog/money-conversations-together/` | `/ja/blog/money-conversations-together/` | ja |
| `/zh-CN/blog/reconnect-after-conflict/` | `/ja/blog/reconnect-after-conflict/` | ja |
| `/zh-CN/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/zh-CN/blog/when-mbti-result-feels-wrong/` | `/ja/blog/when-mbti-result-feels-wrong/` | ja |
| `/zh-TW/blog/alone-time-together-time/` | `/ja/blog/alone-time-together-time/` | ja |
| `/zh-TW/blog/comfort-or-solutions/` | `/ja/blog/comfort-or-solutions/` | ja |
| `/zh-TW/blog/contact-frequency-expectations/` | `/ja/blog/contact-frequency-expectations/` | ja |
| `/zh-TW/blog/date-planning-differences/` | `/ja/blog/date-planning-differences/` | ja |
| `/zh-TW/blog/first-conversation-questions/` | `/ja/blog/first-conversation-questions/` | ja |
| `/zh-TW/blog/household-tasks-fairly/` | `/ja/blog/household-tasks-fairly/` | ja |
| `/zh-TW/blog/long-distance-relationship-rhythm/` | `/ja/blog/long-distance-relationship-rhythm/` | ja |
| `/zh-TW/blog/mbti-preferences-four-pairs/` | `/en/blog/mbti-preferences-four-pairs/` | en |
| `/zh-TW/blog/money-conversations-together/` | `/ja/blog/money-conversations-together/` | ja |
| `/zh-TW/blog/reconnect-after-conflict/` | `/ja/blog/reconnect-after-conflict/` | ja |
| `/zh-TW/blog/relationship-conversation-start/` | `/en/blog/relationship-conversation-start/` | en |
| `/zh-TW/blog/when-mbti-result-feels-wrong/` | `/ja/blog/when-mbti-result-feels-wrong/` | ja |
