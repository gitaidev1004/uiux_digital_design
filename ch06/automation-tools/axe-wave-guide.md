# axe DevTools + WAVE 사용 가이드

Chapter 6, 섹션 6.5.2

---

## axe DevTools (Chrome 확장)

```
설치: Chrome 웹 스토어 → "axe DevTools" 검색 → 설치 (무료)

사용 방법:
1. 검사할 페이지 열기
2. F12 → 개발자도구 → axe DevTools 탭
3. [Analyze] 클릭
4. 결과 유형별 확인:
   Critical: 즉시 수정 필수 (사용 불가 수준)
   Serious:  우선 수정 권장
   Moderate: 개선 권장
   Minor:    낮은 우선순위

5. 각 항목 클릭 → 오류 요소 하이라이트 + 수정 방법 안내
6. [Highlight] 버튼으로 페이지에서 직접 확인
```

---

## WAVE (WebAIM)

```
온라인: wave.webaim.org → URL 입력
확장:   Chrome 웹 스토어 "WAVE Evaluation Tool" 설치

결과 아이콘 의미:
  🔴 Error:     즉시 수정 필요 (alt 누락, 대비 미달 등)
  🟡 Alert:     검토 필요 (alt text 내용 적절성 등)
  🟢 Feature:   접근성 기능 올바르게 구현
  🔵 Structure: 페이지 구조 (헤딩, 랜드마크)
  ℹ️  ARIA:     ARIA 속성 사용 현황
```

---

## 스크린리더 테스트 (수동)

```
macOS VoiceOver:
  실행: Cmd+F5
  이동: Tab (인터랙티브 요소), VO+화살표 (모든 요소)
  설정: 시스템 설정 → 손쉬운 사용 → VoiceOver

Windows NVDA (무료):
  다운로드: nvaccess.org
  실행: Ctrl+Alt+N
  이동: Tab, 화살표키

키보드 테스트 (스크린리더 없이):
  1. Tab 키로 모든 인터랙티브 요소 순서대로 이동
  2. Enter/Space로 버튼 클릭, 링크 이동
  3. Esc로 모달/드롭다운 닫기
  4. 포커스 인디케이터 시각적으로 항상 확인 가능 여부
```

---

## 자동 vs 수동 검사 비교

| 검사 항목 | 자동화 가능 | 수동 필수 |
|-----------|-----------|---------|
| alt text 부재 탐지 | ✅ axe, WAVE | |
| alt text 내용 적절성 | | ✅ 전문가 판단 |
| 명도 대비 수치 | ✅ Contrast, axe | |
| 색상 사용의 맥락 적절성 | | ✅ 전문가 판단 |
| Tab 순서 존재 | ✅ axe | |
| Tab 순서 논리성 | | ✅ 수동 테스트 |
| 스크린리더 읽기 흐름 | | ✅ VoiceOver/NVDA |
| 폼 오류 메시지 전달 | | ✅ 실제 오류 유발 테스트 |
