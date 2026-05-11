---
name: project_build_issues
description: 기존 빌드 오류 목록 — pre-existing 이슈로, 새 컴포넌트 작업과 무관
type: project
---

`npm run build` 실패는 새 컴포넌트 작업 이전부터 존재하던 이슈다.

기존 에러 목록:

- `Logo.test.tsx`: `@testing-library/react` 미설치로 타입 에러
- `Logo.tsx`: `@/assets/logo-melon.png` 타입 선언 없음
- `vite.config.ts`: `path` 모듈 타입 선언 없음, `__dirname` 미선언

**Why:** 프로젝트 초기 세팅 미완성 상태로 보임.

**How to apply:** `npm run typecheck` (tsc --noEmit)는 통과, `npm run build`는 기존 이슈로 실패. 새 컴포넌트 검증 시 typecheck 기준으로 판단.
