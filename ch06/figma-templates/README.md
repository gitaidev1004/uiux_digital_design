# Figma 검증 템플릿 명세

Chapter 6, 섹션 6.2.4 + 6.4

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `heuristic-evaluation-template.md` | 휴리스틱 평가 양식 (Nielsen 10원칙) |
| `severity-rating-guide.md` | 심각도 1~4 등급 분류 가이드 |
| `before-after-template.md` | 개선 전·후 비교 문서 구성법 |

---

## Figma에서 HITL 검증 작업 설정

```
권장 Figma 파일 구조:

📄 hitl-review.fig
│
├── 📄 01_AI_Original      ← AI 생성 원본 (수정 금지)
├── 📄 02_Error_Annotation ← 오류 표시 (빨간 테두리, 화살표, 메모)
├── 📄 03_Refined          ← 정제된 결과물
└── 📄 04_Comparison       ← Before/After 나란히 비교

주석(Annotation) 색상 규칙:
  빨강 (#FF3B30): 심각도 4 — 즉시 수정
  주황 (#FF9500): 심각도 3 — 우선 수정
  노랑 (#FFCC00): 심각도 2 — 권장 수정
  회색 (#8E8E93): 심각도 1 — 백로그
```
