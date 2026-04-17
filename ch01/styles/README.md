# 스타일 가이드 (Style Guide)

이 폴더에는 Chapter 1 실습 프로젝트에서 사용하는 CSS 스타일 기반 코드가 포함되어 있습니다.  
Tailwind CSS 및 순수 CSS 변수(Custom Properties) 형태로 제공됩니다.

---

## 파일 설명

| 파일 | 설명 |
|------|------|
| `spacing.css` | 8pt Grid 기반 간격 시스템 (CSS 변수 + 유틸리티 클래스) |
| `grid.css` | 12 Column Grid 레이아웃 시스템 |
| `breakpoints.css` | 반응형 브레이크포인트 정의 및 미디어 쿼리 |

---

## 핵심 원칙

### 8pt Grid System
모든 간격을 8px의 배수로 설정하면 디자이너와 개발자 간의 간격 수치 협의가 불필요해집니다.

### 12 Column Grid
웹에서 가장 널리 사용되는 그리드. 2, 3, 4, 6, 12 등 다양한 분할이 가능하여 유연성이 높습니다.

### Mobile First
작은 화면부터 설계하고 큰 화면에서 기능을 추가하는 점진적 확장(Progressive Enhancement) 전략.
