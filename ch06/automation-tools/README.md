# 자동화 도구 가이드

Chapter 6, 섹션 6.5

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `figma-plugins-guide.md` | Figma 플러그인 6종 사용법 |
| `lighthouse-guide.md` | Lighthouse 접근성 검사 가이드 |
| `axe-wave-guide.md` | axe DevTools + WAVE 사용법 |
| `ci-cd-pipeline.md` | 자동화 파이프라인 구축 가이드 |

---

## 자동화 범위 제한 안내

```
자동화 가능 (T1·T4 일부):
  ✅ 명도 대비 수치 계산
  ✅ alt text 부재 탐지
  ✅ HTML 구조 오류 탐지
  ✅ Figma 스타일 불일치 탐지

자동화 불가 (반드시 HITL 수동 검토):
  ❌ alt text 내용의 적절성 판단
  ❌ 맥락 기반 UX 흐름 적절성
  ❌ 브랜드·톤앤매너 일치 여부
  ❌ 환각 정보 사실 관계 검증
  ❌ 스크린리더 실제 사용 경험
```

---

## Figma 플러그인 목록

| 플러그인 | 비용 | 주요 기능 | HITL 적용 시점 |
|---------|------|---------|--------------|
| Contrast | 무료 | 명도 대비 즉시 계산, WCAG 자동 판정 | UI 완성 후 |
| Accessibility Checker | 무료 | 접근성 오류 자동 스캔 | 개발 핸드오프 전 |
| Design Lint | 무료 | 색상·폰트·여백이 가이드와 일치하는지 검사 | 컴포넌트 완성 후 |
| Similayer | 무료 | 비슷한 스타일 레이어 일괄 선택 | 컴포넌트 통일 작업 시 |
| Content Reel | 무료 | 실제 데이터로 자동 채우기 | 와이어프레임 → 시각 디자인 |
| Stark | 유료($20~/월) | 종합 접근성 검사 + WCAG 보고서 | 법적 의무 준수 프로젝트 |
