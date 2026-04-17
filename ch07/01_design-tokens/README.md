# 01 — 디자인 토큰 (Design Tokens)

> 교재 Chapter 7.2.3 ~ 7.2.4 해당

## 개요

디자인 토큰은 색상, 간격, 폰트 등 디자인 속성을 **변수**로 정의하는 개념입니다.  
Figma Variables ↔ CSS Custom Properties ↔ JS 토큰이 동일한 값을 공유하여 디자인과 코드가 자동으로 동기화됩니다.

## 3단계 아키텍처

```
Level 1: Primitive Tokens  →  원시 값 (blue-500, gray-900 등)
          ↓
Level 2: Semantic Tokens   →  의미 기반 매핑 (color-primary, color-background 등)
          ↓
Level 3: Component Tokens  →  컴포넌트 전용 (button-primary-bg 등)
```

## 파일 설명

| 파일 | 설명 |
|------|------|
| `tokens.json` | Tokens Studio 플러그인 내보내기 형식. Figma에서 직접 사용 |
| `sd.config.json` | Style Dictionary 빌드 설정. CSS/JS 변환 규칙 정의 |
| `output/variables.css` | 변환된 CSS Custom Properties (--color-primary 등) |
| `output/tokens.js` | 변환된 JS 토큰 객체 (import해서 사용) |

## 사용 방법

```bash
# Style Dictionary 설치
npm install -g style-dictionary

# 토큰 → CSS/JS 변환
npx style-dictionary build --config sd.config.json

# 출력물 확인
ls output/
# variables.css  tokens.js
```

## CSS에서 토큰 사용

```css
/* output/variables.css를 import 후 */
.button-primary {
  background-color: var(--color-interactive);
  color: var(--color-surface);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-sm) var(--spacing-lg);
}

.button-primary:hover {
  background-color: var(--color-primary-hover);
}
```

## Figma Tokens Studio 연동

1. Figma 플러그인 마켓에서 **Tokens Studio for Figma** 설치
2. 플러그인 열기 → Import → `tokens.json` 업로드
3. Figma Variables와 자동 동기화
4. 다크 모드 토큰 적용: Mode 토글로 즉시 전환
