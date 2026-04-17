# 05 — QA 테스트 설정

> 교재 Chapter 7.5 해당

## 개요

서비스 배포 전 품질 보증(QA) 자동화를 위한 설정 파일 모음입니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `postcss.config.js` | Autoprefixer 설정 — CSS 벤더 프리픽스 자동 추가 |
| `.htaccess` | Apache 서버 성능 최적화 및 보안 헤더 |
| `lighthouse-ci.json` | Lighthouse CI 자동화 테스트 설정 |

## QA 5가지 영역

### 1. 크로스 브라우저 테스트

| 브라우저 | 주의 사항 |
|---------|----------|
| Chrome | 기준점 브라우저 |
| Safari | Flexbox gap, CSS grid 일부 버그 |
| Firefox | scrollbar 스타일, 폼 요소 렌더링 |
| Edge | Windows 기본 (Chrome 기반) |
| Samsung Internet | 한국 시장 중요 |

**도구:**
- BrowserStack: https://browserstack.com
- LambdaTest: https://lambdatest.com
- Can I Use: https://caniuse.com

### 2. 반응형 테스트

| 기기 | 너비 |
|------|------|
| iPhone SE | 375px |
| iPhone 14 Pro Max | 430px |
| iPad | 768px |
| iPad Pro | 1024px |
| 노트북 HD | 1280px |
| 데스크톱 FHD | 1920px |

### 3. 접근성 테스트 (WCAG 2.1 AA)

```bash
# Chrome Lighthouse (F12 → Lighthouse → Accessibility)
# 목표: 90점 이상

# axe DevTools (Chrome 확장)
# 목표: Critical 오류 0개

# 색상 대비비 확인
# https://webaim.org/resources/contrastchecker
# 목표: 4.5:1 이상 (일반 텍스트), 3:1 이상 (큰 텍스트)
```

### 4. 성능 테스트 (Core Web Vitals)

| 지표 | 목표 | 측정 도구 |
|------|------|----------|
| LCP | 2.5초 이하 | Lighthouse |
| FID | 100ms 이하 | Lighthouse |
| CLS | 0.1 이하 | Lighthouse |
| FCP | 1.8초 이하 | Lighthouse |
| TTI | 3.8초 이하 | Lighthouse |

```bash
# PageSpeed Insights
# https://pagespeed.web.dev
```

### 5. SEO 점검

```html
<!-- 필수 태그 확인 -->
<title>페이지 제목 | 브랜드명</title>  <!-- 60자 이내 -->
<meta name="description" content="...">  <!-- 150자 이내 -->
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">  <!-- 1200×630px -->
<meta property="og:url" content="...">
```

## Lighthouse CI 설치 및 실행

```bash
npm install -g @lhci/cli

# 설정 파일 초기화 (lighthouserc.json 이미 제공됨)
lhci autorun

# 특정 URL만 테스트
lhci collect --url=https://your-site.com
lhci assert
```
