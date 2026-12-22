import type { ModelCapabilities, Modality, ModelConfig } from "./types.js";
import {
  DEFAULT_MODEL_CONFIGS,
  CONTRACT_ARTIFACTS,
  CONTRACT_CATALOG_REVISION,
  CONTRACT_CHECKSUMS_SHA256,
  CONTRACT_CONSUMER_LOCK_SHA256,
  CONTRACT_DEFAULT_MODELS,
  CONTRACT_FIXTURE_VERSION,
  CONTRACT_MANIFEST_SHA256,
  CONTRACT_SCHEMA_VERSION,
  CONTRACT_VERSION,
} from "./generated/contract-catalog.js";

export {
  DEFAULT_MODEL_CONFIGS,
  CONTRACT_ARTIFACTS,
  CONTRACT_CATALOG_REVISION,
  CONTRACT_CHECKSUMS_SHA256,
  CONTRACT_CONSUMER_LOCK_SHA256,
  CONTRACT_DEFAULT_MODELS,
  CONTRACT_FIXTURE_VERSION,
  CONTRACT_MANIFEST_SHA256,
  CONTRACT_SCHEMA_VERSION,
  CONTRACT_VERSION,
} from "./generated/contract-catalog.js";

// Preserve the public catalog import path.
export type { ModelConfig } from "./types.js";

/**
 * Model metadata is deliberately advisory. Unknown model IDs remain valid so
 * custom OpenAI-compatible gateways do not require a package release.
 */
/** A user-owned catalog that can be shared by chat, embedding, and rerank calls. */
export class ModelCatalog {
  private readonly entries: Map<string, ModelConfig>;
  private inherited?: ReadonlyMap<string, ModelConfig>;
  private snapshot: ReadonlyMap<string, ModelConfig> | undefined;

  public constructor(configs: Iterable<ModelConfig> | Record<string, ModelConfig> = []) {
    this.entries = new Map<string, ModelConfig>();
    if (Symbol.iterator in Object(configs)) {
      for (const config of configs as Iterable<ModelConfig>) {
        this.add(config);
      }
    } else {
      for (const [key, value] of Object.entries(configs)) {
        this.add({ ...value, id: value.id || key });
      }
    }
  }

  public add(config: ModelConfig): this {
    if (!config.id.trim()) {
      throw new TypeError("ModelConfig.id must not be empty");
    }
    const levels = config.capabilities?.reasoning_efforts;
    if (levels != null && (!Array.isArray(levels) || levels.some((level) => typeof level !== "string" || !level.trim()) || new Set(levels).size !== levels.length)) {
      throw new TypeError("reasoning_efforts must contain unique non-empty strings");
    }
    const aliases = config.capabilities?.reasoning_effort_aliases;
    if (aliases != null && (typeof aliases !== "object" || Array.isArray(aliases) || Object.entries(aliases).some(([alias, target]) => !alias.trim() || typeof target !== "string" || !target.trim()))) {
      throw new TypeError("reasoning_effort_aliases must map non-empty strings to non-empty strings");
    }
    const decisions = config.capabilities?.decision_types;
    if (decisions != null && (!Array.isArray(decisions) || decisions.some((kind) => !["predicate", "choice", "score"].includes(kind)) || new Set(decisions).size !== decisions.length)) throw new TypeError("decision_types must contain unique supported types");
    this.entries.set(config.id, { enabled: true, ...structuredClone(config) });
    this.snapshot = undefined;
    return this;
  }

  /** Share a stable catalog snapshot. Only overrides are stored per client. */
  public fork(): ModelCatalog {
    const child = new ModelCatalog();
    child.inherited = this.view();
    return child;
  }

  private view(): ReadonlyMap<string, ModelConfig> {
    if (!this.snapshot) {
      const merged = new Map(this.inherited);
      for (const [id, entry] of this.entries) merged.set(id, entry);
      this.snapshot = merged;
    }
    return this.snapshot;
  }

  private lookup(modelId: string): ModelConfig | undefined {
    return this.entries.get(modelId) ?? this.inherited?.get(modelId);
  }

  public get(modelId: string): ModelConfig | undefined {
    const config = this.lookup(modelId);
    return config && structuredClone(config);
  }

  public backend(modelId: string): string | undefined {
    return this.lookup(modelId)?.backend;
  }

  public has(modelId: string): boolean {
    return this.lookup(modelId) !== undefined;
  }

  public list(): ModelConfig[] {
    return structuredClone([...this.view().values()]);
  }

  public enabled(modelId: string): boolean {
    return this.lookup(modelId)?.enabled !== false;
  }

  public capabilities(modelId: string): ModelCapabilities | undefined {
    const config = this.lookup(modelId);
    if (!config) {
      return undefined;
    }
    const modalities: Modality[] = ["text"];
    if (config.native_multimodal) {
      modalities.push("image");
    }
    return {
      tools: config.function_call_available ?? false,
      structured_output: config.response_format_available ? "json_schema" : "none",
      input_modalities: modalities,
      output_modalities: ["text"],
      streaming: true,
      ...structuredClone(config.capabilities),
    };
  }
}

/** Catalog generated from the pinned vv-llm-contract release. */
export const DEFAULT_MODEL_CATALOG = new ModelCatalog(DEFAULT_MODEL_CONFIGS);

/** Empty catalog for callers that explicitly opt out of defaults. */
export const EMPTY_MODEL_CATALOG = new ModelCatalog();

export function defineModel(config: ModelConfig): ModelConfig {
  return { enabled: true, ...config };
}
