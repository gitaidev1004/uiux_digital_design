# Figma 리디자인 템플릿 (Figma Redesign Templates)

Chapter 4, 섹션 4-4-4 참고  
공공 웹페이지 리디자인을 위한 Figma 컴포넌트 명세 및 작업 흐름 가이드입니다.

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `public-ui-components.md` | 공공 UI 핵심 8개 컴포넌트 설계 명세 |
| `color-system.md` | 공공 UI 색상 시스템 (WCAG 대비율 포함) |
| `typography-guide.md` | 공공 웹 타이포그래피 가이드 |
| `redesign-workflow.md` | Figma 리디자인 작업 흐름 7단계 |
| `before-after-template.md` | Before/After 비교 문서 구성법 |

---

## Figma 파일 구조 권장안

```
📄 public-redesign.fig
│
├── 📄 _Diagnosis         ← 기존 사이트 스크린샷 + 문제 주석
├── 📄 _Research          ← UJM, 페르소나, 카드 소팅 결과
├── 📄 _Tokens            ← Color Variables, Text Styles
├── 📄 Components         ← Main Components
│   ├── 🧩 Atoms          ← Button, Input, Badge, Icon
│   ├── 🧩 Molecules      ← SearchBar, FormField, Breadcrumb
│   └── 🧩 Organisms      ← GNB, HeroSection, Footer
├── 📄 Wireframe_Lo-fi    ← 저충실도 와이어프레임
├── 📄 Desktop_Hi-fi      ← 1440px 고충실도 시안
├── 📄 Mobile_Hi-fi       ← 375px 모바일 시안
└── 📄 Prototype          ← 인터랙티브 프로토타입
```

---

## Figma 리디자인 워크플로우 요약

```
Phase 1: 진단 시각화 (1~2일)
  → 기존 UI 스크린샷 Figma에 배치
  → 문제 주석(Annotation) 추가 (색: 빨강=치명, 주황=심각)
  → 개선 필요 섹션 하이라이트

Phase 2: 와이어프레임 (2~3일)
  → Lo-fi 와이어프레임으로 새 레이아웃 아이디어 스케치
  → 회색 박스, 선, 텍스트 플레이스홀더만 사용

Phase 3: Hi-fi 시안 (3~4일)
  → 색상 Variables 설정 (tokens)
  → Text Styles 등록
  → 컴포넌트 제작 및 실제 콘텐츠 적용

Phase 4: 접근성 검증 (반나절)
  → Stark/Able 플러그인으로 색상 대비 검증
  → 포커스 순서 확인

Phase 5: 프로토타입 연결 (반나절)
  → 핵심 태스크 흐름 화면 전환 연결
  → Present 모드에서 검증
```
