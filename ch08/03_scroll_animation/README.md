# 03_scroll_animation — Intersection Observer 스크롤 애니메이션

## 개요
교재 `8-4-4` 섹션의 Intersection Observer API를 활용한 스크롤 애니메이션 독립 모듈입니다.  
라이브러리 없이 순수 JavaScript로 구현하며, `prefers-reduced-motion`을 완전히 지원합니다.

---

## 제공 애니메이션 유형

| 클래스 | 효과 |
|--------|------|
| `.fade-in-up` | 아래에서 위로 등장 (기본) |
| `.fade-in-left` | 왼쪽에서 오른쪽으로 등장 |
| `.fade-in-right` | 오른쪽에서 왼쪽으로 등장 |
| `.scale-in` | 작게 시작해서 정상 크기로 확대 |
| `.stagger-item` (`.stagger-grid` 내부) | 순차 등장 (100ms 간격) |
| `.counter[data-target="N"]` | 0에서 N까지 카운트 업 |

---

## 딜레이 유틸리티

```html
<div class="fade-in-up">즉시 등장</div>
<div class="fade-in-up fade-delay-1">0.15초 후 등장</div>
<div class="fade-in-up fade-delay-2">0.30초 후 등장</div>
<div class="fade-in-up fade-delay-3">0.45초 후 등장</div>
```

---

## 사용법

### HTML에 클래스 추가만 하면 됩니다
```html
<!-- animation.js와 style.css 포함 후 -->
<script src="animation.js"></script>

<!-- 원하는 요소에 클래스 추가 -->
<h2 class="fade-in-up">제목</h2>
<p class="fade-in-up fade-delay-1">설명</p>

<!-- 스태거 그리드 -->
<div class="stagger-grid">
  <div class="stagger-item">1</div>
  <div class="stagger-item">2</div>
  <div class="stagger-item">3</div>
</div>

<!-- 숫자 카운터 -->
<span class="counter" data-target="1247">0</span>
```

---

## 다른 프로젝트에 통합하는 방법

1. `animation.js`를 프로젝트에 복사
2. `style.css`의 `/* 애니메이션 클래스 정의 */` 섹션을 자신의 CSS 파일에 복사
3. HTML 요소에 클래스 추가

---

## 트리거 옵션 조정 (animation.js 내)

```javascript
const observer = new IntersectionObserver(callback, {
  threshold:  0.15,               // 0~1: 요소가 얼마나 보일 때 트리거할지
  rootMargin: "0px 0px -50px 0px" // 마진 조정 (음수 = 더 내려왔을 때 트리거)
});
```

---

## prefers-reduced-motion 지원

사용자가 시스템 설정에서 "애니메이션 줄이기"를 활성화한 경우,  
모든 애니메이션이 즉시 최종 상태로 표시되어 접근성을 보장합니다.

```css
/* style.css에 이미 포함 */
@media (prefers-reduced-motion: reduce) {
  .fade-in-up,
  .fade-in-left,
  .fade-in-right,
  .scale-in,
  .stagger-item {
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

---

## 관련 섹션
- 교재 `8-4-4` JavaScript로 인터랙션 추가하기
- MDN: [Intersection Observer API](https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API)
