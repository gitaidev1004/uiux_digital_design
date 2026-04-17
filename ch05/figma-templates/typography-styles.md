# Typography Styles — Figma Text Style 등록 목록

Chapter 5, 섹션 5.2.4 + 5.6.4

---

## Text Style 등록 목록

| Style 이름 | 크기 | Weight | Line Height | Letter Spacing | 용도 |
|------------|------|--------|-------------|----------------|------|
| `Display/Hero` | 60px | 800 | 1.1 | -0.03em | 랜딩 히어로 대형 |
| `Heading/H1` | 48px | 700 | 1.2 | -0.02em | 페이지 주제목 |
| `Heading/H2` | 36px | 700 | 1.25 | -0.02em | 섹션 제목 |
| `Heading/H3` | 28px | 600 | 1.3 | -0.01em | 서브 섹션 |
| `Heading/H4` | 22px | 600 | 1.35 | 0 | 카드 제목 |
| `Body/Large` | 18px | 400 | 1.6 | 0 | 강조 본문 |
| `Body/Default` | 16px | 400 | 1.6 | 0 | 기본 본문 |
| `Body/Small` | 14px | 400 | 1.6 | 0 | 보조 텍스트 |
| `UI/Button` | 16px | 600 | 1.2 | 0.02em | 버튼 레이블 |
| `UI/Label` | 14px | 600 | 1.4 | 0.01em | 폼 레이블 |
| `UI/Badge` | 12px | 700 | 1.2 | 0.05em | 뱃지, 태그 |
| `UI/Caption` | 12px | 400 | 1.4 | 0 | 캡션, 날짜 |

**Font:** Noto Sans KR (Google Fonts)

---

## Figma Text Style 등록 방법

```
1. 우측 패널 → Local Styles → [+] → Text Style 선택
2. 이름 입력 (예: "Heading/H1")
3. 위 스펙 적용
4. 이름에 '/'를 사용하면 폴더 구조 자동 생성
```

---

## 웹폰트 로드 코드

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

```css
:root {
  --font-heading: 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif;
  --font-body:    'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif;
}
```

---

## 타이포그래피 금지 사항

```
❌ 본문 텍스트 14px 미만 (WCAG 1.4.4)
❌ 색상만으로 링크 구분 (밑줄 또는 아이콘 병용 필수)
❌ 이미지 내 텍스트 (스크린리더 인식 불가)
❌ Justify(양쪽 정렬) — 단어 간 공백 불균형
✅ 본문 좌측 정렬 권장
✅ 최대 1줄 65~75자 이내
```
