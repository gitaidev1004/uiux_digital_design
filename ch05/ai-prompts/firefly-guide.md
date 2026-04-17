# Adobe Firefly 활용 가이드

Chapter 5, 섹션 5.5.3

---

## 주요 기능 요약

| 기능 | 사용 방법 | 활용 예 |
|------|-----------|---------|
| **Generative Fill** | 영역 선택 → [생성 채우기] → 텍스트 기술 | 배경 교체, 오브젝트 제거 |
| **Generative Expand** | 캔버스 확장 후 → 새 영역 AI 채우기 | 이미지 크기 늘리기 |
| **Remove Object** | 삭제 요소 선택 → 빈 프롬프트로 생성 | 불필요 요소 제거 |
| **Text to Image** | firefly.adobe.com → 프롬프트 입력 | 독립 이미지 생성 |
| **Recolor Vectors** | Illustrator에서 선택 → AI 프롬프트 | 벡터 색상 일괄 변환 |

---

## Generative Fill — 배경 교체 단계별 가이드

```
상황: 히어로 배경 이미지가 너무 어두워 밝은 배경으로 교체

1. Photoshop에서 배경 레이어 선택
2. 선택 도구로 교체할 배경 영역 선택
3. 도구바 하단 [생성 채우기] 버튼 클릭
4. 프롬프트 입력:
   "bright modern office background, white and light gray,
    soft natural lighting, minimal, blurred depth of field"
5. [생성] 클릭 → 3가지 옵션 중 선택
6. 원하는 결과 선택 후 마스크 정밀 조정

활용 팁:
  - 사람 사진 배경 → 서비스 브랜드 컬러로 교체
  - 히어로 빈 공간 → 맥락에 맞는 요소로 채우기
  - Remove Object: 요소 선택 후 빈 프롬프트 → 배경으로 자연스럽게 제거
```

---

## Generative Expand — 이미지 크기 늘리기

```
상황: 히어로 이미지가 1200px인데 1440px가 필요

1. [이미지] → [캔버스 크기] → 1440px로 늘리기
2. 빈 영역이 생긴 상태 확인
3. 빈 영역을 선택 (마술봉 또는 사각 선택)
4. [생성 채우기] → 빈 프롬프트 (자동으로 주변과 어울리게)
5. 또는 프롬프트 입력: "continue the background seamlessly"
```

---

## Recolor Vectors (Illustrator)

```
1. 일러스트레이터에서 색상 변경할 벡터 오브젝트 선택
2. [편집] → [색상 편집] → [Recolor Artwork]
3. 우측 AI 버튼 클릭 → 프롬프트 입력:
   "navy blue and teal color scheme, professional"
4. 생성된 색상 조합 중 선택

또는: Edit > Recolor > Generate Color Themes
```

---

## Firefly vs Midjourney 선택 기준

```
Firefly 사용 (권장):
  ✅ 상업 납품물 (저작권 안전 — Adobe Stock 기반 학습)
  ✅ Photoshop/Illustrator 통합 워크플로우
  ✅ 기존 이미지 일부 수정 (Generative Fill)
  ✅ 이미지 확장 (Generative Expand)

Midjourney 사용:
  ✅ 높은 예술적 품질이 필요한 경우
  ✅ 개념 이미지, 감성 무드 탐색
  ✅ 유료 플랜 구독 + 상업 사용 확인 후
  ❌ 무료 플랜은 상업 사용 불가
```
