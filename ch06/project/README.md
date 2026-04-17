# 통합 실습 프로젝트

Chapter 6, 섹션 6.7

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 프로젝트명 | 공공 민원 처리 앱 AI-생성 UI의 HITL 전문가 검증 |
| 시나리오 | AI 도구로 생성된 지역 민원 처리 앱 3개 화면(홈·민원 접수·처리 현황) HITL 검증 |
| 제출 산출물 | ① HITL 통합 오류 탐지 보고서 ② 개선 전·후 화면 비교 ③ 팀 HITL 프로세스 제안서 |
| 예상 소요 | 4~6시간 (개인) / 2~3시간 (3인 팀) |

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `hitl-report-template.md` | HITL 오류 탐지 보고서 양식 |
| `team-hitl-proposal-template.md` | 팀 HITL 프로세스 제안서 양식 |

---

## 실습 4단계 흐름

```
Step 1: AI 초안 생성
  → prompts/ai-draft-generation-prompt.md 사용
  → 생성 결과 수정 없이 원본 보존

Step 2: 5대 유형 오류 탐지
  → checklists/hitl-integrated-worksheet.md 사용
  → 각 오류 심각도 분류

Step 3: 정제 실행
  → 심각도 3~4부터 시작
  → prompts/refinement-prompts.md 또는 직접 수정
  → Before/After 비교 문서 작성

Step 4: 팀 HITL 프로세스 제안서
  → team-hitl-proposal-template.md 사용
```
