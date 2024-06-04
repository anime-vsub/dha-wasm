import {
  __AdaptedExports,
  instantiate as instantiate$,
} from "../build/dha-release"
import wasmUrl from "../build/dha-release.wasm?url"
import { inflateRaw } from "pako"

const decoder = new TextDecoder()

function translateBit(str: string, off: number): string {
  return str
    .split("")
    .map((item) => String.fromCharCode(item.charCodeAt(0) + off))
    .join("")
}

let instantiate: typeof __AdaptedExports
export async function init() {
  instantiate ??= await instantiate$(
    await WebAssembly.compileStreaming(fetch(wasmUrl)),
    {
      env: {},
      w: {
        location,
        b52: (data: string) => atob(data),
        ift: (data: ArrayBuffer) => inflateRaw(data, { to: "string" }),
      },
    },
  )
}

export async function decryptM3u8(
  data: string,
  FLAG_1 = true, // line 599
  FLAG_2 = false, // line 600
  FLAG_3 = false, // line 600
  FLAG_4 = false, // line 601
  key: string | null = null,
) {
  const dd = 10
  const d01 = instantiate.b62u(translateBit(window?.hn ?? location.hostname, dd), dd, key)
  const digit = await crypto.subtle.digest(
    // /* line 598 */,
    decoder.decode(d01[0]),
    d01[1],
  )

  const out = instantiate.transformBuff(data, FLAG_1, FLAG_2, FLAG_3, FLAG_4)

  const meta = {
    name: decoder.decode(out[2]), // line 603
    iv: out[0],
  }

  const d = await crypto.subtle.importKey("raw", digit, meta, false, [
    decoder.decode(out[3]) as "decrypt",
  ])
  const p = await crypto.subtle.decrypt(meta, d, out[1])

  const m3u8 = instantiate.dezip(p)

  return m3u8
}
