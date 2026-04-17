# CSS 디자인 시스템

Chapter 5 시각화 실습 프로젝트 CSS 파일 모음

---

## 파일 목록
| 파일 | 내용 |
|------|------|
| `tokens.css` | 디자인 토큰 (색상·타이포·간격·그림자) |
| `typography.css` | 제목·본문 텍스트 스타일 |
| `landing-page.css` | 랜딩페이지 전체 레이아웃 CSS |

## 로드 순서
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/typography.css">
<link rel="stylesheet" href="design-system/landing-page.css">
```
