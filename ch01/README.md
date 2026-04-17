# Chapter 1 — UI/UX 아키텍처 설계

> AI를 활용한 UIUX 디지털디자인 실무 교재  
> 대상: 초급 ~ 중급 개발자 · 실습 중심 · 2024

---

## 📌 이 챕터에서 배우는 것

| 번호 | 학습 목표 |
|------|-----------|
| ① | UI/UX 설계 프로세스 전체 흐름 이해 |
| ② | 사이트맵(Sitemap)과 정보 아키텍처(IA) 설계 원칙 및 실습 |
| ③ | Lo-Fi → Mid-Fi → Hi-Fi 와이어프레임 제작 |
| ④ | 사용자 흐름을 시각화하는 태스크 플로우(Task Flow) 작성 |
| ⑤ | AI 도구(ChatGPT, Claude, Figma AI)를 활용한 설계 생산성 향상 |
| ⑥ | 통합 실습: 공공 민원 서비스 리디자인 프로젝트 |

---

## 📁 디렉터리 구조

```
Chapter1/
├── README.md                         ← 이 파일 (전체 안내)
│
├── sitemap/
│   ├── README.md                     ← 사이트맵 설명
│   └── sitemap.txt                   ← 정부24 민원서비스 사이트맵 (텍스트)
│
├── taskflow/
│   ├── README.md                     ← 태스크 플로우 설명
│   ├── taskflow_certificate.txt      ← 주민등록등본 발급 플로우 (텍스트)
│   └── taskflow_swimlane.txt         ← 스윔레인 다이어그램 구조
│
├── wireframe/
│   ├── README.md                     ← 와이어프레임 설명
│   └── wireframe_spec.md             ← 화면별 UI 스펙 정의
│
├── styles/
│   ├── README.md                     ← 스타일 가이드 설명
│   ├── spacing.css                   ← 8pt Grid 간격 시스템 (CSS 변수)
│   ├── grid.css                      ← 12 Column Grid 레이아웃
│   └── breakpoints.css               ← 반응형 브레이크포인트 정의
│
└── utils/
    ├── README.md                     ← 유틸리티 설명
    └── ia-principles-checklist.md   ← IA 8원칙 체크리스트
```

---

## 🗂 섹션별 요약

### 1.1 UI/UX 설계의 개요와 프로세스

- **더블 다이아몬드(Double Diamond)** 모델: Discover → Define → Develop → Deliver
- **린 UX 사이클**: Think(가설) → Make(MVP) → Check(검증)
- **애자일 UX 스프린트**: Sprint 0(킥오프) → Sprint N(지속 개선)

### 1.2 정보 설계 (Information Architecture)

- **IA 4요소**: 조직화, 레이블링, 내비게이션, 검색
- **카드 소팅**: 개방형(Open) / 폐쇄형(Closed)
- **사이트맵**: 3단계 계층 구조, 페이지 고유 코드 부여
- **IA 8원칙**: 객체, 선택, 공개, 예시, 정문, 다중분류, 집중내비게이션, 성장

### 1.3 와이어프레임 작성하기 (Wireframe)

- **충실도(Fidelity)**: Lo-Fi → Mid-Fi → Hi-Fi
- **그리드 시스템**: 12 Column Grid + 8pt Grid System
- **Figma 기본 단축키** 및 컴포넌트 주석(Annotation) 작성법
- **반응형 브레이크포인트**: xs / sm / md / lg / xl

### 1.4 태스크 플로우 작성하기 (Task Flow)

- **ISO 5807 기반 플로우차트 기호**: 타원(시작/종료), 직사각형(프로세스), 마름모(결정), 평행사변형(I/O)
- **작성 5단계**: 태스크 선정 → 액터 정의 → 해피 패스 → 예외 케이스 → 검토
- **스윔레인**: 사용자 / 프론트엔드 / 백엔드 / 외부 API / 결제 시스템

### 1.5 실전 통합 실습 프로젝트

**프로젝트명**: 정부24 민원서비스 UX 리디자인  
**핵심 태스크**: ① 주민등록등본 발급 ② 전입신고 ③ 열람 서비스

| Phase | 내용 | 소요 시간 |
|-------|------|-----------|
| Phase 1 | 현황 분석 | 30분 |
| Phase 2 | IA 설계 | 60분 |
| Phase 3 | 와이어프레임 제작 | 120분 |
| Phase 4 | 태스크 플로우 작성 | 60분 |

---

## 🛠 실습 도구

| 도구 | 용도 | 비고 |
|------|------|------|
| [Figma](https://www.figma.com) | 와이어프레임, 사이트맵 시각화 | 무료 플랜 사용 가능 |
| [FigJam](https://www.figma.com/figjam) | 사이트맵, 스윔레인 | Figma 내 포함 |
| [Optimal Workshop](https://www.optimalworkshop.com) | 카드 소팅 | 무료 체험판 |
| ChatGPT / Claude | AI 분석 및 초안 생성 | 프롬프트 예시 참고 |

---

## ✅ 최종 제출 기준

- [ ] 사이트맵: 최소 3단계 계층, 모든 페이지에 고유 코드 부여
- [ ] 와이어프레임: 데스크톱 3페이지 + 모바일 3페이지
- [ ] 태스크 플로우: 2개 태스크, 각각 예외 케이스 포함
- [ ] Figma 파일: 'View' 권한으로 공유 링크 제출
- [ ] AI 활용 과정 기록: 사용한 프롬프트 스크린샷 첨부

---

## 📚 심화 학습 자료

| 자료 | 설명 |
|------|------|
| Information Architecture (4th Ed.) — Peter Morville | IA의 바이블, 영문 원서 |
| Don't Make Me Think — Steve Krug | 웹 사용성 핵심 개념 |
| [Nielsen Norman Group](https://www.nngroup.com) | UX 연구 기반 아티클 |
| [Figma Community](https://www.figma.com/community) | 무료 와이어프레임 키트 |
| Coursera UX Design Certificate (Google) | 한국어 자막 지원 UX 입문 과정 |
