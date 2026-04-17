/**
 * AnimatedButton.jsx — Framer 코드 컴포넌트
 * Chapter 8-4-2: Framer Smart Component 예시
 *
 * Framer 프로젝트에서 사용:
 * 1. 이 파일을 Framer 프로젝트의 Code Components에 추가
 * 2. 캔버스에서 컴포넌트를 드래그하여 사용
 * 3. Props 패널에서 label, href, variant, size 조정
 */

import { motion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// ── 디자인 토큰 ──────────────────────────────
const TOKENS = {
  colors: {
    primary:     "#003087",
    primaryDark: "#001F5C",
    primaryMid:  "#2E7BBF",
    accent:      "#FFD54F",
    white:       "#FFFFFF",
    textInv:     "#E8F2FA",
  },
  fonts: {
    heading: '"Nanum Gothic", "Apple SD Gothic Neo", sans-serif',
  },
  radii: {
    sm: "6px",
    md: "10px",
  },
}

// ── 버튼 변형(Variant) 스타일 ─────────────────
const VARIANT_STYLES = {
  primary: {
    background:   TOKENS.colors.primary,
    color:        TOKENS.colors.white,
    border:       "none",
    hoverBg:      TOKENS.colors.primaryDark,
    shadowColor:  "rgba(0,48,135,0.4)",
  },
  secondary: {
    background:   "transparent",
    color:        TOKENS.colors.white,
    border:       `2px solid rgba(255,255,255,0.6)`,
    hoverBg:      "rgba(255,255,255,0.12)",
    shadowColor:  "rgba(255,255,255,0.2)",
  },
  outline: {
    background:   "transparent",
    color:        TOKENS.colors.primary,
    border:       `2px solid ${TOKENS.colors.primary}`,
    hoverBg:      "#E8F2FA",
    shadowColor:  "rgba(0,48,135,0.2)",
  },
  accent: {
    background:   TOKENS.colors.accent,
    color:        TOKENS.colors.primary,
    border:       "none",
    hoverBg:      "#FFC107",
    shadowColor:  "rgba(255,213,79,0.5)",
  },
}

// ── 사이즈(Size) 스타일 ───────────────────────
const SIZE_STYLES = {
  sm:  { padding: "10px 20px", fontSize: "14px", minHeight: "40px" },
  md:  { padding: "14px 28px", fontSize: "15px", minHeight: "48px" },
  lg:  { padding: "18px 40px", fontSize: "17px", minHeight: "56px" },
  xl:  { padding: "22px 52px", fontSize: "20px", minHeight: "64px" },
}

// ── 화살표 아이콘 SVG ─────────────────────────
function ArrowIcon({ color = "currentColor" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill={color}
      style={{ flexShrink: 0 }}
    >
      <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" />
    </svg>
  )
}

// ── 메인 컴포넌트 ─────────────────────────────
export default function AnimatedButton({
  label      = "무료로 시작하기",
  href       = "#",
  variant    = "primary",
  size       = "md",
  showArrow  = true,
  fullWidth  = false,
  disabled   = false,
  ariaLabel  = "",
}) {
  const v = VARIANT_STYLES[variant] || VARIANT_STYLES.primary
  const s = SIZE_STYLES[size]       || SIZE_STYLES.md

  const baseStyle = {
    display:        "inline-flex",
    alignItems:     "center",
    justifyContent: "center",
    gap:            "8px",
    padding:        s.padding,
    background:     v.background,
    color:          v.color,
    border:         v.border || "none",
    borderRadius:   TOKENS.radii.sm,
    fontFamily:     TOKENS.fonts.heading,
    fontSize:       s.fontSize,
    fontWeight:     700,
    lineHeight:     1,
    textDecoration: "none",
    cursor:         disabled ? "not-allowed" : "pointer",
    minHeight:      s.minHeight,
    width:          fullWidth ? "100%" : "auto",
    opacity:        disabled ? 0.5 : 1,
    whiteSpace:     "nowrap",
    userSelect:     "none",
    // 키보드 포커스 링 (Framer에서는 CSS 직접 처리 필요)
    outline:        "none",
  }

  return (
    <motion.a
      href={disabled ? undefined : href}
      style={baseStyle}
      aria-label={ariaLabel || label}
      aria-disabled={disabled}
      role={disabled ? "presentation" : undefined}
      /* ── 호버 애니메이션 ── */
      whileHover={
        disabled
          ? {}
          : {
              scale:      1.03,
              background: v.hoverBg,
              boxShadow:  `0 8px 24px ${v.shadowColor}`,
              y:          -2,
            }
      }
      /* ── 클릭 애니메이션 ── */
      whileTap={disabled ? {} : { scale: 0.97, y: 0 }}
      /* ── 트랜지션 설정 ── */
      transition={{
        type:      "spring",
        stiffness: 400,
        damping:   20,
        mass:      0.8,
      }}
    >
      {label}
      {showArrow && <ArrowIcon />}
    </motion.a>
  )
}

// ── Framer Property Controls ──────────────────
// Framer 캔버스 우측 패널에서 Props를 UI로 조정할 수 있게 합니다.
addPropertyControls(AnimatedButton, {
  label: {
    title:       "텍스트",
    type:        ControlType.String,
    defaultValue: "무료로 시작하기",
  },
  href: {
    title:       "링크 URL",
    type:        ControlType.String,
    defaultValue: "#",
  },
  variant: {
    title:       "스타일",
    type:        ControlType.Enum,
    options:     ["primary", "secondary", "outline", "accent"],
    optionTitles: ["Primary (진파랑)", "Secondary (투명/흰)", "Outline (테두리)", "Accent (노랑)"],
    defaultValue: "primary",
  },
  size: {
    title:       "크기",
    type:        ControlType.Enum,
    options:     ["sm", "md", "lg", "xl"],
    optionTitles: ["소 (Small)", "중 (Medium)", "대 (Large)", "특대 (XL)"],
    defaultValue: "md",
  },
  showArrow: {
    title:       "화살표 표시",
    type:        ControlType.Boolean,
    defaultValue: true,
  },
  fullWidth: {
    title:       "전체 너비",
    type:        ControlType.Boolean,
    defaultValue: false,
  },
  disabled: {
    title:       "비활성화",
    type:        ControlType.Boolean,
    defaultValue: false,
  },
  ariaLabel: {
    title:       "ARIA 레이블",
    type:        ControlType.String,
    defaultValue: "",
    description: "스크린 리더용 추가 설명 (비워두면 텍스트로 대체)",
  },
})
