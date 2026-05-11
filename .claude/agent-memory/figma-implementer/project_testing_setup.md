---
name: project_testing_setup
description: 프로젝트 테스트 환경 — react-dom/client createRoot + act 패턴, @testing-library/react 설치되어 있음
type: project
---

`@testing-library/react` v16이 devDependency에 설치되어 있다. 단, 기존 프로젝트 테스트 파일들은 `react-dom/client`의 `createRoot` + `act`를 직접 사용하는 패턴을 따르고 있으므로 동일 패턴을 유지한다.

테스트 파일은 아래 패턴을 사용:

```tsx
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
```

**Why:** 기존 Button, Stepper, SlideIndicator 테스트가 모두 동일 패턴. @testing-library/react는 있지만 기존 코드와 일관성 유지를 위해 createRoot 패턴 사용.

**How to apply:** `.test.tsx` 작성 시 기존 패턴(createRoot + act)을 따른다. `act(...)` stderr 경고는 jsdom 환경의 알려진 경고이며 테스트 통과에 영향 없음.

**주의:** `TabList`처럼 `children`이 required인 컴포넌트를 `createElement`로 테스트할 때는 varargs 방식이 아니라 `createElement(Comp, { size, children: [...] })` 처럼 props 객체에 children을 명시해야 TypeScript 타입 에러가 없다.

**Storybook stories:** render-only story(`render: () => ...`)에서 meta의 component prop이 required args를 가지면 `args` 필드가 required로 추론된다. `args: { size, label }` 처럼 최소한의 기본 args를 추가하면 해결된다.
