# Color Variables — Figma 설정 명세

Chapter 3, 섹션 3.2.5 참고  
Figma 4.x Variables 기능을 사용한 2단계(Primitives → Semantic) 색상 시스템입니다.

---

## Figma Variables 설정 방법

```
1. 좌측 패널 → Assets 탭 → Variables 섹션 → [+] 클릭
2. Collection 이름: "Primitives" 생성
3. 아래 Primitives 값 모두 입력
4. 새 Collection "Semantic" 생성
5. Semantic 값에서 Primitives 변수를 참조 (Alias)
```

---

## Collection 1: Primitives (기본 색상 팔레트)

```
/* Blue Scale */
blue-50:   #EBF5FB
blue-100:  #AED6F1
blue-300:  #5DADE2
blue-500:  #2E86C1   ← accent
blue-700:  #1F618D
blue-900:  #1A3A5C   ← primary

/* Teal Scale */
teal-300:  #48C9B0
teal-500:  #1ABC9C   ← accent2

/* Gray Scale */
gray-50:   #F9FAFB   ← bg
gray-100:  #F3F4F6
gray-200:  #E5E7EB   ← border
gray-300:  #D1D5DB
gray-400:  #9CA3AF
gray-500:  #6B7280   ← text-muted
gray-700:  #374151
gray-900:  #111827   ← text

/* Status */
green-500: #10B981   ← success
yellow-500:#F59E0B   ← warning
red-500:   #EF4444   ← error
blue-400:  #3B82F6   ← info

/* White / Black */
white:     #FFFFFF
black:     #000000
```

---

## Collection 2: Semantic (의미 기반 토큰)

Primitives 변수를 Alias(참조)로 연결합니다.

```
/* Brand */
color/primary:        → {blue-900}
color/accent:         → {blue-500}
color/accent2:        → {teal-500}

/* Background */
color/bg:             → {gray-50}
color/surface:        → {white}

/* Border */
color/border:         → {gray-200}
color/border-focus:   → {blue-500}

/* Text */
color/text:           → {gray-900}
color/text-muted:     → {gray-500}
color/text-inverse:   → {white}

/* Status */
color/success:        → {green-500}
color/warning:        → {yellow-500}
color/error:          → {red-500}
color/info:           → {blue-400}
```

---

## Dark Mode 전환

Semantic Collection에 Mode를 추가합니다.

```
Variables 패널 → Semantic Collection → [Mode 추가: Dark]

Dark Mode 재정의:
color/bg:       → {gray-900}
color/surface:  → {gray-700}
color/border:   → {gray-700}
color/text:     → {gray-50}
color/text-muted: → {gray-400}
```

**활용**: Frame 선택 → 우측 패널 Variables → Mode: Dark 전환으로 다크 모드 즉시 미리보기

---

## CSS 변수와 대응표

| Figma Variable | CSS Custom Property | 값 |
|----------------|--------------------|----|
| `color/primary` | `--color-primary` | `#1A3A5C` |
| `color/accent` | `--color-accent` | `#2E86C1` |
| `color/bg` | `--color-bg` | `#F9FAFB` |
| `color/surface` | `--color-surface` | `#FFFFFF` |
| `color/text` | `--color-text` | `#111827` |
| `color/text-muted` | `--color-text-muted` | `#6B7280` |
| `color/border` | `--color-border` | `#E5E7EB` |
