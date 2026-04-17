# Chapter 2 — AI 리터러시

> AI를 활용한 UIUX 디지털디자인 실무 교재  
> 생성형 AI의 원리를 이해하고 UI/UX 실무에 적용하는 핵심 역량 완전 정복  
> 대상: 초급~중급 UI/UX 디자이너 및 개발자 | 예상 학습 시간: 16~20시간

---

## 📌 학습 목표

생성형 AI의 기본 원리와 활용 한계를 이해하고, UI/UX 기획·설계·디자인 과정에 AI 도구를 적절히 적용하여 실무 생산성과 설계 품질을 향상시킬 수 있는 AI 활용 역량을 습득한다.

---

## 📁 디렉터리 구조

```
Chapter2/
├── README.md                              ← 이 파일 (전체 안내)
│
├── prompts/
│   ├── README.md                          ← 프롬프트 패턴 라이브러리 설명
│   ├── pattern-01-user-research.md        ← 패턴 1: 사용자 리서치 인사이트 추출
│   ├── pattern-02-wireframe-spec.md       ← 패턴 2: 화면 구조 설계 명세
│   ├── pattern-03-ux-writing.md           ← 패턴 3: 카피라이팅 및 UX Writing
│   ├── pattern-04-cot-competitor.md       ← 패턴 4: CoT + Few-Shot 경쟁사 분석
│   ├── pattern-05-appstore-review.md      ← 패턴 5: 앱스토어 리뷰 감성 분석
│   ├── pattern-06-hmw-question.md         ← 패턴 6: HMW 질문 생성
│   ├── pattern-07-wireframe-gen.md        ← 패턴 7: 와이어프레임 구조 생성
│   ├── pattern-08-ui-screenshot.md        ← 패턴 8: UI 스크린샷 분석 (멀티모달)
│   ├── pattern-09-sketch-convert.md       ← 패턴 9: 손 그림 와이어프레임 변환
│   └── image-gen-prompt.md                ← 이미지 생성 AI 프롬프트 구조
│
├── hitl/
│   ├── README.md                          ← HITL 검증 방법론 설명
│   ├── verification-worksheet.md          ← HITL 검증 워크시트 (실무 템플릿)
│   └── error-types.md                     ← AI 생성 UI 오류 유형 4가지 정리
│
├── data-literacy/
│   ├── README.md                          ← 데이터 리터러시 설명
│   ├── ux-metrics.md                      ← UX 핵심 지표 7가지 정리
│   └── decision-process.md               ← 데이터 기반 의사결정 5단계 프로세스
│
├── tools/
│   ├── README.md                          ← AI 도구 가이드 설명
│   ├── workflow-mapping.md                ← 워크플로별 AI 도구 매핑표
│   ├── figma-ai-guide.md                  ← Figma AI 핵심 기능 활용법
│   ├── v0dev-guide.md                     ← v0.dev UI 코드 생성 가이드
│   └── tool-evaluation-checklist.md       ← AI 도구 선택·평가 체크리스트
│
├── accessibility/
│   ├── README.md                          ← 접근성 AI 검사 안내
│   └── a11y-tools-guide.md                ← AI 기반 접근성 검사 도구 가이드
│
└── ethics/
    ├── README.md                          ← AI 윤리 및 보안 안내
    └── ethics-checklist.md                ← UI/UX 프로젝트 AI 윤리 체크리스트
```

---

## 🗂 섹션별 요약

| 섹션 | 주제 | 핵심 내용 | 실무 적용 포인트 |
|------|------|-----------|----------------|
| 2.1 | AI 윤리 및 보안 | 저작권·개인정보·편향·환각 4대 위험 + 국내외 규제 | 프로젝트 착수 전 AI 윤리 체크리스트 필수 실행 |
| 2.2 | 프롬프트 엔지니어링 | Role·Context·Task·Format·Example 5요소 구조화 | 팀 프롬프트 라이브러리 구축으로 지식 공유·재사용 |
| 2.3 | HITL 검증 | AI 프로세스에 인간 검증을 통합하는 방법론 | 모든 AI 출력물에 8항목 검증 워크시트 적용 |
| 2.4 | 데이터 리터러시 | UX 핵심 지표 이해와 5단계 데이터 기반 의사결정 | 히트맵·앱스토어 리뷰를 AI로 분석하는 습관 구축 |
| 2.5 | 생산성 도구 | 워크플로별 최적 AI 도구 매핑과 통합 워크플로 구축 | 가장 시간을 많이 쓰는 작업 1개부터 AI로 대체 실험 |
| 2.7~2.8 | 기술 이해 | LLM 원리·이미지 생성 AI·멀티모달 AI 실무 활용법 | AI 한계를 이해한 비판적 활용 자세 유지 |

---

## 🛠 실습 프로젝트 개요

**프로젝트명**: 지역 공공도서관 모바일 앱 UX 개선  
**목표**: 기존 도서관 앱의 핵심 불편 사항을 데이터 기반으로 분석하고, AI를 활용하여 개선된 UI 초안 도출  
**예상 소요 시간**: 총 4~6시간

| Phase | 내용 | 관련 파일 |
|-------|------|-----------|
| Phase 1 | AI 기반 현황 분석 (앱스토어 리뷰, 경쟁사 벤치마킹) | `prompts/pattern-05-appstore-review.md` |
| Phase 2 | 문제 정의 및 개선 방향 수립 (HMW 질문) | `prompts/pattern-06-hmw-question.md` |
| Phase 3 | AI 기반 와이어프레임 생성 + HITL 검증 | `prompts/pattern-07-wireframe-gen.md`, `hitl/verification-worksheet.md` |

---

## ✅ AI 리터러시 역량 자가 진단

| # | 역량 항목 | 관련 파일 |
|---|-----------|-----------|
| 1 | AI 윤리 체크리스트를 프로젝트에 독립적으로 적용할 수 있다 | `ethics/ethics-checklist.md` |
| 2 | 5요소 구조의 효과적인 프롬프트를 30분 내에 작성할 수 있다 | `prompts/` 전체 |
| 3 | Chain-of-Thought 기법을 복잡한 UX 분석에 적용할 수 있다 | `prompts/pattern-04-cot-competitor.md` |
| 4 | AI 생성 UI의 4가지 오류 유형을 스스로 탐지할 수 있다 | `hitl/error-types.md` |
| 5 | HITL 검증 워크시트를 팀 프로세스에 통합할 수 있다 | `hitl/verification-worksheet.md` |
| 6 | UX 핵심 지표 7가지의 의미를 설명하고 측정 도구를 알고 있다 | `data-literacy/ux-metrics.md` |
| 7 | 내 주요 워크플로 2개 이상에 AI 도구를 통합하고 있다 | `tools/workflow-mapping.md` |
| 8 | 멀티모달 AI로 기존 UI 스크린샷의 UX 분석을 수행할 수 있다 | `prompts/pattern-08-ui-screenshot.md` |

**점수 기준** (각 항목: 능숙 2점 / 부분 1점 / 미흡 0점)
- 12~16점: AI 리터러시 상급자
- 7~11점: AI 리터러시 중급자 — 부족한 항목의 해당 섹션 복습
- 0~6점: AI 리터러시 초급자 — 이 장을 처음부터 한 번 더 학습

---

## 📚 추천 지속 학습 리소스

| 리소스 | 내용 |
|--------|------|
| [Anthropic 공식 블로그](https://anthropic.com/news) | AI 최신 연구 동향 |
| [Nielsen Norman Group](https://nngroup.com) | AI UX 사례 연구 및 가이드라인 |
| [Google Design](https://design.google) | AI 디자인 원칙 및 패턴 라이브러리 |
| [Figma Blog](https://figma.com/blog) | Figma AI 신기능 및 활용 사례 |
| [한국인터넷진흥원](https://kisa.or.kr) | AI 보안·개인정보 가이드라인 |
