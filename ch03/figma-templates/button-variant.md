# Button Variant 시스템 — Figma 설계 명세

Chapter 3, 섹션 3.2.4 참고  
실습 3-2: 총 27가지 Variant 조합 (Type × Size × State)

---

## Variant Properties 정의

| Property | 값 (Values) | 설명 |
|----------|-------------|------|
| **Type** | Primary, Secondary, Ghost, Danger | 버튼 시각 스타일 |
| **Size** | Small, Medium, Large | 높이 기준 크기 |
| **State** | Default, Hover, Disabled | 인터랙션 상태 |

→ 총 4 × 3 × 3 = **36가지** 조합 (Icon 포함 시 더 많음)  
→ 실습 목표: **Type 3종 × Size 3종 × State 3종 = 27가지**

---

## 단계별 제작 방법

```
Step 1: 기본 버튼 제작
─────────────────────
1. Rectangle 생성
2. Auto Layout 적용 (Shift+A)
   - Direction: Horizontal
   - Padding: 수직 10px, 수평 24px
   - Alignment: Center
3. 텍스트 레이어 추가: "버튼 텍스트"
   - Style: UI/Button-M
4. Fill: var(--color-accent) = #2E86C1
5. Corner Radius: 6px
6. Frame 이름: "Button"

Step 2: Component 변환
──────────────────────
1. Frame 선택
2. 우클릭 → [Create component] 또는 Ctrl+Alt+K
3. 이름: "Button/Primary/Medium/Default"

Step 3: Variant 추가
────────────────────
1. 컴포넌트 선택
2. 우측 패널 → [Add variant] 클릭 (보라색 경계선 생성)
3. Properties 패널 → [+] 클릭
   - Property 1: "Type" / Values: Primary, Secondary, Ghost
   - Property 2: "Size" / Values: Small, Medium, Large
   - Property 3: "State" / Values: Default, Hover, Disabled

Step 4: 각 Variant 디자인 적용
───────────────────────────────
아래 스펙 참고하여 27개 Variant 각각 디자인 수정
```

---

## Variant 스펙 상세

### Type별 스타일

```
Primary (기본):
  Fill:         #2E86C1 (--color-accent)
  Text Color:   #FFFFFF
  Border:       없음

Secondary (보조):
  Fill:         #FFFFFF
  Text Color:   #2E86C1
  Border:       2px solid #2E86C1

Ghost (고스트):
  Fill:         없음 (투명)
  Text Color:   #2E86C1
  Border:       없음
```

### Size별 치수

```
Small:
  Height:       32px
  Padding:      수직 6px, 수평 16px
  Font Size:    14px (UI/Button-S)

Medium:
  Height:       40px
  Padding:      수직 10px, 수평 24px
  Font Size:    16px (UI/Button-M)

Large:
  Height:       48px
  Padding:      수직 12px, 수평 32px
  Font Size:    16px (UI/Button-L)
  Corner Radius: 8px (--radius-lg)
```

### State별 변화

```
Default:
  Opacity:      100%
  그 외 기본값

Hover:
  Primary:  Fill을 #2471A3 (10% 어둡게)
  Secondary: Fill을 #EBF5FB
  Ghost:    Fill을 #EBF5FB 추가
  모두:     Y: -1px (translateY 효과)
            Shadow: 0 4px 6px rgba(0,0,0,0.07)

Disabled:
  Fill:     #E5E7EB (--color-border)
  Text:     #6B7280 (--color-text-muted)
  Opacity:  100% (별도 배경색 사용)
  Cursor:   not-allowed
```

---

## Interactive Component 설정 (Hover 애니메이션)

```
1. Button/Primary/Medium/Default 선택
2. Prototype 패널 → [+] 인터랙션 추가
3. Trigger: "While hovering"
4. Action: "Change to"
5. Destination: Button/Primary/Medium/Hover
6. Animation: Smart Animate
7. Easing: Ease Out
8. Duration: 150ms
```

---

## CSS 대응 코드

```css
/* button.css 참조 */
/* 실습에서 제작한 Figma Variant와 button.css의 클래스가 1:1 대응됩니다 */

.btn          → Button/*/Medium/Default (기본)
.btn--primary → Button/Primary/*/*
.btn--sm      → Button/*/Small/*
.btn--lg      → Button/*/Large/*
.btn:hover    → Button/*/*/Hover
.btn:disabled → Button/*/*/Disabled
```
