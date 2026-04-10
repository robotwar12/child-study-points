# Kid Points MVP 구현 계획

## 1. 목표

Stitch 산출물(`_1`, `_2`, `_3`)과 `docs/STITCH_DEVELOPMENT_GUIDE.md`를 기준으로,
**Next.js App Router + TypeScript + Tailwind** 구조의
**한국어 모바일 웹앱 MVP**를 구현한다.

최종 결과물은 반드시 아래 **2개 페이지**만 가진다.

1. **부모 관리 페이지**
2. **자녀 조회 페이지**

구현 원칙:
- Stitch 원본의 **화면 구조와 분위기**를 최대한 유지한다.
- 새 디자인을 만들지 않는다.
- 기능은 MVP 범위 안에서만 구현한다.
- 컴포넌트 분리보다 **디자인 일치와 실제 완성 가능성**을 우선한다.
- 복잡한 전역 상태 라이브러리나 과한 아키텍처는 쓰지 않는다.
- 1인 개발자가 빠르게 완성 가능한 구조를 우선한다.

---

## 2. Stitch 화면 역할 정리

### `_1`
- **부모 관리 화면 위에 뜨는 자녀 추가 바텀시트 상태**로 사용한다.
- 별도 페이지로 만들지 않는다.
- 핵심 역할:
  - 아이 이름 입력
  - 자녀 추가 액션
  - scrim + bottom sheet + handle 구조 유지

### `_2`
- **자녀 조회 페이지(읽기 전용)** 의 베이스로 사용한다.
- 핵심 역할:
  - 자녀 이름 표시
  - 총 포인트 표시
  - 포인트 내역 읽기 전용 목록 표시
  - 입력/수정/삭제 UI 제거

### `_3`
- **부모 관리 페이지 메인 화면** 베이스로 사용한다.
- 핵심 역할:
  - 선택된 자녀 정보 표시
  - 총 포인트 표시
  - 포인트 적립/차감 등록
  - 포인트 내역 수정/삭제
  - 포인트 내역 목록 조회
  - `_1` 시트를 여는 진입점 제공

---

## 3. 최종 페이지 매핑

### 부모 관리 페이지
구성 기준:
- 메인 구조는 **`_3`** 사용
- 자녀 추가 상태는 **`_1`** 흡수

포함 기능:
- 자녀 선택
- 자녀 추가
- 현재 총 포인트 표시
- 포인트 적립 등록
- 포인트 차감 등록
- 포인트 내역 수정
- 포인트 내역 삭제
- 포인트 내역 목록 조회

디자인 기준:
- hero 카드는 가장 중요한 흰색 카드로 유지
- 입력 폼은 hero보다 한 단계 낮은 레이어 사용
- 내역은 divider 대신 카드 간 간격으로 분리
- 상단 헤더는 반투명 + blur 느낌 유지

### 자녀 조회 페이지
구성 기준:
- 메인 구조는 **`_2`** 사용

포함 기능:
- 읽기 전용
- 자녀 이름 표시
- 현재 총 포인트 표시
- 포인트 내역 목록 조회

디자인 기준:
- 단순 조회 흐름 유지
- 입력/수정/삭제 기능 제거
- hero + 리스트 카드 흐름을 Stitch 구조에 맞게 유지

---

## 4. 데이터 구조 계획

기본 데이터 모델:

```ts
interface Child {
  id: string;
  name: string;
}

interface PointHistory {
  id: string;
  childId: string;
  date: string;
  amount: number;
  description: string;
}
```

설명:
- `children`: 자녀 목록
- `pointHistories`: 포인트 내역 목록
- `amount > 0`: 적립
- `amount < 0`: 차감
- `description`은 UI에 내역 제목을 보여주기 위한 최소 필드로 추가한다.

초기 구현에서는:
- 로컬 mock data 기반으로 동작
- 백엔드/DB/API 연동 없음

---

## 5. 상태 구조 계획

부모 관리 페이지 상위에서 상태를 관리한다.

예상 상태:

```ts
children
pointHistories
selectedChildId
isAddChildSheetOpen
editingHistoryId
formMode // 'earn' | 'spend'
formValues // { date, description, amount }
```

파생 값:
- `selectedChild`
- `selectedHistories`
- `selectedChildTotalPoints`
- `editingHistory`

상태 관리 원칙:
- 전역 상태 라이브러리 사용하지 않음
- `useState` + 계산 함수 중심
- 이벤트 핸들러는 페이지 상위에 두고 하위 컴포넌트에 props로 전달
- mock data는 초기 상태 공급자로만 사용
- UI는 얇게 유지하고, 계산/정규화 로직은 유틸 또는 도메인 함수로 분리

---

## 6. 컴포넌트 분리 계획

과도한 분리 없이, Stitch 화면과 직접 대응되는 큰 단위만 나눈다.

### 공통/재사용 컴포넌트
- `PageHeader`
  - 상단 헤더
- `PointsHeroCard`
  - 자녀 이름 + 총 포인트 표시
- `PointHistoryList`
  - 포인트 내역 목록
- `PointHistoryItem`
  - 개별 포인트 내역 카드

### 부모 관리 페이지 전용 컴포넌트
- `ChildSelector`
  - 자녀 선택 UI
- `PointForm`
  - 적립/차감 등록 및 수정 폼
- `AddChildSheet`
  - `_1` 기반 자녀 추가 바텀시트

분리 원칙:
- 카드/폼/시트 같은 큰 단위만 분리
- 모든 버튼을 하나의 공용 컴포넌트로 통합하지 않음
- Tailwind class를 억지로 숨기지 않음
- 재사용성보다 Stitch 유사도를 우선함

---

## 7. Client Component 계획

### client component로 둘 대상
- 부모 관리 페이지 엔트리
- `ChildSelector`
- `PointForm`
- `AddChildSheet`
- edit/delete 기능이 포함된 history 관련 컴포넌트

### server component로 둘 수 있는 대상
- 읽기 전용 자녀 조회 페이지(단, 구현 단순성을 위해 client로 가도 무방)
- purely presentational 컴포넌트

현실적인 MVP 권장안:
- 부모 관리 페이지는 확실히 **client component**
- 자녀 조회 페이지는 단순 조회이므로 **server 또는 client 중 단순한 쪽 선택**
- 재사용 UI는 props 기반으로 작성
- 초기 구현에서는 구현 단순성을 위해 둘 다 client로 두어도 무방

---

## 8. 추천 파일 구조

```text
src/
  app/
    layout.tsx
    globals.css
    page.tsx                # 부모 관리 페이지
    child/
      [id]/
        page.tsx            # 자녀 조회 페이지
  components/
    page-header.tsx
    child-selector.tsx
    points-hero-card.tsx
    point-form.tsx
    point-history-list.tsx
    point-history-item.tsx
    add-child-sheet.tsx
  lib/
    mock-data.ts
    point-utils.ts
  types/
    point.ts
```

설명:
- `app/page.tsx`: 부모 관리 페이지 조립 + 상태 관리
- `app/child/[id]/page.tsx`: 자녀 조회 페이지
- `components/`: 화면 조립용 UI
- `lib/mock-data.ts`: 초기 샘플 데이터
- `lib/point-utils.ts`: 총합 계산, 날짜 포맷, amount 처리
- `types/point.ts`: 타입 정의

구조 원칙:
- `page.tsx` 한 파일에 모든 UI/로직을 몰아넣지 않는다.
- 하지만 과도한 도메인/프리미티브 분리도 하지 않는다.
- 화면 단위 큰 블록만 분리한다.

---

## 9. 단계별 구현 순서

### 1단계. 타입과 목데이터 준비
- `Child`, `PointHistory` 타입 정의
- 샘플 children / pointHistories 작성
- 총 포인트 계산 유틸 작성

산출물:
- `src/types/point.ts`
- `src/lib/mock-data.ts`
- `src/lib/point-utils.ts`

---

### 2단계. 공통 스타일 기반 정리
- 글로벌 폰트/배경/기본 색상 확인
- Stitch export의 Tailwind class를 Next 구조에 옮길 준비
- DESIGN.md의 색상/그림자/라운드 기준만 최소 반영
- `STITCH_DEVELOPMENT_GUIDE.md` 기준을 globals.css와 컴포넌트에 반영할 준비

주의:
- 디자인을 새로 짜지 않음
- export class 구조를 최대한 유지
- border보다 tonal nesting과 spacing을 우선

---

### 3단계. 부모 관리 페이지 기본 UI 구현
- `_3` 기준으로 메인 레이아웃 구성
- 헤더 구현
- 자녀 이름/총 포인트 hero 카드 구현
- 입력 폼 구현
- 포인트 내역 리스트 구현

목표:
- 화면 구조가 export와 최대한 비슷하게 보이도록 만들기

---

### 4단계. 자녀 선택 기능 추가
- 부모 관리 페이지에서 자녀 선택 UI 추가
- 선택한 자녀 기준으로 hero/내역/총합이 바뀌도록 연결

구현 방향:
- 복잡한 드롭다운보다 단순한 칩/버튼 리스트 권장
- `_3`의 버튼 스타일을 재활용해 Stitch 톤 유지
- 큰 터치 영역과 가로 스크롤 카드 흐름 유지

---

### 5단계. 포인트 등록 기능 연결
- 적립/차감 토글 상태 연결
- 날짜, 내용, 포인트 입력값 상태 연결
- 저장 시 pointHistories에 항목 추가
- 차감은 음수 amount로 저장

목표:
- 부모가 새 적립/차감 내역을 바로 추가할 수 있게 만들기

---

### 6단계. 포인트 수정/삭제 기능 연결
- 각 내역의 edit 버튼 클릭 시 폼에 기존 값 채우기
- 저장 시 기존 항목 수정
- delete 버튼 클릭 시 해당 항목 제거

주의:
- 과한 모달 구조 없이 기존 폼 재사용
- UX는 단순하게 유지

---

### 7단계. 자녀 추가 바텀시트 구현
- `_1` 구조를 기반으로 AddChildSheet 구현
- 열기/닫기 상태 연결
- 이름만 입력 받아 자녀 추가
- 추가 후 새 자녀를 자동 선택

목표:
- 자녀 추가 기능을 최소 입력으로 완성

---

### 8단계. 자녀 조회 페이지 구현
- `_2` 기준으로 읽기 전용 페이지 구현
- 자녀 이름 표시
- 총 포인트 표시
- 포인트 내역 목록 표시
- 편집/삭제/입력 기능은 제거

목표:
- 자녀가 자기 화면에서 현재 포인트와 내역만 볼 수 있게 만들기

---

### 9단계. 스타일 보정 및 스크린샷 비교
- spacing/radius/shadow 보정
- 적립/차감 색상 보정
- export screenshot과 비교하여 모바일 UI 정리

체크 포인트:
- `_3`의 전체 구조감 유지
- `_1`의 시트 감성 유지
- `_2`의 읽기 전용 화면 느낌 유지

---

### 10단계. 마무리 정리
- 불필요한 코드 제거
- 컴포넌트 과분리 여부 점검
- 빈 상태/자녀 없음 상태 최소 대응
- MVP 범위 밖 기능이 들어가지 않았는지 점검

---

## 10. 구현 시 주의사항
- 최종 페이지는 반드시 2개만 유지한다.
- `_1`, `_2`, `_3`를 각각 별도 페이지로 만들지 않는다.
- `_1`은 상태 UI로 흡수한다.
- 기존 Stitch 스타일과 Tailwind 구조를 가능한 한 유지한다.
- 디자인 가이드는 “재창작”이 아니라 “톤 유지 기준”으로 사용한다.
- `docs/STITCH_DEVELOPMENT_GUIDE.md`를 구현 기준 문서로 함께 본다.
- divider보다 spacing, border보다 레이어 차이를 우선한다.
- 모든 인터랙션 요소는 모바일 터치 기준으로 충분한 크기를 유지한다.
- 로그인, API, DB, 통계, 검색, 설정 페이지 등은 추가하지 않는다.

---

## 11. 최종 구현 방향 한줄 요약
- **부모 관리 페이지 = `_3` + `_1`**
- **자녀 조회 페이지 = `_2`**
- **상태는 부모 페이지 상위 client component에서 단순 관리**
- **컴포넌트는 Hero / Form / History / AddChildSheet 중심으로만 분리**
- **Stitch 원본 구조와 분위기를 유지하면서 MVP 기능만 얹는다**