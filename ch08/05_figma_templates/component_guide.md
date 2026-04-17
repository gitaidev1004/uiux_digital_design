# Figma 컴포넌트 가이드 — 공공 서비스 UI 시스템

## 개요
교재 `8-2-5` 섹션 기반 공공 서비스 UI 컴포넌트 설계 명세입니다.  
Figma에서 컴포넌트를 생성할 때 이 가이드를 참고하세요.

---

## 1. 버튼 컴포넌트 (Button)

### 변형 구조 (Variants)
```
Component Set: Button
├── Size:    SM / MD / LG
├── Style:   Primary / Secondary / Ghost / Danger
└── State:   Default / Hover / Active / Disabled / Loading
```

### 크기 명세
| Size | 높이 | 가로 패딩 | 폰트 크기 | 아이콘 크기 |
|------|------|-----------|-----------|-------------|
| SM   | 36px | 16px      | 13px      | 14px        |
| MD   | 44px | 24px      | 15px      | 16px        |
| LG   | 52px | 32px      | 17px      | 18px        |

> ⚠️ 모바일 버튼은 최소 44px 높이 (WCAG 2.5.5 접근성 기준)

### Auto Layout 설정
```
Direction:    Horizontal
Padding:      [위아래] [좌우] (Size에 따라 다름)
Gap:          8px (아이콘-텍스트 간격)
Width:        Hug Contents (또는 Fill Container)
Height:       Fixed (Size에 따라)
Corner Radius: 6px
```

### 색상 기준 (Primary)
| 상태 | 배경 | 텍스트 | 대비율 |
|------|------|--------|--------|
| Default | #003087 | #FFFFFF | 7.5:1 ✅ |
| Hover | #001F5C | #FFFFFF | 10.2:1 ✅ |
| Disabled | #CBD5E0 | #718096 | 3.1:1 — 비활성 허용 |
| Focus | #003087 + 3px outline #FFD54F | — | ✅ |

---

## 2. 입력 필드 (Input)

### 변형 구조
```
Component Set: Input
├── Size:  SM / MD / LG
├── State: Default / Focused / Filled / Error / Disabled
└── Type:  Text / Search / Password
```

### 명세
```
높이:       48px (MD 기준)
패딩:       12px 16px
테두리:     1px solid #CBD5E0 (Default)
            2px solid #003087 (Focused)
            2px solid #C62828 (Error)
배경:       #FFFFFF
폰트:       15px Regular
플레이스홀더: #A0AEC0
Corner:     6px

오류 메시지:
  폰트: 13px Regular
  색상: #C62828
  아이콘: ⚠ (warning icon 16px)
  위치: Input 아래 8px
```

### 레이블 (Label) 명세
```
폰트:       13px Bold (Nanum Gothic)
색상:       #2D3748
필수 표시:  * (빨강 #C62828, 스크린리더: "(필수)")
간격:       Label → Input = 6px
```

---

## 3. 카드 컴포넌트 (Card)

### 서비스 카드 (Service Card)
```
Auto Layout: Vertical
패딩: 24px (all)
Gap: 16px
배경: #FFFFFF
테두리: none
Shadow: 0 2px 8px rgba(0,0,0,0.08)
Corner: 12px
Width: Fill Container
Height: Hug Contents

내부 구조:
  ├── Image Placeholder (Fixed Height: 160px, Corner: 8px)
  ├── Badge (선택, Horizontal)
  │   ├── StatusDot (8px circle)
  │   └── BadgeText (12px)
  ├── Title (Body/Bold, Max Lines: 2)
  ├── Description (Body/Regular, Max Lines: 3, 색상: #718096)
  └── Actions (Horizontal, Space-between)
      ├── MetaText (12px Gray)
      └── ActionButton (SM Primary)
```

### 민원 상태 카드 (Status Card — 국민신문고 리디자인)
```
배경: #FFFFFF
테두리: 1px solid #E2E8F0 (Left: 4px solid [상태색])

상태 색상:
  접수: 4px solid #1565C0 (파랑)
  처리중: 4px solid #E65100 (주황)
  완료: 4px solid #2E7D32 (초록)
  반려: 4px solid #C62828 (빨강)

내부: 제목 / 접수일 / 처리기관 / 상태 배지 / "답변 보기" 버튼
```

---

## 4. 내비게이션 (Navigation)

### 상단 헤더 (Header)
```
높이: 64px (데스크톱) / 56px (모바일)
배경: #FFFFFF
하단 테두리: 1px solid #E2E8F0
Sticky: position sticky, top: 0, z-index: 100

구성:
  ├── Logo (왼쪽)
  ├── GNB Links (가운데, 데스크톱만)
  └── Actions (오른쪽: 로그인 + CTA 버튼)
```

### 모바일 하단 탭 바 (Bottom Navigation)
```
높이: 56px + Safe Area
배경: #FFFFFF
상단 테두리: 1px solid #E2E8F0
Shadow: 0 -2px 8px rgba(0,0,0,0.06)

탭 아이템:
  아이콘: 24px
  레이블: 11px
  활성 색상: #003087
  비활성 색상: #A0AEC0
  터치 타깃: 최소 44px × 44px
```

---

## 5. 배지 & 태그 (Badge / Tag)

### 상태 배지 (Status Badge)
| 상태 | 배경 | 텍스트 | 용도 |
|------|------|--------|------|
| 처리중 | #FFF3E0 | #E65100 | 진행 중인 민원/신청 |
| 완료 | #E8F5E9 | #2E7D32 | 처리 완료 |
| 접수 | #E3F2FD | #1565C0 | 신규 접수 |
| 반려 | #FFEBEE | #C62828 | 반려/불가 |
| 임시저장 | #F3E5F5 | #6A1B9A | 작성 중 임시 저장 |

```
패딩: 3px 10px
폰트: 12px Bold
Corner: 100px (Pill 형태)
아이콘: 10px (선택)
```

---

## 6. 폼 레이아웃 (Form Layout)

### 민원 작성 폼 (공공 서비스 기준)
```
최대 너비: 720px
섹션 간격: 40px
필드 간격: 24px (세로)

진행 단계 표시 (Stepper):
  완료: 파랑 채운 원 + 체크
  현재: 파랑 테두리 원 + 번호
  미완: 회색 원 + 번호

필수 항목 표시: * 빨강 (레이블 옆)
자동 저장 표시: "자동 저장됨 ○○:○○" (상단 오른쪽, 12px 회색)
```

---

## 접근성 주석 (Annotation) 패턴

Figma에서 화면에 접근성 주석을 추가하는 방법:

```
주석 박스:
  배경: #FFF9C4 (노랑)
  테두리: 1px solid #F9A825
  Corner: 4px
  패딩: 8px 12px
  폰트: 12px Regular Mono

주석 유형:
  🎯 Focus Order: Tab 이동 순서 번호
  👁 Screen Reader: 스크린 리더 읽기 내용
  ⌨ Keyboard: 키보드 단축키/조작
  🔍 ARIA: role, label, describedby 명세
  ♿ WCAG: 관련 WCAG 항목 참조
```
