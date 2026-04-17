# Chapter 4 — 공공 웹페이지 진단 및 리디자인

> Public Web Page Diagnosis & Redesign  
> 데이터와 논리에 기반한 근거 있는 디자인 능력 배양  
> AI를 활용한 UI·UX 디지털디자인 실무

---

## 📌 학습 목표

| # | 목표 |
|---|------|
| 1 | 공공 웹페이지의 UX 문제를 체계적으로 진단하고 근거 기반 분석 보고서 작성 |
| 2 | WCAG 2.1과 국내 공공기관 접근성 인증 기준을 이해하고 실제 사이트에 적용 |
| 3 | 사용자 여정 지도(UJM)와 휴리스틱 평가를 통해 UX 문제점을 데이터로 시각화 |
| 4 | AI 도구를 활용하여 리디자인 시안을 신속하게 도출하고 검증 |
| 5 | Figma로 공공 웹페이지 리디자인 프로토타입을 제작하고 발표 자료 구성 |

---

## 📁 디렉터리 구조

```
Chapter4/
├── README.md                            ← 이 파일 (전체 안내)
│
├── diagnosis/                           ← UX 진단 도구 및 워크시트
│   ├── README.md
│   ├── heuristic-worksheet.md           ← Nielsen 10대 휴리스틱 진단 워크시트
│   ├── wcag-checklist.md                ← WCAG 2.1 AA 체크리스트
│   ├── problem-definition-template.md   ← 문제 정의서 템플릿
│   └── accessibility-audit.md          ← 접근성 자동 진단 가이드
│
├── figma-templates/                     ← Figma 컴포넌트·레이아웃 명세
│   ├── README.md
│   ├── public-ui-components.md          ← 공공 UI 핵심 컴포넌트 설계 명세
│   ├── color-system.md                  ← 공공 UI 색상 시스템 (접근성 대비율 포함)
│   ├── typography-guide.md              ← 공공 웹 타이포그래피 가이드
│   ├── redesign-workflow.md             ← Figma 리디자인 작업 흐름
│   └── before-after-template.md        ← Before/After 비교 프레임 구성법
│
├── design-system/                       ← 공공 UI CSS 디자인 시스템
│   ├── README.md
│   ├── tokens.css                       ← 공공 UI 디자인 토큰 (CSS 변수)
│   └── components.css                   ← 공공 UI 핵심 컴포넌트 CSS
│
├── ux-research/                         ← UX 리서치 도구
│   ├── README.md
│   ├── user-journey-map-template.md     ← 사용자 여정 지도 템플릿
│   ├── persona-template.md              ← 페르소나 작성 템플릿 (3종)
│   ├── card-sorting-analysis.md        ← 카드 소팅 분석 가이드
│   └── sitemap-redesign.md             ← 사이트맵 재설계 원칙 및 예시
│
├── prompts/                             ← AI 활용 프롬프트 모음
│   ├── README.md
│   ├── ux-diagnosis-prompt.md          ← UX 진단 AI 프롬프트
│   ├── card-sorting-prompt.md          ← 카드 소팅 분석 AI 프롬프트
│   └── redesign-prompt.md              ← 리디자인 시안 AI 프롬프트
│
└── project/                             ← 종합 실전 프로젝트 가이드
    ├── README.md
    ├── project-guide.md                 ← 프로젝트 단계별 수행 가이드
    ├── evaluation-rubric.md             ← 평가 기준 (Rubric)
    └── final-checklist.md              ← 최종 제출 전 검토 체크리스트
```

---

## 🗂 섹션별 요약

| 섹션 | 주제 | 핵심 내용 | 유형 | 소요 시간 |
|------|------|-----------|------|-----------|
| 4-1 | 공공 웹페이지 UX·접근성 기준 | WCAG 2.1 POUR 원칙 + 국내 KWCAG 인증 | 이론+실습 | 3시간 |
| 4-2 | 사용 불편 요소 분석 및 문제 정의 | Nielsen 10 Heuristics + 문제 정의서(HMW) | 실습 중심 | 4시간 |
| 4-3 | 핵심 기능 중심 구조 재설계 | IA 재설계 + 카드 소팅 + 태스크 플로우 최적화 | 실습+AI | 4시간 |
| 4-4 | 사용자 여정 기반 리디자인 시각화 | UJM + 페르소나 + Figma Hi-fi 시안 | 프로젝트 | 5시간 |
| 4-5 | 종합 실전 프로젝트 | 진단→분석→시안→발표 전 과정 (2주) | 팀 프로젝트 | 4시간 |

---

## 🔧 진단 대상 사이트 (실습 선택)

- **정부24** — gov.kr | 주요 민원 신청
- **국민건강보험공단** — nhis.or.kr | 건강보험 조회/납부
- **국민신문고** — epeople.go.kr | 민원·제안 신청

---

## 📊 WCAG 2.1 핵심 체크 요약

| 원칙 | 핵심 기준 | 실무 측정 방법 |
|------|-----------|--------------|
| **P** 인식 가능성 | 색상 대비 4.5:1 이상 | Chrome Contrast Analyzer |
| **O** 운용 가능성 | 키보드로 100% 조작 | Tab 키 순차 탐색 테스트 |
| **U** 이해 가능성 | 오류 메시지 구체적 설명 | 폼 제출 오류 시나리오 테스트 |
| **R** 견고성 | 유효한 HTML + ARIA | axe DevTools, WAVE |

---

## 📚 참고 도구

| 도구 | 용도 | 접근 |
|------|------|------|
| axe DevTools | 접근성 자동 진단 (Chrome 확장) | [deque.com/axe](https://deque.com/axe) |
| WAVE | 웹 접근성 평가 | [wave.webaim.org](https://wave.webaim.org) |
| Lighthouse | 성능·접근성·SEO 종합 진단 | Chrome DevTools 내장 |
| Stark (Figma) | 접근성 색상 대비 검증 플러그인 | Figma Community |
| Hotjar | 히트맵·세션 녹화 | [hotjar.com](https://hotjar.com) |
| GDS Design System | 영국 정부 오픈소스 UI 컴포넌트 | [design-system.service.gov.uk](https://design-system.service.gov.uk) |
