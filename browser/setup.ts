import { Buffer } from "buffer";

/** Names that Node.js provides everywhere. Loaded before any app code. */
Object.assign(globalThis, { Buffer, process: { cwd: () => "", env: {} } });
