/**
 * animation.js — Intersection Observer 스크롤 애니메이션
 * Chapter 8-4-4: 핵심 인터랙션 구현
 *
 * 포함 기능:
 * 1. 다양한 fade 애니메이션 (up / left / right / scale)
 * 2. 스태거(순차) 애니메이션 그리드
 * 3. 숫자 카운터 애니메이션
 * 4. prefers-reduced-motion 완전 지원
 */

// ──────────────────────────────────────────────
// 애니메이션 축소 모드 감지
// ──────────────────────────────────────────────
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// ──────────────────────────────────────────────
// 1. 기본 등장 애니메이션 Observer
//    대상: .fade-in-up / .fade-in-left / .fade-in-right / .scale-in
// ──────────────────────────────────────────────
function initFadeAnimations() {
  const selectors = ".fade-in-up, .fade-in-left, .fade-in-right, .scale-in";
  const elements  = document.querySelectorAll(selectors);

  if (elements.length === 0) return;

  // 애니메이션 축소 모드: 즉시 모두 보이게
  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);   // 한 번만 실행
        }
      });
    },
    {
      threshold:   0.15,                        // 15% 보일 때 트리거
      rootMargin:  "0px 0px -50px 0px",         // 하단 50px 전에 미리 감지
    }
  );

  elements.forEach((el) => observer.observe(el));
}

// ──────────────────────────────────────────────
// 2. 스태거 그리드 — 순차 등장
//    .stagger-grid 내부 .stagger-item에 지연 부여
// ──────────────────────────────────────────────
function initStaggerGrid() {
  const grids = document.querySelectorAll(".stagger-grid");
  if (grids.length === 0) return;

  grids.forEach((grid) => {
    const items = grid.querySelectorAll(".stagger-item");

    if (prefersReducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    // 각 아이템에 순차 지연 설정 (100ms 간격)
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * 100}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          items.forEach((item) => item.classList.add("is-visible"));
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(grid);
  });
}

// ──────────────────────────────────────────────
// 3. 숫자 카운터 애니메이션
//    .counter[data-target="숫자"] 요소 감지 시 카운트 업
// ──────────────────────────────────────────────
function initCounterAnimation() {
  const counters = document.querySelectorAll(".counter[data-target]");
  if (counters.length === 0) return;

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target, 10);
    if (isNaN(target)) return;

    // 축소 모드: 즉시 최종값 표시
    if (prefersReducedMotion) {
      counter.textContent = target.toLocaleString("ko-KR");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateNumber(counter, 0, target, 1800);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(counter);
  });
}

/**
 * 숫자 카운트 업 유틸
 * @param {Element} el    — 숫자를 표시할 DOM 요소
 * @param {number}  from  — 시작값
 * @param {number}  to    — 목표값
 * @param {number}  duration — ms 단위 지속 시간
 */
function animateNumber(el, from, to, duration) {
  const startTime = performance.now();

  // easeOutCubic: 처음 빠르게, 끝에서 느리게
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutCubic(progress);
    const current  = Math.round(from + (to - from) * eased);

    el.textContent = current.toLocaleString("ko-KR");

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ──────────────────────────────────────────────
// 4. 고급: 패럴랙스 효과 (Hero 배경에 선택 적용)
//    성능을 위해 requestAnimationFrame 사용
// ──────────────────────────────────────────────
function initParallax() {
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  if (parallaxEls.length === 0 || prefersReducedMotion) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        parallaxEls.forEach((el) => {
          const speed  = parseFloat(el.dataset.parallax) || 0.3;
          const offset = scrollY * speed;
          el.style.transform = `translateY(${offset}px)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ──────────────────────────────────────────────
// 5. 페이지 로드 후 초기화
// ──────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initFadeAnimations();
  initStaggerGrid();
  initCounterAnimation();
  initParallax();

  console.log(
    "%c✓ Animation.js 로드됨",
    "color: #003087; font-weight: bold; font-size: 14px;"
  );
  console.log(
    `  prefers-reduced-motion: ${prefersReducedMotion ? "✓ 활성화 (애니메이션 비활성화)" : "✗ 비활성화 (애니메이션 활성화)"}`
  );
});

// ──────────────────────────────────────────────
// 유틸 함수: 다른 파일에서도 사용 가능하도록 export
// ──────────────────────────────────────────────
window.AnimUtils = {
  animateNumber,
};
