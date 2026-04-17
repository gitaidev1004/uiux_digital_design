# Figma 파일 구조 표준 — 리디자인 프로젝트

## 개요
교재 `8-2-5` 섹션에서 정의한 Figma 리디자인 파일 표준 구조입니다.  
이 가이드를 따라 Figma 파일을 생성하면 체계적인 포트폴리오 산출물을 만들 수 있습니다.

---

## 📁 Figma 파일 폴더 구조

```
📄 [프로젝트명] — UX 리디자인 (Figma File)
│
├── 📁 0. Cover
│   ├── 🖼 Cover Frame (1920 × 1080px)
│   │   ├── 프로젝트 제목
│   │   ├── 서브타이틀
│   │   ├── 버전 (v1.0)
│   │   ├── 날짜
│   │   └── 팀/작성자
│   └── 🖼 Thumbnail (1200 × 630px) — 소셜 공유용
│
├── 📁 1. Research
│   ├── 📋 Persona — 사용자 페르소나 1~2개
│   │   ├── 인적사항 (나이, 직업, 기술 수준)
│   │   ├── 목표 & 동기
│   │   ├── 불편사항 (Pain Points)
│   │   └── 대표 발언 (Quote)
│   ├── 📋 User Journey Map (UJM)
│   │   ├── 단계별 행동
│   │   ├── 생각 & 감정
│   │   ├── 고통점 (Pain)
│   │   └── 기회 (Opportunity)
│   ├── 📋 Competitive Analysis
│   │   └── 비교표 (5개 서비스 × 7개 기준)
│   └── 📋 Heuristic Evaluation
│       ├── Lighthouse 점수 스크린샷
│       └── 10가지 휴리스틱 평가 결과
│
├── 📁 2. IA & Flow
│   ├── 📐 Sitemap — 기존 vs 개선
│   │   ├── Before (현재 구조)
│   │   └── After (개선 구조)
│   └── 📐 Task Flow
│       ├── 핵심 태스크 플로우 1
│       └── 핵심 태스크 플로우 2
│
├── 📁 3. Wireframes
│   ├── 📱 Mobile (375px)
│   │   ├── 홈/메인
│   │   ├── 검색 결과
│   │   ├── 상세 페이지
│   │   └── 입력 폼
│   └── 💻 Desktop (1440px)
│       ├── 홈/메인
│       └── 주요 기능 화면
│
├── 📁 4. Design System
│   ├── 🎨 Color System
│   │   ├── Primary Palette
│   │   ├── Neutral Palette
│   │   └── Semantic (Success/Warning/Error)
│   ├── 📝 Typography
│   │   ├── Heading Scale (H1~H5)
│   │   ├── Body Scale
│   │   └── 사용 예시
│   ├── 🔲 Spacing System (4px Base)
│   ├── 🔲 Grid System
│   │   ├── Mobile: 4 cols / 16px gutter
│   │   └── Desktop: 12 cols / 24px gutter
│   └── 🧩 Component Library
│       ├── Buttons (Primary, Secondary, Ghost)
│       ├── Form Elements (Input, Select, Checkbox)
│       ├── Navigation (Header, Footer, Breadcrumb)
│       ├── Cards (Service, Article, Profile)
│       ├── Feedback (Toast, Alert, Loading)
│       └── Icons
│
├── 📁 5. Hi-fi Designs
│   ├── 📱 Mobile (375 × 812px)
│   │   ├── 01_홈
│   │   ├── 02_검색
│   │   ├── 03_결과 목록
│   │   ├── 04_상세 페이지
│   │   ├── 05_입력 폼
│   │   └── 06_완료
│   └── 💻 Desktop (1440px)
│       ├── 01_홈
│       ├── 02_검색 & 결과
│       └── 03_상세 & 입력
│
├── 📁 6. Prototype
│   ├── 🔗 Mobile Flow — Figma Prototype 연결
│   └── 🔗 Desktop Flow — Figma Prototype 연결
│
└── 📁 7. Handoff
    ├── 📏 Redline Specs — 간격, 크기 명세
    ├── 📦 Asset Export — PNG/SVG 아이콘
    └── 📋 Dev Notes — 개발자 주의사항
```

---

## 프레임 크기 기준

| 디바이스 | 너비 | 높이 | 용도 |
|----------|------|------|------|
| Mobile | 375px | 812px | 기본 모바일 (iPhone 13 기준) |
| Mobile (작음) | 320px | 568px | 소형 디바이스 확인 |
| Tablet | 768px | 1024px | 태블릿 레이아웃 |
| Desktop | 1440px | 900px | 데스크톱 기준 |
| Desktop (넓음) | 1920px | 1080px | 와이드 스크린 |

---

## Auto Layout 설정 원칙

### 카드 컴포넌트 표준
```
Frame: Card Component
  Direction: Vertical
  Padding: 24px (all)
  Gap: 16px
  Fill: #FFFFFF
  Corner Radius: 12px
  Shadow: 0 2px 8px rgba(0,0,0,0.08)

  ├── Image (Fixed 200px height)
  ├── Badge (Horizontal, Gap: 8px)
  ├── Title (Body/Bold, Max Lines: 2)
  ├── Description (Body/Regular, Max Lines: 3)
  └── Footer (Horizontal, Space-between)

Constraints:
  Width: Fill Container
  Height: Hug Contents
```

### 버튼 컴포넌트 표준
```
Frame: Button
  Direction: Horizontal
  Padding: 12px 24px (Vertical / Horizontal)
  Gap: 8px
  Corner Radius: 6px
  Min Height: 44px (접근성 최소 터치 타깃)

Variants:
  Size: SM / MD / LG
  Style: Primary / Secondary / Ghost / Danger
  State: Default / Hover / Active / Disabled / Loading
```

---

## 네이밍 규칙

### 레이어 네이밍
```
컴포넌트: Component/Button/Primary/MD
아이콘:   Icon/Arrow/Right
색상:     Color/Primary/500
간격:     Space/04 (= 16px, 4단위)
```

### 프레임 네이밍
```
화면: 01_홈 / 02_검색 / 03_결과목록
상태: 01_홈_Default / 01_홈_Loading / 01_홈_Empty
플로우: Flow_민원제출 / Flow_검색
```

---

## 접근성 체크 (Figma Stark 플러그인)

Figma → Plugins → Stark 실행 후:

| 검사 항목 | Stark 메뉴 | 기준 |
|-----------|-----------|------|
| 색상 대비율 | Contrast Checker | AA: 4.5:1 이상 |
| 터치 타깃 | Touch Target | 44px × 44px 이상 |
| 포커스 순서 | Focus Order | 논리적 순서 확인 |
| 색맹 시뮬레이션 | Vision Simulator | 7가지 유형 |
| 접근성 리포트 | Accessibility Report | WCAG 2.1 AA 통과 |
