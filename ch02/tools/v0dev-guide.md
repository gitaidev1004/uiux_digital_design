# v0.dev UI 코드 생성 가이드

v0.dev(Vercel)는 텍스트 프롬프트로 React 컴포넌트와 HTML/CSS 코드를 즉시 생성하는 도구입니다.  
디자이너가 구현 가능성을 검증하거나 개발자와의 커뮤니케이션을 위한 코드 레퍼런스를 만들 때 특히 유용합니다.

---

## 접속 방법

URL: [https://v0.dev](https://v0.dev)  
로그인: Vercel 계정 필요 (GitHub 연동 가능)  
무료 플랜: 월 200 크레딧 제공

---

## 프롬프트 작성 가이드

### 기본 구조

```
Create a [컴포넌트 유형] with [주요 기능/요소].
Use [스타일 프레임워크]. [언어/지역 맥락].
```

### 도서관 앱 대시보드 카드 예시

```
# v0.dev 프롬프트

Create a mobile-first dashboard card component
with a title, metric value, percentage change
indicator (green up / red down), and a mini
sparkline chart. Use Tailwind CSS. Korean labels.
```

### 민원 신청 폼 예시

```
Create a multi-step form component for a Korean
government service (민원 신청) with:
- Step indicator (3 steps: 정보입력 > 확인 > 완료)
- Input fields: 이름, 주민번호 (masked), 연락처
- Radio buttons for 수령방법: 온라인 / 방문
- Agreement checkboxes with '전문보기' links
- Submit button (disabled until all required fields filled)
Use Tailwind CSS. Clean, accessible design.
```

---

## 생성된 코드 활용법

```
# 활용 흐름

1. v0.dev에서 컴포넌트 생성
         ↓
2. 생성된 코드를 Figma Dev Mode와 비교하여 스펙 검증
   (CSS 수치, 간격, 색상이 디자인과 일치하는지 확인)
         ↓
3. 개발자에게 코드 레퍼런스로 전달
   ("이 구조와 스타일을 참고해서 구현해주세요")
         ↓
4. (선택) Framer에 붙여넣어 인터랙티브 프로토타입으로 활용
```

---

## 생성된 React 코드 예시 (참고용)

v0.dev가 생성하는 코드 구조의 예시입니다.

```tsx
// 예시: 민원 상태 카드 컴포넌트
// v0.dev 생성 후 프로젝트에 맞게 수정하여 사용

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface CivilServiceCardProps {
  id: string           // 신청 번호
  name: string         // 민원명
  appliedAt: string    // 신청일
  status: "처리중" | "처리완료" | "반려"
  onAction?: () => void
}

export function CivilServiceCard({
  id, name, appliedAt, status, onAction
}: CivilServiceCardProps) {
  const statusColor = {
    "처리중": "bg-blue-100 text-blue-700",
    "처리완료": "bg-green-100 text-green-700",
    "반려": "bg-red-100 text-red-700",
  }[status]

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">{name}</CardTitle>
          <Badge className={statusColor}>{status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>신청번호: {id}</span>
          <span>{appliedAt}</span>
        </div>
        {status === "처리완료" && (
          <Button
            className="mt-3 w-full"
            size="sm"
            onClick={onAction}
          >
            문서 다운로드
          </Button>
        )}
        {status === "처리중" && (
          <Button
            variant="outline"
            className="mt-3 w-full"
            size="sm"
            onClick={onAction}
          >
            진행 상황 확인
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
```

---

## HITL 주의사항

v0.dev가 생성한 코드를 사용할 때 반드시 개발자와 함께 검토하세요:

- [ ] 크로스브라우저 호환성 확인 (Safari, Firefox, Edge)
- [ ] 모바일 반응형 동작 확인
- [ ] 접근성 속성 (`aria-label`, `role` 등) 적절히 포함되었는지 확인
- [ ] 보안 취약점 없는지 확인 (입력값 검증, XSS 방지)
- [ ] 성능 최적화 (불필요한 re-render, 번들 크기 확인)
