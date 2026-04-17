/**
 * script.js — 랜딩페이지 인터랙션
 * Chapter 8: 상업용 랜딩페이지 UI 구조 설계
 *
 * 포함 기능:
 * 1. 스크롤 애니메이션 (Intersection Observer)
 * 2. 모바일 햄버거 메뉴
 * 3. 부드러운 앵커 스크롤
 * 4. FAQ 아코디언 (네이티브 <details> 활용)
 * 5. 실시간 사용자 수 카운터 (시뮬레이션)
 * 6. 헤더 스크롤 시 그림자 효과
 */

document.addEventListener("DOMContentLoaded", () => {

  // ─────────────────────────────────────────────
  // 1. 스크롤 시 요소 등장 애니메이션
  //    교재 8-4-4 Intersection Observer 구현
  // ─────────────────────────────────────────────
  const animEls = document.querySelectorAll(".fade-in-up");

  if (animEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // 한 번 재생 후 관찰 중지 (성능 최적화)
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,                      // 15% 보일 때 트리거
        rootMargin: "0px 0px -50px 0px",      // 하단 50px 여유
      }
    );

    animEls.forEach((el) => observer.observe(el));
  }


  // ─────────────────────────────────────────────
  // 2. 모바일 햄버거 메뉴 토글
  // ─────────────────────────────────────────────
  const hamburger = document.querySelector(".nav__hamburger");
  const navLinks  = document.querySelector(".nav__links");
  const navActions = document.querySelector(".nav__actions");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isExpanded));
      hamburger.setAttribute("aria-label", isExpanded ? "메뉴 열기" : "메뉴 닫기");

      // 메뉴 표시/숨김
      if (navLinks) {
        navLinks.style.display = isExpanded ? "" : "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "100%";
        navLinks.style.left = "0";
        navLinks.style.right = "0";
        navLinks.style.background = "white";
        navLinks.style.padding = "16px 24px";
        navLinks.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
        navLinks.style.zIndex = "99";
      }
    });

    // 메뉴 링크 클릭 시 닫기
    if (navLinks) {
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.style.display = "";
          hamburger.setAttribute("aria-expanded", "false");
          hamburger.setAttribute("aria-label", "메뉴 열기");
        });
      });
    }
  }


  // ─────────────────────────────────────────────
  // 3. 부드러운 앵커 스크롤 (헤더 높이 보정)
  // ─────────────────────────────────────────────
  const header = document.querySelector(".site-header");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerH = header ? header.offsetHeight : 0;
      const targetY = target.getBoundingClientRect().top + window.scrollY - headerH - 16;

      window.scrollTo({ top: targetY, behavior: "smooth" });

      // 포커스 이동 (접근성)
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });


  // ─────────────────────────────────────────────
  // 4. 헤더 스크롤 그림자
  // ─────────────────────────────────────────────
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 8) {
        header.style.boxShadow = "0 2px 16px rgba(0,0,0,0.10)";
      } else {
        header.style.boxShadow = "";
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
  }


  // ─────────────────────────────────────────────
  // 5. 실시간 사용자 수 카운터 (시뮬레이션)
  //    실제 서비스에서는 API 호출로 대체
  // ─────────────────────────────────────────────
  const liveCount = document.querySelector(".live-count");

  if (liveCount) {
    const baseCount = 1247;

    // 페이지 로드 후 10~30초 간격으로 ±1~3 랜덤 증가
    const updateCount = () => {
      const current  = parseInt(liveCount.textContent.replace(/,/g, ""), 10) || baseCount;
      const delta    = Math.floor(Math.random() * 3) + 1;      // 1~3
      const newCount = current + delta;

      // 숫자 애니메이션 (Counter 효과)
      animateCounter(liveCount, current, newCount, 800);
    };

    // 최초 카운터 애니메이션
    animateCounter(liveCount, 0, baseCount, 1500);

    // 이후 랜덤 간격 업데이트
    const scheduleNext = () => {
      const delay = 15000 + Math.random() * 20000;   // 15~35초
      setTimeout(() => {
        updateCount();
        scheduleNext();
      }, delay);
    };
    scheduleNext();
  }

  /**
   * 숫자 카운터 애니메이션 유틸
   * @param {Element} el     — 대상 DOM 요소
   * @param {number}  from   — 시작 숫자
   * @param {number}  to     — 끝 숫자
   * @param {number}  dur    — 지속 시간(ms)
   */
  function animateCounter(el, from, to, dur) {
    // prefers-reduced-motion 지원
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = to.toLocaleString("ko-KR");
      return;
    }

    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / dur, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(from + (to - from) * eased);
      el.textContent = current.toLocaleString("ko-KR");

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }


  // ─────────────────────────────────────────────
  // 6. 요금제 카드 강조 (추천 플랜)
  //    이미 CSS로 처리되어 있으나 JS로 추가 효과
  // ─────────────────────────────────────────────
  const recommendedCard = document.querySelector(".pricing-card--recommended");

  if (recommendedCard) {
    // 뷰포트 진입 시 약간의 펄스 효과
    const priceObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          recommendedCard.style.transition = "transform 0.4s ease";
          recommendedCard.style.transform = "scale(1.02)";
          setTimeout(() => {
            recommendedCard.style.transform = "";
          }, 600);
          priceObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    priceObserver.observe(recommendedCard);
  }

});
