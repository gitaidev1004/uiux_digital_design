# Figma ↔ CSS 완전 대응표

Chapter 3, 섹션 3.7.2 참고

---

## Auto Layout ↔ CSS Flexbox

| Figma (Auto Layout) | CSS |
|---------------------|-----|
| Direction: Horizontal | `display: flex; flex-direction: row;` |
| Direction: Vertical | `display: flex; flex-direction: column;` |
| Spacing between items | `gap: Npx` |
| Padding (상/하/좌/우) | `padding: top right bottom left` |
| Alignment: Left | `justify-content: flex-start` |
| Alignment: Center | `justify-content: center` |
| Alignment: Right | `justify-content: flex-end` |
| Alignment: Space Between | `justify-content: space-between` |
| Counter Axis: Top | `align-items: flex-start` |
| Counter Axis: Center | `align-items: center` |
| Counter Axis: Bottom | `align-items: flex-end` |
| Wrap: On | `flex-wrap: wrap` |

---

## Resizing ↔ CSS 크기 단위

| Figma (Resizing) | CSS |
|------------------|-----|
| Fill Container | `flex: 1` 또는 `width: 100%` |
| Hug Contents | `width: fit-content` 또는 `display: inline-flex` |
| Fixed: 300px | `width: 300px; flex-shrink: 0;` |
| Min Width: 200px | `min-width: 200px` |
| Max Width: 600px | `max-width: 600px` |

---

## 시각 속성 대응표

| Figma | CSS |
|-------|-----|
| Fill Color: #HEX | `background-color: #HEX` |
| Stroke: 1px #HEX | `border: 1px solid #HEX` |
| Corner Radius: 8px | `border-radius: 8px` |
| Opacity: 50% | `opacity: 0.5` |
| Drop Shadow | `box-shadow: X Y Blur Spread Color` |
| Inner Shadow | `box-shadow: inset X Y Blur Spread Color` |
| Blur: Background | `backdrop-filter: blur(Npx)` |

---

## 타이포그래피 대응표

| Figma | CSS |
|-------|-----|
| Font Family | `font-family: '폰트명', sans-serif` |
| Font Size: 16px | `font-size: 16px` |
| Font Weight: Bold | `font-weight: 700` |
| Line Height: 1.6 | `line-height: 1.6` |
| Letter Spacing: -0.02em | `letter-spacing: -0.02em` |
| Text Align: Center | `text-align: center` |
| Text Transform: Uppercase | `text-transform: uppercase` |
| Truncate (1줄 말줄임) | `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` |

---

## 포지션/레이어 대응표

| Figma | CSS |
|-------|-----|
| Constraints: Left & Right | `width: 100%` |
| Constraints: Center (수평) | `margin: 0 auto` |
| Position: Absolute | `position: absolute` |
| Clip Contents: On | `overflow: hidden` |
| Z-order (레이어 순서) | `z-index: N` |

---

## 12 Column Grid 설정 방법

Chapter 3, 섹션 3.1.2 참고

```
Figma에서 설정:
1. Frame 선택 (예: Desktop 1440 × 900)
2. 우측 Design 패널 → [Layout grid] → [+] 클릭
3. Grid 타입: 'Columns' 선택
4. Count: 12
5. Type: Stretch (양쪽 Margin 기준 자동 계산)
6. Margin: 80 (좌우 각 80px)
7. Gutter: 20

계산:
각 컬럼 너비 = (1440 - 80×2 - 20×11) ÷ 12 = 91.67px

추가 Row Grid (8pt 기준선):
[+] 클릭 → Grid 타입: Row → Count: Auto, Height: 8
```

### 브레이크포인트별 Grid 설정

| 화면 구간 | 컬럼 수 | Frame 크기 | Margin | Gutter |
|-----------|---------|------------|--------|--------|
| Mobile (~767px) | 4컬럼 | 390 × 844 | 16px | 8px |
| Tablet (768~1024px) | 8컬럼 | 768 × 1024 | 32px | 16px |
| Desktop (1025~1280px) | 12컬럼 | 1440 × 900 | 80px | 20px |
| Wide (1281px~) | 12컬럼 (최대폭 1200px) | 1920 × 1080 | Auto | 24px |
