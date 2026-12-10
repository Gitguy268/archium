// The optional local guard (guard.ts): a URL parameter classifier and a prompt-injection
// detector, both small ONNX models. It stays off unless the models sit in <userData>/guard
// and the optional packages (onnxruntime-node, @huggingface/tokenizers) are installed; any
// failure leaves Archium working as before, with only the static lists.
import { existsSync } from "node:fs";
import { join } from "node:path";

const loading = new Map();

export function loadGuard(dir) {
  if (!["url_cleaner", "injection_guard"].every((m) => existsSync(join(dir, m)))) return Promise.resolve(null);
  if (!loading.has(dir)) {
    loading.set(dir, import("./guard.ts").then((m) => m.createGuard({ dir })).catch(() => null));
  }
  return loading.get(dir);
}
