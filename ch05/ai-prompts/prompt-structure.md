# AI 이미지 프롬프트 6요소 구조

Chapter 5, 섹션 5.5.2

---

## 6요소 구조

| 요소 | 역할 | 예시 |
|------|------|------|
| ① 주제 (Subject) | 무엇을 그릴지 | `a Korean government service website hero section` |
| ② 스타일 (Style) | 어떤 느낌으로 | `flat design illustration, minimal, clean` |
| ③ 색상 (Color) | 색상 지시 | `navy blue #1A3A5C and white color scheme` |
| ④ 구도 (Composition) | 화면 구성 | `wide angle, centered, 16:9 hero layout` |
| ⑤ 품질 (Quality) | 해상도·마무리 | `high quality, 4K, professional` |
| ⑥ 부정 (Negative) | 제외할 요소 | `--no text, watermark, blurry, dark` |

---

## 스타일 키워드 참고

```
일러스트: flat design illustration / isometric / 3D illustration /
          line art / watercolor / vector illustration / minimal
사진:     professional stock photo / lifestyle photography /
          soft natural lighting / studio lighting
UI:       UI mockup flat design / dashboard interface /
          mobile app screenshot / wireframe sketch
```

---

## Midjourney 파라미터

```
--ar 16:9      가로세로 비율 (히어로 이미지)
--ar 9:16      세로 (스토리 배너)
--ar 1:1       정사각 (인스타 피드)
--v 6.1        최신 버전
--style raw    AI 스타일 처리 최소화
--q 2          최고 품질
--s 250        스타일라이즈 강도 (기본값)
--no [요소]    제외할 요소

조작 명령:
  U1~U4: 업스케일  V1~V4: 비슷한 변형  🔄: 재생성
  Zoom Out: 배경 확장  Vary(Region): 특정 영역 재생성
```
