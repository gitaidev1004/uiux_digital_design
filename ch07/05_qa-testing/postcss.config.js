/**
 * postcss.config.js — PostCSS + Autoprefixer 설정
 * 교재 Chapter 7.5.2 ① 크로스 브라우저 테스트
 *
 * CSS 호환성 자동 처리:
 * Autoprefixer가 vendor prefix를 자동으로 추가하여
 * Safari, Firefox 등 다양한 브라우저 호환성 보장
 *
 * 설치:
 *   npm install -D postcss autoprefixer
 *   npm install -D postcss-cli (CLI 사용 시)
 *
 * 빌드:
 *   npx postcss input.css -o output.css
 *   또는 Vite/Webpack이 자동으로 처리
 */

module.exports = {
  plugins: [

    // ============================================
    // Autoprefixer: 벤더 프리픽스 자동 추가
    // -webkit-, -moz-, -ms- 등
    // ============================================
    require('autoprefixer')({
      // 지원할 브라우저 범위 (.browserslistrc 또는 package.json에서도 설정 가능)
      overrideBrowserslist: [
        '> 1%',           // 전 세계 사용률 1% 이상
        'last 2 versions', // 각 브라우저 최근 2버전
        'not dead',        // 지원 중단된 브라우저 제외
        'iOS >= 12',       // iOS Safari 12+
        'Safari >= 12',    // macOS Safari 12+
        'Samsung >= 10',   // 삼성 인터넷 10+ (한국 시장)
      ],
      // cascade: false → 정렬 방식 (true=계단식, false=정렬)
      cascade: true,
      // grid: 'autoplace' → CSS Grid 자동 접두사 추가 (IE 지원 필요 시)
      // grid: false,
    }),

    // ============================================
    // postcss-preset-env: 최신 CSS 문법을 구형 브라우저용으로 변환
    // (선택 사항 — 설치: npm i -D postcss-preset-env)
    // ============================================
    // require('postcss-preset-env')({
    //   stage: 3,
    //   features: {
    //     'nesting-rules': true,           // CSS Nesting
    //     'custom-media-queries': true,    // @custom-media
    //     'color-function': true,          // color() 함수
    //   },
    // }),

    // ============================================
    // cssnano: CSS 압축 (프로덕션 빌드 시)
    // (선택 사항 — 설치: npm i -D cssnano)
    // ============================================
    // process.env.NODE_ENV === 'production'
    //   ? require('cssnano')({ preset: 'default' })
    //   : false,

  ].filter(Boolean),
};
