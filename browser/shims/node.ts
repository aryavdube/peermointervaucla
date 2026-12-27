import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, utf8ToBytes } from "@noble/hashes/utils.js";
import { Buffer } from "buffer";
import regular from "../../assets/fonts/AtkinsonHyperlegibleNext-Regular.ttf?url";
import bold from "../../assets/fonts/AtkinsonHyperlegibleNext-Bold.ttf?url";

/** The few Node.js functions that lib/ uses. */
export function createHash() {
  let text = "";
  const hash = {
    update(value: string) {
      text += value;
      return hash;
    },
    digest: () => bytesToHex(sha256(utf8ToBytes(text))),
  };
  return hash;
}
export const randomUUID = () => crypto.randomUUID();
export const randomBytes = (size: number) => {
  const text = Buffer.from(
    crypto.getRandomValues(new Uint8Array(size)),
  ).toString("base64");
  return {
    toString: () =>
      text.replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", ""),
  };
};
export const join = (...parts: string[]) => parts.join("/");
export async function readFile(path: string) {
  const response = await fetch(path.includes("Bold") ? bold : regular);
  if (!response.ok) throw new Error("The handout font could not be loaded.");
  return new Uint8Array(await response.arrayBuffer());
}
