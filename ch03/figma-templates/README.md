# Figma 컴포넌트 구조 명세 (Figma Templates)

Figma에서 실습할 컴포넌트들의 구조, 명명 규칙, Variant 설계를 정리한 문서입니다.  
이 명세를 참고하여 Figma에서 직접 컴포넌트를 제작하세요.

---

## 📁 파일 목록

| 파일 | 내용 |
|------|------|
| `color-variables.md` | Color Variables 설정 (Primitives → Semantic 2단계) |
| `typography-scale.md` | 타이포그래피 스케일 (Modular Scale 1.25 비율) |
| `component-naming.md` | 컴포넌트 명명 규칙 및 폴더 구조 |
| `button-variant.md` | Button Variant 시스템 (Type × Size × State = 27종) |
| `card-autolayout.md` | 카드 컴포넌트 Auto Layout 구조 |
| `nav-autolayout.md` | GNB + Mobile Header Auto Layout 구조 |

---

## Figma 파일 구조 권장안

```
📄 gov24-redesign.fig
│
├── 📄 _Tokens          ← Color Variables, Typography Styles
├── 📄 Components       ← Main Components (원본)
│   ├── 🧩 Atoms        ← Button, Input, Icon, Badge, Tag
│   ├── 🧩 Molecules    ← SearchBar, FormField, NavItem, Card
│   └── 🧩 Organisms    ← GNB, Hero, QuickLinks, Footer
├── 📄 Wireframes       ← Lo-Fi 와이어프레임
├── 📄 Desktop          ← 1440px 화면 디자인
└── 📄 Mobile           ← 390px 화면 디자인
```

---

## Figma 작업 순서

1. `color-variables.md` 참고 → Figma Variables 설정
2. `typography-scale.md` 참고 → Local Styles → Text Style 등록
3. `component-naming.md` 참고 → 명명 규칙 팀 공유
4. `button-variant.md` 참고 → Button 컴포넌트 + Variant 제작
5. `card-autolayout.md` 참고 → Card 컴포넌트 제작
6. `nav-autolayout.md` 참고 → GNB/MobileHeader 제작
7. 제작된 컴포넌트로 각 화면 완성
