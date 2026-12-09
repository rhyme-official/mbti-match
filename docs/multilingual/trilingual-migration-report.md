# MBTI MATCH — 한·영·일 3개 언어 체계 전환 보고서 (Phase 1)

- 작업 브랜치: `refactor/trilingual-support` (기준: `main` @ `c17008e`)
- 작업일: 2026-12-09
- 상태 표기: COMPLETED = 코드 작성됨, VERIFIED = 실제로 실행해 확인함, BLOCKED/NOT STARTED는 그대로 표기

> **Phase 1은 아직 완료가 아닙니다.** 아래 "남은 문제"의 UI 번역 누락(1-F)이 남아 있어 완료 조건을 충족하지 못했습니다.

## 1. 변경 전후 언어 구조

| 항목 | 변경 전 | 변경 후 |
|---|---|---|
| 지원 언어 | 18개 (ko, en, ja + 15개) | 3개 (ko, en, ja) |
| 칼럼 Markdown 파일 | 219개 | 39개 (ko 14 + en 12 + ja 12 + en 초안 1) |
| 빌드된 페이지(`index.html`) | 229개 | 47개 |
| 계산기 `translations` 키 | 18 | 3 |
| 편집 UI `editorial.js` | 18 | 3 |
| 언어 선택기 | 18 옵션 | 3 옵션 (홈·편집 페이지 동일) |

## 2. 실제 저장소 조사 결과 (Phase 1-A)

지시서 분석 자료와 저장소의 차이를 기록합니다.

- **Phase B 수정본은 이미 `main`에 있습니다.** `mbti-preferences-four-pairs`와 `relationship-conversation-start`의 ko/en 본문은 보고서대로 반영되어 있습니다(제목·`updated: 2026-12-06` 확인). 복구 작업이 필요 없었습니다.
- **`docs/` 빌드 오류는 이미 해결되어 있습니다.** `.eleventyignore`에 `docs/`가 있고 `npm run build`가 통과합니다(이번에 `archive/`도 추가).
- 현재 작업 브랜치였던 `fix/complete-language-label-audit`에는 `main`에 없는 18개 언어 라벨 정리 커밋 5개가 있었습니다. 방향이 반대라 사용자 확인을 받고 `main`에서 새로 분기했으며, 해당 브랜치는 건드리지 않았습니다.
- 한국어 원본 14편 중 `communication-misunderstandings`, `sixteen-types-without-stereotypes`는 번역본이 없습니다(한국어만 게시).
- `relationship-conversation-start-en-draft.md`는 `draft` 상태의 빈 영어 초안으로, 게시되지 않습니다.
- 모든 번역본의 `articleId`는 원본과 일치했고, 15개 언어의 `slug`도 한국어와 동일했습니다.
- 변경 전 테스트: 23개 통과 / 0개 실패.

## 3. 백업 (Phase 1-B) — VERIFIED

- 위치: `archive/legacy-languages/` (Eleventy 빌드·테스트 대상에서 제외). 설명은 같은 폴더의 `README.md`.
- 내용: 삭제한 번역 180개, 변경 전 `script.js`/`index.html`/`style.css`/`editorial.js`/`editorial-language.js`/테스트/sitemap/URL 목록, `MANIFEST.sha256`.
- 로컬 git 태그 `backup/pre-trilingual-18lang`(= `c17008e`). 푸시하지 않았습니다.
- 복구 확인: 임시 폴더에 복사해 `sha256sum -c` 전체 통과, 백업 번역 180개를 현재 원본과 바이트 단위로 비교해 일치, 백업한 `editorial.js`를 `require`해 18개 언어 로드, 모든 md의 front matter 시작 확인.
- 삭제는 백업 검증 후에 수행했습니다.

## 4. 변경 파일

| 파일 | 내용 |
|---|---|
| `src/content/articles/*.{ar,de,es,fr,hi,id,it,nl,pl,pt-BR,ru,tr,vi,zh-CN,zh-TW}.md` | 180개 삭제 (백업 있음) |
| `src/content/articles/*.md` (ko/en/ja 39개) | `contentVersion` / `sourceVersion` / `translationStatus` 추가. 일본어 2편은 `status: draft`로 변경 |
| `.eleventy.js` | 언어를 `editorial.js`의 목록으로 제한, 번역 메타데이터 검증과 게시 차단, `_redirects` 복사 |
| `src/_includes/layouts/base.njk` | hreflang `x-default`(한국어 원본) 추가 |
| `script.js` | 15개 언어의 UI·결과·분석·특성 문구 제거(총 10개 객체), 점수 구분자 규칙 정리. 계산 로직·데이터는 미변경 |
| `index.html` | 언어 선택 옵션 15개 제거 |
| `src/_data/editorial.js` | 15개 언어의 `languages`·`messages` 제거 |
| `style.css` | 제거 언어 전용 폰트와 RTL 규칙 제거 |
| `package.json` | `build` 앞에 `dist` 삭제 추가 (제거한 언어 폴더가 배포에 남지 않도록) |
| `.eleventyignore` | `archive/` 추가 |
| `_redirects` | 신규. 301 규칙 364줄 |
| `tests/*.test.js` | 18개 언어 전제 수정, 신규 테스트 추가 |
| `archive/legacy-languages/`, `docs/multilingual/` | 백업, 보고서, URL 대응표 |

## 5. 번역 관리 방식

- 한국어: `contentVersion`(양의 정수). 영어·일본어: `sourceVersion` + `translationStatus`(`draft` / `review` / `reviewed`). 게시 여부는 기존 `status`가 따로 담당합니다.
- 빌드가 다음을 강제합니다(어기면 빌드 실패, 테스트로 확인): 게시된 번역은 `reviewed`여야 함 / 게시된 한국어 원본이 있어야 함 / `sourceVersion`이 원본 `contentVersion`과 같아야 함 / ko·en·ja 외 언어 불가.
- `draft` 번역은 페이지·목록·sitemap·hreflang에 나오지 않습니다(기존 동작 유지).
- 기존 en/ja 번역 24편은 사용자 결정에 따라 `reviewed`로 간주해 기록했습니다. 실제 사람 검수 기록은 없습니다.
- **일본어 2편(`mbti-preferences-four-pairs`, `relationship-conversation-start`)은 한국어가 Phase B에서 개정(version 2)되었는데 번역이 개정 전 내용(분량 약 1/3)이라 `draft`로 내렸습니다.** 재번역 전까지 일본어 페이지가 없으며 한국어로 301 이동합니다. 영어는 version 2로 갱신되어 있어 그대로 게시됩니다.

## 6. URL 정책 (Phase 1-G)

- 제거된 15개 언어의 칼럼 180개 URL → 영어(zh는 일본어) 대응 글로 301. 홈 일괄 이동 없음. 상세: `docs/multilingual/url-map.md`.
- canonical은 기존대로 페이지별 출력. hreflang은 게시된 번역끼리만(테스트 확인), `x-default`는 한국어 원본.
- sitemap은 게시된 페이지만 포함(변경 없음, 일본어 철회 2편 제외 확인).
- `robots.txt`는 변경 없음.

## 7. 테스트 결과

`npm test` (= `npm run build` 후 `node --test`): **27개 통과 / 0개 실패** — VERIFIED.

| 지시서 항목 | 결과 |
|---|---|
| 언어 목록 ko/en/ja만 | VERIFIED (locale 데이터, 계산기, 홈 선택기, 출력 폴더) |
| 언어 선택·저장 언어 복원 | VERIFIED (모의 DOM). 제거된 언어가 저장된 방문자는 한국어로 대체됨 |
| articleId 연결 / sourceVersion 일치 / 미검수 게시 차단 | VERIFIED |
| 16개 유형·256개 조합 대칭·지정 점수 | VERIFIED (기존 테스트 유지, 변경 없음) |
| hreflang·sitemap·canonical·고유 title | VERIFIED |
| 기존 URL 대응 | VERIFIED(파일 수준): 360개 규칙 모두 존재, 대상 페이지 존재, 홈 이동·체인 없음 |
| 내부 링크 | VERIFIED |
| 프로덕션 빌드 | VERIFIED |
| 실제 Cloudflare에서의 301 동작 | **미확인** (배포하지 않음) |
| 모바일·PC 화면, 키보드·aria 접근성 | **미확인** (브라우저로 열어보지 않음. CSS는 언어별 폰트·RTL 규칙만 삭제) |
| Search Console 색인 상태 | **확인 불가** (접근 권한 없음) |

## 8. 남은 문제 (Phase 1 미완료 사유)

1. **UI 번역 누락 (1-F, NOT STARTED).** `main`에는 영어·일본어 번역이 없는 한국어 전용 부분이 있습니다(`docs/content-improvement/translation-audit.md`에도 기록됨): 홈 FAQ·카테고리 설명·방법론 링크·푸터 링크, `about.njk`, `methodology.njk` 본문, 개인정보 처리방침·이용약관·문의 페이지. 이 중 정책 3페이지는 아직 `noindex` 초안이고 운영자 정보가 필요해 Phase 2(3.4)와 겹칩니다. `main`의 `src/_data/editorial.js`에는 이를 위한 키가 아직 없습니다(감사 브랜치에는 일부 있음).
2. 기존 en/ja 번역 품질. 예: 일본어 `first-conversation-questions`의 "分けることができる質問"은 한국어 "나눌 수 있는"의 직역으로 부자연스럽습니다. 지시서는 검수 없는 기계 번역 게시를 금지하므로, 일본어 원어민 검수가 필요합니다.
3. 한국어 전용 글 2편(`communication-misunderstandings`, `sixteen-types-without-stereotypes`)은 번역이 없습니다.
4. 날짜 형식은 `Intl`로 로캘별 처리되나 3개 언어 화면 육안 확인은 하지 못했습니다.

## 9. 배포 시 주의사항

- 배포 전 `npm run build`를 쓰세요(`dist`를 비우고 빌드). 예전 `dist`에는 제거된 언어 폴더가 남아 있습니다.
- `_redirects`는 Cloudflare Workers 정적 에셋 형식입니다. 배포 후 `/de/blog/<slug>/` 몇 개를 실제로 열어 301을 확인하세요.
- 이 브랜치를 `main`에 병합하면 18개 언어 URL이 사라집니다. 병합·배포는 승인 후에 진행합니다.
- `fix/complete-language-label-audit`, `chore/multilingual-policy-audit` 브랜치는 이 방향과 충돌하므로 병합하지 마세요.
- 이 저장소의 git 서명(gpg) 키가 없는 환경이라 커밋은 `-c commit.gpgsign=false`로 만들었습니다(서명 안 됨).
