# Color Variables — Figma 설정 명세

Chapter 5, 섹션 5.2.3 + 5.6.4

---

## Variables 설정 방법
```
1. 좌측 패널 → Assets → Variables → [+] Collection 생성
2. Collection 이름: "Primitives" 생성 후 아래 값 입력
3. 새 Collection "Semantic" 생성 → Primitives를 Alias로 참조
```

---

## Collection 1: Primitives

```
/* Primary — 딥 네이비 계열 */
primary-900: #003087
primary-700: #1A3A5C
primary-500: #2E86C1
primary-300: #7FB3D3
primary-100: #E8F0FE

/* Secondary — 청록 포인트 */
secondary-500: #1ABC9C
secondary-700: #148F77
secondary-100: #E8F8F5

/* Neutral */
neutral-900: #1F2937
neutral-700: #374151
neutral-500: #6B7280
neutral-300: #D1D5DB
neutral-200: #E5E7EB
neutral-100: #F3F4F6
neutral-50:  #F9FAFB
white:       #FFFFFF

/* Semantic */
success: #1B5E20
warning: #E65100
error:   #B71C1C
info:    #01579B
```

---

## Collection 2: Semantic (Alias 참조)

```
color/primary:           → {primary-700}
color/primary-dark:      → {primary-900}
color/secondary:         → {secondary-500}
color/accent:            → {primary-500}

color/bg:                → {neutral-50}
color/surface:           → {white}
color/border:            → {neutral-200}

color/text:              → {neutral-900}
color/text-secondary:    → {neutral-500}
color/text-inverse:      → {white}
color/text-link:         → {primary-500}

color/success:           → {success}
color/warning:           → {warning}
color/error:             → {error}
color/info:              → {info}
```

---

## Dark Mode (Mode 추가)

```
Dark Mode 재정의:
color/bg:       → {neutral-900} (#111827)
color/surface:  → {neutral-700} (#1F2937)
color/border:   → {neutral-700}
color/text:     → {neutral-50}
```

---

## CSS 변수와 대응표

| Figma Variable | CSS Custom Property | 값 |
|----------------|--------------------|----|
| `color/primary` | `--color-primary` | `#1A3A5C` |
| `color/accent` | `--color-accent` | `#2E86C1` |
| `color/secondary` | `--color-secondary` | `#1ABC9C` |
| `color/bg` | `--color-bg` | `#F9FAFB` |
| `color/text` | `--color-text` | `#1F2937` |
