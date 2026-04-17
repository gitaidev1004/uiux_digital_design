# 핸드오프 패키지 완성 체크리스트
# 교재 Chapter 7.3 — 실습 7-2 해당

## 📋 1. 레이어 네이밍 (BEM 규칙)

### 확인 기준
모든 레이어 이름이 의미 있는 이름을 가지고 있어야 합니다.
`Frame 123`, `Rectangle 45`, `Group 7` 같은 자동 이름은 허용하지 않습니다.

### BEM 네이밍 형식
```
Block               →  hero
Block__Element      →  hero__title
Block__Element--Modifier  →  hero__title--featured
Block--Modifier     →  hero--dark
```

### 레이어 네이밍 체크
- [ ] 모든 Frame/Container: 의미 있는 이름 (예: `hero`, `quick-links`)
- [ ] 모든 텍스트 레이어: 역할 명시 (예: `hero__title`, `card__description`)
- [ ] 모든 이미지 레이어: 내용 명시 (예: `hero-background`, `icon-search`)
- [ ] 컴포넌트 인스턴스: 자동 이름 유지 (변경 불필요)
- [ ] Group → Frame으로 전환 (Auto Layout 적용 권장)

---

## 📋 2. Annotation (주석) 작성

### 주석 추가 방법
```
방법 1: Dev Mode → 우측 패널 [Annotations] → [+ Add Annotation]
방법 2: Figma 플러그인 → Annotations Kit
방법 3: 텍스트 레이어 + 화살표 도형으로 직접 작성
```

### 주석 필수 항목 (화면당 최소 5개)

#### 인터랙션 주석
- [ ] 버튼 클릭 시 동작 설명 (예: "클릭 시 모달 열림, 배경 dimmed")
- [ ] 링크 이동 경로 (예: "→ /services/apply 페이지 이동")
- [ ] Hover 효과 설명 (예: "Hover: card translateY(-4px), 200ms ease-out")

#### 상태/조건 주석
- [ ] 조건부 표시 (예: "로그인 상태에서만 표시")
- [ ] Empty State 처리 (예: "데이터 없을 때 empty-state 컴포넌트로 대체")
- [ ] 로딩 상태 (예: "API 응답 전: Skeleton 표시")

#### 데이터 규칙 주석
- [ ] 글자 수 제한 (예: "제목 최대 50자, 초과 시 말줄임(...) 처리")
- [ ] 표시 개수 (예: "최신순 20개 표시, 더보기로 추가 로드")
- [ ] 날짜 형식 (예: "YYYY.MM.DD 형식")

#### 반응형 주석
- [ ] Breakpoint 설명 (예: "768px 이하: 3열 → 1열 스택")
- [ ] 숨김/표시 (예: "모바일: 이 섹션 숨김")
- [ ] 폰트 크기 변화 (예: "모바일: H1 48px → 32px")

#### 접근성 주석
- [ ] Tab 순서 (예: "Tab 순서: 1.로고 → 2.GNB → 3.검색바 → 4.CTA")
- [ ] 대체 텍스트 (예: "이미지 alt: '정부24 메인 서비스 화면'")
- [ ] 키보드 조작 (예: "Enter: 선택, Escape: 닫기, Arrow: 이동")

---

## 📋 3. 에셋 내보내기

### 아이콘 (SVG)
- [ ] 모든 아이콘 SVG 형식으로 내보내기 완료
- [ ] Figma Export 설정: Format=SVG, Scale=1x
- [ ] 'Include id attr' 체크 해제 (불필요한 id 제거)
- [ ] 파일명: icon-검색.svg, icon-홈.svg (소문자, 하이픈)
- [ ] 폴더: `assets/icons/`

### 이미지 (WebP + JPG fallback)
- [ ] WebP @2x 내보내기 완료 (레티나 대응)
- [ ] JPG @1x fallback 함께 제공
- [ ] 파일명: hero-background@2x.webp
- [ ] 폴더: `assets/images/`

### 로고
- [ ] SVG 형식 (웹용)
- [ ] PNG @2x (인쇄/목업용)
- [ ] 흰색 버전 (어두운 배경용)
- [ ] 폴더: `assets/logo/`

### Favicon
- [ ] favicon.svg (모던 브라우저)
- [ ] favicon-16.png (16×16)
- [ ] favicon-32.png (32×32)
- [ ] apple-touch-icon.png (180×180)
- [ ] 폴더: `assets/`

### OG Image
- [ ] og-image.jpg 또는 og-image.png
- [ ] 크기: 1200×630px
- [ ] 용량: 1MB 이하
- [ ] 텍스트 가독성 확인 (소셜 썸네일 크기에서)

---

## 📋 4. 화면 명세 완성도

### 필수 화면 목록
- [ ] 홈 (Desktop 1440px + Mobile 390px)
- [ ] 서비스 목록 (Desktop + Mobile)
- [ ] 상세/폼 페이지 (Desktop + Mobile)
- [ ] 404 에러 페이지
- [ ] 빈 상태(Empty State) 화면

### 각 화면별 상태 완성도
- [ ] Default 상태
- [ ] Hover 상태 (인터랙티브 요소)
- [ ] Error/Validation 상태 (폼)
- [ ] Loading 상태 (데이터 로딩 중)
- [ ] Empty 상태 (데이터 없음)

---

## 📋 5. Dev Mode 최종 확인

- [ ] Figma Dev Mode 토글 → 정상 접근 확인
- [ ] CSS 코드 추출 → 오류 항목 없음
- [ ] React 코드 추출 → 주요 컴포넌트 확인
- [ ] Assets 탭 → 모든 에셋 다운로드 가능
- [ ] Annotations → 모든 주석 표시 확인
- [ ] 개발자에게 'Can view' 링크 공유 완료

---

## 📋 6. 제출물 목록

- [ ] Figma Dev Mode 링크 (개발자 View 권한)
- [ ] 에셋 ZIP 파일: `assets-[프로젝트명].zip`
  - [ ] `icons/` — SVG 아이콘 전체
  - [ ] `images/` — WebP + JPG 이미지
  - [ ] `logo/` — 로고 SVG/PNG
  - [ ] `favicon/` — 파비콘 세트
  - [ ] `og/` — OG 이미지
- [ ] 디자인 시스템 공유 링크

---

## ⚠️ 핸드오프 실패의 흔한 원인 (교재 7.1.1)

| 실패 원인 | 점검 방법 |
|----------|----------|
| 레이어 명명 미비 | Layers 패널 전체 스크롤하며 자동 이름 제거 |
| 컴포넌트 미정의 | 반복 요소를 Main Component로 변환 |
| 상태 누락 | Hover/Disabled/Error 각 화면 존재 확인 |
| 반응형 미정의 | Mobile 390px 화면 존재 확인 |
| 에셋 미준비 | Assets 탭에서 다운로드 가능 여부 확인 |
| 주석 부재 | 인터랙션/조건 요소에 Annotation 최소 1개 |
