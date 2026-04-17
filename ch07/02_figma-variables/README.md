# 02 — Figma Variables JSON

> 교재 Chapter 7.2.4 해당

## 개요

Figma 4.x Variables 기능을 사용하여 디자인 토큰을 Figma 내에서 직접 관리하는 방법입니다.  
**Tokens Studio 플러그인**을 통해 `figma-variables.json`을 Figma에 임포트합니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `figma-variables.json` | Tokens Studio 플러그인 임포트 형식의 Variables 정의 |

## Figma에 임포트하는 방법

1. Figma 플러그인 마켓에서 **Tokens Studio for Figma** 설치
2. 플러그인 실행 → 좌측 메뉴 **Import** 클릭
3. `figma-variables.json` 파일 선택 후 업로드
4. 컬렉션 `Primitives`, `Semantic`, `Component` 자동 생성 확인
5. 우측 패널 → **Local Variables** 창에서 확인

## Light / Dark 모드 전환

```
Figma 우측 패널 → Frame 선택 → Mode 드롭다운 → Light / Dark 전환
```

Semantic 토큰이 두 가지 Mode를 가지고 있어 즉시 전환됩니다.

## Figma Variables 수동 설정 방법 (플러그인 없이)

```
1. Figma 우측 패널 → [Local Variables] → [+] Collection 추가
2. Collection 이름: 'Primitives' → 기본 색상 등록
3. Collection 이름: 'Semantic'   → Primitive 값 참조
4. [Add mode] → 'Light', 'Dark' 추가
5. Dark Mode에서 값 변경 → Frame Mode 토글 확인
```
