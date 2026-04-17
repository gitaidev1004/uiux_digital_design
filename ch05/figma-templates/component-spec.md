# 컴포넌트 설계 명세 — Figma

Chapter 5, 섹션 5.6.4

---

## Button Variant 시스템

```
Properties:
  Type:  Primary / Secondary / Ghost / Danger
  Size:  Small(36px) / Medium(44px) / Large(52px)
  State: Default / Hover / Disabled / Loading
  Icon:  None / Left / Right / Only

Auto Layout 구조:
  Button [Horizontal, Gap: 8px, Padding: 수직10px 수평24px]
    ├── Icon (선택) [24×24px]
    └── Label [UI/Button 스타일]

CSS 대응:
  Primary:   background #2E86C1, color white
  Secondary: background white, border 2px #2E86C1, color #2E86C1
  Ghost:     background transparent, color #2E86C1
```

---

## Feature Card (아이콘 카드)

```
Auto Layout 구조:
  FeatureCard [Vertical, Gap: 12px, Padding: 32px 20px, 모서리 16px]
    ├── IconWrapper [48×48px, 배경 #E8F0FE, 모서리 12px]
    │     └── Icon [24×24px, color #1A3A5C]
    ├── Title [Heading/H4, color text]
    └── Description [Body/Small, color text-secondary, 2줄 말줄임]

Hover 상태:
  border-color: #2E86C1
  box-shadow: 0 4px 12px rgba(0,0,0,0.08)
  translateY(-3px)
```

---

## Stats Item

```
Auto Layout 구조:
  StatItem [Vertical, Align Center, Gap: 8px]
    ├── Number [Display/Hero 크기, color #1ABC9C, Bold]
    ├── Label  [Body/Large, color white/0.9]
    └── Desc   [Body/Small, color white/0.7]

사용 위치: Stats 섹션 배경 #1A3A5C
```

---

## Badge & Tag

```
Badge [Hug Contents, Height: 24px, Padding: 2px 8px, 모서리 9999px]
  색상 유형:
    Primary: 배경 #E8F0FE, 텍스트 #1A3A5C
    Success: 배경 #E8F5E9, 텍스트 #1B5E20
    Warning: 배경 #FFF3E0, 텍스트 #E65100
    Error:   배경 #FFEBEE, 텍스트 #B71C1C
  Text Style: UI/Badge
```

---

## Landing Page Hi-Fi 섹션 명세

| 섹션 | 높이(Desktop) | 배경 | 핵심 컴포넌트 |
|------|--------------|------|--------------|
| Header | 72px sticky | white | 로고 + GNB메뉴 + CTA버튼 |
| Hero | 600px | gradient Primary-700→500 | H1 + 서브카피 + 검색폼 + AI히어로이미지 |
| Quick Features | 480px | white | 섹션타이틀 + FeatureCard×6 (3열) |
| Stats | 280px | Primary-700 | StatItem×3 |
| How It Works | 500px | #F9FAFB | 인포그래픽 이미지 + 스텝 설명 3개 |
| CTA | 320px | gradient Primary-700→900 | H2 + 설명 + 버튼2개 |
| Footer | 240px | Primary-900 | 브랜드정보 + 링크 3열 + 저작권 |
