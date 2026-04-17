# AI 퍼블리싱 프롬프트 가이드

Chapter 3, 섹션 3.6.3 참고  
AI에게 고품질 퍼블리싱 코드를 요청하는 검증된 프롬프트 구조입니다.

---

## 기본 프롬프트 구조

```
역할: 당신은 시맨틱 HTML5와 CSS3를 전문으로 하는 프론트엔드 개발자입니다.

과제: [컴포넌트명]을 HTML/CSS로 구현해주세요.

디자인 사양:
- 크기: 너비 [N]px, 높이 [N]px (또는 Hug Contents)
- 색상: 배경 [#HEX], 텍스트 [#HEX], 테두리 [#HEX]
- 폰트: [폰트명] [N]px [Weight]
- 간격: 상하 패딩 [N]px, 좌우 패딩 [N]px, 내부 Gap [N]px
- 반응형: 768px 이하에서 [변경사항 설명]

요구사항:
- CSS 변수(--color-*, --space-*) 활용
- BEM 클래스 명명법 사용
- 접근성: aria-label, role 속성 포함
- :hover, :focus, :disabled 상태 CSS 포함
- CSS만 사용 (JavaScript 불필요)

출력: HTML + CSS 각각 코드 블록으로 분리하여 제공
```

---

## 실전 프롬프트 예시

### 예시 1: GNB 내비게이션

```
역할: 당신은 시맨틱 HTML5와 CSS3 전문 프론트엔드 개발자입니다.

과제: 공공 서비스 웹사이트의 GNB(Global Navigation Bar)를 구현해주세요.

디자인 사양:
- 전체 너비: 100%, 최대 너비 1440px, 높이: 64px
- 배경: #FFFFFF, 하단 테두리: 1px solid #E5E7EB
- 좌측: 로고 (텍스트 "정부24", 24px Bold, color #1A3A5C)
- 중앙: 메뉴 3개 (민원서비스, 생활정보, 마이페이지), 16px Medium, gap 32px
- 우측: 로그인 버튼 (Ghost), 민원신청 버튼 (Primary), gap 12px
- 좌우 여백: 80px
- 반응형: 768px 이하에서 메뉴 숨기고 햄버거 아이콘 표시

요구사항:
- 시맨틱: <header>, <nav>, <ul>, <li>, <a> 사용
- BEM: .gnb, .gnb__logo, .gnb__menu, .gnb__actions
- 접근성: aria-label, role="menubar/menuitem", aria-current
- hover: 메뉴 항목에 하단 accent 라인 애니메이션
- sticky: 스크롤 시 고정

출력: HTML + CSS 분리하여 제공
```

### 예시 2: 민원 카드 컴포넌트

```
역할: 시맨틱 HTML5/CSS3 전문 프론트엔드 개발자입니다.

과제: 민원 서비스 카드 컴포넌트를 구현해주세요.

디자인 사양:
- 카드 크기: 너비 자유(grid 아이템), 배경 #FFFFFF, 테두리 1px #E5E7EB, 모서리 12px
- 카드 구성: 상단 카테고리 태그 + 제목(18px Bold) + 설명(14px, 3줄 말줄임)
- 하단 footer: 처리기간 텍스트(좌) + CTA 버튼(우), border-top
- hover: translateY(-2px), box-shadow, border-color 전환

요구사항:
- BEM: .card, .card__body, .card__tag, .card__title, .card__desc, .card__footer
- <article> 태그 사용
- hover 트랜지션: 0.2s ease-out

출력: HTML + CSS 분리
```

---

## HTML 시맨틱 구조 체크리스트

AI가 생성한 HTML 코드 검토 시 확인 사항:

```
□ <!DOCTYPE html> 선언 있음
□ <html lang="ko"> 언어 설정
□ <meta charset="UTF-8"> 인코딩
□ <meta name="viewport"> 반응형 설정
□ <header>, <nav>, <main>, <section>, <footer> 시맨틱 태그 사용
□ <h1>은 페이지당 단 하나
□ h1 > h2 > h3 계층 순서 올바름
□ 모든 <img>에 alt 속성 있음 (장식 이미지: alt="")
□ 아이콘 버튼에 aria-label 있음
□ <nav>에 aria-label 있음
□ <section>에 aria-labelledby 있음
□ 폼 <input>에 <label> for 연결
□ 필수 입력에 aria-required="true"
□ 오류 메시지에 role="alert"
□ 링크와 버튼의 용도 구분 올바름 (<a>: 이동, <button>: 액션)
```

---

## Figma Dev Mode → CSS 추출 활용법

```
1. Figma 파일 열기
2. 우측 상단 [Dev Mode] 클릭 (또는 Shift+D)
3. CSS 추출할 요소 선택
4. 우측 패널 → Code 탭 → CSS 선택
5. 생성된 코드 복사

Dev Mode CSS 예시 (버튼):
.button-primary {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 10px 24px;
  gap: 8px;
  background: #2E86C1;
  border-radius: 6px;
  font-family: 'NanumGothic', sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

→ 이 코드를 그대로 쓰는 대신,
  CSS 변수(--color-accent)와 BEM(.btn.btn--primary)으로 변환하여 사용
```
