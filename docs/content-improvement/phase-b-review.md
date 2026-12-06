# MBTI MATCH — 콘텐츠 개선 Phase B 결과 보고서

- 작업 일자: 2026-12-06
- 기준 문서: `docs/content-improvement/phase-a-analysis.md`
- 범위: `mbti-preferences-four-pairs`, `relationship-conversation-start`의 한국어·영어 본문
- 상태: 로컬 파일 수정과 검증까지만 수행했습니다. 커밋, 푸시, PR 생성, 배포는 하지 않았습니다.

---

## 0. 먼저 확인해야 할 사항 (차단 이슈)

**저장소 루트에서 `npm test`(= `npm run build` 후 테스트)가 현재 실패합니다. 원인은 이번 콘텐츠 수정이 아니라 `docs/` 폴더의 Markdown 파일입니다.**

- Eleventy는 입력 폴더가 `.`이고 `md` 형식을 처리하므로 `docs/content-improvement/*.md`도 페이지로 렌더링하려 합니다.
- Phase A 보고서(`phase-a-analysis.md`) 430행 근처에 Nunjucks 구문처럼 보이는 문자열이 있어 빌드가 `expected variable end` 오류로 중단됩니다. 이 오류는 Phase A 보고서를 저장한 시점부터 있었던 것이며, 제가 Phase A에서 놓친 문제입니다.
- 설령 이 문자열을 고쳐도, `docs/`의 Markdown은 레이아웃 없이 `dist/docs/...`로 출력되고 `<title>`이 없어서 "모든 HTML 페이지에 고유한 title이 있어야 한다"는 기존 테스트에 걸릴 가능성이 높습니다. 이 보고서(`phase-b-review.md`)도 같은 영향을 받습니다. (이 보고서 본문에는 해당 구문을 쓰지 않았습니다.)
- 이를 해결하려면 허용 범위 밖의 변경이 필요합니다. 가장 작은 해결책은 저장소 루트에 `.eleventyignore` 파일을 만들어 `docs/`를 제외하는 것입니다(또는 `.eleventy.js`에 ignore 설정 추가). **승인 없이 적용하지 않았습니다.**
- 그래서 콘텐츠 검증은 `docs/`를 제외한 **임시 복사본**(`/tmp`)에서 `npm test`를 실행해 수행했고, 검증 후 복사본은 삭제했습니다. 저장소의 `dist/`는 변경하지 않았습니다.

---

## 1. 수정한 파일 목록

| 파일 | 내용 |
|---|---|
| `src/content/articles/mbti-preferences-four-pairs.md` | 한국어 본문·메타데이터 재작성 |
| `src/content/articles/mbti-preferences-four-pairs.en.md` | 영어 본문·메타데이터 재작성 |
| `src/content/articles/relationship-conversation-start.md` | 한국어 본문·메타데이터 재작성 |
| `src/content/articles/relationship-conversation-start.en.md` | 영어 본문·메타데이터 재작성 |
| `tests/site.test.js` | 238번째 줄 한 줄만 변경 (대화 글의 새 한국어 제목에 맞춤) |
| `docs/content-improvement/phase-b-review.md` | 이 보고서 (신규) |

그 외 추적 파일(다른 16개 언어 번역, 코드, CSS, JS, 설정, 다른 칼럼)은 변경하지 않았습니다. `git diff --name-only`로 위 5개 파일만 변경됐음을 확인했고, 다른 언어 파일 변경 여부도 확인했습니다(변경 없음).

---

## 2. 변경 전후 제목 및 메타데이터

### 2.1 `mbti-preferences-four-pairs`

| 항목 | 변경 전 | 변경 후 |
|---|---|---|
| title (ko) | MBTI 네 가지 선호 지표를 관계에서 이해하는 방법 | E/I·S/N·T/F·J/P, 관계에서 오해가 생기는 순간으로 읽는 MBTI 선호 지표 (지시서 지정 문구) |
| description (ko) | E/I, S/N, T/F, J/P 선호를 성격의 우열이 아닌 서로 다른 정보 처리와 선택 방식의 관점에서 살펴봅니다. | E/I, S/N, T/F, J/P가 각각 무엇을 묻는 지표인지, 일상에서 어떤 오해로 이어지기 쉬운지, 상대에게 어떻게 물어볼 수 있는지 상황별로 정리했습니다. (지시서 지정 문구) |
| summary (ko) | 네 가지 선호 지표는 사람을 구분하는 꼬리표가 아니라, 서로 편안한 대화와 선택 방식을 알아가는 질문의 소재가 될 수 있습니다. | 네 가지 선호 지표는 사람을 구분하는 꼬리표가 아니라, 같은 상황을 서로 다르게 읽게 되는 지점을 짚어 보고 상대에게 물어볼 질문을 찾는 출발점입니다. |
| title (en) | Understanding the Four MBTI Preference Pairs in Relationships | The Four MBTI Preference Pairs and the Everyday Misunderstandings Around Them |
| description (en) | Explore E/I, S/N, T/F, and J/P as different ways of processing information and making choices—not as a ranking of personality traits. | What E/I, S/N, T/F, and J/P actually describe, where each one tends to be misread in daily life, and how to ask a partner or friend about it instead of guessing. |
| summary (en) | The four preference pairs are not labels that define people. They can be prompts… | The four preference pairs are not labels for sorting people. They point to places where two people can read the same moment differently, and they suggest questions worth asking. |
| updated | 2026-11-01 | 2026-12-06 |

### 2.2 `relationship-conversation-start`

| 항목 | 변경 전 | 변경 후 |
|---|---|---|
| title (ko) | MBTI를 관계를 이해하는 대화의 출발점으로 활용하는 법 | MBTI로 상대를 짐작하기 전에: 추측을 질문으로 바꾸는 대화법 (지시서 지정 문구) |
| description (ko) | MBTI 유형을 관계의 정답처럼 받아들이지 않고 서로의 경험을 묻고 이해하는 참고 자료로 활용하는 방법을 소개합니다. | 유형으로 짐작한 상대의 모습을 단정 대신 질문으로 바꾸는 순서와 문장 예시, 실제 대화로 확인하는 방법을 소개합니다. (지시서 지정 문구) |
| summary (ko) | MBTI는 상대를 완전히 설명하는 답이 아닙니다. 유형에서 떠올린 차이를 실제 대화와 확인 가능한 행동으로 연결해보세요. | MBTI 유형은 상대를 설명하는 결론이 아니라 확인해 볼 가설입니다. 짐작을 질문으로 바꾸고, 들은 내용을 확인하고, 작은 실험으로 이어가는 순서를 소개합니다. |
| title (en) | How to Use MBTI as a Starting Point for Understanding Relationships | Before You Guess From Their Type: Turning MBTI Assumptions Into Questions |
| description (en) | Learn how to use MBTI as a reference for asking about and understanding each other’s experiences… | Treat an MBTI type as a hypothesis rather than a verdict: swap assumptions for questions, check what you hear, and try small experiments together. |
| summary (en) | MBTI is not a complete explanation of another person… | An MBTI type is not a conclusion about another person. It is a hypothesis you can check. Here is a sequence for turning a guess into a question, confirming what you hear, and trying one small change. |
| updated | 2026-10-25 | 2026-12-06 |

### 2.3 지시서에 명시되지 않았지만 함께 바꾼 메타데이터

- `summary`, `keyPoints`, `toc`의 제목: Phase A 설계(4장과 5장의 keyPoints 재설계)에 따라 새 본문 구조에 맞췄습니다. 지시서의 수정 허용 파일 안의 변경이며, 승인 범위 해석에 이견이 있으면 알려 주세요.
- 변경하지 않은 항목: `articleId`, `slug`, `language`, `category`, `date`, `status`, `featured`, `image`, `imageAlt`, `author`, `related`, `references`, `calculatorCta`. 각 파일의 diff에서 이 키들이 변경 목록에 나오지 않음을 확인했습니다.
- 영어 제목은 두 글 모두 직역이 아니라 영어권 독자에게 자연스러운 표현으로 작성했습니다. 영어 선호 지표 글 제목은 독립 검수에서 "they cause"가 인과를 단정한다는 지적을 받아 "Around Them"으로 고쳤습니다.

---

## 3. 콘텐츠별 주요 개선 사항

### 3.1 `mbti-preferences-four-pairs` (선호 지표)

- **구조**: 도입(같은 상황, 다른 반응) → 기본 관점 → 네 쌍 요약표 → E/I·S/N → T/F·J/P → 같은 글자라도 다른 이유 → 차이 노트. H2 6개이며 TOC와 `h2 id`가 일치합니다(기존 id 4개 유지, 신규 2개: `four-pairs-at-a-glance`, `same-letter-different-people`).
- **지표별 구성**: 각 지표를 정확한 정의 → 가상의 일상 장면 → 흔한 오해 → 확인 질문 순서로 정리했습니다. 장면은 모두 "(가상)"으로 표시했습니다.
- **정의 구분**: E/I는 주의와 에너지를 바깥/내면 어느 쪽으로 먼저 향하는지, S/N은 정보를 받아들이고 주목하는 방식, T/F는 판단·결정에서 먼저 고려하는 기준, J/P는 외부 세계에 접근하고 생활을 조직하는 선호로 서술했습니다. T/F를 감정의 유무로, J/P를 책임감이나 성실성으로 설명하지 않고, 그렇게 읽는 것이 오해라고 명시했습니다.
- **독립 검수 반영**: T/F 장면을 "T는 해결, F는 위로"로 읽힐 수 있는 친구 상담 장면에서 "같은 결정(이직 제안)을 두 가지 기준으로 보는" 장면으로 교체했습니다. 위로 vs 해결은 T/F와 별개의 확인 사항이라고 분리했습니다. E/I 정의를 "사람과 있을 때/혼자 있을 때"에 한정하지 않고 바깥/내면 지향으로 넓혔습니다.
- **실천 도구**: "차이 노트"(상황 고르기 → 각자 한 줄 → 다음에 시도할 조율 정하기)와 가상 작성 예시 표.
- **영어 J/P 설명**: 영어권 독자가 "Judging = judgmental"로 오해하기 쉬워 이를 따로 짚었습니다(한국어는 "판단/인식"과 T/F의 "판단" 혼동을 짚음). 서로 다른 언어 특성에 맞춘 차이이며 핵심 주장은 같습니다.

### 3.2 `relationship-conversation-start` (대화의 출발점)

- **구조**: 도입(유형으로 쉽게 단정하는 순간) → 가설이라는 관점 → 단정을 질문으로(변환표, 질문 3개) → 5단계와 가상 대화 → 관찰·영향·바람 → MBTI가 도움이 되지 않는 상황 → 이번 주 실천 과제. H2 6개이며 TOC와 `h2 id`가 일치합니다(기존 id 4개 유지, 신규 2개: `conversation-steps`, `try-this-week`).
- **핵심 개념**: 가설 → 질문 → 확인 → 작은 실험의 흐름을 본문과 가상 대화(단계 번호 표시)에 반영했습니다.
- **기존 질문 3개 유지 및 발전**: 각 질문에 "언제 묻나 / 어떤 답이 나올 수 있나 / 이어갈 말"과 관련 칼럼 링크를 추가했습니다.
- **추가한 현실 문제**: 상대가 MBTI에 관심이 없을 때, 유형이 변명·낙인이 될 때, 유형으로 설명할 수 없는 문제(반복되는 무시·통제, 안전 문제).
- **독립 검수 반영**: 가상 대화에 실제 열린 질문 추가, "상대가 그 화제 자체를 원하지 않으면 멈춘다"를 명확히 하고 일상 언어로 바꿔 묻는 것은 대화를 이어갈 의향이 있을 때로 한정, 3번째 질문의 모호한 주어를 명확히, 질문 2의 후속 문장을 두 가지 답에 맞게 분리, 영어의 대비 문장 오류 수정.
- **사이트 허브 역할**: 본문에서 7개 칼럼과 서비스 소개로 연결해 시나리오 글로 안내하고, 같은 시나리오를 중복 서술하지 않았습니다.

### 3.3 기존 칼럼과의 중복 점검

- 같은 개념을 다루는 형제 글(`date-planning-differences`, `comfort-or-solutions`, `alone-time-together-time`, `reconnect-after-conflict`)의 문장을 그대로 가져오지 않았습니다. 예를 들어 날짜 계획 글의 "토요일 오후 만남, 저녁 식당 예약" 예시와 갈등 후 대화 글의 "출발 직전 약속 시간 변경" 예시는 쓰지 않고 다른 장면으로 작성했습니다.
- 그러나 관찰·영향·바람 틀은 `reconnect-after-conflict`와 같은 개념이며, 이 글에서는 일상의 마찰용으로 요약하고 갈등 후 대화는 링크로 넘겼습니다. 개념 자체의 중복은 의도된 것입니다.

---

## 4. 기존 핵심 메시지 보존 여부

| 기존 핵심 메시지 | 보존 | 위치 |
|---|---|---|
| 선호는 능력이나 가치의 우열이 아닌 차이 | 보존 | 선호 지표 글 "먼저 손이 가는 쪽" 섹션, keyPoints |
| 한쪽 선호도 상황에 따라 반대쪽 방식을 쓸 수 있다 | 보존 | 같은 글 기본 관점, "같은 글자라도 사람마다" 섹션 |
| 유형으로 예측하지 말고 실제로 물어본다 | 보존·강화 | 지표별 확인 질문, 차이 노트 |
| "미리 정할 일과 그날 정할 일을 나눈다"(J/P), "두 기준을 말로 확인한다"(T/F) | 보존 | J/P·T/F 섹션 (예시 문장은 형제 글과 겹치지 않게 새로 작성) |
| 유형 설명은 참고 자료이고 점수만으로 관계를 결론 내릴 수 없다 | 보존 | 대화 글 첫 섹션 |
| 추측을 질문으로 바꾸고 실제 경험을 듣는다 | 보존·강화 | 변환표, 5단계 |
| 질문 예시 3개 | 보존·발전 | 대화 글 "질문 3가지와 그다음에 할 말" (3번째 질문은 모호한 주어를 고치기 위해 문장 일부 수정) |
| 관찰·영향·바람, 의도를 유형만으로 추측하지 않는다 | 보존·예문 추가 | 대화 글 관찰·영향·바람 섹션 |
| 같은 유형도 다르고 다른 선호도 조율 가능, 유형 외 요인 | 보존 | "MBTI가 도움이 되지 않는 상황", "같은 글자라도 사람마다" |
| 결과는 평가나 관계 결정이 아닌 보조 도구 | 보존 | 대화 글 첫 섹션, 가설 프레임 전체 |

---

## 5. 한국어·영어 동기화 검수 결과

두 언어는 직역하지 않고 각각 독립적으로 작성했습니다. 아래는 정렬 여부입니다.

| 항목 | 결과 |
|---|---|
| 핵심 주장 | 일치 |
| 정보 정확성 (지표 정의, 오해 구분) | 일치. 영어는 "Judging/Perceiving"의 일상 의미 오해를 추가로 설명(독자 언어 차이에 따른 보완) |
| 설명 깊이 | 일치 (같은 섹션, 같은 수의 지표별 장면·오해·질문) |
| 사례의 기능 | 일치. 장면의 세부는 영어권 독자에게 자연스럽게 바꿈(예: 이름 지민·도윤 ↔ Maya·Dev, 대화 문장) |
| 실천 도구 | 일치 (차이 노트, 변환표, 질문 3개와 후속 문장, 5단계, 가상 대화, 관찰·영향·바람 예문, 이번 주 과제) |
| TOC 전체 흐름 | 일치 (두 언어 모두 H2 6개, id 동일) |
| 내부 링크 목적 | **한 가지 차이**: 한국어 대화 글은 첫 섹션에서 `/about/`(서비스 소개)로 링크하지만, 영어 대화 글은 링크하지 않습니다. `about.njk`가 한국어 전용이라 영어 독자에게 도움이 되지 않기 때문입니다. 영어 본문은 점수 설명을 글 안에서 직접 하고 있습니다. |
| 분량 | 한국어 선호 지표 약 3,980자, 대화 약 3,930자(공백 제외, 최종 값). 영어는 각 약 8,760자·8,270자(약 1,860·1,790단어, 마크업 포함)로 한국어와 같은 깊이 |

영어 문장 자연스러움은 독립 검수에서 한 차례 지적(`middle` → `middle ground`, 대비 문장 반전, "stand for" 표현)을 받아 수정했습니다.

---

## 6. 내부 링크 검증 결과

모든 링크 대상은 실제 존재하는 게시 글입니다(각 `.md`/`.en.md`가 `status: published`). 빌드 결과에서 내부 링크가 실제 파일로 해석되는지 기존 테스트("internal links in generated pages resolve to built files")가 통과했습니다.

| 글 | 링크 (한국어 / 영어 경로 접두사 `/en` 차이만 있음) | 지시서 요구 대응 |
|---|---|---|
| 선호 지표 | `/blog/alone-time-together-time/` | E/I → 개인 시간 ✔ |
| | `/blog/comfort-or-solutions/` | T/F → 위로·해결 ✔ |
| | `/blog/date-planning-differences/` | J/P → 일정 조율 ✔ |
| | `/blog/when-mbti-result-feels-wrong/` | 개인차 ✔ |
| | `/blog/relationship-conversation-start/` | 마무리 ✔ |
| 대화의 출발점 | `/blog/date-planning-differences/` | 일정 조율 ✔ |
| | `/blog/comfort-or-solutions/` | 위로와 해결 ✔ |
| | `/blog/alone-time-together-time/` | 개인 시간 ✔ |
| | `/blog/reconnect-after-conflict/` | 갈등 후 대화 ✔ |
| | `/blog/first-conversation-questions/` | 첫 대화 ✔ |
| | `/blog/when-mbti-result-feels-wrong/` | MBTI 개인차 ✔ |
| | `/blog/mbti-preferences-four-pairs/` | 선호 지표 ✔ |
| | `/about/` (한국어만) | 궁합 점수 설명 (영어는 5장 참고) |

- 영어 본문의 링크는 `/en/blog/<slug>/` 형식으로 작성했습니다. 영어 번역이 존재하는 모든 대상 글(`*.en.md`)을 확인했습니다.
- `related` 프런트매터는 변경하지 않았습니다. 두 글의 `related`는 여전히 서로만 가리킵니다(미해결 사항 참고).

---

## 7. 품질 평가표

### 7.1 평가 방법과 한계

- 평가는 별도 에이전트(코드 리뷰 성격의 독립 검토자)가 두 차례 수행했습니다. 1차는 수정 직후, 2차는 1차 지적을 반영한 뒤입니다. **사람 편집자의 검수가 아니라 AI 검수이며 외부 지표로 측정한 값이 아닙니다.** 2차 검수 후 지적된 마지막 두 가지 경미한 사항(영어의 "four letters in MBTI" 표현, 질문 2의 후속 문장)은 반영했으나 그 뒤에는 재검수하지 않았습니다.
- 85점 이상이라는 목표는 점수만으로 판단하지 않았습니다. 1차 검수에서 78~83점이었고, 내용상 지적 사항(개념 오해 소지, 시연의 빈틈)을 실제로 고친 뒤 2차 검수에서 89~91점이 나왔습니다.

### 7.2 점수

| 평가 항목 | 배점 | 선호 지표 (ko) | 선호 지표 (en) | 대화 (ko) | 대화 (en) |
|---|---:|---:|---:|---:|---:|
| 독창성과 차별성 | 25 | 21 | 21 | 21 | 21 |
| 실질적인 정보 가치 | 25 | 23 | 23 | 22 | 22 |
| 논리적 구성과 가독성 | 20 | 19 | 18 | 19 | 19 |
| 정확성과 신뢰성 | 15 | 14 | 13 | 14 | 14 |
| SEO 및 검색 의도 충족 | 15 | 14 | 14 | 14 | 14 |
| **총점** | **100** | **91** | **89** | **90** | **90** |

- 참고: Phase A의 수정 전 점수는 선호 지표 49점, 대화 55점이었습니다(Phase A 6장, 편집자 관점의 주관 평가). 두 평가는 평가자가 달라 직접 비교할 수 없습니다.
- 독립 검수자가 남긴 감점 사유: 일상적인 장면 소재라 독창성 만점에는 못 미침, 영어 선호 지표 글의 "four letters in MBTI" 표현(이후 수정).

### 7.3 필수 통과 조건

| 조건 | 결과 |
|---|---|
| 기존 핵심 메시지 유지 | 통과 (4장) |
| 구체적인 사례와 실천 방법 포함 | 통과 |
| 사실 오류 및 과장 없음 | 통과(독립 검수 2차에서 차단 이슈 없음). 통계·연구 인용 없음. 비유(주로 쓰는 손)는 공식 설명이 아니라고 명시 |
| 영어본과 한국어본의 핵심 정보 일치 | 통과 (5장) |
| 내부 링크 정상 작동 | 통과 (6장) |
| 기존 URL과 다국어 연결 유지 | 통과 (아래 8장) |

---

## 8. 빌드 및 테스트 결과

| 검증 | 결과 |
|---|---|
| Git diff에 허용된 파일만 포함 | 통과. 변경: 콘텐츠 4개 + `tests/site.test.js`. 새 파일: `docs/` |
| 다른 16개 언어 파일 변경 없음 | 통과 |
| Frontmatter 필수 필드와 보호 필드 | 통과. 보호 필드(`articleId`, `slug`, `language`, `category`, `date`, `status`, `featured`, `calculatorCta`, `related`, `references`, `author`, `image`, `imageAlt`)가 diff에 나타나지 않음. `updated` = `"2026-12-06"` |
| H2 id와 TOC 연결 | 통과 (4개 파일 모두 TOC id 순서와 `h2 id`가 일치) |
| Nunjucks 충돌 문자열 | 본문에 Nunjucks 변수·태그·주석 시작 기호(중괄호 조합)가 없음을 확인 |
| 제목 변경에 따른 테스트 | 필요했음. 기존 테스트가 대화 글의 옛 한국어 제목을 검사해, `tests/site.test.js` 238번째 줄의 `<h1>` 문자열만 새 제목으로 변경 |
| 초기 빌드 오류 (YAML) | 영어 TOC 항목의 콜론(`Saying it concretely: observation, impact, request`)이 YAML 오류를 일으켜 큰따옴표로 감쌈. 이후 해소 |
| 저장소 루트의 `npm test` | **실패** (0장의 `docs/` 이슈) |
| `docs/` 제외 임시 복사본에서 `npm test` | **통과, 18개 테스트 중 18개 성공, 실패 0** (최종 수정 후 재실행) |
| 렌더링 확인 | 표 2개(선호 지표 글, 4행·5행)와 1개(대화 글), 인용문 2개(대화 글), hreflang 18개, 수정일 2026-12-06 표시 확인 |
| `dist/` | 저장소의 `dist/`는 건드리지 않음 (빌드가 중단되어 파일을 쓰지 못함) |

---

## 9. 발견된 문제와 미해결 사항

1. **빌드 차단 이슈(0장)**: `docs/`의 Markdown이 Eleventy 빌드에 포함됩니다. `.eleventyignore`로 `docs/`를 제외하는 방안의 승인이 필요합니다. 배포 파이프라인이 `npm run build`를 쓴다면 이 상태로는 빌드가 실패합니다.
2. **다른 16개 언어 번역본은 구 버전**: 같은 `articleId`의 번역본(`hreflang`으로 연결)이 새 한국어·영어 글과 제목·구조·내용이 다릅니다. 수정일도 갱신하지 않았습니다. 사이트가 "같은 글의 번역"이라고 선언하고 있으므로 Phase C에서 처리 방식을 결정해야 합니다.
3. **`related` 미변경**: Phase A는 확장을 제안했으나 이번 지시서에 명시가 없어 바꾸지 않았습니다. 본문 인라인 링크로 연결은 충분히 확보됐지만, 하단 관련 칼럼 카드는 여전히 서로만 가리킵니다.
4. **영어 대화 글에 `/about/` 링크 없음**: 한국어 전용 페이지라서입니다(5장). 영어 About 페이지가 생기면 추가할 수 있습니다.
5. **한국어 분량이 Phase A 가이드(약 2,500~3,500자)를 약간 초과**: 선호 지표 약 3,980자, 대화 약 3,930자. 반복이나 분량 늘리기를 위한 문장은 없다고 판단했으나, 편집자 판단으로 줄일 수 있습니다.
6. **읽는 시간 표시**: 사이트 공통 계산식(텍스트 500자당 1분)이 언어 구분 없이 적용되어 한국어는 약 10분, 영어는 약 19~20분으로 표시됩니다. 실제 읽는 시간과 차이가 클 수 있으나 레이아웃·필터는 이번 범위 밖입니다.
7. **참고 자료(`references`) 비어 있음**: 출처 확인이 필요한 사실 주장을 쓰지 않았습니다. Myers & Briggs Foundation 사이트는 접속이 403으로 차단되어 확인하지 못했으므로 어떤 출처도 추가하지 않았습니다.
8. **사람 편집자 검수 미실시**: 한국어 자연스러움과 어조는 AI 검수와 자체 점검만 거쳤습니다. 가상 사례의 현실감과 톤은 사람이 한 번 읽어 보는 것이 좋습니다.
9. **잔여 영어 초안 파일**: `relationship-conversation-start-en-draft.md`는 이번에도 그대로 둡니다.
10. **사이트 수준 항목은 미착수**: 다른 칼럼의 얇은 분량, 빈 `types` 카테고리, 작성자·About 정보 등(Phase A 1.8).

---

## 10. Phase C에서 필요한 작업 (제안)

승인 필요 항목과 권장 순서입니다.

1. **빌드 차단 해소**: `.eleventyignore`(또는 설정)로 `docs/` 제외 후 저장소 루트에서 `npm test` 통과 확인. 이 단계가 선행되어야 합니다.
2. **다국어 동기화 결정**: (a) 한국어·영어 외 16개 언어 번역본을 새 구조로 갱신, (b) 번역 갱신 전까지의 임시 처리 정책, (c) 번역 품질을 검수할 수 있는 언어 범위를 정합니다. 번역본에는 한글이 포함되면 테스트가 실패한다는 제약이 있습니다.
3. **`related` 확장 여부 결정** 후 반영 (Phase A 제안: 대화 글에 `reconnect-after-conflict`, `comfort-or-solutions` 등 최대 3개).
4. **사람 편집자 최종 검수**(한국어 어조, 가상 사례).
5. **형제 칼럼에서 두 글로 되돌아가는 링크 추가 여부 결정**(다른 콘텐츠 파일 수정이므로 별도 승인).
6. **사이트 수준 개선(Phase A 1.8)**: 나머지 10개 칼럼의 분량·구조 보강, `types` 카테고리 콘텐츠, About 페이지의 운영 주체·편집 원칙 보강.
7. **커밋·푸시·배포**는 승인 후 별도로 진행합니다.
