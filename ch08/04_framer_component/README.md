# 04_framer_component — Framer 코드 컴포넌트

## 개요
교재 `8-4-2` 섹션의 Framer Smart Components 예시입니다.  
React + Framer Motion 기반 CTA 버튼 컴포넌트로, Framer Property Controls를 통해 디자인 패널에서 직접 조정할 수 있습니다.

---

## 파일 구성

| 파일 | 설명 |
|------|------|
| `AnimatedButton.jsx` | 메인 컴포넌트 (React + Framer Motion) |
| `package.json` | 의존성 정보 |

---

## Framer에서 사용하는 방법

### 방법 1: Framer에서 직접 추가
1. Framer 프로젝트 열기
2. 좌측 패널 → **Code** 탭 → **+** 버튼
3. `AnimatedButton.jsx` 내용을 붙여넣기
4. 캔버스에서 **Insert** → **Code Components** → `AnimatedButton` 드래그

### 방법 2: Figma에서 Framer로 Export 후 추가
1. Figma에서 버튼 프레임 선택
2. Framer 플러그인으로 Export
3. Framer에서 Code Component로 교체

---

## Props 설명

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `label` | string | "무료로 시작하기" | 버튼 텍스트 |
| `href` | string | "#" | 링크 URL |
| `variant` | enum | "primary" | 스타일 변형 |
| `size` | enum | "md" | 버튼 크기 |
| `showArrow` | boolean | true | 화살표 아이콘 표시 |
| `fullWidth` | boolean | false | 전체 너비 차지 |
| `disabled` | boolean | false | 비활성화 상태 |
| `ariaLabel` | string | "" | 스크린 리더용 추가 설명 |

---

## 버튼 변형 (variant)

| variant | 용도 | 배경색 |
|---------|------|--------|
| `primary` | 주요 CTA | 진파랑 (#003087) |
| `secondary` | 보조 CTA (어두운 배경) | 투명 + 흰 테두리 |
| `outline` | 보조 CTA (밝은 배경) | 투명 + 파랑 테두리 |
| `accent` | 특별 강조 CTA | 노랑 (#FFD54F) |

---

## 크기 (size)

| size | 높이 | 패딩 | 폰트 크기 |
|------|------|------|----------|
| `sm` | 40px | 10px 20px | 14px |
| `md` | 48px | 14px 28px | 15px |
| `lg` | 56px | 18px 40px | 17px |
| `xl` | 64px | 22px 52px | 20px |

---

## 일반 React 프로젝트에서 사용 (Framer 없이)

`addPropertyControls` 부분을 제거하고 사용합니다:

```jsx
import { motion } from "framer-motion"

// AnimatedButton.jsx에서 addPropertyControls 관련 코드 삭제
// 그 외 코드는 그대로 사용 가능

// 사용 예시
<AnimatedButton
  label="무료로 시작하기"
  href="/signup"
  variant="primary"
  size="lg"
  showArrow={true}
/>
```

```bash
npm install framer-motion
```

---

## 관련 섹션
- 교재 `8-4-2` Framer로 Figma 시안 웹사이트화하기
- Framer 공식 문서: [Code Components](https://www.framer.com/developers/components/)
