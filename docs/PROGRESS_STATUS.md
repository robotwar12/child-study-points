# Kid Points 진행 상태 정리

이 문서는 현재 프로젝트의 구현 상태를 빠르게 파악하고,
다음 작업을 이어서 진행할 수 있도록 정리한 작업 메모다.

기준 시점:
- 부모 관리 페이지 / 자녀 조회 페이지 기본 MVP 구현 완료
- Stitch 기반 디자인 가이드와 구현 계획 문서 반영 완료

---

## 1. 완료된 문서 작업

### `docs/STITCH_DEVELOPMENT_GUIDE.md`
정리 완료.

포함 내용:
- Stitch `_1`, `_2`, `_3` 화면 매핑 원칙
- 색상 / 레이어 / 그림자 / 타이포 / 버튼 / 입력폼 규칙
- 바텀시트 규칙
- 컴포넌트 분리 원칙
- 검수 체크리스트

용도:
- 앞으로 UI 수정 시 가장 먼저 참고할 기준 문서

### `docs/IMPLEMENTATION_PLAN.md`
정리 완료.

반영 내용:
- Stitch 가이드 기준으로 구현 계획 보정
- 최종 2페이지 구조 명확화
- 컴포넌트 분리 기준 반영
- 단계별 구현 순서 정리

용도:
- 앞으로 남은 작업 우선순위를 잡는 기준 문서

---

## 2. 현재 구현된 기능

## 부모 관리 페이지 (`src/app/page.tsx`)

구현 완료:
- 자녀 선택
- 현재 총 포인트 표시
- 포인트 적립 등록
- 포인트 차감 등록
- 포인트 내역 수정
- 포인트 내역 삭제
- 포인트 내역 목록 조회
- 자녀 추가 바텀시트 열기/닫기
- 자녀 이름 입력 후 자녀 추가
- 추가된 자녀 자동 선택
- 자녀 조회 페이지로 이동 링크
- 빈 내역 상태 메시지

현재 구조:
- `page.tsx`는 조립 중심 엔트리 역할
- 주요 UI는 컴포넌트로 분리됨

### 현재 사용 컴포넌트
- `src/components/page-header.tsx`
- `src/components/child-selector.tsx`
- `src/components/points-hero-card.tsx`
- `src/components/point-form.tsx`
- `src/components/point-history-list.tsx`
- `src/components/add-child-sheet.tsx`

## 자녀 조회 페이지 (`src/app/child/[id]/page.tsx`)

구현 완료:
- 자녀 ID 기준 페이지 접근
- 없는 자녀 ID는 `notFound()` 처리
- 자녀 이름 표시
- 현재 총 포인트 표시
- 읽기 전용 포인트 내역 목록 표시
- 홈으로 복귀 버튼
- 빈 내역 상태 메시지

---

## 3. 현재 데이터 구조 상태

현재 데이터는 모두 mock 기반이다.

관련 파일:
- `src/lib/mock-data.ts`
- `src/lib/point-utils.ts`
- `src/types/point.ts`

현재 상태:
- 부모 관리 페이지는 `children`과 `pointHistories`를 state로 관리
- 자녀 추가는 부모 페이지 내부 state에만 반영됨
- 자녀 조회 페이지는 아직 `initialChildren`, `initialPointHistories`를 직접 참조

주의:
- 즉, **부모 페이지에서 새로 추가한 자녀/내역이 자녀 조회 페이지에 완전히 공유되지는 않음**
- 지금은 MVP용 mock 구조이므로 동작은 가능하지만, 데이터 일관성은 아직 완성 단계가 아님

---

## 4. 현재 디자인 상태

반영 완료:
- 글래스 느낌 헤더
- warm tone shadow
- hero 카드 중심 레이아웃
- 부드러운 라운드와 모바일 터치 영역
- Stitch `_1`, `_2`, `_3` 기반의 전체 구조 반영
- 자녀 추가 시트 구현
- 자녀 조회 페이지 읽기 전용 톤 반영

추가 보정 완료:
- 헤더 shadow/경계 보정
- hero 카드 padding/글로우 보정
- 폼 토글 선택 상태 shadow 보정
- 내역 카드 shadow 보정

아직 더 다듬을 수 있는 영역:
- Stitch 스크린샷과 1:1 수준 spacing 미세 조정
- 아이콘 표현을 Material 스타일 또는 더 정돈된 아이콘으로 교체
- 일부 타이포 비율 정교화

---

## 5. 검증 상태

검증 완료:
- `npm run lint` 실행
- 주요 페이지 브라우저 확인

확인된 점:
- 부모 관리 페이지 렌더링 정상
- 자녀 추가 시트 표시 정상
- 자녀 조회 페이지 라우팅 정상
- 전체 모바일 폭 레이아웃 정상

---

## 6. 아직 남은 작업

우선순위 순서 추천:

### 1순위. README 정리
현재 `README.md`는 아직 기본 Next.js 템플릿 상태다.

추가 추천 내용:
- 프로젝트 소개
- 페이지 구성
- 실행 방법
- 현재 구현 범위
- 문서 위치 안내

### 2순위. 데이터 공유 개선
현재 부모/자녀 페이지가 같은 mock source를 완전히 공유하지 않는다.

선택지:
- MVP 그대로 유지
- localStorage 기반으로 부모/자녀 화면 데이터 동기화

추천:
- 진짜 사용 흐름까지 맞추려면 localStorage 적용 검토

### 3순위. 마지막 UI 미세 보정
- Stitch screenshot과 실제 화면 비교
- spacing / shadow / 텍스트 비율 최종 조정

---

## 7. 다음 작업 시작할 때 바로 참고할 포인트

다음 세션에서 이어갈 때는 아래 순서로 보면 된다.

1. `docs/STITCH_DEVELOPMENT_GUIDE.md` 확인
2. `docs/IMPLEMENTATION_PLAN.md` 확인
3. 이 문서(`docs/PROGRESS_STATUS.md`) 확인
4. 이어서 할 작업 선택

가장 추천하는 다음 작업:

### 옵션 A. README 정리
빠르게 마감 품질을 올리기 좋음

### 옵션 B. localStorage 기반 데이터 공유 개선
부모 페이지와 자녀 조회 페이지를 더 실제처럼 연결할 수 있음

### 옵션 C. Stitch 디테일 최종 보정
디자인 완성도를 더 높일 수 있음

---

## 8. 한 줄 요약

현재 프로젝트는

> **문서 정리 + 부모 관리 페이지 + 자녀 조회 페이지 + 자녀 추가 시트까지 구현된 MVP 상태**

이며,

다음으로는

> **README 정리 또는 데이터 공유 개선(localStorage) 또는 최종 UI 미세 보정**

중 하나를 선택해서 이어가면 된다.