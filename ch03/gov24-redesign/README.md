# 정부24 민원서비스 리디자인 — 퍼블리싱 프로젝트

Chapter 3 통합 실습 프로젝트입니다.  
Figma 디자인 → HTML/CSS 퍼블리싱 완전 구현 예제입니다.

---

## 📁 파일 구조

```
gov24-redesign/
├── index.html          ← 메인 홈페이지
├── service.html        ← 민원 목록 페이지
├── apply.html          ← 민원 신청 폼
└── assets/
    └── css/
        ├── tokens.css              ← 디자인 토큰 (CSS 변수 전체)
        ├── reset.css               ← CSS 초기화 + 컨테이너
        ├── components/
        │   ├── button.css          ← 버튼 컴포넌트
        │   ├── card.css            ← 카드 컴포넌트
        │   ├── form.css            ← 폼·입력 컴포넌트
        │   └── nav.css             ← GNB·모바일 헤더·하단 탭바
        └── pages/
            ├── home.css            ← 홈 페이지 전용 스타일
            ├── service.css         ← 민원 목록 전용 스타일
            └── apply.css           ← 신청 폼 전용 스타일
```

---

## 🚀 실행 방법

### VS Code Live Server (권장)
1. VS Code에서 `gov24-redesign/` 폴더 열기
2. Extensions에서 "Live Server" 설치
3. `index.html` 우클릭 → **Open with Live Server**
4. `http://127.0.0.1:5500` 자동 오픈

### Python 간이 서버
```bash
cd gov24-redesign
python -m http.server 8080
# http://localhost:8080 접속
```

---

## 🎨 디자인 토큰 (tokens.css)

| 토큰 | 값 | 용도 |
|------|----|------|
| `--color-primary` | `#1A3A5C` | 브랜드 진한 네이비 |
| `--color-accent` | `#2E86C1` | 강조 파란색, CTA |
| `--color-accent2` | `#1ABC9C` | 보조 강조 민트 |
| `--color-bg` | `#F9FAFB` | 페이지 배경 |
| `--color-surface` | `#FFFFFF` | 카드·패널 배경 |
| `--space-4` | `16px` | 컴포넌트 내부 기본 padding |
| `--space-6` | `24px` | 섹션 내 그룹 간격 |
| `--text-base` | `16px` | 본문 기본 폰트 크기 |
| `--radius-md` | `8px` | 버튼·입력 모서리 반지름 |

---

## 📐 CSS 로드 순서

```html
<!-- 반드시 이 순서대로 링크 -->
<link rel="stylesheet" href="assets/css/tokens.css">   <!-- 1. 변수 정의 -->
<link rel="stylesheet" href="assets/css/reset.css">    <!-- 2. 초기화 -->
<link rel="stylesheet" href="assets/css/components/nav.css">
<link rel="stylesheet" href="assets/css/components/button.css">
<link rel="stylesheet" href="assets/css/components/card.css">
<link rel="stylesheet" href="assets/css/components/form.css">
<link rel="stylesheet" href="assets/css/pages/home.css"> <!-- 3. 페이지별 -->
```

---

## 🌐 배포 (GitHub Pages)

```bash
# 1. 저장소 생성 및 업로드
git init
git add .
git commit -m "feat: gov24 redesign publishing"
git remote add origin https://github.com/[username]/gov24-redesign.git
git push -u origin main

# 2. GitHub → Settings → Pages → Source: main → Save
# 3. https://[username].github.io/gov24-redesign 에서 확인
```

---

## ✅ 최소 구현 요구사항 체크리스트

- [ ] 3개 HTML 파일 완성 (index, service, apply)
- [ ] CSS 변수 토큰 시스템 (tokens.css)
- [ ] 반응형: 모바일(390px) + 데스크톱(1440px) 정상 표시
- [ ] 접근성: 모든 이미지 alt, 버튼 aria-label 포함
- [ ] 호버 효과: 버튼, 카드, 링크 Hover 상태 CSS

## 🌟 보너스 구현

- [ ] CSS 애니메이션: 카드 진입 효과 (fade-in)
- [ ] 다크 모드: `prefers-color-scheme` 미디어 쿼리 (tokens.css에 포함)
- [ ] 스크롤 스파이: 헤더 스크롤 시 그림자 효과 (JS 포함)

---

## 🔍 브라우저 테스트 체크리스트

| 항목 | 방법 | 목표 |
|------|------|------|
| 반응형 확인 | Chrome F12 → `Ctrl+Shift+M` | 390px · 768px · 1440px |
| 접근성 점수 | Chrome Lighthouse → Accessibility | 90점 이상 |
| 성능 점수 | Chrome Lighthouse → Performance | 80점 이상 |
| HTML 유효성 | [validator.w3.org](https://validator.w3.org) | 오류 0개 |
| CSS 유효성 | [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator) | 오류 0개 |
