# 카드 & GNB Auto Layout 구조 명세

Chapter 3, 섹션 3.3.2 + 실습 3-3 참고

---

## 카드 컴포넌트 Auto Layout 구조

Chapter 3, 섹션 3.3.2 실무 예시 참고

```
Card Frame
  └─ Auto Layout: Vertical
  └─ Gap: 12px
  └─ Padding: 0 (이미지가 edge-to-edge)
  └─ Corner Radius: 12px
  └─ Fill: {color/surface}
  └─ Stroke: 1px {color/border}
  └─ Shadow: 0 1px 2px rgba(0,0,0,0.05)
  └─ Width: Fill Container (부모에 맞게)

  ├── [Image Area]
  │     Width:  Fill Container
  │     Height: Fixed 160px
  │     Fill:   {color/bg} + 이미지 플레이스홀더
  │     Clip:   On (이미지 넘침 방지)
  │
  ├── [Content Area]
  │     Auto Layout: Vertical
  │     Gap: 8px
  │     Padding: 0 16px
  │     Width: Fill Container
  │     Height: Hug Contents
  │
  │   ├── [Tag]
  │   │     Hug Contents
  │   │     Height: 24px
  │   │     Padding: 2px 8px
  │   │     Corner Radius: 9999px (pill)
  │   │     Fill: #EBF5FB
  │   │     Text: {color/accent}
  │   │
  │   ├── [Title]
  │   │     Fill Container (Width)
  │   │     Text Style: Heading/H4
  │   │     Max Lines: 2
  │   │
  │   └── [Description]
  │         Fill Container
  │         Text Style: Body/Small
  │         Max Lines: 3
  │         Text Color: {color/text-muted}
  │
  └── [Footer Area]
        Auto Layout: Horizontal
        Alignment: Space Between
        Padding: 12px 16px 16px
        Border Top: 1px {color/border}
        Width: Fill Container

      ├── [Meta Text]
      │     Text Style: UI/Caption
      │     Color: {color/text-muted}
      │     Hug Contents
      │
      └── [CTA Button]
            Component: Button/Primary/Small/Default
            Hug Contents
```

---

## GNB (Desktop) Auto Layout 구조

Chapter 3, 실습 3-3 Desktop GNB 구조 참고

```
NavBar
  └─ Auto Layout: Horizontal
  └─ Alignment: Space Between
  └─ Counter Axis: Center
  └─ Padding: 0 80px (좌우)
  └─ Height: Fixed 64px
  └─ Fill: {color/surface}
  └─ Stroke Bottom: 1px {color/border}
  └─ Width: Fill Container (1440px)

  ├── [Logo]
  │     Auto Layout: Horizontal
  │     Gap: 8px
  │     Align: Center
  │     Width: Hug Contents
  │     Height: Hug Contents
  │
  ├── [Menu Items]
  │     Auto Layout: Horizontal
  │     Gap: 32px
  │     Align: Center
  │     Width: Hug Contents
  │
  │   └── [MenuItem × 3~5]
  │         Text Style: Body/Default
  │         Font Weight: Medium
  │         Color: {color/text}
  │         Hover: {color/accent}
  │
  └── [Actions]
        Auto Layout: Horizontal
        Gap: 12px
        Align: Center
        Width: Hug Contents

      ├── [LoginButton]
      │     Component: Button/Ghost/Small/Default
      │
      └── [CTAButton]
            Component: Button/Primary/Small/Default
```

---

## Mobile Header Auto Layout 구조

```
MobileHeader
  └─ Auto Layout: Horizontal
  └─ Alignment: Space Between
  └─ Counter Axis: Center
  └─ Padding: 0 16px
  └─ Height: Fixed 56px
  └─ Fill: {color/surface}
  └─ Width: 390px (iPhone 14)

  ├── [HamburgerBtn]
  │     Width: Fixed 44px  ← 터치 영역 확보
  │     Height: Fixed 44px
  │     Align: Center
  │
  ├── [Logo]   ← Absolute Position: Center
  │     Text Style: Heading/H4
  │     Color: {color/primary}
  │
  └── [SearchBtn]
        Width: Fixed 44px
        Height: Fixed 44px
        Align: Center
```

---

## Figma ↔ CSS Auto Layout 대응 요약

```
┌─────────────────────────────────────────────────────────┐
│  Figma Auto Layout        │  CSS                        │
├───────────────────────────┼─────────────────────────────┤
│  Direction: Horizontal    │  flex-direction: row         │
│  Direction: Vertical      │  flex-direction: column      │
│  Alignment: Space Between │  justify-content: space-between│
│  Alignment: Center        │  justify-content: center     │
│  Counter Axis: Center     │  align-items: center         │
│  Gap: 12px                │  gap: 12px                   │
│  Padding: 16px 24px       │  padding: 16px 24px          │
│  Fill Container           │  flex: 1 (또는 width: 100%) │
│  Hug Contents             │  width: fit-content          │
│  Fixed: 300px             │  width: 300px                │
│  Corner Radius: 8px       │  border-radius: 8px          │
│  Stroke: 1px solid        │  border: 1px solid           │
└───────────────────────────┴─────────────────────────────┘
```
