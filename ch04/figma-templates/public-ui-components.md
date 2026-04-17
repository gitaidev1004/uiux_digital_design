# 공공 UI 핵심 컴포넌트 설계 명세

Chapter 4, 섹션 4-4-4 참고  
공공 웹사이트 리디자인에 필요한 8개 핵심 컴포넌트의 Figma 설계 명세입니다.

---

## 컴포넌트 1: Global Navigation Bar (GNB)

```
용도: 로고, 주요 메뉴, 검색, 로그인

Figma 구조:
  NavBar [Auto Layout: Horizontal, Space-Between, Height: 64px, Padding: 0 80px]
    ├── Logo [Hug Contents, 높이 36px]
    ├── Menu Items [Auto Layout: Horizontal, Gap: 32px]
    │     └── MenuItem × N (각각 Hug Contents)
    ├── Search Icon [32×32px, 터치 영역 44×44px]
    └── Login Area [Auto Layout: Horizontal, Gap: 12px]
          ├── LoginButton [Ghost/Medium]
          └── (로그인 후) UserName + MyPageLink

접근성:
  - <header role="banner">
  - <nav aria-label="주요 메뉴">
  - <ul role="menubar"> <li role="none"> <a role="menuitem">
  - 현재 페이지: aria-current="page"
  - 모바일: aria-expanded="false/true" (햄버거)

크기 기준:
  Desktop: 높이 64px
  Mobile:  높이 56px
  터치 영역: 최소 44×44px (iOS HIG), 48×48px (Material)
```

---

## 컴포넌트 2: Breadcrumb (브레드크럼)

```
용도: 현재 위치 경로 표시 — 2단계 이상 페이지에 필수

Figma 구조:
  Breadcrumb [Auto Layout: Horizontal, Gap: 8px, Align Center]
    ├── BreadcrumbItem (링크): "홈"
    ├── Separator (아이콘): "›"
    ├── BreadcrumbItem (링크): "민원서비스"
    ├── Separator: "›"
    └── BreadcrumbItem (현재, 비링크): "주민등록등본"

HTML 구조:
  <nav aria-label="현재 위치">
    <ol>
      <li><a href="/">홈</a></li>
      <li><a href="/service">민원서비스</a></li>
      <li aria-current="page">주민등록등본</li>
    </ol>
  </nav>

스타일:
  폰트: 14px / Regular
  색상: 링크 #5C6B7A, 현재 #1A1A2E, 구분자 #C5D0DC
```

---

## 컴포넌트 3: Hero Section

```
용도: 서비스 핵심 메시지와 CTA — 메인 페이지 상단

Figma 구조:
  HeroSection [전체 너비 100%, 배경 Primary-900]
    └── HeroInner [Container: max-width 1200px, Auto Layout: Vertical, Gap: 32px]
          ├── Title [H1, 40px Bold, Color: White]
          ├── Subtitle [Body Large, 18px, Color: White 80%]
          ├── SearchBar [검색창 강조 배치]
          └── QuickLinks [주요 서비스 바로가기 6개]

접근성:
  - <section aria-labelledby="hero-title">
  - <h1 id="hero-title">
  - 검색폼: <form role="search">
  - 검색 레이블: <label for="search" class="sr-only">민원 검색</label>
```

---

## 컴포넌트 4: Card Component

```
용도: 서비스 목록, 공지사항 목록 — 이미지+제목+요약+CTA

Figma 구조:
  Card [Auto Layout: Vertical, Gap: 12px, Padding: 0]
    ├── CardImage [Fill, 고정 높이 160px, 클립]
    ├── CardBody [Auto Layout: Vertical, Gap: 8px, Padding: 16px]
    │     ├── Category Tag [Hug, 24px 높이, 뱃지 스타일]
    │     ├── Title [H4 스타일, 2줄 말줄임]
    │     └── Description [14px, 3줄 말줄임]
    └── CardFooter [Horizontal, Space-Between, Padding: 12px 16px]
          ├── Meta [14px, 보조색]
          └── CTA Button [Primary/Small]

Hover 상태:
  border-color: Primary-700
  box-shadow: 0 4px 12px rgba(0,0,48,0.12)
  translateY(-2px)

접근성:
  - <article> 태그 사용
  - 이미지: alt 텍스트 필수
  - CTA 링크: aria-label로 구체적 설명 제공
    예: aria-label="주민등록등본 발급 신청하기"
```

---

## 컴포넌트 5: Form Component (민원 신청 폼)

```
용도: 민원 신청 입력 폼 — 레이블 상단 배치, 인라인 에러, Auto-fill

Figma 구조:
  FormField [Auto Layout: Vertical, Gap: 6px]
    ├── Label [14px SemiBold + Required*(빨강)]
    ├── Input [높이 48px, Padding: 0 16px, Border: 1px]
    │     States: Default / Focus / Filled / Error / Disabled
    ├── HelperText [12px, 보조색] (선택)
    └── ErrorMessage [12px, 오류색 + 아이콘] (오류 시)

FormField Error 상태:
  Input border: 2px solid #B71C1C (error)
  ErrorMessage color: #B71C1C
  Input 우측: 오류 아이콘 (⚠)
  aria-invalid="true"
  aria-describedby="field-id-error"

접근성 필수:
  - label for="field-id" 연결 필수
  - 필수 항목: aria-required="true"
  - 오류: role="alert" (자동 스크린리더 알림)
  - 적절한 inputmode: numeric, email, tel 등

터치 영역:
  최소 높이 48px (모바일 터치 기준)
```

---

## 컴포넌트 6: Progress Indicator (다단계 신청 진행)

```
용도: 다단계 신청 진행 현황 — 단계명+완료/현재/미완 상태

Figma 구조:
  StepIndicator [Auto Layout: Horizontal, Gap: 0]
    ├── StepItem × N (각 단계)
    │     ├── StepCircle [32×32px, 상태별 색상]
    │     │     - 완료: 초록 배경 + 체크 아이콘
    │     │     - 현재: Primary 배경 + 숫자
    │     │     - 미완: 회색 배경 + 숫자
    │     └── StepLabel [12px, 상태별 색상]
    └── StepConnector [선, 단계 사이, 완료 시 초록]

Variant Properties:
  - State: Complete / Active / Inactive

접근성:
  <ol aria-label="신청 단계">
    <li aria-current="step">2. 내용 확인</li>
  </ol>
```

---

## 컴포넌트 7: Alert & Toast

```
용도: 작업 완료, 오류 피드백 — 화면 최상단 또는 액션 근처

Figma 구조:
  Alert [Auto Layout: Horizontal, Gap: 12px, Padding: 16px]
    ├── AlertIcon [24×24px, 의미색]
    ├── AlertContent [Auto Layout: Vertical, Gap: 4px, Fill]
    │     ├── AlertTitle [16px Bold]
    │     └── AlertMessage [14px Regular]
    └── CloseButton [24×24px, 선택적]

종류 (Type):
  Success: 배경 #E8F5E9, 아이콘 초록, 테두리 #1B5E20
  Warning: 배경 #FFF3E0, 아이콘 주황, 테두리 #E65100
  Error:   배경 #FFEBEE, 아이콘 빨강, 테두리 #B71C1C
  Info:    배경 #E3F2FD, 아이콘 파랑, 테두리 #01579B

접근성:
  - role="alert" (오류) → 자동으로 스크린리더에 알림
  - role="status" (성공) → 덜 긴급하게 알림
  - aria-live="polite" 또는 "assertive"
```

---

## 컴포넌트 8: Footer

```
용도: 기관 정보, 접근성 인증, 사이트맵 — 하단 고정

Figma 구조:
  Footer [100% 너비, 배경 Primary-900, Padding: 48px 80px]
    ├── FooterTop [Horizontal, Space-Between]
    │     ├── FooterBrand [로고 + 기관명 + 주소]
    │     ├── FooterLinks (컬럼 3개)
    │     │     ├── Column 1: 서비스 안내
    │     │     ├── Column 2: 이용 안내
    │     │     └── Column 3: 관련 사이트
    │     └── FooterContact [전화, 이메일]
    └── FooterBottom [Horizontal, Space-Between, Border-top]
          ├── CopyrightText
          ├── LegalLinks (개인정보, 이용약관, 접근성)
          └── AccessibilityMark [웹 접근성 인증 마크]

접근성:
  - <footer role="contentinfo">
  - <nav aria-label="하단 메뉴">
  - 모든 링크: 목적지 명확히 기술
  - 텍스트: 최소 14px, 배경-전경 대비 4.5:1 이상
```
