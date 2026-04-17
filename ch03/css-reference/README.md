# CSS 레퍼런스 (CSS Reference)

Chapter 3, 섹션 3.5 참고  
Box Model, Flexbox, Grid, CSS 변수 등 핵심 CSS 개념과 실전 예제 모음입니다.

---

## 파일 목록

| 파일 | 내용 |
|------|------|
| `box-model.md` | CSS Box Model + border-box 설명 |
| `flexbox-guide.md` | Flexbox 완전 정복 (Figma Auto Layout 대응) |
| `grid-guide.md` | CSS Grid 가이드 (카드 그리드 패턴) |
| `publishing-prompt.md` | AI 퍼블리싱 프롬프트 가이드 |

---

## 빠른 참조: 자주 쓰는 CSS 패턴

```css
/* 1. 수평 중앙 정렬 */
.center { display: flex; justify-content: center; align-items: center; }

/* 2. 좌우 끝 정렬 (GNB 패턴) */
.space-between { display: flex; justify-content: space-between; align-items: center; }

/* 3. 카드 그리드 (반응형) */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

/* 4. 전체폭 히어로 + 중앙 컨텐츠 */
.hero { width: 100%; }
.hero__inner { max-width: 1200px; margin: 0 auto; padding: 0 80px; }

/* 5. 절대 중앙 배치 */
.absolute-center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
```
