/**
 * analytics.js — Google Analytics 4 + 커스텀 이벤트 추적
 * 교재 Chapter 7.6.6
 *
 * 사용 방법:
 *   <script src="analytics.js"></script>
 *   또는 index.html에 GA4 스크립트 포함 후 이 파일 import
 *
 * 필수: GA4 측정 ID를 MEASUREMENT_ID에 입력하거나
 *       환경 변수 VITE_GA_MEASUREMENT_ID 사용
 */

// ============================================
// 설정
// ============================================

const GA_CONFIG = {
  // GA4 측정 ID (G-XXXXXXXXXX 형식)
  // 환경 변수가 있으면 자동 사용, 없으면 직접 입력
  measurementId: (typeof import_meta_env !== 'undefined' && import_meta_env.VITE_GA_MEASUREMENT_ID)
    || 'G-XXXXXXXXXX',

  // 디버그 모드 (개발 환경에서 콘솔 로그 출력)
  debug: window.location.hostname === 'localhost',

  // 사용자 개인정보 보호 설정
  anonymizeIp: true,
};

// ============================================
// GA4 초기화 (gtag 래퍼)
// ============================================

/**
 * GA4가 로드되었는지 확인하는 안전한 래퍼
 */
function ga4Event(eventName, params = {}) {
  if (typeof gtag === 'undefined') {
    if (GA_CONFIG.debug) {
      console.warn('[Analytics] gtag not loaded. Event:', eventName, params);
    }
    return;
  }

  if (GA_CONFIG.debug) {
    console.log('[Analytics] Event:', eventName, params);
  }

  gtag('event', eventName, params);
}

// ============================================
// 페이지뷰 추적
// SPA(Single Page App) 라우터 변경 시 호출
// ============================================

/**
 * 페이지 변경 시 수동으로 페이지뷰 전송 (React Router, Vue Router 등)
 * @param {string} pagePath - 경로 (예: '/services/apply')
 * @param {string} pageTitle - 페이지 제목
 */
export function trackPageView(pagePath, pageTitle) {
  ga4Event('page_view', {
    page_path: pagePath || window.location.pathname,
    page_title: pageTitle || document.title,
    page_location: window.location.href,
  });
}

// ============================================
// 공통 이벤트 추적 함수
// ============================================

/**
 * CTA 버튼 클릭 추적
 * @param {string} buttonLabel - 버튼 레이블 (예: 'hero_cta', 'apply_now')
 * @param {string} location - 버튼 위치 (예: 'hero_section', 'footer')
 */
export function trackCtaClick(buttonLabel, location = '') {
  ga4Event('cta_click', {
    event_category: 'engagement',
    event_label: buttonLabel,
    button_location: location,
  });
}

/**
 * 검색 추적
 * @param {string} searchTerm - 검색어
 * @param {number} resultsCount - 검색 결과 수
 */
export function trackSearch(searchTerm, resultsCount = 0) {
  ga4Event('search', {
    search_term: searchTerm,
    results_count: resultsCount,
  });
}

/**
 * 파일 다운로드 추적
 * @param {string} fileName - 파일명
 * @param {string} fileType - 파일 유형 (pdf, docx 등)
 */
export function trackDownload(fileName, fileType) {
  ga4Event('file_download', {
    file_name: fileName,
    file_extension: fileType,
    event_category: 'downloads',
  });
}

/**
 * 민원 신청 시작 추적
 * @param {string} serviceId - 민원 서비스 ID
 * @param {string} serviceName - 민원 서비스명
 */
export function trackApplyStart(serviceId, serviceName) {
  ga4Event('apply_start', {
    event_category: 'application',
    service_id: serviceId,
    service_name: serviceName,
  });
}

/**
 * 민원 신청 완료 추적
 * @param {string} serviceId - 민원 서비스 ID
 * @param {string} applicationId - 신청 번호
 */
export function trackApplyComplete(serviceId, applicationId) {
  ga4Event('apply_complete', {
    event_category: 'application',
    event_label: 'success',
    service_id: serviceId,
    application_id: applicationId,
  });
}

/**
 * 로그인 추적
 * @param {string} method - 로그인 방법 (google, kakao, naver 등)
 */
export function trackLogin(method) {
  ga4Event('login', {
    method: method,
  });
}

/**
 * 스크롤 깊이 추적 (25%, 50%, 75%, 100%)
 * 페이지 로드 시 한 번 호출하면 자동으로 추적됨
 */
export function initScrollDepthTracking() {
  const milestones = [25, 50, 75, 100];
  const reached = new Set();

  function getScrollDepth() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
  }

  function onScroll() {
    const depth = getScrollDepth();
    milestones.forEach(milestone => {
      if (depth >= milestone && !reached.has(milestone)) {
        reached.add(milestone);
        ga4Event('scroll', {
          event_category: 'engagement',
          event_label: `${milestone}%`,
          percent_scrolled: milestone,
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * 외부 링크 클릭 추적
 * 페이지 로드 시 한 번 호출하면 자동으로 모든 외부 링크 추적
 */
export function initOutboundLinkTracking() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // 외부 링크 확인
    if (href.startsWith('http') && !href.includes(window.location.hostname)) {
      ga4Event('outbound_link', {
        event_category: 'outbound',
        event_label: href,
        transport_type: 'beacon',
      });
    }
  });
}

// ============================================
// 자동 초기화
// DOM 로드 후 자동으로 스크롤 + 외부 링크 추적 시작
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initScrollDepthTracking();
  initOutboundLinkTracking();

  // CTA 버튼 자동 추적 (data-track 속성 기반)
  // <button data-track="cta" data-track-label="hero_apply" data-track-location="hero">
  document.querySelectorAll('[data-track="cta"]').forEach(element => {
    element.addEventListener('click', () => {
      const label = element.getAttribute('data-track-label') || 'unnamed_cta';
      const location = element.getAttribute('data-track-location') || 'unknown';
      trackCtaClick(label, location);
    });
  });

  // 검색 폼 자동 추적
  // <form data-track="search">
  document.querySelectorAll('[data-track="search"]').forEach(form => {
    form.addEventListener('submit', (e) => {
      const input = form.querySelector('input[type="search"], input[type="text"]');
      if (input && input.value.trim()) {
        trackSearch(input.value.trim());
      }
    });
  });

  if (GA_CONFIG.debug) {
    console.log('[Analytics] Initialized. Measurement ID:', GA_CONFIG.measurementId);
  }
});

// ============================================
// HTML에서 직접 사용할 전역 노출 (선택)
// ============================================
window.Analytics = {
  trackPageView,
  trackCtaClick,
  trackSearch,
  trackDownload,
  trackApplyStart,
  trackApplyComplete,
  trackLogin,
};
