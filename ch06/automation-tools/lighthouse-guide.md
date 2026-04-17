# Lighthouse 접근성 검사 가이드

Chapter 6, 섹션 6.5.2

---

## 실행 방법

```
1. Chrome 개발자도구 열기 (F12)
2. Lighthouse 탭 클릭
3. Categories: Accessibility 체크 (다른 항목 선택 해제 가능)
4. Device: Mobile 또는 Desktop 선택
5. [Analyze page load] 클릭
```

---

## 결과 해석

```
점수 90~100: 우수 (녹색) — 배포 가능 수준
점수 50~89:  보통 (주황) — 개선 후 배포 권장
점수  0~49:  미흡 (빨강) — 필수 수정 후 재검사
```

---

## 주요 실패 항목 해결 방법

```
[aria-label] missing on interactive element
→ 해결: <button aria-label="검색">아이콘</button>

Image elements do not have [alt] attributes
→ 해결: <img src="..." alt="상품 이미지 설명">
         장식 이미지: <img src="..." alt="" role="presentation">

Links do not have discernible name
→ 해결: <a href="..." aria-label="자세히 보기 — 상품명">→</a>

Form elements do not have associated labels
→ 해결: <label for="email">이메일</label>
         <input id="email" type="email">

Color contrast ratio is insufficient
→ 해결: 텍스트/배경 색상 조정으로 4.5:1 이상 확보
```

---
---

# axe DevTools + WAVE 사용 가이드

---

## axe DevTools (Chrome 확장)

```
설치: Chrome 웹 스토어 → "axe DevTools" 검색 → 설치

사용 방법:
1. 검사할 페이지 열기
2. F12 → axe DevTools 탭
3. [Analyze] 클릭
4. 결과에서 오류 유형별 목록 확인:
   - Critical:  즉시 수정 필수
   - Serious:   우선 수정 권장
   - Moderate:  개선 권장
   - Minor:     낮은 우선순위

5. 각 항목 클릭 → 오류 요소 하이라이트 + 수정 방법 안내
```

---

## WAVE (WebAIM)

```
온라인: wave.webaim.org → URL 입력
확장:   Chrome 웹 스토어 "WAVE Evaluation Tool" 설치

결과 아이콘 의미:
  🔴 Error:    즉시 수정 필요 (alt 누락, 대비 미달 등)
  🟡 Alert:    검토 필요 (alt text 내용 적절성 등)
  🟢 Feature:  접근성 기능 올바르게 구현
  🔵 Structure: 페이지 구조 (헤딩, 랜드마크)
  ℹ️  ARIA:    ARIA 속성 사용 현황
```

---
---

# CI/CD 자동화 파이프라인 구축 가이드

Chapter 6, 섹션 6.5.3

---

## HITL 자동화 파이프라인 5단계

| 단계 | 활동 | 도구 | 자동화 수준 |
|------|------|------|-----------|
| 1 | Figma 디자인 완성 | Design Lint, Accessibility Checker, Contrast | 자동 스캔 + HITL 판단 |
| 2 | 코드 변환 | Figma Dev Mode, Cursor AI | AI 변환 + HITL 구조 검토 |
| 3 | 정적 접근성 검사 | axe-core CLI, ESLint jsx-a11y | CI/CD 통합 자동 실행 |
| 4 | 브라우저 렌더링 검사 | Playwright + axe, WAVE | 자동 테스트 스크립트 |
| 5 | 최종 수동 HITL 검수 | 스크린리더, 키보드 테스트 | 전문가 필수 수행 |

---

## axe-core CLI 설치 및 실행

```bash
# 설치
npm install -g @axe-core/cli

# 단일 페이지 검사
axe https://example.com

# 결과를 JSON으로 저장
axe https://example.com --save results.json

# 특정 WCAG 레벨만 검사
axe https://example.com --tags wcag2aa
```

---

## ESLint jsx-a11y (React 프로젝트)

```bash
# 설치
npm install --save-dev eslint-plugin-jsx-a11y

# .eslintrc 설정
{
  "plugins": ["jsx-a11y"],
  "extends": ["plugin:jsx-a11y/recommended"]
}

# 실행
npx eslint src/ --ext .jsx,.tsx

# 주요 탐지 규칙
# alt-text:          img alt 속성 필수
# interactive-supports-focus: 인터랙티브 요소 포커스 가능 여부
# label:             폼 요소 레이블 연결
# anchor-is-valid:   a 태그 유효한 href
```

---

## Playwright + axe 통합 테스트

```javascript
// playwright + axe 접근성 자동 테스트
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])  // AA 기준 검사
    .analyze();

  if (results.violations.length > 0) {
    console.log('접근성 위반 발견:');
    results.violations.forEach(v => {
      console.log(`[${v.impact.toUpperCase()}] ${v.description}`);
      v.nodes.forEach(n => console.log('  → ' + n.target));
    });
    process.exit(1);  // CI 실패 처리
  } else {
    console.log('접근성 검사 통과 ✅');
  }

  await browser.close();
})();
```

---

## 멀티에이전트 HITL 파이프라인 (섹션 6.9.1)

```
[에이전트 1: 리서치] 인터뷰 분석, 경쟁사 조사, 인사이트 도출
     ↓
[HITL 체크포인트 1] — 인간 전문가
  - 인사이트 사실 정확성 검증
  - 편향된 데이터 해석 수정
  - 중요 인사이트 누락 확인
     ↓
[에이전트 2: 설계] IA, 플로우, 와이어프레임 생성
     ↓
[HITL 체크포인트 2] — 인간 전문가
  - 5대 오류 유형 전체 체크
  - 브랜드·맥락 적합성 검토
     ↓
[에이전트 3: 코드] HTML/CSS/React 코드 생성
     ↓
[HITL 체크포인트 3] — 개발자 + HITL 전문가
  - 접근성 자동화 + 수동 검사
  - 크로스브라우저 테스트
```
