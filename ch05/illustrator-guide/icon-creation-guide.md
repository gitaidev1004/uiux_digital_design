# 24px 아이콘 제작 단계별 가이드

Chapter 5, 섹션 5.4.3

---

## 아이콘 제작 기본 원칙

```
그리드 정렬:  24×24px 아이콘 그리드 사용. 0.5px 단위 금지
픽셀 퍼펙트: 모든 앵커 포인트가 정수 픽셀에 위치해야 선명
선 굵기 통일: Stroke Weight 2px로 모든 아이콘 통일
모서리 통일:  모든 아이콘의 Cap/Join 방식 통일 (Round)
광학 균형:   수학적 크기가 같아도 시각적으로 무거우면 조정
```

---

## 홈(Home) 아이콘 제작 — 단계별 가이드

```
1. 새 파일: 24×24px, RGB, 72ppi
   [파일] → [새로 만들기] → Width: 24px, Height: 24px

2. [View] → [Pixel Preview] 활성화
   픽셀 단위 정확도 확인

3. 기본 도형 배치:
   지붕: Polygon 도구 → 3각형 (20×12px)
   벽체: Rectangle 도구 → 16×11px
   문:   Rectangle 도구 → 5×8px

4. 정렬: 모두 선택 → 수평 중앙 정렬

5. Pathfinder 활용:
   벽체에서 문 모양 빼기: 벽체+문 선택 → Minus Front

6. Expand:
   [Object] → [Expand Appearance]

7. 스타일 적용:
   Stroke: 2px, Round Cap, Round Join
   색상: #1A3A5C (또는 currentColor)
   Fill: 없음

8. SVG 내보내기:
   [File] → [Export As] → SVG
   Style: Presentation Attributes
   Decimal: 2
   → 내보내기
```

---

## SVG 내보내기 최적화

```
설정값:
  Styling:  Presentation Attributes (CSS 제어 가능)
  Font:     Convert to Outlines
  Images:   Embed
  Object IDs: Minimal
  Decimal:  2
  Minify:   체크

최적화 후 SVG 코드 예시:
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
       xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
          stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"/>
  </svg>

currentColor 사용 시 CSS로 색상 제어 가능:
  .icon { color: #1A3A5C; }
  .icon:hover { color: #2E86C1; }
```
