# 03 — Dev Mode CSS/React 코드 추출 예시

> 교재 Chapter 7.3 해당

## 개요

Figma Dev Mode에서 추출한 CSS 및 React 컴포넌트 코드 예시입니다.  
실제 구현에 바로 활용 가능한 수준으로 정리되어 있습니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `hero-section.css` | Hero 섹션 전체 CSS (Auto Layout → Flexbox 변환) |
| `button.css` | Button 컴포넌트 전체 상태별 CSS |
| `Button.tsx` | TypeScript React 버튼 컴포넌트 (Dev Mode → React 추출) |

## Figma Dev Mode 진입 방법

```
방법 1: Figma 우측 상단 [Dev Mode] 토글 클릭
방법 2: 단축키 Shift + D
방법 3: 개발자에게 'Can view' 권한 공유 → 자동 Dev Mode 진입
```

## CSS 추출 방법

```
1. Dev Mode 진입
2. 복사할 레이어/컴포넌트 선택
3. 우측 패널 → [Code] 탭
4. 언어 선택: CSS / iOS Swift / Android XML
5. 복사 버튼(□) 클릭
```

## 에셋 내보내기 형식 가이드

| 에셋 종류 | 권장 형식 | 설정 |
|----------|----------|------|
| 아이콘 | SVG | 1x, Outline |
| 로고 | SVG + PNG | SVG(웹), PNG @2x |
| 일러스트 | SVG or WebP | 복잡=WebP, 단순=SVG |
| 사진 | WebP + JPG | WebP @2x, JPG fallback |
| Favicon | PNG + SVG | 16/32/180px |
| OG Image | PNG or JPG | 1200×630px |

## Annotation 주석 유형

| 유형 | 예시 |
|------|------|
| 인터랙션 | "클릭 시 모달 팝업 열림" |
| 조건부 표시 | "로그인 상태일 때만 표시" |
| 애니메이션 | "ease-out 200ms, 위에서 아래로 슬라이드" |
| 데이터 규칙 | "최대 100자, 최신순 20개만 표시" |
| 반응형 | "768px 이하: 3열→1열 스택" |
| 접근성 | "키보드 Tab 순서: 1.로고 → 2.GNB → 3.검색바" |
| 에러 상태 | "필드 비어있을 때: 빨간 테두리 + 에러 메시지" |

## BEM 네이밍 규칙

```css
/* Block__Element--Modifier */
.card { }               /* Block */
.card__title { }        /* Element */
.card__title--featured { }  /* Modifier */
.card--compact { }      /* Block Modifier */
```
