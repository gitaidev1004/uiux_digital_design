# Figma Hi-Fi 디자인 템플릿

Chapter 5, 섹션 5.6.4

---

## 파일 목록
| 파일 | 내용 |
|------|------|
| `color-variables.md` | Color Variables 설정 (Primitives → Semantic) |
| `typography-styles.md` | Text Styles 등록 목록 |
| `component-spec.md` | Button, Card, Badge 컴포넌트 설계 명세 |
| `landing-page-skeleton.md` | 랜딩페이지 Figma 구조 명세 |
| `design-checklist.md` | Hi-Fi 완성 체크리스트 |

---

## Figma 파일 구조 권장안

```
📄 gov24_redesign_v1.fig
│
├── 📄 _Tokens          ← Color Variables, Text Styles
├── 📄 _Moodboard       ← 레퍼런스 이미지, 무드 방향성
├── 📄 Components       ← Main Components
│   ├── 🧩 Atoms        ← Button, Input, Icon, Badge
│   ├── 🧩 Molecules    ← Card, SearchBar, NavItem
│   └── 🧩 Organisms    ← GNB, HeroSection, Footer
├── 📄 Desktop_Hi-fi    ← 1440px 화면
└── 📄 Mobile_Hi-fi     ← 390px 화면
```

---

## Hi-Fi 디자인 완성 순서

```
1. Color Variables 설정 (color-variables.md 참고)
2. Text Styles 등록 (typography-styles.md 참고)
3. 핵심 컴포넌트 제작 (component-spec.md 참고)
4. 히어로 이미지(AI 생성) 삽입
5. 기능 아이콘 적용
6. 섹션별 레이아웃 완성
7. Stark 플러그인으로 색상 대비 검증
8. Prototype 연결 (핵심 태스크 흐름)
```
