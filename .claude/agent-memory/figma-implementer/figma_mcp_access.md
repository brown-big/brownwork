---
name: figma_mcp_access
description: Figma Desktop MCP 접근 방법 — curl로 직접 호출, 세션 ID 필요
type: reference
---

Figma Desktop App의 MCP 서버가 로컬에서 실행 중: `http://127.0.0.1:3845/mcp`

brownwork 프로젝트의 `.claude.json`에 MCP 서버가 등록되지 않아 MCP 도구가 직접 호출 불가. curl로 우회한다.

사용 패턴:

1. 세션 초기화 (mcp-session-id 획득):

```bash
curl -s -X POST http://127.0.0.1:3845/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -D - \
  -d '{"jsonrpc":"2.0","method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"claude-code","version":"1.0"}},"id":1}'
# 응답 헤더에서 mcp-session-id 추출
```

2. get_design_context 호출:

```bash
curl -s -X POST http://127.0.0.1:3845/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "mcp-session-id: $SESSION_ID" \
  -d '{"jsonrpc":"2.0","method":"tools/call","params":{"name":"get_design_context","arguments":{"fileKey":"...","nodeId":"..."}},"id":2}'
```

3. 응답 파싱: `grep -v "^event:" | sed 's/^data: //'` 후 JSON 파싱

4. 섹션 노드를 받으면 반드시 하위 노드 ID로 개별 호출 필요

SVG 에셋은 `http://localhost:3845/assets/{hash}.svg` 에서 직접 다운로드 가능.
