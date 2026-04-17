# 랜딩페이지 스켈레톤 & 디자인 체크리스트

---

## 랜딩페이지 Figma 프레임 설정

```
Desktop Frame: 1440 × 5200px
  Layout Grid: 12컬럼, Margin 80px, Gutter 24px

Mobile Frame: 390 × 6800px
  Layout Grid: 4컬럼, Margin 20px, Gutter 16px
```

---

## 섹션별 Figma 구조 명세

```
📄 Desktop_Hi-fi (1440px)
│
├── 📁 01_Header [Auto Layout: H, Space-Between, H:72px, Padding:0 80px]
│   ├── Logo [Hug, H:36px]
│   ├── GNB Menu [Auto Layout: H, Gap:32px]
│   └── Actions [Auto Layout: H, Gap:12px]
│
├── 📁 02_Hero [Full Width, H:600px, 배경: gradient]
│   └── HeroInner [Container 1200px, Grid 2컬럼]
│       ├── HeroContent [Auto Layout: V, Gap:24px]
│       │   ├── H1 Title
│       │   ├── Subtitle
│       │   └── SearchForm [Hug, W:520px]
│       └── HeroImage [Fill, AI생성 이미지]
│
├── 📁 03_QuickFeatures [Full Width, H:480px, 배경:white]
│   └── Inner [Container]
│       ├── SectionHeader [Center, Gap:12px]
│       └── FeaturesGrid [Grid: 3컬럼, Gap:24px]
│           └── FeatureCard × 6
│
├── 📁 04_Stats [Full Width, H:280px, 배경:#1A3A5C]
│   └── StatsGrid [Grid: 3컬럼, Gap:32px]
│       └── StatItem × 3
│
├── 📁 05_HowItWorks [Full Width, H:500px, 배경:#F9FAFB]
│   └── ProcessInfographic [Container]
│       └── 인포그래픽 이미지 + 스텝 설명
│
├── 📁 06_CTA [Full Width, H:320px, 배경:gradient]
│   └── CTAContent [Center, Auto Layout:V, Gap:24px]
│
└── 📁 07_Footer [Full Width, H:240px, 배경:#003087]
    └── FooterGrid [Grid: 4컬럼]
```

---

## Hi-Fi 디자인 완성 체크리스트

```
Color Variables:
  [ ] Primary, Secondary, Accent, Background 등 10개 이상 등록
  [ ] Dark Mode 변수 설정

Text Styles:
  [ ] H1(48px) ~ Caption(12px) 7단계 등록
  [ ] 모든 텍스트 레이어에 Text Style 연결

컴포넌트:
  [ ] Button (Type×Size×State Variant 시스템)
  [ ] FeatureCard (Default/Hover)
  [ ] Badge (Primary/Success/Warning/Error)
  [ ] SearchForm

섹션:
  [ ] Hero: AI 생성 히어로 이미지 삽입
  [ ] Features: 아이콘 세트 적용
  [ ] Stats: 대형 숫자 카운터 UI
  [ ] Process: 인포그래픽 이미지 삽입
  [ ] CTA: 강조 배경 + 버튼 2개
  [ ] Footer: 링크 그룹 + 로고 + 저작권

접근성:
  [ ] Stark/Able 플러그인으로 색상 대비 검증 (4.5:1 이상)
  [ ] 터치 영역 최소 44×44px 확인
  [ ] 색상만으로 정보 전달하지 않는지 확인

반응형:
  [ ] Mobile(390px) 화면 완성
  [ ] 주요 섹션 단일 컬럼 전환 확인

Prototype:
  [ ] 홈→서비스목록→신청폼→완료 흐름 연결
  [ ] Smart Animate, 300ms Ease Out 설정
```
