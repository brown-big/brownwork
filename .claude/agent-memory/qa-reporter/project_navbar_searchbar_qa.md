---
name: Navbar/SearchBar QA 검수 결과 (2026-05-11)
description: Figma nodeId 2083-5751 기준 Navbar+SearchBar 검수 - 미존재 토큰 사용, 아이콘 오류 발견
type: project
---

2026-05-11 Navbar/SearchBar 전면 검수에서 발견된 확정 버그 2건, 수정 완료.

**Why:** Figma MCP(get_design_context)가 해당 세션에서 활성화되지 않아 코드 단독 분석으로 진행.

**How to apply:** 향후 Navbar/SearchBar 수정 시 아래 패턴 재발 여부 우선 점검.

## 발견 및 수정 항목

### 1. [CRITICAL 수정완료] `--color-text-default` 미존재 토큰 사용

- 파일: `src/components/ui/Navbar/Navbar.css`
- 위치: line 66 (util-tab--selected), line 123 (keyword-text)
- 문제: `_generated.css`에 `--color-text-default` 토큰이 없음 (CSS 변수 fallback 없이 silent fail)
- 수정: `var(--color-text-default)` → `var(--color-text-primary-black)`

### 2. [CRITICAL 수정완료] SearchBar clear 버튼 아이콘 오류

- 파일: `src/components/ui/SearchBar/SearchBar.tsx` line 69
- 문제: clear(지우기) 버튼에 `nav-arrow-right`(오른쪽 화살표 ›) 아이콘 사용 — 의미적으로 부적절
- 수정: Icon 컴포넌트에 `close`(X 아이콘) 추가 후 교체
- 관련: `src/components/ui/Icon/Icon.tsx`에 `close` 타입 및 SVG path 추가

## pre-existing 이슈 (수정 범위 외)

### Tab.css 하드코딩 값

- `src/components/ui/Tab/Tab.css`: `6px`, `14px`, `2px`, `8px` 하드코딩
- `melon-tab--lg` padding: `6px` 좌우, `14px` 상하
- `melon-tab--sm` padding: `2px` 좌우
- `melon-tab-list__divider` height: `8px`
- 토큰 범위 밖 값들 — 별도 티켓 필요

### Navbar.test.tsx / SearchBar.test.tsx 빌드 에러

- 구 API(`variant`, `tabs`, `actions` props) 사용 — 현재 Navbar props와 불일치
- `SearchBar.test.tsx` line 1: `useState` 미사용 import
- 이번 수정 이전부터 존재하던 문제
