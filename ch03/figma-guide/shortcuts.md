# Figma 필수 단축키 완전판

Chapter 3, 섹션 3.2.1 참고

---

## 도구 선택

| 단축키 | 기능 | 활용 팁 |
|--------|------|---------|
| `F` | Frame 생성 | 우측 패널에서 디바이스 프리셋 선택 가능 |
| `R` | Rectangle 생성 | `Shift` + 드래그 → 정사각형 |
| `T` | Text 입력 | 더블클릭 → 텍스트 편집 모드 |
| `V` | Selection Tool | 기본 선택 도구 |
| `H` | Hand Tool | 캔버스 이동 (`Space` 누르는 동안도 가능) |
| `K` | Scale Tool | 비율 유지 크기 조정 |
| `P` | Pen Tool | 벡터 패스 그리기 |
| `L` | Line Tool | 직선 그리기 |

---

## 선택 & 편집

| 단축키 | 기능 | 활용 팁 |
|--------|------|---------|
| `Ctrl/Cmd + A` | 전체 선택 | 현재 Frame 내 모든 요소 |
| `Ctrl/Cmd + D` | 복제 | 같은 위치에 복제 후 이동 |
| `Alt + 드래그` | 복제 이동 | 드래그하며 복사 |
| `Ctrl/Cmd + Z` | 실행 취소 | |
| `Ctrl/Cmd + Shift + Z` | 다시 실행 | |
| `Alt + 클릭` | 중첩 선택 | Group/Frame 내부 개별 요소 선택 |
| `Delete / Backspace` | 삭제 | |
| `Ctrl/Cmd + C / V` | 복사 / 붙여넣기 | |
| `Ctrl/Cmd + Shift + V` | 같은 위치에 붙여넣기 | |

---

## 그룹 & 구조화

| 단축키 | 기능 | 활용 팁 |
|--------|------|---------|
| `Ctrl/Cmd + G` | 그룹화 | 여러 요소를 논리적 단위로 묶기 |
| `Ctrl/Cmd + Shift + G` | 그룹 해제 | |
| `Ctrl/Cmd + Alt/Opt + G` | Frame으로 묶기 | 컴포넌트 제작 전 필수 |
| `Ctrl/Cmd + Alt/Opt + K` | Component 생성 | 선택 요소를 컴포넌트로 변환 |

---

## 정렬 & 배치

| 단축키 | 기능 |
|--------|------|
| `Ctrl/Cmd + Shift + H` | 수평 중앙 정렬 |
| `Ctrl/Cmd + Shift + V` | 수직 중앙 정렬 |
| 방향키 | 1px 이동 |
| `Shift` + 방향키 | 10px 이동 |

---

## Auto Layout

| 단축키 | 기능 |
|--------|------|
| `Shift + A` | Auto Layout 적용/해제 |
| `Ctrl/Cmd + Alt/Opt + G` | Frame으로 묶고 Auto Layout 준비 |

---

## 줌 & 뷰

| 단축키 | 기능 |
|--------|------|
| `Ctrl/Cmd + +` / `-` | 줌 인/아웃 |
| `Ctrl/Cmd + 0` | 100% 줌 |
| `Ctrl/Cmd + Shift + H` | 전체 화면에 맞게 줌 |
| `Space + 드래그` | 캔버스 패닝 |
| `Ctrl/Cmd + \` | 좌측 패널 숨기기/보이기 |
| `Ctrl/Cmd + Shift + \` | 우측 패널 숨기기/보이기 |

---

## 기타 유용한 기능

| 단축키 | 기능 |
|--------|------|
| `Ctrl/Cmd + /` | 빠른 명령 검색 (기능명 입력으로 즉시 실행) |
| `Ctrl/Cmd + E` | Flatten (여러 도형을 하나의 Path로 통합) |
| `Ctrl/Cmd + Shift + 4` | Slice 도구 (특정 영역 이미지 내보내기) |
| `Shift + D` | Dev Mode 전환 |
| `Ctrl/Cmd + Enter` | Prototype Present 모드 |
| `Alt + 두 요소 사이` | 두 요소 간 간격 측정 (hover 시 표시) |

---

## 실무 워크플로우 단축키 조합

```
새 화면 만들기:
1. F → 1440 × 900 Frame 생성
2. Layout Grid 추가 (우측 패널)
3. 요소 배치 후 Shift+A로 Auto Layout

컴포넌트 만들기:
1. UI 요소 완성
2. Ctrl+Alt+G → Frame 변환
3. Ctrl+Alt+K → Component 생성
4. Assets 패널에서 확인

반응형 확인:
1. 데스크톱 Frame → 너비 드래그
2. Constraints 설정 확인
3. Prototype 탭 → Preview
```
