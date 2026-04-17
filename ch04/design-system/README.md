# 공공 UI CSS 디자인 시스템

Chapter 4, 섹션 4-4-5 참고  
WCAG 2.1 AA 기준을 준수하는 공공 웹사이트용 CSS 디자인 시스템입니다.

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `tokens.css` | 공공 UI 디자인 토큰 (CSS 변수 전체) |
| `components.css` | 공공 UI 핵심 컴포넌트 CSS |

---

## CSS 로드 순서

```html
<!-- 1. 디자인 토큰 -->
<link rel="stylesheet" href="tokens.css">
<!-- 2. 컴포넌트 -->
<link rel="stylesheet" href="components.css">
<!-- 3. 페이지별 스타일 (선택) -->
<link rel="stylesheet" href="page-specific.css">
```

---

## 접근성 HTML 필수 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>페이지 고유 제목 — 서비스명</title>  <!-- WCAG 2.4.2 -->
</head>
<body>
  <!-- 본문 바로가기 링크 (WCAG 2.4.1) -->
  <a href="#main-content" class="skip-nav">본문 바로가기</a>

  <header role="banner">
    <nav aria-label="주요 메뉴">...</nav>
  </header>

  <main id="main-content">
    <nav aria-label="현재 위치">
      <!-- Breadcrumb -->
    </nav>
    <!-- 페이지 콘텐츠 -->
  </main>

  <footer role="contentinfo">...</footer>
</body>
</html>
```

---

## 컴포넌트 사용 예시

### 버튼
```html
<!-- Primary -->
<button class="btn btn--primary" type="submit">민원 신청하기</button>

<!-- Secondary -->
<a href="/service" class="btn btn--secondary">목록으로</a>

<!-- Ghost -->
<button class="btn btn--ghost" type="button">취소</button>

<!-- Disabled (접근성: aria-disabled 사용) -->
<button class="btn btn--primary" disabled aria-disabled="true">
  다음 단계 (필수 항목 입력 후 활성화)
</button>
```

### 폼 필드
```html
<!-- 기본 입력 -->
<div class="form-field">
  <label class="form-field__label" for="name">
    이름 <span class="form-field__required" aria-label="필수">*</span>
  </label>
  <input class="form-field__input" type="text" id="name"
         name="name" autocomplete="name" aria-required="true">
  <p class="form-field__helper">실명을 입력해주세요</p>
</div>

<!-- 오류 상태 -->
<div class="form-field form-field--error">
  <label class="form-field__label" for="phone">연락처</label>
  <input class="form-field__input" type="tel" id="phone"
         aria-invalid="true" aria-describedby="phone-error">
  <p class="form-field__error" id="phone-error" role="alert">
    <svg aria-hidden="true" width="14" height="14">...</svg>
    올바른 전화번호 형식으로 입력하세요 (예: 010-0000-0000)
  </p>
</div>
```

### 알림 메시지
```html
<!-- 성공 (role="status" — 덜 긴급) -->
<div class="alert alert--success" role="status">
  <div class="alert__title">신청 완료</div>
  <p class="alert__message">주민등록등본 발급 신청이 완료되었습니다.</p>
</div>

<!-- 오류 (role="alert" — 즉시 알림) -->
<div class="alert alert--error" role="alert">
  <div class="alert__title">입력 오류</div>
  <p class="alert__message">필수 항목을 모두 입력해주세요.</p>
</div>
```

---

## 공공 웹 금지 CSS 패턴

```css
/* ❌ 금지: 색상만으로 정보 구분 */
.required-field { color: red; } /* 색맹 사용자 식별 불가 */

/* ✅ 권장: 색상 + 텍스트 + 아이콘 */
.required-field::after { content: " *"; color: var(--color-error); }

/* ❌ 금지: 너무 작은 터치 영역 */
.small-btn { width: 20px; height: 20px; }

/* ✅ 권장: 최소 44x44px */
.btn { min-height: 44px; min-width: 44px; }

/* ❌ 금지: 포커스 표시 제거 */
:focus { outline: none; } /* 키보드 사용자 탐색 불가 */

/* ✅ 권장: 명확한 포커스 표시 */
:focus-visible { outline: 3px solid var(--color-border-focus); outline-offset: 2px; }

/* ❌ 금지: 14px 미만 본문 텍스트 */
body { font-size: 12px; }

/* ✅ 권장: 최소 16px */
body { font-size: 16px; } /* WCAG 1.4.4 200% 확대 대응 */
```
