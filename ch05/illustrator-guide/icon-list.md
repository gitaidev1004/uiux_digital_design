# 제작할 아이콘 목록

Chapter 5, 섹션 5.6.3

---

## 아이콘 세트 목록 (24×24px, 선형 Stroke 2px)

| 카테고리 | 아이콘명 | 사용 위치 |
|---------|---------|-----------|
| 내비게이션 | home | GNB, 탭바 홈 |
| 내비게이션 | search | GNB 검색, 검색폼 |
| 내비게이션 | menu | 햄버거 메뉴 |
| 내비게이션 | close (×) | 모달 닫기, 태그 제거 |
| 내비게이션 | back (←) | 뒤로가기 |
| 내비게이션 | forward (→) | 앞으로가기 |
| 민원 서비스 | document | 서류 발급 |
| 민원 서비스 | file-text | 신청서, 폼 |
| 민원 서비스 | clipboard | 민원 목록 |
| 민원 서비스 | stamp | 처리 완료 인장 |
| 사용자 | user | 개인 정보 |
| 사용자 | users | 가족관계 |
| 사용자 | login | 로그인 |
| 사용자 | logout | 로그아웃 |
| 상태/알림 | bell | 알림 |
| 상태/알림 | check-circle | 완료 상태 |
| 상태/알림 | alert-circle | 경고, 오류 |
| 상태/알림 | info | 정보 |
| 액션 | download | 파일 다운로드 |
| 액션 | upload | 파일 업로드 |
| 액션 | print | 인쇄 |
| 액션 | share | 공유 |
| 액션 | edit (pencil) | 수정 |
| 내용 | calendar | 날짜, 기간 |
| 내용 | clock | 시간, 처리기간 |
| 내용 | map-pin | 주소, 위치 |
| 내용 | phone | 연락처 |
| 내용 | mail | 이메일 |

---

## Figma에서 아이콘 효율적으로 활용

```
추천 방법: Iconify 플러그인 활용
  1. Figma → Plugins → Iconify 설치
  2. 검색: lucide home / lucide document 등
  3. 원하는 아이콘 선택 → Insert
  4. 색상: 브랜드 색상 #1A3A5C 또는 currentColor로 변경

추천 오픈소스 라이브러리:
  Lucide Icons     (lucide.dev)        — 일관성 우수, 선형
  Material Symbols (fonts.google.com)  — Google 공식
  Phosphor Icons   (phosphoricons.com) — 6가지 스타일
  Heroicons        (heroicons.com)     — Tailwind 친화적

직접 제작 필요한 경우만 Illustrator 사용.
```

---
---

# 인포그래픽 유형별 제작 방법

Chapter 5, 섹션 5.4.4

---

## 인포그래픽 유형 & 적합한 콘텐츠

| 유형 | 적합한 콘텐츠 | 예시 |
|------|-------------|------|
| 프로세스형 (Step/Flow) | 민원 신청 절차, 서비스 이용 방법 | 3단계 신청 과정 |
| 비교형 (Comparison) | Before/After, A안/B안, 기능 비교 | 리디자인 전후 |
| 통계형 (Statistical) | 사용자 수, 처리율, 만족도 | 수치 카운터 |
| 타임라인 (Timeline) | 프로젝트 일정, 역사 | 개발 로드맵 |
| 관계형 (Relational) | 조직도, 마인드맵 | 서비스 구조도 |

---

## 프로세스형 인포그래픽 제작 (민원 신청 3단계)

```
파일 설정: 1200×320px, 배경 #F9FAFB

구조 (Illustrator):

Step 1. 가이드라인 설정
  [View] → [Guides] → 세로 3등분 (400px 간격)
  수평 중앙 가이드 1개

Step 2. 아이콘 배치
  각 구간 상단 중앙에 24×24px 아이콘 (SVG 파일 Place)

Step 3. 번호 배지
  원형 32×32px + 숫자 텍스트
  배경색: Primary #1A3A5C, 텍스트: 흰색

Step 4. 연결선
  Pen 도구 → 수평 1px 점선 (Dashed: 4px dash / 4px gap)
  색상: #D1D5DB

Step 5. 텍스트 추가
  아이콘 아래:
    - 스텝 제목: Bold 16px #1F2937
    - 설명: Regular 14px #6B7280

Step 6. 색상 포인트
  현재 단계 아이콘: Primary #1A3A5C
  완료 단계: Secondary #1ABC9C
  미완 단계: Neutral #9CA3AF

Step 7. 내보내기
  [File] → [Export As] → PNG
  해상도: 300dpi (인쇄용) / 72dpi (웹용)
```

---

## 통계형 인포그래픽 (Stats Section)

```
캔버스: 1200×280px, 배경 #1A3A5C (Primary)

구성:
  3개 StatItem (각 400px 너비)
  ┌──────────────┬──────────────┬──────────────┐
  │   67%        │   1분 45초   │   61점       │
  │ 온라인 완결률 │ 평균 접근 시간 │ 사용자 NPS  │
  │ (이전 41%)   │ (이전 4분)   │ (이전 32점)  │
  └──────────────┴──────────────┴──────────────┘

숫자 스타일:
  크기: 64px, 굵기: ExtraBold
  색상: #1ABC9C (Secondary — 배경 대비 강조)
```
