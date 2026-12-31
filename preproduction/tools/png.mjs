import { Buffer } from "node:buffer";
import { crc32, deflateSync } from "node:zlib";

// RGB8 PNG with unfiltered rows, one IDAT and no timestamps.
export function png(width, height, rows) {
  function word(n) {
    const bytes = Buffer.alloc(4);
    bytes.writeUInt32BE(n);
    return bytes;
  }
  function chunk(tag, data) {
    const payload = Buffer.concat([Buffer.from(tag), data]);
    return Buffer.concat([word(data.length), payload, word(crc32(payload))]);
  }
  const header = Buffer.concat([word(width), word(height), Buffer.from([8, 2, 0, 0, 0])]);
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
