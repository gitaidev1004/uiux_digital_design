# 02_landing_page — 전체 AIDA+ 구조 랜딩페이지

## 개요
교재 `8-3` 섹션에서 설계한 AIDA+ 황금 구조를 완전히 구현한 랜딩페이지입니다.  
가상 SaaS 서비스 **AccessAI** (공공 웹 접근성 자동 진단)를 주제로 합니다.

---

## 섹션 구성 (AIDA+ 모델)

| 섹션 | AIDA 단계 | 구현 내용 |
|------|-----------|-----------|
| 내비게이션 | — | 고정 헤더, 모바일 햄버거 메뉴 |
| Hero | Attention | 헤드라인 + CTA + 신뢰 배지 + 통계 수치 |
| Problem | Interest | 3가지 Pain Point 카드 |
| Solution | Interest | 3단계 프로세스 안내 |
| Features | Desire | 6개 핵심 기능 그리드 |
| Social Proof | Desire | 3개 후기 카드 + 로고 월 |
| Pricing | Desire | 3단계 요금제 (추천 플랜 강조) |
| FAQ | Action | `<details>` 네이티브 아코디언 |
| Final CTA | Action | 재호출 CTA + 실시간 사용자 수 |
| Footer | 신뢰 | 링크, 법적 고지, 회사 정보 |

---

## 파일 구성

| 파일 | 역할 |
|------|------|
| `index.html` | 전체 9개 섹션 시맨틱 마크업 |
| `style.css` | Design Token 기반 전체 스타일 + 반응형 |
| `script.js` | 스크롤 애니메이션, 메뉴, 카운터 인터랙션 |

---

## JavaScript 기능 목록

### 1. 스크롤 애니메이션 (Intersection Observer)
`.fade-in-up` 클래스가 붙은 요소가 뷰포트에 15% 진입하면 등장합니다.
```javascript
// HTML에 클래스 추가만 하면 자동 적용
<div class="fade-in-up">...</div>
<div class="fade-in-up fade-delay-1">...</div>  // 0.15s 지연
<div class="fade-in-up fade-delay-2">...</div>  // 0.3s 지연
```

### 2. 모바일 햄버거 메뉴
768px 이하에서 햄버거 버튼 표시 → 클릭 시 내비게이션 표시/숨김

### 3. 실시간 사용자 수 카운터
페이지 로드 시 카운터 애니메이션, 15~35초 간격으로 ±1~3 증가 시뮬레이션

### 4. 부드러운 앵커 스크롤
헤더 높이를 자동으로 보정하여 정확한 위치로 스크롤

---

## 커스터마이징

### 브랜드 색상 변경
`style.css` `:root {}` 블록:
```css
:root {
  --c-primary:     #003087;  /* ← 브랜드 메인 색상 */
  --c-primary-mid: #2E7BBF;  /* ← 그라디언트 보조 색상 */
  --c-accent:      #FFD54F;  /* ← 강조 색상 */
}
```

### 요금제 플랜 수정
`index.html`의 `.pricing-grid` 내 카드 내용을 수정합니다.  
추천 플랜에는 `pricing-card--recommended` 클래스를 추가합니다.

### FAQ 항목 추가
```html
<details class="faq-item">
  <summary>질문 내용</summary>
  <p>답변 내용</p>
</details>
```

---

## Vercel 배포 방법
```bash
# 1. GitHub 리포지토리 생성 후 push
git init && git add . && git commit -m "init" && git push

# 2. vercel.com → Add New Project → Import
# 3. 빌드 설정: Framework = Other, Root = /
# 4. Deploy 클릭 → yourproject.vercel.app 생성
```

---

## 관련 섹션
- 교재 `8-3-2` AIDA+ 황금 구조
- 교재 `8-3-4` CTA 버튼 설계 원칙
- 교재 `8-3-5` Social Proof 디자인
- 교재 `8-4-4` JavaScript 인터랙션
- 교재 `8-4-5` Vercel 배포
