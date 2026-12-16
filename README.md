# 준의 작업 보드

강준권 · 코디세이 본과정 1-2 선택 개인 미션.
해결하고 싶은 불편을 작업으로 기록하는 React SPA입니다. **Supabase 원격 CRUD를 사용하며 연결이 없을 때 로컬 데이터로 성공을 흉내 내지 않습니다.** React 화면에서 Supabase 로그인과 실제 데이터 등록·조회·수정·삭제를 확인했습니다. ChatGPT Sites에 소유자 전용으로 배포했습니다.

## 과제 목표와 확인 위치

아래는 과제에서 연습하는 내용을 구현과 실행 기록에 연결한 설명입니다. 각 항목 끝에서 평가자에게 보여줄 자료를 바로 열 수 있습니다.

### 1. React에서 입력과 화면이 함께 바뀌는 원리

작업 제목을 입력하면 React가 현재 입력값을 상태에 기억하고 그 값으로 미리보기를 다시 그립니다. 부모 화면은 수정할 원본과 저장 동작을 속성(props)으로 입력 폼에 전달합니다.

**평가자에게 보여줄 곳**

작업 만들기 화면에서 제목을 입력하고 미리보기 제목이 따라 바뀌는 것을 보여줍니다. [입력·미리보기](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/ItemForm.jsx) · [화면 경로](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/main.jsx)

### 2. 로그인한 사용자의 작업만 저장하고 읽기

등록·조회·수정·삭제는 Supabase에 요청합니다. 로그인 정보로 사용자를 확인하고 DB의 행 수준 보안(RLS)으로 각자 소유한 작업에만 접근하도록 제한합니다.

**평가자에게 보여줄 곳**

실습 계정으로 로그인해 표본 작업을 등록하고 다시 열어봅니다. 실제 원격 DB 확인 기록을 이어서 보여줍니다. [원격 API](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/lib/api.js) · [소유자 정책](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/supabase/schema.sql) · [실제 로그인·등록~삭제](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/evidence/browser-checks.md?plain=1#L27-L31)

### 3. 로딩·빈 목록·실패를 구분하기

응답을 기다리는 중에는 로딩, 조회는 성공했지만 작업이 없으면 빈 목록, 요청 자체가 실패하면 오류를 표시합니다. 화면이 바뀌면 이전 요청을 정리해 늦게 도착한 응답이 새 화면을 덮어쓰는 일을 줄입니다.

**평가자에게 보여줄 곳**

목록 화면과 공통 상태 표시 코드를 같이 보여줍니다. [요청 상태와 정리](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/hooks/useResource.js) · [공통 안내 UI](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/UI.jsx)

## 실행

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm build
```

install은 잠금 파일 버전으로 의존성을 설치, dev는 Vite 개발 서버 실행, test는 표준 Node 자동 검사, build는 배포용 dist 생성입니다. 터미널의 Local 주소를 브라우저에서 엽니다. Ctrl+C로 서버를 종료합니다. 검사에서 pass는 통과, fail은 실패이며 build 성공은 실제 원격 저장 성공이나 외부 배포 완료와 다릅니다. Node 20.19 이상 또는 22.12 이상이 필요하며 검증 버전은 evidence에 기록합니다.

## Supabase 준비 — 기존 업무 서버와 분리

1. 새 학습용 Supabase 프로젝트를 준비합니다. 약관·비용 조건과 가입은 계정 소유자가 확인합니다.
2. SQL Editor에서 supabase/schema.sql을 실행합니다. 기존 테이블을 삭제·변경하지 않는 새 테이블 정의입니다. 이미 같은 테이블이 있으면 실패하므로 이름과 기존 자료를 먼저 확인합니다.
3. Auth에서 학습용 이메일 계정을 준비합니다. 익명 쓰기 공개 정책은 사용하지 않습니다.
4. .env.example을 .env로 복사하고 VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY를 설정합니다. 공개용 anon 또는 publishable 키만 사용하며 service_role·secret 키는 브라우저에 넣으면 안 됩니다. .env는 Git에서 제외합니다.
5. 서버를 다시 실행한 뒤 로그인 → 목록 → 등록 → 상세 → 수정 → 삭제를 실제 원격 DB와 대조합니다.

브라우저용 VITE 변수는 빌드 결과에서 볼 수 있습니다. 공개용 키도 소스에 직접 적지 않지만 **비밀키를 VITE 변수로 감추는 것은 불가능**합니다. 보호는 사용자 인증과 서버의 RLS 정책이 담당합니다. 표본 개인 작업만 입력하고 고객 정보는 사용하지 않습니다. 세션은 탭 sessionStorage에 저장하고 로그아웃 때 삭제합니다. 토큰 갱신은 구현하지 않아 만료 시 다시 로그인해야 합니다. 실제 운영 인증 제품으로 주장하지 않습니다.

## 구조와 화면

pages(경로 화면), components(공통 UI), hooks(인증·요청 상태), lib(원격 API·검증)를 분리합니다. React와 React DOM, React Router, Vite만 직접 의존합니다. 설치 확정 버전은 pnpm-lock.yaml에 고정됩니다.

경로는 /, /login, /about, /items, /items/new, /items/:id, /items/:id/edit 및 NotFound입니다. 공통 Layout이 헤더·메뉴·바닥글을 제공하며 핵심 CRUD는 로그인 보호를 적용합니다. 직접 주소 접속을 위해 배포 서버에 SPA fallback이 필요합니다. public/_redirects는 Netlify 호환 예시이며 다른 호스팅에서는 해당 서비스 규칙을 적용합니다.

재사용 컴포넌트는 Button,Input,TextArea,Card,Loading,ErrorState,EmptyState,StatusBadge,Notice,Layout,ItemList,ItemForm입니다. 모두 표시나 동작을 바꾸는 props를 받습니다. useResource는 데이터·로딩·오류를 함께 관리하고 경로 이동 시 요청을 취소해 오래된 응답이 새 화면을 덮어쓰지 않게 합니다.

이벤트→상태→렌더링 예시: (1) 검색·필터→visible 목록 변경, (2) 입력→미리보기 변경, (3) 저장→busy·오류 또는 상세 이동, (4) 삭제 클릭→확정 UI 열림, (5) API 결과→Loading/Error/Empty/목록 변경. 모든 핵심 데이터 조회 화면은 공통 상태 UI를 사용합니다. 저장 중 버튼을 막고 입력 오류는 필드 근처에 보여줍니다.

## 검증 범위

Node 테스트의 transport는 모의 응답이며 실제 원격 성공 증거가 아닙니다. 입력·API 경로/메서드·인증 헤더·실패·빈 상세를 검사합니다. 로컬 화면·빌드는 evidence에서 확인합니다. [React 화면의 Supabase 검증 결과](evidence/browser-checks.md#supabase-실제-연동-확인)에서 로그인 및 원격 CRUD 기록을 확인할 수 있습니다.

- GitHub 저장소: [코디세이 본과정 1-2](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2).
- 배포 URL: [준의 작업 보드](https://codyssey-m12-workboard.kyeongs.chatgpt.site). 사이트 소유자의 ChatGPT 로그인 후 접속할 수 있습니다.
- 실제 원격 DB: [저장·재조회 및 접근 정책 확인](evidence/supabase-storage.md). 배포된 React 화면에서 실제 Supabase 로그인·등록·조회·수정·삭제까지 확인했습니다.

참고: https://react.dev/learn · https://supabase.com/docs/guides/api · https://supabase.com/docs/guides/database/postgres/row-level-security
학습 질문: props와 state의 차이는? useEffect의 의존성이 바뀌면 무엇이 일어나는가? 로딩과 데이터 없음은 왜 나누는가? 공개 API 키만으로 내 자료가 보호되지 않는 이유는?

## React에서 화면이 바뀌는 원리

Props는 부모가 자식에게 넘기는 읽기 전용 입력입니다. Edit가 ItemForm에 넘기는 initial·onSave와 Items가 ItemList에 넘기는 목록이 예입니다. State는 시간이 지나면서 바뀌어 화면을 다시 그리는 값입니다. 한 컴포넌트만 쓰는 입력값·오류·저장 중 상태는 ItemForm에, 목록 필터와 표시 목록은 Items에 두고, 여러 경로가 함께 쓰는 로그인 정보만 AuthProvider로 올립니다. 같은 값을 props와 state에 각각 저장하는 대신, 편집 시작 시 전달받은 원본에서 폼의 편집값을 시작합니다.

useEffect는 React가 렌더 결과를 화면에 반영한 뒤 부수 효과를 실행하기 위한 훅입니다. useResource는 최초 호출과 의존 값이 바뀔 때 데이터를 다시 요청합니다. Detail에서 작업 ID가 바뀌면 기존 요청을 정리하고 새 ID를 불러옵니다. 컴포넌트가 사라질 때도 정리 함수가 호출됩니다. 화면에 보여줄 검색 결과 같은 파생 값은 입력에서 계산하고 효과로 복제하지 않습니다.

| 위치 | 책임 또는 확인 방법 |
| --- | --- |
| src/main.jsx, src/pages | 경로별 화면 선택. 홈 → 작업 목록 → 생성·상세·수정 → 소개 및 잘못된 경로 |
| src/hooks/Auth.jsx | Supabase 세션 구독과 해제, 로그인 상태 공유 |
| src/hooks/useResource.js | 요청의 로딩·성공·오류 상태, 이전 요청 정리 |
| src/components/ItemForm.jsx | 입력·검증·미리보기·저장 이벤트. 저장 시 첫 오류 입력으로 이동 |
| src/components/ItemList.jsx와 UI.jsx | 목록과 상태 표시를 분리. 실제 공통 컴포넌트는 UI.jsx의 이름과 props를 사용 |
| src/lib/api.js, supabase/schema.sql | 데이터 요청과 각 사용자 소유 행에 적용되는 접근 정책 |

등록 시 입력 → ItemForm 검증 → 저장 요청 → 상세 화면에서 결과 조회 순으로 진행합니다. 삭제는 상세 화면의 확인 단계 → Supabase 삭제 → 목록 이동 후 재조회 순으로 확인합니다. 로딩에는 진행 안내, 빈 상태에는 비었다는 안내, 실패 시에는 원인과 가능한 재시도, 성공 시에는 새 목록·상세 화면으로 상태를 확인합니다. 화면별 실제 확인 기록과 데이터베이스 연결 기록은 [브라우저 확인](evidence/browser-checks.md)과 [Supabase 확인](evidence/supabase-storage.md)에 있습니다. 기밀 계정 대신 본인의 테스트 계정을 사용합니다. 로컬에서 Supabase 연결이 비어 있거나 배포 후 설정이 인식되지 않으면 Vite 환경변수와 재빌드 여부를 먼저 확인합니다.

## Supabase를 선택한 이유와 실제 연결 오류 해결

한 실습 프로젝트에서 PostgreSQL, 사용자 로그인(Auth), REST 호출과 사용자별 행 수준 권한(RLS)을 같이 제공하므로 선택했습니다. 정적 React 배포에서도 별도 API 서버를 운영하지 않고 표준 HTTP로 실제 저장·재조회를 할 수 있습니다. localStorage는 다른 브라우저와 공유되는 원격 저장과 사용자별 서버 권한을 보여줄 수 없어 이 요구에 맞지 않았습니다. 화면의 로그인 검사와 별개로 work_items의 접근을 Supabase 소유자 정책에서 강제합니다. 프런트엔드는 공개 연결용 키만 사용합니다.

**실제 재현한 설정 오류**는 브라우저에서 로그인 버튼을 눌렀을 때 보인 “Supabase 연결 설정이 없습니다”입니다. 초기 로컬 확인에서 Vite에 Supabase 프로젝트 URL과 공개 키가 설정돼 있지 않은 것이 원인이었습니다. 프로젝트 설정에서 URL과 공개 키를 확보해 Vite 빌드 변수로 지정하고 개발 서버를 다시 시작했습니다. 배포용 번들도 다시 빌드한 뒤 브라우저에서 로그인 → 등록 → 상세 조회 → 수정 → 삭제를 확인했습니다. 서버·브라우저 오류 예를 자동 테스트와 구분해 [실제 브라우저 기록](evidence/browser-checks.md#supabase-실제-연동-확인), [원격 DB 검증](evidence/supabase-storage.md)에 연결합니다. 테스트의 응답 401은 인증 오류 처리를 확인하려고 만든 조건입니다.
