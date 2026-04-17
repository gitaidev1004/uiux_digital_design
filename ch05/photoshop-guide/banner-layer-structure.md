# 배너 레이어 구조 명세

Chapter 5, 섹션 5.3.3

---

## SNS 배너 크기 기준

| 배너 종류 | 크기 | 비율 |
|-----------|------|------|
| 인스타그램 피드 광고 | 1080×1080px | 1:1 |
| 인스타그램 스토리 광고 | 1080×1920px | 9:16 |
| 카카오 비즈니스 광고 | 1200×628px | 약 2:1 |
| 앱스토어 스크린샷 (KO) | 1290×2796px | iPhone 14 Pro Max |

---

## 배너 PSD 레이어 구조

```
📁 Banner_1080x1080
│
├── 📁 Text Layer Group
│   ├── T  Headline Text    (H1 스타일, Bold, 48~60px)
│   ├── T  Subheadline      (H2 스타일, Regular, 24px)
│   └── T  CTA Button Text  (Bold, 16px)
│
├── 📁 Button Group
│   ├── 🔷 Button Background  (Rectangle, Fill #2E86C1, 모서리 8px)
│   └── T  Button Text        (흰색, Bold)
│
├── 📁 Image Group
│   ├── 📷 Hero Image          (Smart Object — AI 생성 이미지)
│   └── 🎭 Image Mask          (클리핑 마스크 적용)
│
├── 📁 Overlay Group
│   ├── 🎨 Gradient Overlay    (navy #1A3A5C → transparent, 불투명도 75%)
│   └── 🔷 Color Overlay       (필요 시 단색 오버레이)
│
├── 📁 Background
│   ├── 🎨 Gradient Layer      (Primary 그라디언트)
│   └── 🔷 Background Rect     (#F9FAFB 또는 이미지)
│
└── 📐 Guides                  (안전 영역 40px margin 표시)
```

---

## 안전 영역 가이드라인

```
1080×1080px 기준:
  안전 영역: 상하좌우 40px 안쪽
  핵심 텍스트: 80px 이상 안쪽 배치 권장
  
  Guide 설정: [보기] → [새 안내선 레이아웃] → 안쪽 여백 40px
```

---
---

# 배경 제거 3가지 방법

Chapter 5, 섹션 5.3.4

---

## 방법 1: AI 자동 배경 제거 (가장 빠름)

```
[편집] → [배경 제거]
  - 적합: 사람, 동물, 단순 사물
  - 빠르지만 정밀도 낮음
  - 머리카락, 투명 요소 처리 미흡
```

## 방법 2: 피사체 선택 + 마스크 (권장)

```
1. 배경 제거할 이미지 레이어 선택
2. [선택] → [피사체 선택] 클릭 (AI 자동 선택)
3. [선택 및 마스크] 버튼 클릭
4. 속성 패널에서 조정:
   - 가장자리 다듬기: 스마트 반경 체크
   - 이동 가장자리: -5 ~ -10 (배경 잔여 제거)
   - 출력 방식: 레이어 마스크로 출력
5. [확인] 클릭

적합: 인물 사진, 복잡한 피사체
```

## 방법 3: 펜 도구 패스 (최고 정밀도)

```
1. P 키로 펜 도구 선택
2. 오브젝트 경계를 따라 패스 그리기
3. 패스 완성 후 Ctrl+Enter → 선택 영역으로 변환
4. 레이어 마스크 추가 버튼 클릭

적합: 제품 사진, 기하학적 형태, UI 요소
시간: 가장 오래 걸리지만 완벽한 정밀도
```

## Firefly로 배경 교체 (AI 합성)

```
1. 배경 제거 완료된 이미지에서 배경 레이어 선택
2. 선택 도구로 배경 영역 전체 선택
3. [생성 채우기] 버튼 → 프롬프트 입력:
   "bright modern office background, white and light gray,
    soft natural lighting, minimal, blurred depth of field"
4. [생성] → 3가지 옵션 선택
```
