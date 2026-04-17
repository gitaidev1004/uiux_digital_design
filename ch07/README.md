# Chapter 7 — 내 디자인 배포하기

> AI를 활용한 UIUX 디지털디자인 실무 교재  
> 초급 ~ 중급 개발자 대상 | 실습 중심 | 2024

---

## 📁 폴더 구조

```
Chapter7/
├── README.md                        ← 이 파일
├── 01_design-tokens/                ← 7.2 디자인 토큰 체계
│   ├── README.md
│   ├── tokens.json                  ← Tokens Studio 내보내기 형식
│   ├── sd.config.json               ← Style Dictionary 설정
│   └── output/
│       ├── variables.css            ← CSS Custom Properties 출력
│       └── tokens.js                ← JS 토큰 출력
├── 02_figma-variables/              ← 7.2.4 Figma Variables JSON
│   ├── README.md
│   └── figma-variables.json
├── 03_dev-mode/                     ← 7.3 Dev Mode CSS/React 추출 예시
│   ├── README.md
│   ├── hero-section.css
│   ├── button.css
│   └── Button.tsx
├── 04_framer/                       ← 7.4 Framer Code Component
│   ├── README.md
│   └── AnimatedCounter.tsx
├── 05_qa-testing/                   ← 7.5 QA 자동화 설정
│   ├── README.md
│   ├── postcss.config.js
│   ├── .htaccess
│   └── lighthouse-ci.json
├── 06_deployment/                   ← 7.6 배포 설정 파일
│   ├── README.md
│   ├── vercel.json
│   ├── .env.example
│   ├── .gitignore
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── analytics.js
│   └── index.html                   ← GA4 + OG Tags 포함 예시
├── 07_figma-templates/              ← Figma 템플릿 가이드
│   ├── README.md
│   ├── design-system-checklist.md
│   └── handoff-checklist.md
└── 08_design-system-template/       ← 디자인 시스템 전체 템플릿
    ├── README.md
    ├── style-guide.md
    ├── component-spec.md
    └── tokens-full.json
```

---

## 🗺️ 학습 흐름

| 섹션 | 주제 | 폴더 |
|------|------|------|
| 7.2 | 디자인 시스템 & 토큰 | `01_design-tokens/`, `02_figma-variables/` |
| 7.3 | Dev Mode 핸드오프 | `03_dev-mode/` |
| 7.4 | Framer 구현 | `04_framer/` |
| 7.5 | QA 테스트 | `05_qa-testing/` |
| 7.6 | 서비스 배포 | `06_deployment/` |
| 부록 | Figma 템플릿 & 디자인 시스템 | `07_figma-templates/`, `08_design-system-template/` |

---

## ⚙️ 필수 도구

| 도구 | 용도 | 설치 |
|------|------|------|
| Node.js 18+ | Style Dictionary, 빌드 | [nodejs.org](https://nodejs.org) |
| Figma | 디자인 & Dev Mode | [figma.com](https://figma.com) |
| Framer | 노코드 웹 구현 | [framer.com](https://framer.com) |
| Vercel CLI | 배포 | `npm i -g vercel` |

---

## 🚀 빠른 시작

```bash
# 1. 디자인 토큰 → CSS 변환
cd 01_design-tokens
npm install -g style-dictionary
npx style-dictionary build --config sd.config.json

# 2. Vercel 배포
cd ../06_deployment
vercel --prod
```

---

## 📌 참고 링크

- Framer 공식 문서: https://framer.com/learn
- Vercel 공식 문서: https://vercel.com/docs
- Core Web Vitals: https://web.dev/vitals
- WCAG 2.1 (한국어): https://wah.or.kr
- Tokens Studio: https://tokens.studio
