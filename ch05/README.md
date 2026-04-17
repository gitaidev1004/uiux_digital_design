# Chapter 5 — 백지공포 탈출과 시각화

> 기획서 시각화 · Photoshop & Illustrator · AI 이미지 생성 · 목업 제작  
> AI를 활용한 UIUX 디지털디자인 실무 | 2024

---

## 📌 이 챕터에서 배우는 것

| # | 목표 |
|---|------|
| ① | 백지공포 극복 — 무드보드 + 5분 스케치(Crazy 8s) 프레임워크 |
| ② | 기획서 텍스트 → 시각 언어 변환 5단계 프로세스 |
| ③ | Adobe Photoshop — UI 목업, 배너, 이미지 합성 |
| ④ | Adobe Illustrator — 아이콘, 인포그래픽, 로고타입 |
| ⑤ | AI 이미지 생성 (Midjourney · DALL-E 3 · Firefly) 실무 활용 |
| ⑥ | 통합 실습: 랜딩페이지 전체 시각 자료 패키지 제작 |

---

## 📁 디렉터리 구조

```
Chapter5/
├── README.md
│
├── moodboard/
│   ├── README.md                     ← 무드보드 제작 가이드
│   ├── moodboard-template.md         ← 무드보드 5요소 템플릿
│   └── content-inventory.md          ← 콘텐츠 인벤토리 → UI 컴포넌트 매핑
│
├── figma-templates/
│   ├── README.md                     ← Figma Hi-Fi 작업 가이드
│   ├── color-variables.md            ← Color Variables (디자인 토큰)
│   ├── typography-styles.md          ← Text Styles 등록 목록
│   ├── component-spec.md             ← 컴포넌트 설계 명세
│   ├── landing-page-skeleton.md      ← 랜딩페이지 스켈레톤 구조
│   └── design-checklist.md          ← Hi-Fi 완성 체크리스트
│
├── design-system/
│   ├── README.md
│   ├── tokens.css                    ← 디자인 토큰 CSS 변수 전체
│   ├── typography.css                ← 타이포그래피 스타일
│   └── landing-page.css              ← 랜딩페이지 레이아웃 CSS
│
├── ai-prompts/
│   ├── README.md                     ← AI 이미지 도구 비교 & 저작권
│   ├── prompt-structure.md           ← 프롬프트 6요소 가이드
│   ├── midjourney-prompts.md         ← Midjourney 프롬프트 컬렉션
│   ├── dalle-prompts.md              ← DALL-E 3 프롬프트 컬렉션
│   └── firefly-guide.md              ← Adobe Firefly 활용 가이드
│
├── photoshop-guide/
│   ├── README.md                     ← 포토샵 UI 활용 범위
│   ├── mockup-workflow.md            ← 스마트 오브젝트 목업 워크플로우
│   ├── banner-layer-structure.md     ← 배너 레이어 구조 명세
│   └── background-removal.md        ← 배경 제거 3가지 방법
│
├── illustrator-guide/
│   ├── README.md                     ← 일러스트레이터 vs 포토샵 비교
│   ├── icon-creation-guide.md        ← 24px 아이콘 제작 단계별 가이드
│   ├── icon-list.md                  ← 제작할 아이콘 목록 & SVG 내보내기
│   └── infographic-guide.md          ← 인포그래픽 유형별 제작 방법
│
└── project/
    ├── README.md                     ← 통합 실습 프로젝트 개요
    ├── delivery-structure.md         ← 납품 패키지 폴더 구조
    └── final-checklist.md           ← 최종 제출 체크리스트
```

---

## 🎨 시각화 5단계 프로세스

| 단계 | 이름 | 작업 내용 |
|------|------|-----------|
| 1 | **콘텐츠 인벤토리** | 기획서 텍스트를 섹션·UI 컴포넌트로 분류 |
| 2 | **레이아웃 스켈레톤** | 색상·폰트 없이 회색 블록으로 구조 설계 |
| 3 | **시각 언어 결정** | 색상·폰트·이미지·아이콘 스타일 확정 |
| 4 | **컴포넌트별 시각화** | Header → Hero → Features → CTA → Footer 순서 |
| 5 | **일관성 검토** | 색상·타이포·간격 통일성 전체 점검 |

---

## 🛠 도구별 사용 시점

| 도구 | 사용 시점 | 주요 용도 |
|------|-----------|-----------|
| Figma | Hi-Fi UI 디자인 전 과정 | 컴포넌트, 프로토타입 |
| Photoshop | 이미지 편집, 목업 합성 | 목업, 배너, 합성 |
| Illustrator | 벡터 그래픽 | 아이콘, 로고, 인포그래픽 |
| Midjourney | 창의적 히어로 이미지 | 배경, 감성 이미지 |
| DALL-E 3 | 설명 기반 이미지 | UI 다이어그램, 설명 이미지 |
| Adobe Firefly | 포토샵 내 AI | 배경 생성, 인페인팅 |

---

## 📦 최종 납품 패키지 구조

```
gov24_redesign_visual_package/
├── 01_Moodboard/      ← 무드보드 이미지 + 색상 스와치(.ase)
├── 02_Icons/          ← SVG 아이콘 세트 (24개+)
├── 03_Images/         ← 히어로 이미지 + 인포그래픽
├── 04_Mockups/        ← 디바이스 목업 이미지
├── 05_Banners/        ← SNS 배너, 앱스토어 스크린샷
├── 06_Figma/          ← Figma 파일 링크
└── README.md
```
