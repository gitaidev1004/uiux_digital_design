# Chapter 8 — 실전 프로젝트 및 포트폴리오
## AI 활용 생산성 있는 UI 리디자인·구현 능력 완성

---

## 📁 폴더 구조

```
Chapter8/
├── README.md                        ← 이 파일 (전체 안내)
│
├── 01_hero_section/                 ← 랜딩페이지 Hero 섹션 HTML/CSS
│   ├── index.html
│   ├── style.css
│   └── README.md
│
├── 02_landing_page/                 ← 전체 랜딩페이지 (AIDA+ 구조)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
│
├── 03_scroll_animation/             ← Intersection Observer 스크롤 애니메이션
│   ├── index.html
│   ├── style.css
│   ├── animation.js
│   └── README.md
│
├── 04_framer_component/             ← Framer React CTA 버튼 컴포넌트
│   ├── AnimatedButton.jsx
│   ├── package.json
│   └── README.md
│
├── 05_figma_templates/              ← Figma 템플릿 가이드 & 구조 명세
│   ├── figma_file_structure.md
│   ├── design_tokens.json
│   ├── component_guide.md
│   └── README.md
│
├── 06_portfolio_template/           ← 포트폴리오 케이스 스터디 HTML 템플릿
│   ├── index.html
│   ├── style.css
│   └── README.md
│
└── 07_README_docs/                  ← 섹션별 AI 프롬프트 & 실습 가이드
    ├── ai_prompts.md
    ├── checklist_deploy.md
    ├── ux_redesign_guide.md
    └── rubric_evaluation.md
```

---

## 🚀 빠른 시작

### 1. Hero 섹션만 먼저 보고 싶다면
```bash
# 01_hero_section 폴더의 index.html을 브라우저로 열기
open 01_hero_section/index.html
```

### 2. 전체 랜딩페이지 실행
```bash
open 02_landing_page/index.html
```

### 3. Framer 컴포넌트 사용
```bash
cd 04_framer_component
npm install
# Framer 프로젝트에 AnimatedButton.jsx를 복사하여 사용
```

### 4. Vercel 배포
```bash
# GitHub에 push 후 vercel.com에서 연동
git init
git add .
git commit -m "Chapter 8 Landing Page"
git push origin main
# vercel.com → Add New Project → Import
```

---

## 🛠 사용 기술 스택

| 기술 | 용도 |
|------|------|
| HTML5 (Semantic) | 구조 마크업 |
| CSS3 (Custom Properties, Flexbox, Grid) | 스타일링 & 반응형 |
| Vanilla JavaScript (ES6+) | 인터랙션, 스크롤 애니메이션 |
| Intersection Observer API | 스크롤 트리거 애니메이션 |
| React + Framer Motion | Framer 컴포넌트 |
| WebP 이미지 포맷 | 성능 최적화 |

---

## ♿ 접근성 기준

모든 코드는 **WCAG 2.1 AA 기준**을 따릅니다.

- 색상 대비율: 텍스트 4.5:1 이상, 대형 텍스트 3:1 이상
- 키보드 접근성: 모든 인터랙티브 요소 Tab 접근 가능
- ARIA 레이블: 스크린 리더 지원
- `prefers-reduced-motion`: 애니메이션 축소 모드 지원
- 최소 터치 타깃: 44px × 44px

---

## 📊 성능 목표 (Core Web Vitals)

| 지표 | 목표 |
|------|------|
| LCP | 2.5초 이내 |
| FID / INP | 100ms / 200ms 이내 |
| CLS | 0.1 이하 |
| Lighthouse 전체 점수 | 80점 이상 |
| Lighthouse 접근성 | 90점 이상 |

---

## 📚 관련 학습 자료

- `07_README_docs/ai_prompts.md` — 섹션별 AI 활용 프롬프트 모음
- `07_README_docs/checklist_deploy.md` — 배포 전 최종 점검 체크리스트
- `07_README_docs/ux_redesign_guide.md` — UX 리디자인 전체 프로세스 가이드
- `07_README_docs/rubric_evaluation.md` — 평가 루브릭 및 기준

---

## ✍️ 작성자

UXAI Academy — Chapter 8 실전 프로젝트 및 포트폴리오
