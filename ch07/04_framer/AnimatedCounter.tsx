/**
 * AnimatedCounter.tsx — Framer Code Component
 * 교재 Chapter 7.4.6
 *
 * 뷰포트에 진입하는 순간 0에서 목표 숫자까지 카운트업하는 컴포넌트
 * 실제 Framer 프로젝트에서 바로 사용 가능
 *
 * 사용처: Stats 섹션의 숫자 카운터 (예: 민원 처리 건수, 이용자 수 등)
 */

import { addPropertyControls, ControlType } from 'framer';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, CSSProperties } from 'react';

// ============================================
// Props 타입 정의
// ============================================

interface AnimatedCounterProps {
  /** 카운터 최종 값 (예: 10000) */
  end: number;
  /** 애니메이션 지속 시간 (초) */
  duration: number;
  /** 숫자 뒤에 붙는 텍스트 (예: '+', '명', '%') */
  suffix: string;
  /** 숫자 앞에 붙는 텍스트 (예: '약 ', '$') */
  prefix: string;
  /** 폰트 크기 (px) */
  fontSize: number;
  /** 색상 */
  color: string;
  /** 천 단위 쉼표 표시 여부 */
  useLocaleString: boolean;
  /** 소수점 자리수 (0 = 정수) */
  decimals: number;
  /** 레이블 텍스트 */
  label: string;
  /** 레이블 색상 */
  labelColor: string;
}

// ============================================
// AnimatedCounter 컴포넌트
// ============================================

export function AnimatedCounter({
  end = 10000,
  duration = 2,
  suffix = '+',
  prefix = '',
  fontSize = 48,
  color = '#1E3A5F',
  useLocaleString = true,
  decimals = 0,
  label = '',
  labelColor = '#6B7280',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationId: number;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // easeOutCubic 이징 함수
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = eased * end;

      setCount(currentValue);

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isInView, end, duration]);

  // 숫자 포맷팅
  const formatNumber = (num: number): string => {
    const fixed = num.toFixed(decimals);
    if (useLocaleString) {
      return parseFloat(fixed).toLocaleString('ko-KR');
    }
    return fixed;
  };

  // 컨테이너 스타일
  const containerStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  };

  // 숫자 스타일
  const numberStyle: CSSProperties = {
    fontFamily: "'NanumGothic', 'Noto Sans KR', sans-serif",
    fontSize: `${fontSize}px`,
    fontWeight: 700,
    lineHeight: 1.1,
    color: color,
    letterSpacing: '-0.02em',
  };

  // 레이블 스타일
  const labelStyle: CSSProperties = {
    fontFamily: "'NanumGothic', 'Noto Sans KR', sans-serif",
    fontSize: '16px',
    fontWeight: 500,
    color: labelColor,
    lineHeight: 1.4,
  };

  return (
    <motion.div
      ref={ref}
      style={containerStyle}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* 숫자 표시 */}
      <div style={numberStyle} aria-label={`${prefix}${end.toLocaleString('ko-KR')}${suffix}`}>
        {prefix}
        {formatNumber(count)}
        {suffix}
      </div>

      {/* 레이블 */}
      {label && (
        <div style={labelStyle}>{label}</div>
      )}
    </motion.div>
  );
}

// ============================================
// Framer Property Controls
// Framer 우측 패널에서 값을 직접 편집 가능
// ============================================

addPropertyControls(AnimatedCounter, {
  end: {
    type: ControlType.Number,
    title: '최종 값',
    defaultValue: 10000,
    min: 0,
    max: 99999999,
    step: 1,
    displayStepper: true,
  },
  duration: {
    type: ControlType.Number,
    title: '지속 시간 (초)',
    defaultValue: 2,
    min: 0.5,
    max: 10,
    step: 0.1,
    displayStepper: true,
  },
  prefix: {
    type: ControlType.String,
    title: '앞 텍스트',
    defaultValue: '',
    placeholder: '예: 약 ',
  },
  suffix: {
    type: ControlType.String,
    title: '뒤 텍스트',
    defaultValue: '+',
    placeholder: '예: 건, 명, %',
  },
  decimals: {
    type: ControlType.Number,
    title: '소수점 자리',
    defaultValue: 0,
    min: 0,
    max: 2,
    displayStepper: true,
  },
  useLocaleString: {
    type: ControlType.Boolean,
    title: '천 단위 쉼표',
    defaultValue: true,
    enabledTitle: '표시',
    disabledTitle: '숨김',
  },
  fontSize: {
    type: ControlType.Number,
    title: '폰트 크기 (px)',
    defaultValue: 48,
    min: 16,
    max: 120,
    step: 2,
    displayStepper: true,
  },
  color: {
    type: ControlType.Color,
    title: '숫자 색상',
    defaultValue: '#1E3A5F',
  },
  label: {
    type: ControlType.String,
    title: '레이블',
    defaultValue: '',
    placeholder: '예: 누적 민원 처리',
  },
  labelColor: {
    type: ControlType.Color,
    title: '레이블 색상',
    defaultValue: '#6B7280',
  },
});

// ============================================
// Stats 섹션 — 3개 카운터 조합 예시
// ============================================

/**
 * @example Framer에서 Stats 섹션 구성
 *
 * 1. 'Stats Section' Frame 생성 (Auto Layout, 가로 배치, gap 64px)
 * 2. AnimatedCounter x3 배치:
 *
 *    카운터 1: end=5000000, suffix="만 건", label="연간 민원 처리"
 *    카운터 2: end=98,      suffix="%",    label="서비스 만족도"
 *    카운터 3: end=24,      suffix="시간", label="연중무휴 운영"
 *
 * 3. 각 카운터에 Scroll Animation 적용:
 *    Animations → Scroll → Fade In, ease-out 0.5s
 *    각각 0.1s, 0.2s, 0.3s delay 설정
 */
