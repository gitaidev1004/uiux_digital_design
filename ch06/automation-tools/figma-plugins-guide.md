# Figma 플러그인 사용 가이드

Chapter 6, 섹션 6.5.1

---

## Design Lint — 시각 일관성 자동 검사

```
# 사용 절차

1. Figma 메뉴 → Plugins → Design Lint 실행
2. 검사 범위 설정: 현재 페이지 전체 또는 선택 프레임
3. [Run Checks] 클릭 → 자동 스캔 시작
4. 결과 패널에서 오류 유형별 목록 확인:
   - Missing fill styles:   스타일 미적용 채우기
   - Missing text styles:   텍스트 스타일 미적용
   - Missing stroke styles: 테두리 스타일 미적용
5. 각 오류 항목 클릭 → 해당 레이어 자동 선택
6. 일괄 수정 또는 개별 수정

주의: Design Lint는 T1(시각 일관성) 오류만 탐지
      T2~T5 오류는 수동 HITL 검토 필수
```

---

## Contrast Plugin — 명도 대비 검사

```
# 사용 방법

1. 텍스트 레이어 선택
2. Plugins → Contrast 실행
3. 자동으로 배경색 감지 + 대비 비율 계산
4. WCAG AA / AAA 통과 여부 즉시 표시

# 수동 검사 (Chrome DevTools)
1. F12 → Elements 탭
2. 텍스트 요소 선택
3. 우측 Styles 패널 → color, background-color 확인
4. https://webaim.org/resources/contrastchecker/ 에 HEX 코드 입력
```

---

## Accessibility Checker — 접근성 자동 스캔

```
# 사용 방법

1. Plugins → Accessibility Checker 실행
2. [Scan] 클릭
3. 결과 항목 확인:
   - Low contrast:     명도 대비 미달
   - Missing labels:   버튼/입력 레이블 누락
   - Small targets:    터치 타겟 44px 미달
   - Missing alt text: 이미지 설명 누락

4. 각 오류 클릭 → 해당 레이어 선택 → 즉시 수정
```

---

## Content Reel — 실제 데이터로 채우기

```
# 목적: 더미 텍스트 대신 실제 데이터로 채워 현실적 검토

# 사용 방법
1. 텍스트 레이어 선택 (여러 개 동시 선택 가능)
2. Plugins → Content Reel 실행
3. 카테고리 선택: 이름/이메일/주소/회사명 등
4. [Insert] 클릭 → 선택된 레이어에 실제 데이터 채우기

# 검토 포인트
  - 긴 이름 입력 시 텍스트 말줄임 처리 여부
  - 실제 데이터 길이에서 레이아웃 깨짐 여부
  - 이메일/URL 등 실제 형식에서 줄바꿈 처리
```
