# 자동화 파이프라인 구축 가이드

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

## axe-core CLI

```bash
# 설치
npm install -g @axe-core/cli

# 단일 페이지 검사
axe https://example.com

# 결과를 JSON으로 저장
axe https://example.com --save results.json

# WCAG AA 기준만 검사
axe https://example.com --tags wcag2aa

# 여러 페이지 동시 검사
axe https://example.com/page1 https://example.com/page2
```

---

## ESLint jsx-a11y (React 프로젝트)

```bash
# 설치
npm install --save-dev eslint-plugin-jsx-a11y

# .eslintrc.json 설정
{
  "plugins": ["jsx-a11y"],
  "extends": ["plugin:jsx-a11y/recommended"]
}

# 실행
npx eslint src/ --ext .jsx,.tsx

# 주요 탐지 규칙
# alt-text:                   img alt 속성 필수
# interactive-supports-focus: 인터랙티브 요소 포커스 가능
# label:                      폼 요소 레이블 연결
# anchor-is-valid:            a 태그 유효한 href
# aria-role:                  유효한 ARIA role 값
```

---

## Playwright + axe 자동 테스트

```javascript
// playwright.config.js + axe-core 통합
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])  // AA 기준
    .analyze();

  if (results.violations.length > 0) {
    console.error('접근성 위반 발견:');
    results.violations.forEach(v => {
      console.error(`[${v.impact.toUpperCase()}] ${v.description}`);
      v.nodes.forEach(n => console.error('  → ' + n.target));
    });
    process.exit(1);  // CI 실패 처리
  } else {
    console.log('접근성 검사 통과 ✅');
  }

  await browser.close();
})();
```

---

## GitHub Actions CI/CD 통합

```yaml
# .github/workflows/accessibility.yml
name: Accessibility Check

on: [push, pull_request]

jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run start &
      - run: npx wait-on http://localhost:3000
      - run: npx axe http://localhost:3000 --tags wcag2aa
```

---

## 멀티에이전트 HITL 파이프라인 (섹션 6.9.1)

```
[에이전트 1: 리서치 에이전트]
  → 사용자 인터뷰 분석, 경쟁사 조사, 인사이트 도출

[HITL 체크포인트 1] ← 인간 전문가 검토
  - 인사이트 사실 정확성 검증
  - 편향된 데이터 해석 수정
  - 중요 인사이트 누락 확인

[에이전트 2: 설계 에이전트]
  → 검증된 인사이트 기반 IA, 플로우, 와이어프레임 생성

[HITL 체크포인트 2] ← 인간 전문가 검토
  - 5대 오류 유형 전체 체크
  - 브랜드·맥락 적합성 검토

[에이전트 3: 코드 에이전트]
  → 승인된 와이어프레임 기반 HTML/CSS/React 코드 생성

[HITL 체크포인트 3] ← 개발자 + HITL 전문가
  - 접근성 자동화(axe-core) + 수동 스크린리더 검사
  - 크로스브라우저 호환성 테스트
```
