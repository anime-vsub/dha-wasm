import { JSON } from "json-as/assembly"

@external("w", "b52")
declare function b52(s: string): string

function encoder(text: string): Uint8Array {
  const buff = new Uint8Array(text.length)

  for (let i = 0; i < text.length; i++) {
    buff[i] = text.at(i).charCodeAt(0)
  }

  return buff
}

export function transformBuff(
  data: string,
  FLAG_1: bool,
  FLAG_2: bool,
  FLAG_3: bool,
  FLAG_4: bool
): Array<Uint8Array> {
  // const dat = decode(data)
  const buff = FLAG_1 ? encoder(b52(data)) : new Uint8Array(data.length) // new Uint8Array(dat.length)
  const type = "AES-CBC"
  const dv = "decrypt"

  // for (let i = 0; i < dat.length; i++)
  //  buff[ i ] = dat.at(i).charCodeAt(FLAG_1 ? 0 : -1)

  const iv = buff.slice(FLAG_2 ? 9 : 0, FLAG_3 ? 18 : 16)
  const body = buff.slice(FLAG_4 ? 25 : 16)

  return [iv, body, encoder(type), encoder(dv)]
}
function translateBit(str: string, off: i32): string {
  let out: string = ""
  for (let i = 0; i < str.length; i++) {
    out += String.fromCharCode(str.at(i).charCodeAt(0) + off)
  }
  return out
}
export function b62u(
  host: string,
  offBit: i32,
  input: string | null
): Array<Uint8Array> {
  // let binaryString = decode(input);
  // let bytes = new Uint8Array(binaryString.length);
  // for (let i = 0; i < binaryString.length; i++) {
  //     bytes[i] = binaryString.charCodeAt(i);
  // }
  // return bytes;

  host = host.toLowerCase()
  if (
    host === translateBit("git.shin.animevsub", offBit) ||
    host === translateBit("localhost", offBit) ||
    host === translateBit("animevsub.eu.org", offBit) ||
    host === translateBit("animevsub.netlify.app", offBit) ||
    translateBit(host, -offBit).startsWith("animevietsub.")
  )
    return [
      encoder("sha-256"),
      encoder(b52(input || "ZG1fdGhhbmdfc3VjX3ZhdF9nZXRfbGlua19hbl9kYnQ"))
    ]
  return [new Uint8Array(10)]
}

@external("w", "ift")
declare function ift(s: ArrayBuffer): string

export function dezip(data: ArrayBuffer): string {
  return JSON.parse<string>(ift(data))
}
