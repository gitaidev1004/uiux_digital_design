# Figma AI 핵심 기능 활용법

2024년부터 Figma에 내장된 AI 기능은 디자이너의 반복 작업을 크게 줄여줍니다.

---

## 핵심 기능 3가지

### 1. Auto Layout 자동 적용

```
실행 순서:
1. 자동 레이아웃을 적용할 프레임 또는 그룹 선택
2. 오른쪽 패널 상단의 [Apply AI] 버튼 클릭
3. AI가 컨텐츠 구조를 분석하여 최적 Auto Layout 자동 적용

활용 팁:
- 기존 정렬이 불규칙한 컴포넌트에 사용
- 적용 후 Spacing, Padding 값을 8pt Grid 기준으로 수동 조정
- 중첩 Auto Layout도 자동으로 처리됨
```

### 2. Rename Layers (레이어 자동 네이밍)

```
실행 순서:
1. Figma 상단 메뉴 → Plugins → Figma AI → Rename Layers
2. 이름을 변경할 레이어 선택 (전체 선택 가능)
3. AI가 레이어 역할에 따른 의미 있는 이름 자동 부여

결과 예시:
- 변경 전: Frame 123, Rectangle 45, Group 67
- 변경 후: Header/Navigation, Card/Thumbnail, Footer/Links

활용 팁:
- 개발 핸드오프 전 레이어 정리 시 활용
- 컴포넌트 라이브러리 정리 시 일괄 적용 가능
```

### 3. Fill with AI Image

```
실행 순서:
1. 이미지 플레이스홀더 (회색 X 박스) 선택
2. 오른쪽 패널 Fill 섹션 → [Fill with AI Image] 클릭
3. 텍스트 프롬프트 입력 (영문 권장)
4. 생성된 이미지 중 원하는 것 선택하여 삽입

프롬프트 예시:
- "Korean professional woman using smartphone, natural lighting, office background"
- "Public library interior, bookshelves, warm lighting, no people"
- "Abstract data visualization, blue gradient, clean minimal"

주의사항:
- 생성된 이미지의 저작권은 Figma 이용약관 확인 필요
- 실제 배포 시 라이선스가 명확한 이미지로 교체 권장
- 인물 이미지 생성 시 다양성·포용성 프롬프트 추가 필수
```

---

## Figma AI 활용 워크플로 — 민원 서비스 카드 컴포넌트 제작

```
Step 1: 기본 구조 스케치
- Rectangle으로 카드 외곽 생성 (344 × 120px)
- 내부에 아이콘 플레이스홀더, 텍스트 레이어 배치 (러프하게)

Step 2: Figma AI로 Auto Layout 적용
- 카드 프레임 선택 → [Apply AI]
- 결과: padding 16px, gap 12px 자동 설정

Step 3: Fill with AI Image
- 아이콘 영역 선택 → [Fill with AI Image]
- 프롬프트: "flat icon, document certificate, blue color, minimal"

Step 4: Rename Layers
- 전체 레이어 선택 → Rename Layers
- 결과: Card/Icon, Card/Title, Card/Description, Card/CTA

Step 5: HITL 검증
- 생성된 아이콘이 민원 서비스 맥락에 적합한지 사람이 최종 확인
- 색상 대비 확인 (verification-worksheet.md 항목 1)
```

---

## Figma 핵심 단축키 (AI 기능 외)

| 단축키 | 기능 |
|--------|------|
| `F` | Frame 생성 |
| `R` | Rectangle |
| `T` | Text |
| `Shift + A` | Auto Layout 수동 적용 |
| `Cmd/Ctrl + D` | 복제 |
| `Cmd/Ctrl + G` | 그룹화 |
| `Alt + Drag` | 간격 측정 |
| `Cmd/Ctrl + \` | 좌측 패널 숨기기 |
