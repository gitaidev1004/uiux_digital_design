# Chapter 6 — HITL(Human-In-The-Loop) 전문가 되기

> AI가 만든 결과물의 오류를 찾고 전문가의 눈으로 검증·정제하는 핵심 역량 완전 정복  
> 대상: 초급~중급 UI/UX 디자이너 및 기획자 | 예상 학습 시간: 18~22시간

---

## 📌 학습 목표

생성형 AI가 만들어낸 UI/UX 결과물에 내재된 오류와 불일치를 전문가의 시각으로 탐지하고,  
체계적인 가이드라인 기반 사용성 검증 프로세스를 통해 고품질 디자인으로 정제하는  
**HITL 전문 역량**을 습득한다.

---

## 📁 디렉터리 구조

```
Chapter6/
├── README.md                              ← 이 파일
│
├── checklists/                            ← 검증 워크시트 & 체크리스트
│   ├── README.md
│   ├── hitl-integrated-worksheet.md      ← 5대 유형 통합 오류 탐지 워크시트 (15항목)
│   ├── component-inventory-checklist.md  ← 컴포넌트 인벤토리 체크리스트
│   ├── flow-walkthrough-script.md        ← 플로우 워크스루 수행 스크립트
│   ├── edge-case-checklist.md            ← 엣지 케이스 체크리스트
│   └── wcag-checklist.md                 ← WCAG 2.1 AA + KWCAG 2.2 체크리스트
│
├── figma-templates/                       ← Figma 검증 템플릿 명세
│   ├── README.md
│   ├── heuristic-evaluation-template.md  ← 휴리스틱 평가 양식 (Nielsen 10원칙)
│   ├── severity-rating-guide.md          ← 심각도 1~4 등급 분류 가이드
│   └── before-after-template.md          ← 개선 전·후 비교 문서 구성법
│
├── automation-tools/                      ← 자동화 도구 설정 & 사용 가이드
│   ├── README.md
│   ├── figma-plugins-guide.md            ← Figma 플러그인 6종 사용법
│   ├── lighthouse-guide.md               ← Lighthouse 접근성 검사 가이드
│   ├── axe-wave-guide.md                 ← axe DevTools + WAVE 사용법
│   └── ci-cd-pipeline.md                 ← 자동화 파이프라인 구축 가이드
│
├── prompts/                               ← AI 프롬프트 모음
│   ├── README.md
│   ├── ai-draft-generation-prompt.md     ← AI 초안 생성 프롬프트
│   └── refinement-prompts.md             ← 리파인먼트 프롬프팅 3패턴
│
├── project/                               ← 통합 실습 프로젝트 가이드
│   ├── README.md
│   ├── hitl-report-template.md           ← HITL 오류 탐지 보고서 양식
│   └── team-hitl-proposal-template.md    ← 팀 HITL 프로세스 제안서 양식
│
└── rubric/
    ├── README.md
    ├── self-assessment-rubric.md         ← HITL 전문가 자가 진단 루브릭
    └── maturity-model.md                 ← HITL 성숙도 5단계 모델
```

---

## 🗂 섹션별 요약

| 섹션 | 주제 | 핵심 내용 |
|------|------|-----------|
| 6.1 | HITL 개념 | Active Learning / Human Oversight / Human Initiation 3가지 패턴 |
| 6.2 | 가이드라인 검증 | Nielsen 10대 원칙, HIG, MD3, WCAG 2.1 기준 |
| 6.3 | 오류 탐지 | T1 시각 / T2 콘텐츠 / T3 플로우 / T4 접근성 / T5 브랜드 5대 유형 |
| 6.4 | 디자인 정제 | 수용/수정/거부 3분류 + 리파인먼트 프롬프팅 3패턴 |
| 6.5 | 자동화 도구 | Figma 플러그인 6종 + 브라우저 도구 4종 + CI/CD |
| 6.6 | 도메인별 전략 | 의료/금융/공공 고위험 도메인 특수 기준 |
| 6.7 | 통합 실습 | 공공 민원 처리 앱 AI-생성 UI HITL 검증 프로젝트 |
| 6.8 | 성숙도 모델 | HITL 성숙도 5단계 + 자가 진단 루브릭 |

---

## 🔄 HITL 3가지 패턴

| 패턴 | 명칭 | 설명 | UI/UX 적용 |
|------|------|------|-----------|
| 패턴 1 | Active Learning | AI가 불확실한 결과에 인간 검토 요청 | AI 컬러 팔레트 접근성 미달 → 디자이너 최종 확인 |
| 패턴 2 | Human Oversight | AI가 모두 처리, 인간이 최종 일괄 검수 | AI 50개 와이어프레임 → 디자이너 전체 리뷰 |
| 패턴 3 | Human Initiation | 인간이 기준 설정, AI가 세부 실행 | 디자이너 가이드라인 제공 → AI 컴포넌트 변형 생성 |

---

## ⚠️ AI 전용 vs HITL 통합 워크플로 비교

| 비교 항목 | AI 전용 | HITL 통합 |
|-----------|---------|-----------|
| 속도 | 매우 빠름 | 빠름 (검증 시간 추가) |
| 품질 | 맥락 오류·환각 리스크 높음 | 높은 품질, 오류 검증 완료 |
| 법적 리스크 | 접근성·저작권 위반 가능 | 인간 검수로 사전 차단 |
| 적합한 상황 | 내부 프로토타이핑, 탐색 | 클라이언트 납품, 공개 서비스 |

---

## 🤖 AI-인간 협업 정제 사이클 (5단계)

```
1. Generate  → 구조화된 프롬프트로 AI 초안 생성
2. Detect    → 5대 유형 체크리스트로 오류 탐지
3. Triage    → 수용/수정/거부 분류
4. Refine    → 리파인먼트 프롬프트 또는 직접 수정
5. Approve   → 최종 품질 기준 충족 확인 후 승인
```
