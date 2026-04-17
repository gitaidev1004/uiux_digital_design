# 무드보드 5요소 템플릿

---

## 무드보드 구성 5요소

### 1. 색상 팔레트 (Color Palette)
```
주요 5~7가지 색상 + Hex 코드

예시 — 공공 서비스 (신뢰·안정):
  Primary:    #1A3A5C  딥 네이비 (60%)
  Secondary:  #2E86C1  미드 블루 (30%)
  Accent:     #1ABC9C  청록 CTA  (10%)
  Background: #F9FAFB  연한 회색
  Text:       #1F2937  진한 회색
  Border:     #E5E7EB  연한 경계선

예시 — 핀테크/스타트업 (모던):
  Primary:    #6366F1  인디고
  Secondary:  #EC4899  핑크 포인트
  Accent:     #F59E0B  앰버 CTA
  Background: #0F172A  다크
  Text:       #F8FAFC  연한 흰색
```

### 2. 타이포그래피 (Typography)
```
제목용 + 본문용 조합 (최대 2종 권장)

용도별 추천:
  공공/기관:        Noto Sans KR Bold + Regular
  핀테크/스타트업:  Pretendard Bold + Regular
  감성 브랜딩:      NanumMyeongjo + Noto Sans KR
  영문 제목:        Inter / DM Sans / Plus Jakarta Sans

구글폰트 로드 (성능 최적화 — 필요한 Weight만):
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700&display=swap" rel="stylesheet">
```

### 3. 이미지 스타일 (Image Style)
```
선택 항목 (하나 선택):
  [ ] 플랫 일러스트 (Flat Illustration)  — 공공 서비스, SaaS
  [ ] 3D 일러스트                        — 핀테크, 스타트업
  [ ] 실사 사진                          — 부동산, 헬스케어
  [ ] 아이소메트릭                       — 기술, IT
  [ ] 라인 드로잉                        — 미니멀, 고급 브랜드

분위기: 밝음(Light) vs 어두움(Dark)
        사실적(Realistic) vs 추상적(Abstract)
```

### 4. 아이콘 스타일 (Icon Style)
```
  선형 (Line/Stroke) — 2px stroke, Round Cap/Join
    → 모던, 가볍고 현대적. 공공·SaaS에 적합

  채움 (Filled/Solid)
    → 묵직하고 강한 느낌. 탭바, 메뉴에 적합

추천 오픈소스 라이브러리:
  Lucide Icons     (lucide.dev)           선형, 일관성 우수
  Material Symbols (fonts.google.com)     Google 공식, 다양한 스타일
  Phosphor Icons   (phosphoricons.com)    6가지 스타일 변형
  Heroicons        (heroicons.com)        Tailwind 친화적
```

### 5. UI 무드 (Interface Mood)
```
  [ ] 클린 미니멀  — 여백 많음, Notion 스타일
  [ ] 클래식 기관  — 신뢰·권위, 공공 서비스
  [ ] 모던 플랫    — 깔끔, Google Material 스타일
  [ ] 다크 모드    — 첨단, IT, 야간 환경
  [ ] 글래스모피즘 — 반투명·블러, iOS 스타일
```

---

## 60-30-10 색상 배분 원칙

```css
/* 주 색상 (60%) — 배경, 대형 섹션 */
body { background: #F9FAFB; }
.hero { background: #1A3A5C; }

/* 보조 색상 (30%) — 카드, 패널 */
.card { background: #FFFFFF; }
.section-alt { background: #E8F0FE; }

/* 강조 색상 (10%) — CTA 버튼, 링크, 아이콘 */
.btn--primary { background: #2E86C1; }
.icon-accent  { color: #1ABC9C; }
```

---

## 색상 대비율 빠른 참조 (WCAG AA 4.5:1)
```
흰 배경(#FFFFFF) 기준:
  #003087 → 12.63:1 ✅
  #1A3A5C → 9.73:1  ✅
  #2E86C1 → 4.56:1  ✅ (겨우)
  #999999 → 2.85:1  ❌
도구: https://webaim.org/resources/contrastchecker/
```
