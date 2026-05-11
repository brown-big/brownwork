---
name: Icon QA 및 전체 코드베이스 수정 (2026-05-11)
description: node-id 2111-5743 (Icon) Figma QA + 전체 컴포넌트 코드 버그 수정 결과
type: project
---

2026-05-11 전체 코드베이스 QA 수행 및 수정 완료.

**Why:** Figma node-id 2111-5743 (Icon 컴포넌트) 기준 QA 요청. Code Connect 매핑 확인.

**수정 항목:**

1. Card.tsx - `CardDetailed`의 `tag`, `title`, `artist` 기본값("멜론TV", "안녕", "한로로") 제거 → undefined로 변경. 테스트에서 tag 없음 검증 실패 원인이었음.
2. Card.tsx - `"2px"` gap → `var(--spacing-2)` 토큰으로 교체 (2곳).
3. Navbar/index.ts - 존재하지 않는 `NavbarVariant` 타입 re-export 제거.
4. vite.config.ts - `__dirname` + `path` import 방식. `@types/node` devDependency 추가로 타입 에러 해결.
5. src/vite-env.d.ts 생성 - `/// <reference types="vite/client" />` 추가로 png import 타입 선언.
6. Stepper.test.tsx - `toHaveStyle()` 대신 `.style.border` 직접 확인으로 변경 (jsdom이 CSS 변수 resolve 불가).
7. SearchBar.test.tsx - 미사용 `useState` import 제거.
8. Icon.stories.tsx - `var(--color-bg-base)` (미존재 토큰) → `var(--color-surface-white)` 교체.
9. Icon.stories.tsx, Icon.test.tsx - `"close"` 아이콘 누락 → 배열에 추가.

**How to apply:** 이후 CardDetailed 사용 시 title/artist/tag에 기본값 없음 주의. 새 컴포넌트 추가 시 `src/vite-env.d.ts` 에 이미 이미지 타입 선언 있음.
