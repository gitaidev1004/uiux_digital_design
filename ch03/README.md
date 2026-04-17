# Chapter 3 — Figma & 웹 퍼블리싱

> AI를 활용한 UIUX 디지털디자인 실무 교재  
> 화면 레이아웃 · Figma 컴포넌트 · Auto Layout · HTML/CSS · 퍼블리싱 실습  
> 대상: 초급~중급 개발자 | 실습 중심 | 2024

---

## 📌 이 챕터에서 배우는 것

| # | 학습 목표 |
|---|-----------|
| ① | 화면 레이아웃의 구조 원리 — Grid, Visual Hierarchy, Spacing 시스템 |
| ② | Figma 인터페이스 완전 정복 — Frame, Component, Variant, Style |
| ③ | Auto Layout으로 반응형 UI 자동화 |
| ④ | AI(ChatGPT·GitHub Copilot)가 생성한 HTML 시맨틱 구조 해석 |
| ⑤ | CSS Box Model과 Flexbox 레이아웃 완전 이해 |
| ⑥ | 실전 퍼블리싱: 정부24 리디자인 결과물을 HTML/CSS로 구현 |

---

## 📁 디렉터리 구조

```
Chapter3/
├── README.md                              ← 이 파일
│
├── gov24-redesign/                        ← 실습 프로젝트 (정부24 리디자인)
│   ├── README.md                          ← 프로젝트 설명 및 실행 방법
│   ├── index.html                         ← 메인 홈페이지
│   ├── service.html                       ← 민원 목록 페이지
│   ├── apply.html                         ← 민원 신청 폼 페이지
│   └── assets/
│       ├── css/
│       │   ├── reset.css                  ← CSS 초기화
│       │   ├── tokens.css                 ← 디자인 토큰 (CSS 변수)
│       │   ├── components/
│       │   │   ├── button.css             ← 버튼 컴포넌트
│       │   │   ├── card.css               ← 카드 컴포넌트
│       │   │   ├── form.css               ← 폼 컴포넌트
│       │   │   └── nav.css                ← 내비게이션 컴포넌트
│       │   └── pages/
│       │       ├── home.css               ← 홈 페이지 스타일
│       │       ├── service.css            ← 민원 목록 스타일
│       │       └── apply.css              ← 신청 폼 스타일
│       └── images/                        ← SVG 아이콘, 이미지
│
├── figma-templates/                       ← Figma 컴포넌트 구조 명세
│   ├── README.md                          ← Figma 템플릿 안내
│   ├── color-variables.md                 ← Color Variables (디자인 토큰)
│   ├── typography-scale.md               ← 타이포그래피 스케일
│   ├── component-naming.md               ← 컴포넌트 명명 규칙
│   ├── button-variant.md                 ← Button Variant 시스템 설계
│   ├── card-autolayout.md                ← 카드 Auto Layout 구조
│   └── nav-autolayout.md                 ← 내비게이션 Auto Layout 구조
│
├── figma-guide/                           ← Figma 사용 가이드
│   ├── README.md                          ← Figma 가이드 목차
│   ├── shortcuts.md                       ← 필수 단축키 완전판
│   ├── grid-setup.md                      ← 12 Column Grid 설정 방법
│   ├── autolayout-guide.md               ← Auto Layout 완전 정복
│   └── figma-css-mapping.md              ← Figma ↔ CSS 대응표
│
└── css-reference/                         ← CSS 레퍼런스
    ├── README.md                          ← CSS 레퍼런스 안내
    ├── box-model.md                       ← CSS Box Model 설명
    ├── flexbox-guide.md                   ← Flexbox 완전 정복
    ├── grid-guide.md                      ← CSS Grid 가이드
    └── publishing-prompt.md              ← AI 퍼블리싱 프롬프트 가이드
```

---

## 🛠 실습 프로젝트: 정부24 민원서비스 리디자인

| 화면 | 파일 | 핵심 구현 기술 |
|------|------|--------------|
| 메인 홈페이지 | `index.html` | Flexbox GNB + CSS Grid Hero + auto-fill 카드 |
| 민원 목록 | `service.html` | Grid 3컬럼 카드 + Flex 필터 탭 |
| 민원 신청 폼 | `apply.html` | Step Indicator + Grid 2컬럼 폼 |

### 실행 방법
1. `gov24-redesign/` 폴더를 VS Code에서 열기
2. Live Server 확장 프로그램 설치 후 `index.html` 우클릭 → Open with Live Server
3. 또는 `python -m http.server 8080` 실행 후 `http://localhost:8080` 접속

### 배포 (GitHub Pages)
```bash
git init
git add .
git commit -m "feat: gov24 redesign publishing"
git remote add origin https://github.com/[username]/[repo-name].git
git push -u origin main
# GitHub Settings → Pages → Source: main → Save
```

---

## 🔗 Figma ↔ CSS 핵심 대응 요약

| Figma | CSS |
|-------|-----|
| Auto Layout (Horizontal) | `display: flex; flex-direction: row;` |
| Auto Layout (Vertical) | `display: flex; flex-direction: column;` |
| Spacing between items | `gap: Npx` |
| Fill Container | `flex: 1` |
| Hug Contents | `width: fit-content` |
| Fixed Width | `width: Npx` |
| Padding | `padding: Npx` |
| Corner Radius | `border-radius: Npx` |
| Color Style | `var(--color-*)` |
| Drop Shadow | `box-shadow: X Y Blur Spread Color` |

---

## 📚 심화 학습 자료

| 자료 | 내용 |
|------|------|
| [MDN Web Docs](https://developer.mozilla.org) | HTML/CSS 공식 레퍼런스. Flexbox·Grid 가이드 최고 품질 |
| [CSS-Tricks Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) | Flexbox 시각적 설명의 바이블 |
| [Figma 공식 유튜브](https://youtube.com/figma) | Auto Layout, Component, Variables 공식 튜토리얼 |
| [Every Layout](https://every-layout.dev) | Flexbox·CSS Grid 기반 레이아웃 패턴 레시피 |
| [Smashing Magazine](https://smashingmagazine.com) | UI/UX 심화 아티클 |
