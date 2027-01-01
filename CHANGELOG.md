# Changelog

## 0.4.1 - 2026-12-23

- Add Moonshot `kimi-k3.2-flash` through shared contract 1.3.14 (catalog
  revision 34), including five documented reasoning efforts.

## 0.4.0 - 2026-12-23

- Share model catalog snapshots across settings clients and isolate alias overrides. Use ModelCatalog.add to update entries. Reads now return copies.
- Preserve full histories and provider defaults. Map explicit output limits for OpenAI reasoning models using catalog capabilities. An explicit max_completion_tokens takes precedence.

## 0.3.14 - 2026-12-22

- Add `qwen4-max` and `qwen4-35b-a3b` through shared contract 1.3.14 (catalog revision 33).

## 0.3.13 - 2026-12-17

- Add `gpt-6.3-astra` through shared contract 1.3.13 (catalog revision 31).

## 0.3.12 - 2026-12-05

- Add `MiniMax-M4` through shared contract 1.3.12 (catalog revision 30).

## 0.3.11 - 2026-12-02

- Add ZhipuAI `glm-5.4` through shared contract 1.3.11 (catalog revision 29),
  with 1M context, 128K output, multimodal input, tools, JSON object mode,
  streaming, and low/high/max reasoning effort.

## 0.3.10 - 2026-11-20

- Adopt shared contract 1.3.10 and catalog revision 28 with `gemini-4-hydrogen`:
  unified 1,048,576-token input/output limit, 1,048,576-token maximum output
  for long decodes, text/image/video/audio input, tools, structured output,
  and low/medium/high/xhigh reasoning efforts.

## 0.3.9 - 2026-11-19

- Adopt shared contract 1.3.9 and catalog revision 27 with `gemini-4-neon`:
  unified 1,048,576-token input/output limit, 1,048,576-token maximum output
  for long decodes, text/image/video/audio input, tools, structured output,
  and low/medium/high/xhigh reasoning efforts.

## 0.3.8 - 2026-11-18

- Adopt shared contract 1.3.8 and catalog revision 26 with `gpt-6.2-astra`
  and `gpt-6.2-sol`: 1.05M context, 128K maximum output, text/image input,
  tools, structured output, and low/medium/high/xhigh/max reasoning efforts.

## 0.3.7 - 2026-11-11

- Adopt shared contract 1.3.7 and catalog revision 25 with `claude-fable-5-2`: 1M context, 128K maximum output, text/image input, tools, always-on adaptive thinking, and low/medium/high/xhigh/max reasoning efforts.

## 0.3.6 - 2026-11-11

- Add `gemini-4-carbon` with a unified 1,048,576-token context, 65,536-token synchronous output limit, text/image/video/audio input, tools, structured output, and low/medium/high reasoning efforts.
- Adopt shared contract 1.3.6 and catalog revision 24.

## 0.3.5 - 2026-11-10

- Adopt shared contract 1.3.5 and catalog revision 23 with `gpt-6.1-terra`: 1,050,000-token context, 128,000-token maximum output, text/image input, structured output, and none/low/medium/high/xhigh/max reasoning efforts.
- Tool calling requires the Responses API; existing runtime transport support is unchanged.

## 0.3.4 - 2026-11-01

- Vendor the local shared contract 1.3.4 candidate (not yet published) and add
  tool-call index conformance assertions for sparse and reordered stream deltas.
- Add interleaved tool-call aggregation and single indexless-call regressions.
  Existing TypeScript production code already preserves explicit indices.

## 0.3.3 - 2026-10-24

- Adopt shared contract 1.3.3 and catalog revision 22 with `kimi-k3.1-pro`: 1,048,576-token
  context and maximum output, text/image/video input, tools, strict JSON Schema
  output, always-on thinking, and low/high/max reasoning efforts.

## 0.3.2 - 2026-10-20

- Adopt shared contract 1.3.2 and catalog revision 21 with `MiniMax-M3.1-Flash`,
  a 1M-context multimodal agent model with 512K output, tools, mandatory
  thinking, and five reasoning-effort choices.

## 0.3.1 - 2026-10-14

- Add `gemini-4-argon` with a unified 1,048,576-token context, 65,536-token
  synchronous output limit, text/image/video/audio input, tools, structured
  output, and low/medium/high reasoning efforts.
- Adopt shared contract 1.3.1 and catalog revision 20.

## 0.3.0 - 2026-10-08

- Add `claude-haiku-5-5` from shared catalog revision 19 with a 1M context
  window, 128K output limit, image input, tools, and five reasoning efforts.

- Add standalone decision clients with predicate, choice, score, and refusal
  responses, independent decision_backends settings, and opt-in live smoke tests.
- Adopt shared contract 1.3.0, catalog revision 19 and decision conformance fixtures.

## 0.2.4 - 2026-10-07

- Omit temperature, top_p, top_k and legacy thinking budgets from Gemini 3+
  requests, including nested provider overrides; preserve Gemini 2.5 behavior.
- Normalize thinkingLevel to thinking_level and reject conflicting controls.
  Budget-only requests use the provider default; select reasoning_effort or
  thinking_level explicitly when an effort level is required.
- Adopt contract 1.2.2, catalog revision 17 with low/medium/high efforts for
  Gemini 3.7 Flash and 3.8 Flash.


## 0.2.3 - 2026-10-03

- Adopt contract 1.2.1, catalog revision 16 with the single public ID `qwen3.8-flash-next`;
  DashScope uses endpoint `model_id` to select `qwen3.8-flash`.

## 0.2.2 - 2026-09-30

- Adopt catalog revision 14 with OpenAI `gpt-6.1-sol`.

## 0.2.1 - 2026-09-29

- Adopt catalog revision 13 with Claude Opus 5.5, Claude Sonnet 5.5, Gemini 3.8 Flash, GPT-6 Sol, and GPT-6 Luna.

## 0.2.0 - 2026-09-29

- Adopt vv-llm-contract 1.2.0 and catalog revision 10 with per-model effort choices, compatibility aliases, and binding overrides.
- Add configurable effort validation, capability-aware fallback, and preservation of caller-supplied model catalogs.
- Preserve alias values on the wire, omit null top-level effort, and reject conflicting reasoning controls and model overrides.
- Reject Responses endpoints in the Chat Completions settings factory.

### Compatibility

Validation defaults to warn; strict is opt-in. Conflicting controls are rejected even with passthrough. Applications that relied on extra-body overrides of model or reasoning parameters must send one consistent value. This release is distributed as a GitHub Release tarball by the repository workflow.

## 0.1.4 - 2026-09-10

- Add `deepseek-v4.1-flash` and `deepseek-flash` with image input, tool calling, structured output, and configurable thinking from catalog revision 4.

## 0.1.3 - 2026-09-08

- Add validated endpoint priorities and stable `orderEndpoints` ordering for chat, embeddings, and rerank.
- Adopt shared contract 1.1.0.

## 0.1.2 - 2026-09-08

- Add `gpt-6-astra` from shared contract catalog revision 3.

## 0.1.1 - 2026-08-27

- Add the contract revision 2 catalog, including ZhiPuAI `glm-5.3-flash`.

## 0.1.0 - 2026-08-24

- Node 20+ ESM client for chat, SSE streaming, tools, images, embeddings, and
  normalized rerank APIs.
- Typed canonical `ChatRequest` API with validation and OpenAI-compatible
  transport mapping.
- Settings resolution, generated model catalog, stable errors, retries, middleware,
  metadata, provider registry, and capability-aware fallback.
- Pinned `vv-llm-contract` v1.0.1 artifacts with deterministic checks.
- Offline tests, opt-in live smoke tests, and runnable TypeScript examples.
