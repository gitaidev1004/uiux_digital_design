# 공공 UI 색상 시스템

Chapter 4, 섹션 4-4-5 참고  
WCAG 2.1 AA 기준(4.5:1 이상 대비율)을 충족하는 공공 웹사이트 색상 시스템입니다.

---

## 색상 역할 정의

| 역할 | 사용처 | 설계 가이드 |
|------|--------|------------|
| **Primary** (주색) | 기관 아이덴티티, 주요 CTA 버튼 | 흰 텍스트와 4.5:1 이상 대비 |
| **Secondary** (보조색) | 보조 CTA, 강조 요소 | 주색과 시각적으로 구분 가능 |
| **Neutral** (중립색) | 텍스트, 경계선, 배경 | 명도 단계(900~100) 체계 구성 |
| **Semantic** (의미색) | 성공·경고·오류·정보 | 색상+아이콘+텍스트 병용 필수 |
| **Background** (배경) | 페이지 배경, 섹션 구분 | 흰색 또는 밝은 회색 (#F5~#EE) |

---

## Figma Variables 설정 값

### Collection 1: Primitives (기본 팔레트)

```
/* Primary (진남색 계열) */
primary-900: #003087    ← 헤더, 강조 텍스트, 버튼
primary-700: #0050C8    ← 기본 버튼, 링크
primary-500: #2979FF    ← 보조 강조
primary-100: #E8F0FE    ← 연한 배경, 카드

/* Neutral (회색 계열) */
neutral-900: #1A1A2E    ← 본문 텍스트
neutral-700: #3D4A5C    ← 보조 제목
neutral-600: #5C6B7A    ← 보조 텍스트
neutral-400: #8C9BAB    ← 비활성 텍스트
neutral-300: #C5D0DC    ← 경계선
neutral-200: #DDE4EC    ← 연한 경계선
neutral-100: #F5F7FA    ← 페이지 배경
neutral-050: #FAFBFC    ← 섹션 구분 배경
white:       #FFFFFF
black:       #000000

/* Semantic (의미 색상) */
success-dark:   #1B5E20    ← 성공 텍스트 (흰 배경 4.5:1)
success-light:  #E8F5E9    ← 성공 배경
warning-dark:   #E65100    ← 경고 텍스트 (흰 배경 4.5:1)
warning-light:  #FFF3E0    ← 경고 배경
error-dark:     #B71C1C    ← 오류 텍스트 (흰 배경 4.5:1)
error-light:    #FFEBEE    ← 오류 배경
info-dark:      #01579B    ← 정보 텍스트 (흰 배경 4.5:1)
info-light:     #E3F2FD    ← 정보 배경
```

### Collection 2: Semantic (의미 기반 토큰)

```
/* Alias (Primitives 참조) */
color/brand/primary:    → {primary-900}
color/brand/secondary:  → {primary-700}
color/brand/accent:     → {primary-500}

color/bg/page:          → {neutral-100}
color/bg/surface:       → {white}
color/bg/subtle:        → {neutral-050}

color/text/default:     → {neutral-900}
color/text/secondary:   → {neutral-600}
color/text/disabled:    → {neutral-400}
color/text/inverse:     → {white}
color/text/link:        → {primary-700}

color/border/default:   → {neutral-300}
color/border/focus:     → {primary-700}
color/border/error:     → {error-dark}

color/semantic/success: → {success-dark}
color/semantic/warning: → {warning-dark}
color/semantic/error:   → {error-dark}
color/semantic/info:    → {info-dark}
```

---

## 대비율 검증표 (WCAG 1.4.3 기준)

| 배경색 | 텍스트 색상 | 대비율 | AA (4.5:1) | 큰 텍스트 AA (3:1) |
|--------|------------|--------|------------|-------------------|
| #FFFFFF | #003087 | 12.63:1 | ✅ | ✅ |
| #FFFFFF | #1A1A2E | 16.42:1 | ✅ | ✅ |
| #FFFFFF | #5C6B7A | 4.51:1 | ✅ | ✅ |
| #FFFFFF | #0050C8 | 7.29:1 | ✅ | ✅ |
| #FFFFFF | #8C9BAB | 2.91:1 | ❌ | ✅ (큰 텍스트만) |
| #FFFFFF | #999999 | 2.85:1 | ❌ | ❌ |
| #E8F0FE | #003087 | 8.72:1 | ✅ | ✅ |
| #F5F7FA | #1A1A2E | 14.69:1 | ✅ | ✅ |
| #003087 | #FFFFFF | 12.63:1 | ✅ | ✅ |
| #1B5E20 | #FFFFFF | 7.08:1 | ✅ | ✅ |
| #B71C1C | #FFFFFF | 5.95:1 | ✅ | ✅ |
| #E65100 | #FFFFFF | 4.55:1 | ✅ (겨우) | ✅ |

---

## 접근성 색상 원칙

```
1. 색상만으로 정보를 전달하지 않는다
   나쁜 예: 빨간색만으로 오류 표시
   좋은 예: 빨간 테두리 + 오류 아이콘 + 오류 메시지 텍스트

2. 필수 항목 표시
   나쁜 예: 빨간 * 만 사용
   좋은 예: * (빨강 + "필수 항목" 텍스트 레이블 + aria-required="true")

3. 링크 구분
   나쁜 예: 파란색 텍스트만 (색상 구분만)
   좋은 예: 파란색 + 밑줄 (또는 포커스 시 밑줄)

4. 색맹 사용자 고려
   Figma Stark 플러그인 → Simulate Color Blindness
   (Protanopia, Deuteranopia, Tritanopia 시뮬레이션)
```
