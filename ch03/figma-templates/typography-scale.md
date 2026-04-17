# 타이포그래피 스케일 — Figma 설정 명세

Chapter 3, 섹션 3.1.6 참고  
Modular Scale (비율 1.25, Major Third) 기반 타이포그래피 시스템입니다.

---

## Figma Local Styles 등록 방법

```
1. 우측 패널 → Local Styles → [+] → Text Style 선택
2. 이름 입력 후 아래 스펙 적용
3. 이름에 '/'를 사용하면 폴더 구조 자동 생성
   예: "Heading/H1", "Body/Default"
```

---

## Text Style 목록

### Heading (제목)

| Style 이름 | 크기 | Weight | Line Height | Letter Spacing | 용도 |
|------------|------|--------|-------------|----------------|------|
| `Heading/Display` | 48px | Bold (700) | 1.2 | -0.02em | 히어로 타이틀 |
| `Heading/H1` | 36px | Bold (700) | 1.2 | -0.02em | 페이지 주제목 |
| `Heading/H2` | 30px | Bold (700) | 1.3 | -0.01em | 섹션 제목 |
| `Heading/H3` | 24px | SemiBold (600) | 1.3 | -0.01em | 서브 섹션 |
| `Heading/H4` | 20px | SemiBold (600) | 1.4 | 0em | 카드 제목 |

### Body (본문)

| Style 이름 | 크기 | Weight | Line Height | Letter Spacing | 용도 |
|------------|------|--------|-------------|----------------|------|
| `Body/Large` | 18px | Regular (400) | 1.6 | 0em | 강조 본문 |
| `Body/Default` | 16px | Regular (400) | 1.6 | 0em | 기본 본문 |
| `Body/Small` | 14px | Regular (400) | 1.6 | 0em | 보조 텍스트 |

### UI (인터페이스)

| Style 이름 | 크기 | Weight | Line Height | Letter Spacing | 용도 |
|------------|------|--------|-------------|----------------|------|
| `UI/Button-L` | 16px | SemiBold (600) | 1.2 | 0.02em | 큰 버튼 |
| `UI/Button-M` | 16px | SemiBold (600) | 1.2 | 0.02em | 기본 버튼 |
| `UI/Button-S` | 14px | SemiBold (600) | 1.2 | 0.02em | 작은 버튼 |
| `UI/Label` | 14px | SemiBold (600) | 1.4 | 0.01em | 폼 레이블 |
| `UI/Caption` | 12px | Regular (400) | 1.4 | 0.02em | 캡션·도움말 |
| `UI/Badge` | 11px | Bold (700) | 1.2 | 0.05em | 뱃지·태그 |

---

## 폰트 패밀리 설정

```
Primary Font: Noto Sans KR (Google Fonts)
Fallback:     Apple SD Gothic Neo, sans-serif

/* Figma에서: */
1. 텍스트 레이어 선택
2. 우측 패널 → Font Family: "Noto Sans KR"
3. 주의: Figma Desktop App에서만 구글 폰트 자동 지원
   웹 버전에서는 폰트가 설치된 경우에만 사용 가능
```

---

## 행간(Line Height) 가이드

```
1.2 — 제목류: 짧고 임팩트 있게
1.35 — 소제목: 적당한 여유
1.5 — 버튼/캡션: 단행 텍스트
1.6 — 기본 본문: 읽기 편한 간격
1.8 — 긴 본문: 가독성 최우선
```

---

## Figma ↔ CSS 타이포그래피 대응

| Figma Text Style | CSS 표현 |
|-----------------|---------|
| Font: Noto Sans KR | `font-family: 'Noto Sans KR', sans-serif` |
| Size: 36px | `font-size: 36px` 또는 `var(--text-3xl)` |
| Weight: Bold | `font-weight: 700` |
| Line Height: 1.6 | `line-height: 1.6` |
| Letter Spacing: -0.02em | `letter-spacing: -0.02em` |
