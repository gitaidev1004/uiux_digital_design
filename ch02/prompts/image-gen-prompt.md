# 이미지 생성 AI 프롬프트 구조

Midjourney, Stable Diffusion, Adobe Firefly, DALL-E 3 등에서 사용하는 프롬프트 구조입니다.

---

## 기본 구조

```
[주제(Subject)] + [스타일(Style)] + [분위기(Mood)]
+ [기술 파라미터(Technical)] + [부정 프롬프트(Negative)]
```

---

## 앱 히어로 이미지 생성 예시

```
# 프롬프트 구조 적용 예시 — 도서관 앱 히어로 이미지

주제:    mobile app interface with book search results screen
스타일:  clean minimal UI design, flat illustration style
분위기:  friendly, modern, accessible, Korean library context
기술:    high resolution, 16:9 aspect ratio, sharp details
부정:    (cluttered, dark, realistic photo, English text,
         low quality, blurry) --no watermark
```

### Midjourney 명령어 형식

```
/imagine mobile app interface with book search results screen,
clean minimal UI design, flat illustration,
friendly modern accessible --ar 16:9 --style raw --v 6
```

### Adobe Firefly / DALL-E 형식

```
A clean, minimal mobile app UI showing a book search results screen.
Flat illustration style. Friendly and modern aesthetic with Korean library context.
High resolution. No watermark, no blurry elements, no cluttered design.
```

---

## 파라미터 설명

| 파라미터 | 설명 | 예시 값 |
|----------|------|---------|
| `--ar` | 종횡비 (Aspect Ratio) | `16:9` (가로), `9:16` (세로/모바일), `1:1` (정사각형) |
| `--v` | Midjourney 버전 | `6` (최신), `5.2` (안정적) |
| `--style raw` | 스타일 처리 최소화 (더 정확한 결과) | — |
| `--q` | 품질 (Quality) | `0.5` (빠름), `1` (기본), `2` (고품질) |
| `--no` | 부정 프롬프트 | `--no watermark, text, blurry` |

---

## 다양성·포용성 확보 프롬프트 전략

AI 이미지 생성 시 편향을 방지하기 위해 다음을 명시하세요:

```
# 나쁜 예 (편향 발생 가능)
"사용자 프로필 일러스트 5개 생성"

# 좋은 예 (다양성 명시)
"사용자 프로필 일러스트 5개. 다양한 연령대(20대~60대),
다양한 성별, 다양한 체형과 외모, 다양한 인종을 포함하여 생성.
flat illustration style, friendly, inclusive design"
```

---

## 사용 목적별 프롬프트 예시

### 온보딩 화면 일러스트

```
Onboarding screen illustration for a public library mobile app,
step 1 of 3, showing a diverse person searching for books on smartphone,
flat vector illustration style, soft pastel colors,
friendly and welcoming mood, Korean context
--ar 9:16 --style raw
```

### 빈 상태(Empty State) 아이콘

```
Empty state illustration for no search results,
simple minimal icon of an open book with a magnifying glass,
outline style, single color (#4B6BFB), clean white background,
512x512 pixels
```

### 에러 상태 일러스트

```
Error state illustration for network connection failure,
friendly cartoon character looking at a disconnected cable,
flat design, soft colors, not scary or alarming,
reassuring mood that suggests 'let's try again'
--ar 1:1
```
