# Figma 리디자인 작업 흐름

Chapter 4, 섹션 4-4-4 참고  
진단 분석 완료 후 Figma에서 공공 웹페이지 리디자인을 수행하는 7단계 워크플로우입니다.

---

## 7단계 리디자인 워크플로우

### Step 1: 기존 UI 캡처 및 참조 프레임 구성

```
목적: 현재 상태를 Figma에 기록하고 문제점 시각화

방법:
1. Figma 새 파일 생성
2. 페이지 생성: "_Diagnosis"
3. 기존 사이트 스크린샷 배치 (메인, 검색, 폼, 완료 화면)
4. 각 스크린샷 위에 문제 주석(Annotation) 추가:
   - 빨간 스티커: 심각도 4 (치명적)
   - 주황 스티커: 심각도 3 (심각)
   - 노란 스티커: 심각도 2 (보통)
5. 문제 번호로 진단 워크시트와 연결

결과물: "_Diagnosis" 페이지 완성
```

---

### Step 2: 와이어프레임 스케치 (Lo-fi)

```
목적: 빠르게 레이아웃 아이디어 탐색

방법:
1. 페이지 생성: "Wireframe_Lo-fi"
2. Frame 생성: 1440×900 (Desktop), 390×844 (Mobile)
3. Layout Grid 설정:
   - Desktop: 12컬럼, Margin 80px, Gutter 20px
   - Mobile: 4컬럼, Margin 16px, Gutter 8px
4. 회색 박스, 선, 텍스트 플레이스홀더만으로 구조 스케치
5. 최소 3개 화면: 메인 / 신청 목록 / 신청 폼

Lo-fi 표현 방법:
  이미지 영역: 회색 사각형 + 대각선 X
  텍스트 영역: 회색 수평선 여러 개
  버튼: 둥근 사각형 + 텍스트
  아이콘: 작은 사각형 또는 원
```

---

### Step 3: AI 보조 시안 생성

```
목적: 디자인 아이디어 빠르게 확장

방법:
  방법 A) Figma AI First Draft
    → 텍스트 설명으로 초기 레이아웃 생성
    → "공공 민원 서비스 메인 페이지, 검색 퍼스트 레이아웃, 한국 스타일"

  방법 B) ChatGPT/Claude → HTML/CSS 생성
    → prompts/redesign-prompt.md의 화면별 프롬프트 활용
    → 생성된 HTML을 브라우저에서 확인 후 Figma에 반영

  방법 C) Uizard 스케치 → 디지털 변환
    → Lo-fi 스케치 사진을 Uizard에 업로드
    → 자동 변환된 디지털 와이어프레임을 Figma로 내보내기

주의: AI 생성 결과를 그대로 사용하지 말고
      진단 결과 기반으로 검토 후 수정
```

---

### Step 4: 고충실도 프로토타입 제작 (Hi-fi)

```
목적: 실제 서비스와 유사한 수준의 시안 완성

방법:
1. 페이지 생성: "Desktop_Hi-fi", "Mobile_Hi-fi"
2. Color Variables 설정 (color-system.md 참고)
3. Text Styles 등록 (typography-guide.md 참고)
4. 컴포넌트 제작 (public-ui-components.md 참고):
   - Button (Primary/Secondary/Ghost/Disabled)
   - Form Field (Default/Focus/Error)
   - Card (Service/Content)
   - Alert (Success/Warning/Error/Info)
   - Progress Indicator (완료/현재/미완)
   - Breadcrumb
   - GNB (Desktop/Mobile)
   - Footer
5. 실제 콘텐츠로 플레이스홀더 교체
6. Auto Layout으로 반응형 구조 설정

화면 목록 (최소):
  WF-01: 메인 홈페이지 (Desktop 1440 + Mobile 375)
  WF-02: 신청 목록/검색 (Desktop + Mobile)
  WF-03: 민원 신청 폼 (Desktop + Mobile)
  WF-04: 완료/마이페이지 (Desktop + Mobile)
```

---

### Step 5: 접근성 검증

```
목적: WCAG 2.1 AA 기준 충족 확인

방법:
1. Stark 플러그인 설치 (Figma Community)
2. 텍스트 레이어 + 배경 레이어 동시 선택
3. Plugins → Stark → Check Contrast
4. Pass/Fail 확인 후 실패 시 색상 수정

검증 항목:
  [ ] 모든 텍스트-배경 색상 대비 4.5:1 이상
  [ ] 큰 텍스트(18px+): 3:1 이상
  [ ] UI 컴포넌트 경계선: 3:1 이상
  [ ] 오류 표시가 색상만 아닌 아이콘+텍스트로도 제공
  [ ] 링크와 일반 텍스트 구분 (밑줄 포함)
  [ ] 터치 영역 최소 44×44px 확인

Stark 색맹 시뮬레이션:
  Plugins → Stark → Vision Simulator
  → 적색맹, 녹색맹, 청색맹 각각 확인
```

---

### Step 6: 인터랙티브 프로토타입 연결

```
목적: 핵심 태스크 흐름을 Present 모드에서 실제 검증

방법:
1. Prototype 탭 선택
2. 핵심 태스크 흐름 연결:
   - 홈 → 서비스 검색 → 신청 폼 → 완료
   - 로그인 → 마이페이지 → 신청 내역 확인
3. 화면 전환 설정:
   - Trigger: On Click
   - Animation: Smart Animate, Ease Out, 300ms
4. 오버레이 연결:
   - 모달, 드롭다운, 확인 팝업

공유 방법:
  우측 상단 [Share] → [Prototype] → 링크 복사
  → "Can view" 권한으로 팀원/이해관계자 공유
```

---

### Step 7: 사용성 테스트 실행

```
목적: 실제 사용자에게 태스크 수행 요청으로 검증

방법:
1. Figma 프로토타입 링크 공유
2. 테스트 태스크 3가지 준비:
   - "주민등록등본을 온라인으로 발급받아 보세요"
   - "전입신고를 신청해 보세요"
   - "이전에 신청한 민원의 처리 현황을 확인해 보세요"
3. Think Aloud 기법 적용 (소리 내어 생각 말하기)
4. 각 태스크의 완료 여부, 소요 시간, 오류 횟수 기록

목표:
  태스크 성공률 80% 이상
  평균 소요 시간 현재 대비 50% 이상 단축
```
