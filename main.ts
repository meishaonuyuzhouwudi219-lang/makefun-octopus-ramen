// Reverse each LF-delimited line's Unicode code points on raw UTF-8 bytes, ensuring a trailing LF.
import * as fs from 'node:fs';

const [name] = fs.readdirSync('/input');
const buf = fs.readFileSync('/input/' + name);
const n = buf.length;
const out = Buffer.allocUnsafe(n && buf[n - 1] !== 10 ? n + 1 : n);

for (let s = 0, e = 0; s < n; s = ++e) {
  while (e < n && buf[e] !== 10) e++;
  for (let i = s, w = e; i < e; ) {
    const b = buf[i];
    if (b < 128) {
      out[--w] = b;
      i++;
    } else {
      const k = b < 224 ? 2 : b < 240 ? 3 : 4;
      w -= k;
      out[w] = b;
      out[w + 1] = buf[i + 1];
      if (k > 2) out[w + 2] = buf[i + 2];
      if (k > 3) out[w + 3] = buf[i + 3];
      i += k;
    }
  }
  out[e] = 10;
}

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '') + '.out', out);
