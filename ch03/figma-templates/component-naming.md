# 컴포넌트 명명 규칙 (Component Naming Convention)

Chapter 3, 섹션 3.2.3 참고  
Figma에서 '/'를 사용하면 자동으로 폴더 구조가 생성됩니다.

---

## 형식

```
[카테고리]/[컴포넌트명]/[상태 또는 크기]
```

---

## 전체 명명 목록

```
/* ── Button ── */
Button/Primary/Default
Button/Primary/Hover
Button/Primary/Pressed
Button/Primary/Disabled
Button/Primary/Loading
Button/Secondary/Default
Button/Secondary/Hover
Button/Secondary/Disabled
Button/Ghost/Default
Button/Ghost/Hover
Button/Danger/Default
Button/Danger/Hover

/* ── Input ── */
Input/Text/Default
Input/Text/Focus
Input/Text/Filled
Input/Text/Error
Input/Text/Disabled
Input/Textarea/Default
Input/Textarea/Focus
Input/Select/Default
Input/Select/Open
Input/Search/Default
Input/Search/Active

/* ── Card ── */
Card/Service/Default
Card/Service/Hover
Card/Content/Default
Card/Content/Hover
Card/Content/Featured

/* ── Navigation ── */
Nav/GNB/Desktop
Nav/Header/Mobile
Nav/TabBar/Mobile
Nav/MenuItem/Default
Nav/MenuItem/Active
Nav/MenuItem/Hover
Nav/Breadcrumb/Default

/* ── Form ── */
Form/Field/Default
Form/Field/Focus
Form/Field/Error
Form/Field/Disabled
Form/Radio/Unchecked
Form/Radio/Checked
Form/Checkbox/Unchecked
Form/Checkbox/Checked
Form/StepIndicator/Default

/* ── Badge & Tag ── */
Badge/New/Default
Badge/Status/Processing
Badge/Status/Complete
Badge/Status/Rejected
Tag/Category/Default

/* ── Icon ── */
Icon/Arrow/Right
Icon/Arrow/Left
Icon/Arrow/Up
Icon/Arrow/Down
Icon/Navigation/Home
Icon/Navigation/Service
Icon/Navigation/MyPage
Icon/Action/Search
Icon/Action/Menu
Icon/Action/Close
Icon/Action/Download
```

---

## Atomic Design 레벨 분류

```
Atoms (원자) — 더 이상 분해 불가한 최소 단위
  Button, Icon, Badge, Tag, Input(단독), Checkbox, Radio

Molecules (분자) — Atoms 2개 이상의 조합
  SearchBar = Input + Button
  FormField = Label + Input + HelperText
  NavMenuItem = Icon + Label
  BreadcrumbItem = Text + Separator

Organisms (유기체) — 독립적으로 동작하는 UI 블록
  GNB = Logo + Menu + Actions
  HeroSection = Title + Desc + SearchBar + Image
  QuickLinks = Title + ServiceCardGrid
  CardGrid = Multiple Cards
  Footer = Logo + Links + Copyright

Templates — 레이아웃만 정의 (실제 콘텐츠 없음)
  HomeTemplate
  ServiceListTemplate
  ApplyFormTemplate

Pages — 실제 콘텐츠가 채워진 최종 화면
  HomePage
  ServicePage
  ApplyPage
```
