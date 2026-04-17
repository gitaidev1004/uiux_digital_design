# 컴포넌트 명세서 (Component Specification)
# 교재 Chapter 7.2.5 해당

버전: 1.0.0 | 최종 수정: 2024-12-01

---

## Button 컴포넌트

### Variant 정의

| Variant | 용도 | 배경 | 텍스트 |
|---------|------|------|--------|
| Primary | 주요 액션 (페이지당 1~2개) | Blue 500 | White |
| Secondary | 보조 액션 | Transparent + Blue border | Blue 500 |
| Ghost | 3차 액션, 내비게이션 | Transparent | Blue 500 |
| Danger | 삭제, 위험 동작 | Red 600 | White |
| CTA | 전환 유도 (히어로, 랜딩) | Green 800 | White |
| Link | 인라인 링크 스타일 | None | Blue 500 |

### Size 정의

| Size | 높이 | 패딩 | 폰트 | 용도 |
|------|------|------|------|------|
| Small (sm) | 32px | 8px 16px | 14px/600 | 테이블, 태그 내 |
| Medium (md) | 40px | 10px 20px | 16px/700 | 기본 UI |
| Large (lg) | 48px | 14px 32px | 18px/700 | CTA, 히어로 |

### State 정의

| State | 시각적 변화 |
|-------|------------|
| Default | 기본 상태 |
| Hover | 배경색 어둡게, translateY(-1px) |
| Pressed | 배경색 더 어둡게, translateY(0) |
| Disabled | 회색(Gray 200), cursor:not-allowed |
| Loading | 스피너 표시, pointer-events:none |

### 인터랙션 명세

```
Hover:   배경색 변화 0.15s ease-out + translateY(-1px)
Pressed: translateY(0) 즉시
Focus:   파란 포커스 링 (0 0 0 3px rgba(59,130,246,0.4))
Loading: 아이콘 자리에 스피너(16px) + 텍스트 opacity 0
```

### 접근성
- `type="button"` 기본 설정 (form submit 방지)
- `aria-disabled` 비활성 상태 명시
- `aria-busy` 로딩 상태 명시
- 아이콘 전용 버튼: `aria-label` 필수

---

## Input 컴포넌트

### Type 정의

| Type | 특징 | 용도 |
|------|------|------|
| Text | 기본 텍스트 입력 | 이름, 제목 등 |
| Password | 마스킹 + 표시/숨김 토글 | 비밀번호 |
| Search | 검색 아이콘 + 클리어 버튼 | 검색창 |
| Textarea | 여러 줄 입력, 리사이즈 | 내용, 설명 |

### State 정의

| State | 테두리 | 배경 | 설명 |
|-------|--------|------|------|
| Default | Gray 200 | White | 기본 상태 |
| Focus | Blue 500 (2px) | White | 입력 중 |
| Filled | Gray 300 | White | 값이 있는 상태 |
| Error | Red 600 (2px) | White | 유효성 검사 실패 |
| Disabled | Gray 200 | Gray 100 | 비활성 |

### 구성 요소

```
Label (필수)           → 항상 위에 표시
Input Field            → 실제 입력 영역
Helper Text (선택)     → 아래 회색 텍스트 (힌트)
Error Message (조건부) → 아래 빨간 텍스트 (에러 시)
Character Count (선택) → 우측 하단 글자수 카운터
```

### 레이아웃 명세

```
Label: 14px/600, Gray 700, 아래 margin 4px
Input: height 44px (최소), padding 10px 14px, border-radius 8px
Helper: 12px/400, Gray 500, 위 margin 4px
Error:  12px/500, Red 600, 위 margin 4px
```

### 접근성
- `<label for="input-id">` 연결 필수
- Error 상태: `aria-invalid="true"` + `aria-describedby` 오류 메시지 ID
- 필수 항목: `aria-required="true"` + 레이블에 "(필수)" 또는 * 표시

---

## Card 컴포넌트

### Variant 정의

| Variant | 특징 | 용도 |
|---------|------|------|
| Default | 기본 카드, 그림자 있음 | 서비스 목록 |
| Featured | 강조 색상 테두리, 배지 | 인기/추천 서비스 |
| Compact | 패딩 축소, 가로형 | 목록형 레이아웃 |

### State 정의

| State | 변화 |
|-------|------|
| Default | shadow-md |
| Hover | shadow-lg + translateY(-4px), 200ms ease-out |
| Selected | Blue 50 배경 + Blue 500 테두리 |

### 구성 요소

```
Thumbnail (선택)    → 이미지 영역 (16:9)
Category Badge      → 카테고리 레이블
Title               → 카드 제목 (H4급, 최대 2줄)
Description (선택)  → 설명 텍스트 (최대 3줄, 말줄임)
Meta Info (선택)    → 날짜, 조회수 등 보조 정보
CTA Link (선택)     → "자세히 보기 →"
```

---

## Modal / Dialog 컴포넌트

### Type 정의

| Type | 용도 | CTA |
|------|------|-----|
| Default | 일반 정보 표시, 폼 | 확인 / 취소 |
| Alert | 중요 경고 | 확인 1개 |
| Confirm | 삭제/중요 동작 확인 | 진행 / 취소 |

### 레이아웃 명세

```
Overlay:    rgba(0,0,0,0.5), z-index:1000
Container:  최대 너비 480px, 패딩 32px, border-radius 16px
Header:     타이틀 + 닫기 버튼(X)
Content:    스크롤 가능, 최대 높이 60vh
Footer:     CTA 버튼 그룹 (우측 정렬)
```

### 인터랙션

```
열기: opacity 0→1 + scale 0.95→1, 200ms ease-out
닫기: opacity 1→0 + scale 1→0.95, 150ms ease-in
닫기 트리거: X 버튼 / Overlay 클릭 / ESC 키
```

### 접근성
- `role="dialog"` + `aria-modal="true"`
- `aria-labelledby` 타이틀 연결
- 열릴 때 포커스 트랩 (Tab이 Modal 안에서만 순환)
- 닫힐 때 트리거 버튼으로 포커스 복귀

---

## Toast / Snackbar 컴포넌트

### Type 정의

| Type | 아이콘 | 색상 | 용도 |
|------|--------|------|------|
| Success | ✓ | Green | 완료, 저장 성공 |
| Error | ✕ | Red | 실패, 오류 |
| Warning | ⚠ | Yellow | 주의, 확인 필요 |
| Info | ℹ | Blue | 일반 안내 |

### 레이아웃 명세

```
위치: 우측 하단 고정 (bottom: 24px, right: 24px)
크기: 최소 너비 300px, 최대 400px
패딩: 16px
그림자: shadow-lg
border-radius: 10px
```

### 인터랙션

```
등장: 우측 아래에서 위로 슬라이드, 200ms ease-out
자동 닫힘: 4000ms 후 자동 dismiss
수동 닫힘: X 버튼 클릭
사라짐: opacity 1→0, 150ms ease-in
```

---

## Navbar / Header 컴포넌트

### Desktop (1440px 기준)

```
높이: 64px
배경: 투명 → 스크롤 시 White (transition 300ms)
구성: 로고 | GNB 메뉴 | [로그인] [CTA 버튼]
Sticky: position:sticky, top:0, z-index:100
스크롤 후: background:white + shadow-sm
```

### Mobile (390px 기준)

```
높이: 56px
구성: 로고 | 햄버거 버튼
드로어: 우측에서 슬라이드 (320px), 오버레이
닫기: X 버튼 / Overlay 클릭 / ESC 키
```

### 접근성
- `role="navigation"` + `aria-label="주 메뉴"`
- 모바일 햄버거: `aria-expanded` 상태 반영
- 현재 페이지 링크: `aria-current="page"`
- Skip Navigation 링크 (최상단)

---

## Loading 컴포넌트

### Spinner

```
크기: 16px (인라인) / 24px (버튼) / 40px (페이지)
색상: 컨텍스트에 맞게 (흰 배경 = Blue 500, 어두운 배경 = White)
애니메이션: 360° rotate, 0.6s linear infinite
```

### Skeleton

```
용도: 카드 목록, 텍스트 블록 로딩 시
색상: Gray 200 (기본) → Gray 100 (shimmer)
애니메이션: 좌→우 shimmer, 1.5s ease-in-out infinite
모서리: 컴포넌트와 동일한 border-radius
```

### Progress Bar

```
높이: 4px (컴팩트) / 8px (기본)
색상: Blue 500
애니메이션: 너비 변화 0.3s ease-out
배경: Gray 200
```
