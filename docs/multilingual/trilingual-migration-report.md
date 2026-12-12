# MBTI MATCH — 한·영·일 3개 언어 체계 전환 보고서 (Phase 1)

## 작업 개요

- 작업 브랜치: `refactor/trilingual-support` (기준: `main` @ `c17008e`)
- 이번 후속 작업의 시작 커밋: `93d551f` (`git log main..HEAD`: `3ac4966`, `eaccb40`, `837369f`, `973683a`, `93d551f`)
- 후속 작업 내용: 홈 카테고리 카드 번역 수정, PC·모바일 브라우저 검증, 접근성 점검, 자동화 테스트 추가, 백업·URL 대응표 대조, 이 보고서 갱신
- 작업 브랜치 `refactor/trilingual-support`만 `origin`에 푸시했습니다(백업 태그는 푸시하지 않음). Pull Request, `main` 병합, 운영 배포, Cloudflare·Search Console·AdSense 변경은 하지 않았습니다.

### 상태 표기

| 표기 | 의미 |
|---|---|
| `VERIFIED` | 실제로 실행해 확인함 |
| `IMPLEMENTED` | 코드에 구현했지만 충분한 실제 검증은 끝나지 않음 |
| `PENDING` | 아직 수행하지 않음 |
| `BLOCKED` | 외부 권한이나 환경 문제로 진행할 수 없음 |

### 최종 구분

| 구분 | 내용 |
|---|---|
| 1. 코드상 구현 완료 | 3개 언어 구조, 번역 버전 게이트, 영문 고정 라벨, FAQ·정적 페이지·카테고리 카드 번역, `_redirects`, CI 설정(`.github/workflows/ci.yml`) |
| 2. 실제 테스트·브라우저 검증 완료 | `npm ci` → `npm run build` → `npm test`(37개) → `npm run test:browser`(52개) 통과. 아래 11개 항목의 `VERIFIED` 표시 |
| 3. 운영 환경에서 별도 확인 필요 | Cloudflare 실제 301 동작, Search Console 색인, AdSense 스크립트 로딩, GitHub Actions 실행, 영어·일본어 사람 검수 |

**Phase 1 완료 여부: 코드·로컬 검증 기준으로는 완료. 단, "11. 남은 문제"의 항목(사람 검수, Cloudflare 301, Search Console)이 남아 있으므로 운영 반영 가능 상태는 아닙니다.** 이전 보고서가 완료 조건 미충족 사유로 든 UI 번역 누락(1-F)은 해소되었고 브라우저에서 확인했습니다.

---

## 1. 최초 18개 언어에서 ko/en/ja로 전환한 배경과 목적 — VERIFIED

| 항목 | 변경 전 | 변경 후 |
|---|---|---|
| 지원 언어 | 18개 (ko, en, ja + 15개) | 3개 (ko, en, ja) |
| 칼럼 Markdown | 219개 | 39개 (ko 14 + en 12 + ja 12 + en 초안 1) |
| 빌드된 페이지(`index.html`) | 229개 | 47개 (`en/` 12, `ja/` 10) |
| 계산기 `translations` / `editorial.js` | 18 / 18 | 3 / 3 |
| 언어 선택기 | 18 옵션 | 3 옵션 (홈·편집 페이지 동일) |

- 목적: 사람이 검수하지 않은 15개 언어의 번역을 유지하기보다, 한국어 원본을 기준으로 영어·일본어만 버전 관리와 검수 기준을 갖추고 운영하기 위함입니다. 15개 언어는 삭제가 아니라 백업(6번)과 301 이동(8번)으로 정리했습니다.
- 한국어 원본 14편 중 `communication-misunderstandings`, `sixteen-types-without-stereotypes`는 번역본이 없어 한국어만 게시됩니다. `relationship-conversation-start-en-draft.md`는 `draft`인 빈 영어 초안이며 게시되지 않습니다.

## 2. `fix/complete-language-label-audit`에서 이어받은 수정사항 — VERIFIED / IMPLEMENTED

`93d551f`에서 이 브랜치의 ko/en/ja 작업을 label-audit 브랜치(`3ac4966`, `eaccb40`) 위로 옮겨 다음을 보존했습니다. 해당 브랜치 자체는 변경하지 않았습니다.

| 이어받은 항목 | 상태 | 확인 방법 |
|---|---|---|
| 영문 고정 라벨(`data-language-lock="en"`) | VERIFIED | 3번 참고 |
| FAQ 번역 | VERIFIED | 단위 테스트 + 브라우저(홈 6개 조합) |
| twitter 메타데이터 | VERIFIED | 단위 테스트 |
| CI 설정 (`.github/workflows/ci.yml`: `npm ci`, build, test, locale 데이터 확인) | VERIFIED | 푸시 후 GitHub Actions에서 Node 20으로 성공(11번 참고). 로컬 검증은 Node 24 |
| 테스트 개선 | VERIFIED | `npm test` 37개 통과 |

## 3. 영문 고정 라벨의 유지와 검증 — VERIFIED

- `EDITORIAL`, `FAQ`, `16 MBTI TYPES`, `HOW IT WORKS`, `YOUR RESULT` 등 섹션 라벨은 `lang="en" dir="ltr" data-language-lock="en"`로 고정되어 번역 루프에서 제외됩니다(`script.js`, `src/assets/editorial-language.js`).
- 단위 테스트가 빌드 결과의 라벨에 잠금 속성이 있는지 확인합니다.
- 브라우저 테스트(`tests/browser/browser.spec.mjs`)가 6개 조합(ko/en/ja × PC/모바일)에서 라벨이 8개 이상이며 ASCII 영문, `lang="en"`, `dir="ltr"`인지 확인하고, `ko → en → ja → ko → ja → en`으로 전환한 뒤에도 영어로 유지되는지 확인합니다.

## 4. FAQ 및 정적 페이지 번역 구현 — VERIFIED

- 구현: `src/_data/pageMessages.js`(정적 페이지 문구), `src/_data/editorial.js`(홈·편집 UI), `src/assets/editorial-language.js`(`data-editorial-i18n`·`data-i18n` 적용), `index.html`의 홈 FAQ·링크.
- 대상: About, Methodology, Contact, Privacy Policy, Terms, 홈 FAQ·푸터 링크, 카테고리 카드.
- 브라우저 확인: 5개 정적 페이지 × 3개 언어 × PC/모바일(30개 조합)에서 영어·일본어에 번역되지 않은 한글이 없고, `<html lang>`이 `ko-KR`/`en-US`/`ja-JP`로 설정되며, `dir`은 `ltr`이고, 언어 선택기 값이 저장 언어와 일치합니다. 이동·새로고침 후에도 선택 언어가 유지됩니다.
- **카테고리 카드 수정(이번 작업)**: 이전에는 `index.html`의 카드 설명 `<p>`에 번역 키가 없어 영어·일본어에서도 한국어로 보였습니다. `<p data-editorial-i18n="{{ category.translationKey }}Description">`를 추가해 제목과 같은 방식으로 `editorial.js`의 기존 `category*Description` 키(ko/en/ja 모두 존재)에 연결했습니다. CSS로 숨기지 않았으며, 새 번역 문구는 추가하지 않았습니다.
- 정책 3페이지(개인정보 처리방침·이용약관·문의)의 en/ja 번역은 구현·표시 확인만 했고 법률 검토나 운영자 정보 확인은 하지 않았습니다(11번).

## 5. 콘텐츠 번역 버전 관리 방식 — VERIFIED

- 한국어 원본: `contentVersion`(양의 정수). 영어·일본어: `sourceVersion` + `translationStatus`(`draft` / `review` / `reviewed`). 게시 여부는 기존 `status`가 담당합니다.
- `.eleventy.js`가 빌드 시 강제하며 어기면 빌드가 실패합니다(단위 테스트로 확인): 게시된 번역은 `reviewed`여야 함, 게시된 한국어 원본이 있어야 함, `sourceVersion`이 원본 `contentVersion`과 같아야 함, ko·en·ja 외 언어 불가.
- `draft` 번역은 페이지·목록·sitemap·hreflang에 나오지 않습니다.
- **현재 상태(front matter 집계)**: `translationStatus: reviewed` 22편(en 12 + ja 10), `draft` 3편(ja 2편 + 빈 영어 초안 1). 한국어 원본이 기준 언어이며 영어·일본어는 원본 `contentVersion`과 `sourceVersion`이 일치할 때만 게시됩니다.
- **`reviewed`의 의미**: 게시 중인 en/ja 번역 22편은 이전 작업의 결정에 따라 `reviewed`로 기록되어 있으나 **실제 사람 검수 기록은 없습니다.** 검수일을 알 수 없으므로 `reviewedAt` 필드는 추가하지 않았습니다. 사람 검수는 미해결 항목입니다.

## 6. 기존 15개 언어 콘텐츠의 백업과 정리 내역 — VERIFIED

- 위치: `archive/legacy-languages/` (`.eleventyignore`로 빌드·테스트에서 제외). 이번 작업에서 이 폴더의 파일과 태그는 수정·삭제·재생성하지 않았습니다.
- 이번 작업에서 다시 실행한 검증:

| 검증 | 결과 |
|---|---|
| `sha256sum -c MANIFEST.sha256` | 204개 전부 OK, 불일치 0 |
| `archive/legacy-languages/content/` 파일 수 | 180개 (12편 × 15개 언어) |
| 백업 180개 vs 태그 시점 커밋 `eaccb40`의 동일 파일(git blob 해시) | 180개 모두 일치 |
| `src/content/articles/`에 남은 15개 언어 파일 | 0개 |
| `dist/`에 남은 15개 언어 폴더 | 없음 |
| 로컬 태그 `backup/pre-trilingual-18lang` | `c17008e` (= `main`, `origin/main`과 동일), 현재 브랜치의 조상 |
| 로컬 태그 `backup/pre-trilingual-18lang-audit-branch` | `eaccb40` (`SOURCE_COMMIT.txt`와 일치), 현재 브랜치의 조상 |

- 태그는 로컬에만 있으며 푸시하지 않았습니다(원격 보존이 필요하면 별도 승인 후 푸시).
- 복구 방법은 `archive/legacy-languages/README.md`에 있습니다.

### 파일 구분

| 구분 | 대상 |
|---|---|
| 유지 | `script.js`, `index.html`, `style.css`, `src/`(ko/en/ja 콘텐츠 포함), `.eleventy.js`, `.github/workflows/ci.yml`, `tests/*.test.js` |
| 삭제 | `src/content/articles/*.{ar,de,es,fr,hi,id,it,nl,pl,pt-BR,ru,tr,vi,zh-CN,zh-TW}.md` 180개(백업 있음), 15개 언어의 UI·폰트·RTL 규칙 |
| 보관 | `archive/legacy-languages/` 전체 (번역 180개 + 변경 전 소스 스냅샷 + `MANIFEST.sha256`) |
| 신규 | `_redirects`, `docs/multilingual/`, `archive/legacy-languages/`, `src/_data/pageMessages.js`, `tests/browser/browser.spec.mjs`, `docs/multilingual/screenshots/` |

## 7. 철회한 일본어 콘텐츠 2편의 상태 — VERIFIED

- 대상: `mbti-preferences-four-pairs.ja.md`, `relationship-conversation-start.ja.md`. 한국어 원본이 version 2로 개정되었으나 번역이 개정 전 내용이라 `status: draft`로 내렸습니다.
- 현재: 일본어 페이지·sitemap·hreflang에서 제외됩니다. `/ja/blog/<slug>/`는 한국어 `/blog/<slug>/`로 301 이동하도록 `_redirects`에 4줄(슬래시 유무) 있습니다. 해당 규칙의 대상 페이지가 `dist/`에 존재함을 확인했습니다.
- 이번 작업에서 재번역하지 않았습니다. 재번역은 미해결 항목입니다.

## 8. URL 301 대응표와 SEO 설정

### 파일 수준 — VERIFIED (이번 작업에서 `_redirects`, `url-map.md`, 백업, `dist/`를 스크립트로 대조)

| 검증 | 결과 |
|---|---|
| `_redirects` 규칙 수 | 364줄 (15개 언어 × 12편 × 슬래시 유무 360줄 + 일본어 철회분 4줄) |
| 15개 언어 × 12편의 URL(슬래시 있음·없음)이 모두 규칙에 있는가 | 누락 0 |
| 중복 출발 URL / 301이 아닌 규칙 / 슬래시 유무 간 대상 불일치 / 리디렉션 체인·루프 | 모두 0 |
| 모든 대상 URL이 `dist/`에 실제 페이지로 존재하는가 | 예 |
| 대상 언어 분포 (슬래시 형태 기준 182개) | en 160, ja 20, ko 2(일본어 철회분). zh-CN/zh-TW는 일본어 우선 |
| `url-map.md` 표 182행 vs `_redirects` | 불일치 0, 표에 없는 규칙 0 |
| 변경 전 URL 목록(`urls-before.txt`)의 15개 언어 URL | 180개 — 대응표의 180개와 수가 일치 |

- 대응표에 수정할 내용이 없어 `url-map.md`는 변경하지 않았습니다.
- 홈으로의 일괄 이동은 없습니다.
- SEO — VERIFIED: 단위 테스트에 더해 `dist/` 47개 페이지를 스크립트로 직접 점검했습니다(점검 스크립트는 저장소에 포함하지 않음). 모든 페이지에 canonical이 있고 자기 URL과 일치, hreflang 태그 132개의 대상 페이지가 모두 존재하며 값은 ko/en/ja/`x-default`뿐, `x-default`는 한국어 원본, sitemap 44개는 모두 실제 페이지이고 `noindex` 3페이지(Contact·Privacy·Terms)는 sitemap에서 제외, 나머지 색인 대상은 모두 sitemap에 포함. 일본어 철회 2편은 hreflang·sitemap에 없음. 문제 0건. `robots.txt`는 변경 없음.

### 운영 환경 — BLOCKED

- 실제 Cloudflare에서의 301 동작: **미확인** (배포하지 않음). 배포 후 `/de/blog/<slug>/` 등 몇 개를 열어 301과 대상 URL을 확인해야 합니다.
- Search Console 색인 상태: **확인 불가** (접근 권한 없음).

## 9. 계산기 번역과 기능 검증 결과 — VERIFIED

- 이 계산기는 질문·선택지·이전/다음·진행률 방식이 아니라 두 개의 MBTI 선택 → "궁합 알아보기" → 결과 화면 → "다시 선택하기" 구조입니다. 또한 공유 버튼은 구현되어 있지 않습니다. 따라서 질문·진행률·공유 검증은 해당 없음이며 아래 대응 기능을 검증했습니다.
- 단위 테스트(`tests/calculator.test.js`, 9개): 16개 유형, **256개 궁합 조합 대칭**, 지정 점수, 3개 언어 구조·언어 간 계산 불변성 — 통과(변경 없음, 이번 작업에서 계산 로직·데이터는 수정하지 않음).
- 브라우저(ko/en/ja × PC/모바일 6개 조합, ENFP × ISTJ): 선택 → 결과 표시, 총점 = 세 부분 점수 합(0 초과 100 이하), 공통점 목록 존재, 빈 제목·버튼 없음, 영어·일본어 결과에 한글 없음, 가로 넘침 없음, 결과 화면에서 언어를 바꿔도 같은 유형·점수 유지, 다시 선택하기로 복귀.
- 푸터 정보 모달(6개 조합): 열기, 번역된 내용, 닫기 버튼의 `aria-label` 번역.

## 10. 모바일·PC 브라우저 및 접근성 검증 결과

### 환경

- 도구: `playwright-core@1.65.0`(devDependency로 추가, 브라우저 다운로드 없음) + 이미 설치되어 있던 Chromium(리비전 1254). Playwright 전체 패키지나 다른 브라우저는 설치하지 않았습니다.
- viewport: PC 1440×900, 모바일 390×844. 정적 서버로 `dist/`를 서빙.
- 이 환경에 한글·일본어 폰트가 없어 스크린샷이 두부(□)로 나오므로 검증용으로 시스템 패키지 `fonts-noto-cjk`를 설치했습니다(저장소 변경 아님). 폰트가 없으면 줄바꿈·넘침 검증이 실제와 달라지므로 설치 후 모든 결과를 다시 만들었습니다.
- Chromium만 사용했습니다. Safari(WebKit)·Firefox와 실제 모바일 기기는 확인하지 않았습니다 — PENDING.

### 결과 (`npm run test:browser`: 52개 통과 / 0개 실패 — VERIFIED)

| 대상 | ko PC | ko 모바일 | en PC | en 모바일 | ja PC | ja 모바일 |
|---|---|---|---|---|---|---|
| 홈(카테고리 카드·16개 유형·지표·관계 관점·칼럼·FAQ·푸터) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| 계산기 흐름(선택→결과→언어 변경→재시작) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| 푸터 모달 | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| About / Methodology / Contact / Privacy / Terms (각 5개) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |

각 조합에서 다음을 자동 확인했습니다: 영어·일본어 화면에 번역되지 않은 한글 없음, 번역 키 요소의 빈 문자열 없음, 가로 스크롤 없음(`scrollWidth ≤ clientWidth`), 콘솔 오류·페이지 오류·실패한 요청·4xx 없음, 접근성 이름, 중복 `id`, 깨진 `aria-*` 참조, `lang`/`dir`.

추가 테스트: 언어 전환 후 카테고리 문구 교체(`ko→en→ja→ko→ja→en`), 새로고침·페이지 이동 후 언어 유지, 키보드 Tab 순서와 포커스 링, 홈·정적 페이지·칼럼 허브의 모든 내부 링크 200 응답.

별도 스크립트로 모든 요소를 훑어 뷰포트 밖으로 나가는 요소와 잘린 텍스트(`overflow:hidden` 넘침, `text-overflow: ellipsis`)를 확인했습니다. 7개 화면(홈, 5개 정적 페이지, 칼럼 허브) + 결과 화면 × 6개 조합에서 의도된 `.visually-hidden` 외에는 없었습니다(이 스크립트는 저장소에 포함하지 않음).

### 키보드·접근성

| 항목 | 결과 |
|---|---|
| Tab 순서(언어 선택기 → 내 MBTI → 상대 MBTI → 궁합 버튼) | VERIFIED |
| Tab으로 이동한 16개 위치 모두 포커스 링 표시 | VERIFIED |
| 키보드만으로 선택 → 결과 → 재시작 | VERIFIED |
| 모달: Enter로 열기, 포커스 이동, Esc로 닫기, 열었던 버튼으로 포커스 복귀 | VERIFIED (수정 후, 아래 F2) |
| 버튼·링크·select·summary 접근성 이름 | VERIFIED (36개 화면 점검, 문제 0) |
| 이미지 대체 텍스트 | 해당 없음 — 사이트에 `<img>`가 없음 |
| `lang` 속성 | VERIFIED — `ko-KR`/`en-US`/`ja-JP`. 영문 고정 라벨은 `lang="en"` |
| `dir` | VERIFIED — 모두 `ltr`(RTL 언어 제거됨) |
| 스크린 리더(NVDA·VoiceOver 등) 실사용, 색 대비 측정 | PENDING — 확인하지 않음 |

### 발견된 문제

| ID | 심각도 | 내용 | 수정 |
|---|---|---|---|
| F1 | 높음 | 영어·일본어 홈 카테고리 카드 설명이 한국어로 표시됨 | 수정함(4번). 회귀 테스트 추가 |
| F2 | 중간 | 정보 모달에 `role="dialog"`·`aria-modal`·제목 연결이 없고, 열 때 포커스가 모달로 이동하지 않으며 닫아도 원래 버튼으로 돌아오지 않음 | 수정함: `index.html`에 `role="dialog" aria-modal="true"`, `script.js`에서 첫 제목에 `aria-labelledby` 연결·포커스 이동·복귀. 회귀 테스트 추가 |
| F3 | 낮음 | 영어 홈 소제목 "differences in emotional expression"만 소문자로 시작 | 수정함(`script.js` 한 줄, 대소문자만 변경) |
| F4 | 낮음 | 푸터 링크·인라인 텍스트 링크의 클릭 영역 높이가 약 17–23px로 WCAG 2.2 2.5.8(최소 24px) 권장보다 작음. 가로 넘침·겹침은 없음 | **미수정** — 디자인 변경이 필요해 범위 밖 |
| F5 | 낮음 | 영어 "Differences in Life Rhythm" 등 일부 대소문자 표기가 다른 소제목과 불일치 | **미수정** — 번역 문구 검수 때 함께 처리 |
| F6 | 정보 | 영어·일본어 홈에서 번역본이 없는 칼럼 카드는 한국어 원문(`lang="ko"`)으로 표시되고 안내 문구가 붙음 | 의도된 동작(번역 게이트 정책). 테스트에서 허용 |
| F7 | 정보 | AdSense 스크립트는 테스트 환경에서 의도적으로 차단함 | 운영 환경 확인 필요 |
| F8 | 낮음 | 영어·일본어 정적 페이지에서 `og:title`이 한국어로 남고 `twitter:title`/`twitter:description`은 번역되지 않음(`<title>`과 `description`은 정상). 언어 전환 스크립트가 해당 태그를 갱신하지 않았음 | 수정함: `src/assets/editorial-language.js`가 `og:title`, `twitter:title`, `twitter:description`도 갱신. 브라우저 테스트가 `<title>`·description·og·twitter 전 항목에서 en/ja 한글 잔존을 검사(수정을 되돌리면 정적 페이지 en/ja 테스트가 실패함을 확인). 단, 크롤러는 JS를 실행하지 않으므로 SNS 미리보기는 정적 HTML(한국어)을 사용함 — 언어별 정적 메타는 구조상 범위 밖 |

### 스크린샷

- 위치: `docs/multilingual/screenshots/` — `home-{ko,en,ja}-{pc,mobile}.png`(전체 페이지), `result-{ko,en,ja}-{pc,mobile}.png`(결과 화면) 12장.
- 정적 페이지 스크린샷은 용량 때문에 저장소에 포함하지 않았습니다. `SCREENSHOT_DIR=<경로> npm run test:browser`로 다시 생성할 수 있습니다(홈·결과·정적 페이지 42장).

## 11. 남은 문제와 외부 확인이 필요한 항목

| 항목 | 상태 | 비고 |
|---|---|---|
| 영어·일본어 번역의 사람(원어민) 검수 | PENDING | `reviewed`는 기록상의 값이며 실제 검수가 아님. `reviewedAt`은 알 수 없어 입력하지 않음. 예: 일본어 `first-conversation-questions`의 "分けることができる質問"은 한국어 직역으로 부자연스러움 |
| 일본어 철회 2편 재번역 후 재검수 | PENDING | 이번 작업 범위 밖. 재게시 시 `_redirects` 4줄 제거 |
| 한국어 전용 글 2편(`communication-misunderstandings`, `sixteen-types-without-stereotypes`)의 번역 | PENDING | Phase 2 이후 판단 |
| 정책 3페이지(개인정보 처리방침·이용약관·문의)의 내용·운영자 정보 | PENDING | 번역 표시만 확인. 현재 세 페이지는 `noindex`이며 본문이 "초안·게시 보류"로 표시되어 있어 AdSense 승인 전에 실제 운영자 정보로 대체·게시해야 함(Phase 2 범위, 이번 작업에서 변경하지 않음) |
| Cloudflare 실제 301 동작 | BLOCKED | 배포·권한 없음 |
| Search Console 색인 상태 | BLOCKED | 접근 권한 없음 |
| GitHub Actions에서 CI 실행 | VERIFIED(일부) | 브랜치 푸시 후 CI 워크플로(`npm ci` → build → `npm test` → locale 데이터 확인)가 Node 20에서 성공함(`b1ed26c`, run 48913350840). CI는 `npm run test:browser`를 실행하지 않으므로 브라우저 테스트는 CI에서 검증되지 않음(Chromium 설치 단계 필요) |
| 백업 태그 원격 보존 | PENDING | 로컬 태그뿐. 푸시는 승인 후 |
| 다른 브라우저(WebKit·Firefox)·실기기, 스크린 리더, 색 대비 | PENDING | Chromium 에뮬레이션만 수행 |
| 칼럼 상세 페이지(en/ja)의 브라우저 레이아웃 점검 | PENDING | 이번 검증은 홈·정적 페이지·계산기 중심. 상세 페이지는 링크 200 응답과 기존 단위 테스트만 확인 |
| F4(클릭 영역 크기), F5(대소문자) | PENDING | 위 표 참고 |
| `fix/complete-language-label-audit`, `chore/multilingual-policy-audit` 브랜치 | 주의 | 이 방향과 충돌하므로 병합하지 말 것 |

## 테스트 실행 결과

깨끗한 환경(`node_modules`, `dist` 삭제 후, Node v24.21.0)에서 실행했습니다.

| 순서 | 명령 | 결과 |
|---|---|---|
| 1 | `npm ci` | 성공, 취약점 0 |
| 2 | `npm run build` | 성공, 49개 파일 생성 |
| 3 | `npm test` | **37개 통과 / 0개 실패** (이전 36개 + 홈 카테고리 카드 연결 테스트 1개) |
| 4 | `npm run test:browser` | **52개 통과 / 0개 실패** |
| 5 | `dist/` 검증 | 홈·정적 페이지·허브의 내부 링크 전부 200(브라우저 테스트), `_redirects`·`url-map.md`·백업·태그 대조(6, 8번) 통과 |

- 회귀 검증: 카테고리 카드 수정을 임시로 되돌리고 브라우저 테스트를 실행하면 영어·일본어 홈·모달·언어 전환 테스트 10개가 실패함을 확인한 뒤 복원했습니다.
- 추가된 테스트: `tests/site.test.js`(홈 카테고리 카드의 제목·설명이 ko/en/ja 사전에 연결되고 en/ja 문구가 비어 있지 않으며 한글이 없음), `tests/browser/browser.spec.mjs`(4–10번의 브라우저 검증, `<title>`·메타 번역 검사 포함). 브라우저 테스트는 `node --test` 기본 탐색 대상이 아니므로 `npm test`와 CI에는 영향이 없고 `npm run test:browser`로 따로 실행합니다.
- 실행하지 않은 검증: GitHub Actions, 운영 환경(Cloudflare), Chromium 외 브라우저.

## 변경된 주요 파일 (이번 후속 작업)

| 파일 | 내용 |
|---|---|
| `index.html` | 카테고리 카드 설명에 번역 키 추가, 모달에 `role="dialog" aria-modal="true"` |
| `src/assets/editorial-language.js` | 정적 페이지의 `og:title`·`twitter:*` 메타도 언어 전환 시 갱신 |
| `script.js` | 모달 제목 연결·포커스 이동·복귀, 영어 소제목 대소문자 1건 |
| `tests/site.test.js` | 홈 카테고리 카드 번역 연결 테스트 |
| `tests/browser/browser.spec.mjs` | 신규 브라우저 테스트 52개 |
| `package.json`, `package-lock.json` | `playwright-core` devDependency, `test:browser` 스크립트 |
| `docs/multilingual/trilingual-migration-report.md` | 이 보고서 |
| `docs/multilingual/screenshots/` | 스크린샷 12장 |

`index.html`·`script.js`는 CRLF 줄바꿈이며 그대로 유지했습니다.

## 배포 시 주의사항

- 배포 전 `npm run build`를 쓰세요(`dist`를 비우고 빌드). 예전 `dist`에는 제거된 언어 폴더가 남아 있습니다.
- `_redirects`는 Cloudflare Workers 정적 에셋 형식입니다. 배포 후 301을 직접 확인하세요.
- 이 브랜치를 `main`에 병합하면 18개 언어 URL이 사라집니다. 병합·배포는 승인 후에 진행합니다.
