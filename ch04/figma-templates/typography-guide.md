# 공공 웹 타이포그래피 가이드

Chapter 4, 섹션 4-4-5 참고  
공공 웹사이트의 시각 디자인은 개성보다 명확성과 접근성이 우선입니다.

---

## 타이포그래피 스케일

| 스타일 | 크기 / 굵기 | Line Height | 권장 폰트 | 용도 |
|--------|------------|-------------|-----------|------|
| Display | 48px / 700 | 1.2 | 나눔고딕 Bold | 히어로 타이틀 |
| H1 | 36~40px / 700 | 1.2 | 나눔고딕 Bold | 페이지 주제목 |
| H2 | 28~32px / 700 | 1.3 | 나눔고딕 Bold | 섹션 제목 |
| H3 | 22~24px / 600 | 1.3 | 나눔고딕 SemiBold | 서브 섹션 |
| Body Large | 18px / 400 | 1.6 | 나눔명조 | 강조 본문 |
| Body Default | 16px / 400 | 1.6 | 나눔명조 | 기본 본문 (최소 크기) |
| Body Small | 14px / 400 | 1.6 | 나눔명조 | 보조 텍스트 |
| Caption | 12px / 400 | 1.5 | 나눔명조 | 주석, 날짜, 출처 (14px 이상 권장) |
| Button | 16px / 600 | 1.2 | 나눔고딕 | 버튼 레이블 |
| Label | 14px / 600 | 1.4 | 나눔고딕 | 폼 레이블, 뱃지 |

---

## Figma Text Style 등록 목록

```
Heading 그룹:
  Heading/Display   48px / 700 / LH 1.2 / LS -0.02em
  Heading/H1        36px / 700 / LH 1.2 / LS -0.02em
  Heading/H2        28px / 700 / LH 1.3 / LS -0.01em
  Heading/H3        22px / 600 / LH 1.3 / LS -0.01em

Body 그룹:
  Body/Large        18px / 400 / LH 1.6 / LS 0
  Body/Default      16px / 400 / LH 1.6 / LS 0
  Body/Small        14px / 400 / LH 1.6 / LS 0
  Body/Caption      12px / 400 / LH 1.5 / LS 0.01em

UI 그룹:
  UI/Button         16px / 600 / LH 1.2 / LS 0.02em
  UI/Label          14px / 600 / LH 1.4 / LS 0.01em
  UI/Badge          12px / 700 / LH 1.2 / LS 0.05em
  UI/Helper         12px / 400 / LH 1.4 / LS 0
```

---

## 공공 웹 타이포그래피 금지 사항

```
❌ 금지 사항:
  1. 본문 텍스트 14px 미만 사용 (접근성 WCAG 1.4.4)
  2. 색상만으로 링크와 일반 텍스트 구분 (밑줄 또는 아이콘 병용 필수)
  3. 이미지 내 텍스트 사용 (스크린 리더 인식 불가)
  4. 약어·행정 용어 설명 없이 사용 (<abbr> 태그 활용)
     예: <abbr title="국민건강보험공단">건보공단</abbr>
  5. Justify(양쪽 정렬) 사용 자제 (단어 간 공백 불균형)

✅ 권장 사항:
  1. 본문: 좌측 정렬 (left-align)
  2. 행간: 1.6~1.8 (본문), 1.2~1.3 (제목)
  3. 최대 너비: 본문 텍스트 1줄 65~75자 이내
  4. 링크: 색상 + 밑줄 (또는 hover 시 밑줄)
  5. 행정 용어 → 일반 언어로 변환
     "수혜자 확정 통지" → "지원금 결정 알림"
     "공동인증서 본인인증" → "본인 확인 (카카오·네이버·PASS)"
```

---

## 웹폰트 로드 코드

```html
<!-- Google Fonts: Noto Sans KR (나눔고딕 대체) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&family=Noto+Serif+KR:wght@400;600&display=swap" rel="stylesheet">

<!-- 또는 나눔 폰트 (CDN) -->
<link href="https://fonts.googleapis.com/earlyaccess/nanumgothic.css" rel="stylesheet">
```

```css
/* CSS 폰트 스택 */
:root {
  --font-heading: 'NanumGothic', 'Noto Sans KR', 'Apple SD Gothic Neo',
                  'Malgun Gothic', sans-serif;
  --font-body:    'NanumMyeongjo', 'Noto Serif KR', 'Apple Myungjo',
                  'Batang', serif;
  --font-ui:      'NanumGothic', 'Noto Sans KR', sans-serif;
  --font-code:    'D2Coding', 'Source Code Pro', monospace;
}
```
