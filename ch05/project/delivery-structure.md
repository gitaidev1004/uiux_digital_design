# 납품 패키지 폴더 구조

Chapter 5, 섹션 5.6.6

---

## 폴더 구조 명세

```
gov24_redesign_visual_package/
│
├── 01_Moodboard/
│   ├── moodboard_v1.jpg          ← 무드보드 캡처 이미지
│   └── color_palette.ase         ← Adobe 색상 스와치 파일
│
├── 02_Icons/
│   ├── icons_24px/               ← SVG 파일 개별 저장
│   │   ├── home.svg
│   │   ├── search.svg
│   │   ├── document.svg
│   │   ├── user.svg
│   │   ├── bell.svg
│   │   ├── download.svg
│   │   └── ... (총 24개 이상)
│   └── icons_sprite.svg          ← 통합 스프라이트 (선택)
│
├── 03_Images/
│   ├── hero_1440x600.jpg         ← 데스크톱 히어로 이미지
│   ├── hero_mobile_390x500.jpg   ← 모바일 히어로 이미지
│   └── infographic_process.png   ← 민원 신청 3단계 인포그래픽
│
├── 04_Mockups/
│   ├── mockup_macbook.png        ← MacBook 목업
│   ├── mockup_iphone.png         ← iPhone 목업
│   └── mockup_multidevice.png    ← 멀티 디바이스 통합 목업
│
├── 05_Banners/
│   ├── banner_instagram_feed.png    ← 1080×1080px
│   ├── banner_instagram_story.png   ← 1080×1920px
│   ├── banner_kakao.png             ← 1200×628px
│   └── appstore_screenshot_01.png   ← 1290×2796px
│
├── 06_Figma/
│   └── [Figma 파일 링크 또는 내보내기 PNG 세트]
│
└── README.md                     ← 파일 설명 & 사용 가이드
```

---

## 파일 명명 규칙

```
아이콘:    icon_[이름]_24px.svg          예: icon_home_24px.svg
이미지:    [용도]_[가로]x[세로].jpg/png  예: hero_1440x600.jpg
목업:      mockup_[디바이스].png         예: mockup_macbook.png
배너:      banner_[플랫폼]_[크기].png    예: banner_instagram_1080x1080.png
Figma:    [프로젝트명]_v[버전].fig      예: gov24_redesign_v2.fig
```

---
---

# 최종 제출 체크리스트

Chapter 5, 섹션 5.6 실습 5-6

---

## 최소 제출 요건

```
[ ] 무드보드 (FigJam 또는 이미지) — 색상 팔레트 포함
[ ] Hi-Fi Figma 디자인 (최소 3개 화면: 홈, 목록, 폼)
[ ] 목업 이미지 2개 (MacBook + iPhone)
[ ] 아이콘 세트 6개 이상 (SVG)
[ ] SNS 배너 1개 (1080×1080px)
[ ] AI 이미지 생성 과정 스크린샷 (프롬프트 기록)
```

## 우수 제출 요건

```
[ ] AI 히어로 이미지 생성 + Photoshop 후처리
[ ] Illustrator로 직접 제작한 아이콘 3개 이상
[ ] 인포그래픽 1개 (민원 신청 3단계)
[ ] 다크 모드 버전 추가 (Figma Color Mode)
[ ] 브랜드 가이드라인 1페이지 (색상+폰트+아이콘 규칙)
```

## 품질 검증 항목

```
Figma:
  [ ] Color Variables 10개 이상 등록
  [ ] Text Styles H1~Caption 7단계 등록
  [ ] Button Variant 시스템 (Type × State)
  [ ] Stark 플러그인 색상 대비 검증 (4.5:1 이상)
  [ ] 모바일(390px) + 데스크톱(1440px) 모두 완성
  [ ] 인터랙티브 Prototype 연결 (핵심 흐름)

이미지:
  [ ] 히어로 이미지 최소 1440×600px
  [ ] 아이콘 SVG 파일 (currentColor 사용)
  [ ] 목업 PNG 2x 이상 해상도

배너:
  [ ] 안전 영역(40px) 안쪽에 핵심 콘텐츠 배치
  [ ] 텍스트 가독성 (흰 배경 대비 4.5:1 이상)
```

## 납품 폴더 구조 확인

```
[ ] 01_Moodboard/    — 무드보드 이미지 + .ase 색상 스와치
[ ] 02_Icons/        — SVG 아이콘 세트 (6개 이상)
[ ] 03_Images/       — 히어로 이미지 + 인포그래픽
[ ] 04_Mockups/      — MacBook + iPhone 목업
[ ] 05_Banners/      — SNS 배너 1개 이상
[ ] 06_Figma/        — Figma 링크 또는 PNG 내보내기
[ ] README.md        — 파일 설명 작성
```
