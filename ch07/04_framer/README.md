# 04 — Framer Code Component

> 교재 Chapter 7.4.6 해당

## 개요

Framer는 노코드 도구이지만 React 코드 컴포넌트를 직접 작성하여  
노코드로 구현하기 어려운 기능을 추가할 수 있습니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `AnimatedCounter.tsx` | 뷰포트 진입 시 숫자가 카운트업되는 애니메이션 컴포넌트 |

## Framer에 Code Component 추가하는 방법

```
1. Framer 좌측 패널 → [Assets] → [Code] 탭
2. [+] 버튼 → 'New File' 클릭
3. 파일 이름: AnimatedCounter.tsx 입력
4. 교재 코드 붙여넣기
5. 저장 → 컴포넌트 패널에 자동으로 추가됨
6. 캔버스로 드래그하여 사용
```

## Property Controls 설명

| 속성 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `end` | Number | 10000 | 카운터 최종 값 |
| `duration` | Number | 2 | 애니메이션 시간(초) |
| `suffix` | String | '+' | 숫자 뒤에 붙는 텍스트 |
| `prefix` | String | '' | 숫자 앞에 붙는 텍스트 |

## Figma → Framer 임포트 최적 환경

임포트 전 Figma에서 확인:
1. 모든 텍스트에 **Google Fonts** 또는 Framer 지원 폰트 사용
2. 이미지는 Figma Fill이 아닌 **실제 이미지 레이어**로 삽입
3. **Auto Layout**이 올바르게 적용된 상태
4. 복잡한 마스크/블렌딩 모드는 미리 단순화
5. 컴포넌트는 **Main Component** 기준으로 임포트됨

## Framer 인터랙션 설정 (노코드)

| 인터랙션 | 설정 방법 |
|----------|----------|
| Hover Effect | 요소 선택 → Interactions → On Hover → 색상/크기 변경 |
| Click Action | On Click → Navigate to / Open URL |
| Scroll Animation | Animations → Scroll → Reveal/Fade/Slide |
| Page Transition | Pages 전환 → Animation: Push/Fade/Slide |

## 스크롤 애니메이션 설정

```
1. 요소 선택
2. 우측 패널 [Animations] → [+] → [Scroll]
3. Start: bottom 0% (뷰포트 진입 시점)
4. End: center (완료 시점)
5. Effect: Fade In / Slide Up / Scale In
6. Easing: ease-out 또는 spring
```

## CMS 컬렉션 구성 예시

```
Collection: Projects
  Fields:
    title       Text       프로젝트 제목
    slug        Slug       URL 경로 자동 생성
    thumbnail   Image      대표 이미지
    category    Enum       [UX/UI, Branding, Web, App]
    year        Number     제작 연도
    description Rich Text  상세 설명
    liveUrl     URL        배포 URL
```
