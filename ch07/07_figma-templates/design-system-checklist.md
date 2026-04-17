# 디자인 시스템 구축 체크리스트
# 교재 Chapter 7.2 — 실습 7-1 해당

## 📋 섹션 1: Color System

### Primitive Colors
- [ ] Blue Scale: 50 / 100 / 200 / 300 / 400 / 500 / 600 / 700 / 800 / 900
- [ ] Gray Scale: 0(White) / 50 / 100 / 200 / 300 / 400 / 500 / 600 / 700 / 800 / 900
- [ ] Green Scale: 100 / 500 / 600 / 700 / 800 / 900
- [ ] Red Scale: 100 / 500 / 600
- [ ] Yellow Scale: 100 / 500 / 600

### Semantic Colors (Figma Variables)
- [ ] color/primary          → blue/900
- [ ] color/primary-hover    → blue/700
- [ ] color/interactive      → blue/500
- [ ] color/surface          → gray/0
- [ ] color/background       → gray/50
- [ ] color/text-default     → gray/900
- [ ] color/text-subtle      → gray/500
- [ ] color/text-disabled    → gray/400
- [ ] color/text-inverse     → gray/0
- [ ] color/border           → gray/200
- [ ] color/success          → green/600
- [ ] color/error            → red/600
- [ ] color/warning          → yellow/600
- [ ] color/cta              → green/800

### Dark Mode
- [ ] Light Mode 토큰 설정 완료
- [ ] Dark Mode 토큰 재정의 완료
- [ ] Frame에서 Mode 전환 테스트 통과

### 접근성 대비비
- [ ] 모든 텍스트 색상 대비비 4.5:1 이상 (일반 텍스트)
- [ ] 큰 텍스트(18px 이상) 대비비 3:1 이상
- [ ] 도구: https://webaim.org/resources/contrastchecker

---

## 📋 섹션 2: Typography

### 폰트 패밀리
- [ ] 주 폰트 결정 및 Figma에 적용
  - 권장: Noto Sans KR / NanumGothic (Google Fonts)
- [ ] 코드/모노스페이스 폰트 설정 (선택)

### 타이포그래피 스케일 (7단계)

| 단계 | 크기 | 굵기 | 행간 | 자간 | 용도 |
|------|------|------|------|------|------|
| H1   | 48px | 700  | 1.2  | -0.02em | 히어로 타이틀 |
| H2   | 36px | 700  | 1.3  | -0.01em | 섹션 타이틀 |
| H3   | 30px | 700  | 1.3  | 0       | 서브 섹션 |
| H4   | 24px | 600  | 1.4  | 0       | 카드 타이틀 |
| Body Large | 18px | 400 | 1.6 | 0 | CTA, 강조 본문 |
| Body | 16px | 400  | 1.6  | 0       | 기본 본문 |
| Caption | 12px | 400 | 1.5 | 0     | 부가 설명 |

- [ ] H1 스타일 Figma Text Style 등록
- [ ] H2 스타일 등록
- [ ] H3 스타일 등록
- [ ] H4 스타일 등록
- [ ] Body Large 스타일 등록
- [ ] Body 스타일 등록
- [ ] Caption 스타일 등록

---

## 📋 섹션 3: Spacing System (8pt Grid)

| 토큰명 | 값 | 용도 |
|--------|-----|------|
| spacing/xs  | 4px  | 아이콘 내부 |
| spacing/sm  | 8px  | 컴포넌트 내부 기본 |
| spacing/md  | 16px | 컴포넌트 간 기본 |
| spacing/lg  | 24px | 섹션 내 간격 |
| spacing/xl  | 32px | 대형 컴포넌트 |
| spacing/2xl | 48px | 섹션 패딩 |
| spacing/3xl | 64px | 대형 섹션 |

- [ ] 8pt 그리드 기반 스페이싱 시각화 완료
- [ ] Figma Variables에 spacing 토큰 등록 완료

---

## 📋 섹션 4: Components

### Button
- [ ] Primary / Secondary / Ghost / Danger / CTA / Link (6 Variant)
- [ ] Small / Medium / Large (3 Size)
- [ ] Default / Hover / Pressed / Disabled / Loading (5 State)
- [ ] 합계: 최소 6×5 = 30 조합

### Input
- [ ] Text / Password / Search / Textarea (4 Type)
- [ ] Default / Focus / Error / Disabled / Filled (5 State)
- [ ] Error 메시지 텍스트 포함

### Checkbox & Radio
- [ ] Checkbox: Unchecked / Checked / Indeterminate / Disabled
- [ ] Radio: Unselected / Selected / Disabled

### Card
- [ ] Default / Featured / Compact (3 Type)
- [ ] Default / Hover / Selected (3 State)

### Modal / Dialog
- [ ] Default / Alert / Confirm (3 Type)
- [ ] Overlay(dimmed 배경) 포함

### Toast / Snackbar
- [ ] Success / Error / Warning / Info (4 Type)
- [ ] Dismiss 버튼 포함

### Navbar / Header
- [ ] Desktop (1440px)
- [ ] Mobile (390px, 햄버거 메뉴)
- [ ] Scrolled 상태 (배경 변경)

### Badge / Tag
- [ ] 5가지 색상 Variant

### Pagination
- [ ] Default / Selected / Disabled 상태

### Loading
- [ ] Spinner
- [ ] Skeleton (카드 로딩)
- [ ] Progress Bar

---

## 📋 섹션 5: Icons

- [ ] 아이콘 세트 결정
  - 권장: Heroicons, Lucide, Material Icons, Phosphor Icons
- [ ] 크기: 16px / 20px / 24px 각각 Figma 컴포넌트로 등록
- [ ] Outline / Filled 두 가지 스타일 구분
- [ ] 색상: 컴포넌트에서 currentColor 적용

---

## 📋 최종 확인

- [ ] 모든 컴포넌트가 Figma Auto Layout 적용됨
- [ ] 컴포넌트 이름: ComponentName/Variant/State 형식 준수
- [ ] Variables와 컴포넌트 색상 연동 확인
- [ ] 다크 모드 전환 시 컴포넌트 색상 자동 변경 확인
- [ ] 팀원에게 View 권한으로 공유하여 Dev Mode 접근 확인
