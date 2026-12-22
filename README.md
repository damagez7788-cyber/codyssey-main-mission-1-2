# 준의 작업 보드

강준권 · 코디세이 본과정 1-2 선택 개인 미션.
해결하고 싶은 불편을 작업으로 기록하는 React SPA입니다. **Supabase 원격 CRUD를 사용하며 연결이 없을 때 로컬 데이터로 성공을 흉내 내지 않습니다.** React 화면에서 Supabase 로그인과 실제 데이터 등록·조회·수정·삭제를 확인했습니다. ChatGPT Sites에 소유자 전용으로 배포했습니다.

## 과제 목표와 확인 위치

**작업 제목 하나로 따라가는 React** · 인용문은 코디세이의 과제 목표 원문입니다.

[준의 작업 보드](https://codyssey-m12-workboard.kyeongs.chatgpt.site)에서 작업 하나를 만들고 다시 열어보는 과정을 따라 다섯 가지 과제 목표를 정리했습니다. 배포 화면은 사이트 소유자의 ChatGPT 계정으로 열 수 있습니다. 작업을 관리하려면 보드 안에서도 실습 계정으로 로그인해야 합니다. 화면에 접속하기 어려울 때는 [실제 등록·조회·수정·삭제 기록](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/evidence/browser-checks.md?plain=1#L27-L31)을 확인할 수 있습니다.

### 1. React에서 컴포넌트가 필요한 이유와 화면을 나눈 기준

> React에서 컴포넌트가 왜 필요한지, 그리고 본인이 어떤 기준으로 컴포넌트를 쪼갰는지 설명할 수 있다.

**쉽게 이해하기**

React는 입력값이 달라지면 화면에 바뀐 내용을 보여 주는 자바스크립트 도구입니다. 새 작업을 적을 때와 기존 작업을 고칠 때 같은 양식을 쓰면 제목 칸을 고칠 곳도 한 군데로 줄어듭니다.

**구현 원리**

React에서 **컴포넌트**는 버튼이나 입력 양식처럼 화면의 한 부분을 담당하는 부품입니다. 여러 화면에서 비슷한 코드를 복사해 사용하면 입력 항목이 하나만 바뀌어도 여러 곳을 고쳐야 합니다. 같은 기능을 하나의 컴포넌트로 만들면 한 곳에서 관리할 수 있습니다.

저는 **화면에서 맡은 역할과 다른 화면에서도 쓰이는지**를 기준으로 나눴습니다. 예를 들어 새 작업을 만들 때와 기존 작업을 수정할 때는 모두 제목·내용·진행 상태를 입력합니다. 그래서 두 화면에서 `ItemForm`이라는 입력 양식을 함께 쓰고, 처음에 채워 줄 내용과 저장할 때 할 일만 다르게 전달했습니다.

| 컴포넌트 | 맡은 역할 |
| --- | --- |
| `Layout` | 여러 화면에 공통으로 쓰이는 상단 메뉴와 하단 안내를 표시합니다. |
| `ItemForm` | 입력값을 검사하고 작성 중인 내용을 미리 보여줍니다. |
| `ItemList` | 작업마다 카드 한 장을 만들고 제목을 상세 화면에 연결합니다. |
| `Button`, `Input`, `StatusBadge` | 버튼, 입력칸, 진행 상태 표시를 여러 화면에서 같은 모양과 방식으로 제공합니다. |

**예시와 확인 방법**

**작업 만들기**를 열면 빈 입력칸과 **작업 저장** 버튼이 보입니다. **작업 목록**에서 기존 작업의 제목을 누르고 **작업 수정**을 선택하면 같은 양식에 저장된 내용이 채워지고 버튼은 **수정 저장**으로 바뀝니다. 두 화면에서 공통으로 쓰는 부분과 달라지는 부분을 비교할 수 있습니다.

**관련 소스코드**

- [등록·수정에 같은 양식 사용 · `src/pages/Edit.jsx` 8~9줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Edit.jsx#L8-L9)
- [공통 입력 양식과 미리보기 · `src/components/ItemForm.jsx` 4~8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/ItemForm.jsx#L4-L8)
- [버튼·입력칸·진행 상태 표시 · `src/components/UI.jsx` 2~9줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/UI.jsx#L2-L9)
- [작업별 카드 만들기 · `src/components/ItemList.jsx` 4줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/ItemList.jsx#L4)

### 2. props와 state의 차이와 상태를 관리하는 위치

> props와 state의 차이, 그리고 상태를 어디에 두었는지(상향/하향 흐름) 설명할 수 있다.

**쉽게 이해하기**

수정 화면이 양식에 건네준 원래 제목은 프롭스이고, 지금 입력 중인 제목은 양식이 기억하는 상태입니다. 위에서 받은 값을 아래에서 고친 뒤 저장을 누르면, 상위 화면이 건네준 함수를 통해 수정 내용을 위로 보냅니다.

**구현 원리**

**props(프롭스)**는 상위 컴포넌트가 하위 컴포넌트에 전달하는 값이나 함수입니다. **state(상태)**는 사용자의 행동에 따라 달라지고 React가 기억하는 값입니다.

예를 들어 ‘자재 구매하기’라는 작업을 수정할 때, 상위 화면은 저장된 작업 정보를 `initial`이라는 props로 입력 양식에 전달합니다. 입력 양식은 이 값을 출발점으로 삼아 편집 중인 내용을 `values`라는 state에 따로 기억합니다. 제목을 ‘전기 자재 구매하기’로 고쳐도 저장하기 전까지 데이터베이스의 원래 제목은 유지됩니다.

저는 **누가 그 값을 사용하는지**에 따라 상태를 둘 곳을 정했습니다. 입력값과 입력 오류는 양식인 `ItemForm`에서 관리하고, 검색어와 진행 상태 필터는 목록 화면인 `Items`에서 관리합니다. 로그인 정보는 여러 화면에서 필요하므로 화면 전체를 감싸는 `AuthProvider`에서 관리합니다.

**정보는 아래로, 저장 요청은 위로** 이어집니다. 상위 화면이 원본과 저장 함수(`onSave`)를 양식에 내려주면, 양식은 저장 버튼을 누를 때 그 함수에 수정한 값을 담아 상위 화면의 저장 기능을 실행합니다.

**예시와 확인 방법**

기존 작업에서 **작업 수정**을 누르고 제목을 바꿔 보세요. 미리보기는 즉시 바뀝니다. **수정 저장**을 누르지 않고 **작업 목록**으로 돌아가 같은 작업을 열면 원래 제목이 남아 있습니다. 편집 중인 값과 서버에 저장된 값의 차이를 확인할 수 있습니다.

**관련 소스코드**

- [원본과 저장 함수 전달 · `src/pages/Edit.jsx` 8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Edit.jsx#L8)
- [편집 상태 변경과 저장 요청 · `src/components/ItemForm.jsx` 4~8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/ItemForm.jsx#L4-L8)
- [검색어와 진행 상태 필터 · `src/pages/Items.jsx` 8~9줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Items.jsx#L8-L9)
- [여러 화면의 로그인 상태 공유 · `src/hooks/Auth.jsx` 5~12줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/hooks/Auth.jsx#L5-L12)

### 3. useEffect의 실행 시점과 데이터를 다시 요청하는 기준

> useEffect가 언제 실행되고, 어떤 의존성으로 동작하며, 데이터 요청과 어떤 관계가 있는지 설명할 수 있다.

**쉽게 이해하기**

작업을 바꾸면 서버에서 그 작업의 내용을 새로 받아야 합니다. 반면 제목 검색은 이미 받은 목록에서 찾을 수 있습니다. 이 차이가 서버에 다시 요청할 시점을 정하는 기준입니다.

**구현 원리**

**useEffect**는 React가 화면에 변경 사항을 반영한 뒤 서버에서 데이터를 가져오는 일 등을 실행하게 해 주는 기능입니다. **의존성**은 이전과 비교해서 값이 달라지면 그 일을 다시 실행하는 기준입니다.

작업 보드에서는 목록·상세·수정 화면이 공통으로 쓰는 `useResource`에 데이터 요청을 모았습니다. 처음 화면을 열면 데이터를 요청하고, 이후에는 다음 세 가지 중 하나가 바뀌면 다시 요청합니다.

| 코드에 적힌 값 | 역할과 예시 |
| --- | --- |
| `loader` | 데이터를 가져오는 함수입니다. 로그인에 쓰는 인증 정보가 바뀌면 새 정보를 사용하는 함수로 바뀝니다. |
| `key` | 무엇을 조회할지 구분합니다. 상세 화면에서는 선택한 작업의 고유 번호(ID)를 사용합니다. |
| `revision` | **다시 시도**를 누르면 숫자가 하나 늘어납니다. 같은 작업도 다시 요청할 수 있습니다. |

예를 들어 첫 작업의 응답이 도착하기 전에 다른 작업으로 이동하면 이전 응답이 뒤늦게 도착할 수 있습니다. 그래서 요청이 바뀌거나 화면을 떠날 때 이전 요청을 취소하고, 늦은 응답은 화면에 반영하지 않도록 했습니다.

**예시와 확인 방법**

**작업 목록**에서 작업 제목을 누르고 주소 끝의 작업 ID와 화면에 나온 제목을 확인합니다. 목록으로 돌아가 다른 작업을 열면 ID와 내용이 함께 달라집니다. 같은 목록에서 **제목 검색**에 글자를 입력할 때는 이미 받은 목록에서 일치하는 작업을 골라 표시하므로 글자마다 서버에 요청하지 않습니다.

**관련 소스코드**

- [실행 기준과 이전 요청 취소 · `src/hooks/useResource.js` 6~12줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/hooks/useResource.js#L6-L12)
- [작업 ID로 상세 정보 요청 · `src/pages/Detail.jsx` 7줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Detail.jsx#L7)
- [이미 받은 목록에서 검색 · `src/pages/Items.jsx` 8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Items.jsx#L8)

### 4. 데이터를 기다릴 때와 성공·실패·빈 상태를 화면에 표시하는 방법

> 비동기 흐름에서 로딩/성공/실패/빈 상태를 React UI로 어떻게 표현했는지 설명할 수 있다.

**쉽게 이해하기**

작업이 보이지 않을 때 필요한 행동은 상황마다 다릅니다. 불러오는 중이라면 기다리고, 실패했다면 다시 시도하고, 등록한 작업이 없다면 첫 작업을 만듭니다. 성공했을 때는 개수와 제목으로 확인합니다.

**구현 원리**

**비동기 요청**은 서버에 데이터를 요청하고 응답을 기다리는 동안에도 화면에서 다른 작업을 할 수 있게 하는 방식입니다. 목록에 아무것도 보이지 않을 때 사용자가 기다려야 할지, 검색 조건을 바꿔야 할지 판단할 수 있도록 네 가지 상태를 구분했습니다.

| 상태 | 작업 보드에 나타나는 내용 |
| --- | --- |
| 로딩 | 응답을 기다리는 동안 ‘작업을 불러오고 있습니다.’라고 표시합니다. |
| 성공 | 검색 조건에 맞는 작업 개수와 카드를 표시합니다. |
| 실패 | ‘요청을 확인해주세요’와 오류 원인을 표시하고 **다시 시도** 버튼을 제공합니다. |
| 빈 상태 | 조회에 성공했지만 작업이 없으면 ‘아직 등록한 작업이 없습니다.’라고 표시합니다. 검색 조건에 맞는 작업만 없을 때는 ‘검색 조건에 맞는 작업이 없습니다.’라고 안내합니다. |

요청에 실패하면 서버에 작업이 있는지 아직 알 수 없습니다. 이때 빈 목록으로 표시하면 사용자는 저장했던 작업이 사라졌다고 오해할 수 있습니다. 그래서 요청에 실패하면 다시 조회할 방법을, 조회한 결과가 비어 있으면 새 작업을 만들거나 검색 조건을 바꿀 단서를 제공합니다.

**예시와 확인 방법**

작업이 있는 목록에서 **진행 상태**를 **전체**로 선택한 뒤 **제목 검색**에 어떤 제목에도 없는 글자를 입력합니다. 검색 결과가 없다는 안내가 나오고 검색어를 지우면 카드가 다시 나타납니다. 이 과정은 조회에 성공한 뒤의 빈 상태를 확인하는 예입니다. 통신 실패 시 나타나는 오류 문구와 **다시 시도** 버튼은 아래 코드에서 확인할 수 있습니다.

**관련 소스코드**

- [요청 시작과 성공·실패 기록 · `src/hooks/useResource.js` 4~13줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/hooks/useResource.js#L4-L13)
- [상태에 따라 목록 또는 안내 선택 · `src/pages/Items.jsx` 8~9줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Items.jsx#L8-L9)
- [로딩·오류·빈 상태 안내 · `src/components/UI.jsx` 6~8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/UI.jsx#L6-L8)

### 5. 작업 만들기에서 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 이어지는 과정

> “하나의 기능”을 만들기 위해 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 어떻게 연결되는지 설명할 수 있다.

**쉽게 이해하기**

‘새 작업’을 눌러 제목을 한 글자만 적어 봅니다. 오른쪽에 바로 나타나는 글자는 편집 중인 내용입니다. 저장 후 목록을 다시 열어야 서버에도 남았는지 확인할 수 있습니다.

**구현 원리**

**라우팅**은 현재 주소에 맞는 화면을 선택하는 일이고, **렌더링**은 현재 값에 맞춰 화면에 무엇을 보여줄지 React가 계산하는 과정입니다. 작업을 만들 때는 다음 순서로 연결됩니다.

1. **라우팅** — 로그인한 사용자가 **작업 만들기**를 누르면 주소가 `/items/new`로 바뀝니다. React Router가 이 주소에 연결된 `Edit` 화면을 선택합니다.
2. **컴포넌트** — `Edit`은 `ItemForm`을 불러와 입력칸과 미리보기를 함께 표시합니다.
3. **상태** — `useState`로 제목과 내용은 빈 값, 진행 상태는 ‘아이디어’로 기억합니다.
4. **이벤트** — 제목에 ‘자재 재고 관리’를 입력하면 `onChange`에 연결된 함수가 입력값을 읽고 `setValues`로 상태를 바꿉니다.
5. **렌더링** — React가 바뀐 상태로 화면을 다시 계산합니다. 입력칸과 미리보기가 같은 제목 값을 사용하므로 양쪽에 ‘자재 재고 관리’가 나타납니다.

**미리보기는 입력하는 순간에 바뀌고, 서버에는 저장 버튼을 누른 뒤에 기록됩니다.** 저장할 때는 제목과 내용을 검사하고, 입력이 유효하면 로그인한 사용자의 ID를 붙여 Supabase에 등록을 요청합니다. 데이터베이스는 사용자별 접근 규칙으로 본인 소유의 작업만 저장하고 읽을 수 있도록 제한합니다. 저장에 성공하면 새 작업의 ID로 상세 화면을 열고 저장된 내용을 다시 조회합니다.

**예시와 확인 방법**

1. 로그인 후 **작업 만들기**를 선택합니다.
2. **작업 제목**에 ‘자재 재고 관리’, **어떤 문제를 해결하나요?**에 ‘현장에서 사용하는 자재의 남은 수량을 확인하고 싶습니다.’를 입력합니다.
3. **진행 상태**를 **진행 중**으로 바꾸고 미리보기의 제목·내용·진행 상태가 일치하는지 확인합니다.
4. **작업 저장**을 누르면 상세 화면으로 이동합니다. 이 화면에서 새로고침한 뒤에도 저장한 내용이 표시되는지 확인합니다.

[배포 화면에서 로그인부터 등록·재조회·수정·삭제까지 확인한 기록](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/evidence/browser-checks.md?plain=1#L27-L31)

**관련 소스코드**

- [주소별 화면 선택과 로그인 확인 · `src/main.jsx` 3~4줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/main.jsx#L3-L4)
- [입력·상태 변경·미리보기 · `src/components/ItemForm.jsx` 4~8줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/components/ItemForm.jsx#L4-L8)
- [저장 요청과 상세 화면 이동 · `src/pages/Edit.jsx` 9줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Edit.jsx#L9)
- [Supabase 연결 · `src/lib/api.js` 1~2줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/lib/api.js#L1-L2)
- [상세 조회와 등록 요청 · `src/lib/client.js` 29~33줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/lib/client.js#L29-L33)
- [사용자별 데이터 접근 규칙 · `supabase/schema.sql` 10~15줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/supabase/schema.sql#L10-L15)
- [저장한 작업의 상세 화면 · `src/pages/Detail.jsx` 7~10줄](https://github.com/damagez7788-cyber/codyssey-main-mission-1-2/blob/main/src/pages/Detail.jsx#L7-L10)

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
