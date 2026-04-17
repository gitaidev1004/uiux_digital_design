# 07 — Figma 템플릿 가이드

> 교재 Chapter 7.2 ~ 7.3 해당

## 개요

Figma 파일 구성 방법, 핸드오프 체크리스트, 디자인 시스템 구축 가이드를 제공합니다.  
실제 Figma 파일 구조를 이 가이드에 따라 설정하면 핸드오프 품질이 대폭 향상됩니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `design-system-checklist.md` | 디자인 시스템 구축 체크리스트 |
| `handoff-checklist.md` | 핸드오프 패키지 완성 체크리스트 |

---

## Figma 파일 권장 페이지 구조

```
📁 [프로젝트명] Figma 파일
│
├── 📄 00_Cover          ← 프로젝트 커버 (팀명, 버전, 날짜)
├── 📄 01_Design System  ← 토큰 + 컴포넌트 + 스타일 가이드
├── 📄 02_Wireframes     ← 저화질(Lo-Fi) 와이어프레임
├── 📄 03_UI Design      ← 고화질(Hi-Fi) 최종 디자인
├── 📄 04_Prototype      ← 인터랙션 프로토타입
├── 📄 05_Handoff        ← 개발자용 명세 (Annotation 포함)
└── 📄 06_Archive        ← 이전 버전 보관
```

---

## Design System 페이지 권장 레이아웃

```
[01_Design System 페이지]

┌─────────────────────────────────────────────────────┐
│  섹션 1: Color System                                │
│  ├── Primitive Colors (blue 50~900, gray 0~900)     │
│  ├── Semantic Colors (primary, interactive, ...)    │
│  └── 접근성 대비비 표 (흰/검 배경 기준 Ratio)         │
├─────────────────────────────────────────────────────┤
│  섹션 2: Typography                                  │
│  ├── H1(48px) ~ Caption(12px) 7단계 샘플             │
│  └── 각 단계: 크기 / 굵기 / 행간 / 자간               │
├─────────────────────────────────────────────────────┤
│  섹션 3: Spacing System                              │
│  └── 4px ~ 120px 간격 시각화                         │
├─────────────────────────────────────────────────────┤
│  섹션 4: Components                                  │
│  ├── Button  (3 Type × 3 Size × 5 State)            │
│  ├── Input   (3 Type × 4 State)                     │
│  ├── Card    (2 Type × 2 State)                     │
│  ├── Modal   (Default / Alert / Confirm)            │
│  ├── Toast   (Success / Error / Warning / Info)     │
│  ├── Badge   (5 Color)                              │
│  └── Navbar  (Desktop / Mobile)                     │
├─────────────────────────────────────────────────────┤
│  섹션 5: Icons                                       │
│  └── 아이콘 세트 (16/20/24px)                        │
└─────────────────────────────────────────────────────┘
```

---

## 컴포넌트 네이밍 규칙 (Figma)

```
형식: ComponentName/Variant/State

예시:
  Button/Primary/Default
  Button/Primary/Hover
  Button/Primary/Disabled
  Button/Secondary/Default
  Input/Text/Default
  Input/Text/Error
  Card/Default/Default
  Card/Default/Hover
  Modal/Alert/Open
```

---

## Figma Variables 설정 순서

```
1. 우측 패널 → [Local Variables] → [+] 컬렉션 추가
   └── 컬렉션명: Primitives

2. Primitives에 원시 색상 추가:
   blue/50  = #EFF6FF
   blue/500 = #3B82F6
   ... (tokens.json 참고)

3. 새 컬렉션: Semantic 추가
   └── Mode: Light, Dark 두 가지 추가

4. Semantic 변수에 Primitive 참조 설정:
   color/primary = {Primitives/blue/900}  (Light)
   color/primary = {Primitives/blue/400}  (Dark)

5. Frame 선택 → 우측 Mode 드롭다운으로 전환 확인
```

---

## Figma 플러그인 추천

| 플러그인 | 용도 |
|---------|------|
| Tokens Studio for Figma | 디자인 토큰 JSON 임포트/익스포트 |
| Figma Tokens | Variables ↔ CSS 변수 동기화 |
| Annotations Kit | 핸드오프 주석 자동화 |
| Redlines | 간격/폰트 명세 자동 생성 |
| Export Kit | 에셋 일괄 내보내기 |
| Contrast | 접근성 대비비 실시간 확인 |
| Iconify | 5만+ 아이콘 직접 삽입 |
| Unsplash | 저작권 없는 사진 삽입 |
