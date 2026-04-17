# 접근성 자동 진단 가이드

Chapter 4, 섹션 4-1-3 참고  
공공 웹사이트 접근성 진단을 위한 도구별 사용 방법입니다.

---

## 1. Chrome Lighthouse (내장 도구)

```
사용 방법:
1. Chrome 브라우저에서 진단할 페이지 열기
2. F12 (개발자 도구) → [Lighthouse] 탭
3. [접근성] 체크박스 선택
4. [페이지 부하 분석] 클릭
5. 점수 및 오류 목록 확인

목표 점수: 90점 이상

점수 해석:
0~49:   낮음 (즉각적인 개선 필요)
50~89:  개선 필요
90~100: 우수 (공공기관 권장 목표)

자동 탐지 가능 항목:
- img alt 속성 누락
- 색상 대비율 미달
- 중복 id
- form label 연결 누락
- lang 속성 누락
- 페이지 title 누락
- 포커스 표시 없음

한계:
- 전체 접근성 문제의 약 30~40%만 탐지 가능
- 맥락적 판단이 필요한 문제는 탐지 불가
```

---

## 2. axe DevTools (Chrome 확장)

```
설치: Chrome 웹 스토어 → "axe DevTools" 검색 및 설치
URL: https://deque.com/axe

사용 방법:
1. 진단할 페이지 열기
2. F12 (개발자 도구) → [axe DevTools] 탭
3. [Analyze] 버튼 클릭
4. 결과 목록 확인 및 분류

오류 분류:
- Critical  : 즉시 수정 필수 (사용 불가)
- Serious   : 우선 수정 권장
- Moderate  : 개선 권장
- Minor     : 선택적 개선

axe 결과 활용 예시:
- "Image must have alternate text" → img alt 속성 누락
- "Elements must have sufficient color contrast" → 대비율 미달
- "Form elements must have labels" → input-label 연결 누락
- "Links must have discernible text" → 링크 텍스트 미흡
```

---

## 3. WAVE Evaluation Tool (온라인/확장)

```
온라인 버전: https://wave.webaim.org
Chrome 확장: WAVE Browser Extension

사용 방법 (온라인):
1. wave.webaim.org 접속
2. 진단할 URL 입력 → [Return] 또는 화살표 버튼
3. 화면에 시각적 오류 아이콘 오버레이 표시

아이콘 의미:
🔴 Error     : 접근성 오류 (즉시 수정)
⚠️ Alert     : 주의 필요 항목 (검토 권장)
🔵 Feature   : 접근성 기능 확인
🏗 Structure : 페이지 구조 요소
🔤 ARIA      : ARIA 속성 사용 현황

WAVE vs axe 비교:
- WAVE: 시각적 오버레이로 직관적, 비개발자도 사용 용이
- axe: 상세한 기술 분석, 개발자 친화적, CI/CD 통합 가능
```

---

## 4. Color Contrast Analyzer (색상 대비율 측정)

```
도구: WebAIM Contrast Checker
URL: https://webaim.org/resources/contrastchecker/

사용 방법:
1. 배경색 HEX 코드 입력
2. 전경색(텍스트) HEX 코드 입력
3. 대비율 자동 계산 + AA/AAA 통과 여부 표시

WCAG 1.4.3 기준:
- 일반 텍스트 (18px 미만): 4.5:1 이상 → Level AA
- 큰 텍스트 (18px 이상, 또는 굵은 14px): 3:1 이상 → Level AA
- 일반 텍스트: 7:1 이상 → Level AAA

공공 웹 색상 대비율 빠른 확인표:
┌─────────────────┬────────────────────┬──────────┬─────────┐
│ 배경색           │ 텍스트 색상         │ 대비율   │ AA 통과 │
├─────────────────┼────────────────────┼──────────┼─────────┤
│ #FFFFFF (흰색)  │ #003087 (진남색)   │ 12.63:1  │ ✅ 통과 │
│ #FFFFFF (흰색)  │ #1A1A2E (진흑)     │ 16.42:1  │ ✅ 통과 │
│ #FFFFFF (흰색)  │ #5C6B7A (중간회색) │ 4.51:1   │ ✅ 통과 │
│ #FFFFFF (흰색)  │ #999999 (연회색)   │ 2.85:1   │ ❌ 실패 │
│ #E8F0FE (연청)  │ #003087 (진남색)   │ 8.72:1   │ ✅ 통과 │
│ #F5F7FA (연회)  │ #1A1A2E (진흑)     │ 14.69:1  │ ✅ 통과 │
└─────────────────┴────────────────────┴──────────┴─────────┘
```

---

## 5. Figma 접근성 플러그인

```
Stark Plugin:
- 설치: Figma Community → "Stark - Contrast & Accessibility Checker"
- 기능: 색상 대비 검사, 시뮬레이션(색맹), 포커스 순서 확인

Able Plugin:
- 설치: Figma Community → "Able – Friction free accessibility"
- 기능: 실시간 색상 대비 오버레이

사용법:
1. 텍스트 + 배경 레이어 동시 선택
2. Plugins → Stark → Check Contrast
3. Pass/Fail 즉시 확인

디자인 단계에서 바로 검증 → 개발 후 수정 비용 절감
```

---

## 진단 완료 후 보고서 항목

```
접근성 자동 진단 결과 요약 (기록 양식):

진단 도구:     [Lighthouse] [axe] [WAVE]
진단 날짜:     ___________
진단 URL:      ___________

Lighthouse 접근성 점수: ___ / 100

발견된 오류:
┌───────────────────────────────┬──────────┬────────┐
│ 오류 내용                      │ 분류     │ 수량   │
├───────────────────────────────┼──────────┼────────┤
│ img alt 속성 누락              │ Critical │        │
│ 색상 대비율 미달               │ Serious  │        │
│ form label 연결 누락           │ Serious  │        │
│ 키보드 포커스 함정             │ Critical │        │
│ 페이지 lang 속성 누락          │ Serious  │        │
│ 중복 id 사용                  │ Moderate │        │
├───────────────────────────────┼──────────┼────────┤
│ 합계                           │          │        │
└───────────────────────────────┴──────────┴────────┘

즉시 수정 필요 항목 (Critical):
1. ___________________________
2. ___________________________

우선 수정 항목 (Serious):
1. ___________________________
2. ___________________________
```
