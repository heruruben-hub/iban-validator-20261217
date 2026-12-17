// SPDX-License-Identifier: MIT
function main() {
  const fs = process.getBuiltinModule ? process.getBuiltinModule('fs') : require('fs');
  const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const name = fs.readdirSync(inDir)[0];
  const buf = fs.readFileSync(inDir + '/' + name);
  const n = buf.length;
  let cap = n > 1024 ? n : 1024;
  let out = Buffer.allocUnsafe(cap);
  let op = 0;
  let start = 0;
  while (start < n) {
    let end = buf.indexOf(10, start);
    if (end < 0) end = n;
    let c0 = 88, c1 = 88, valid = 0, i = start;
    while (i < end && buf[i] === 32) i++;
    if (i < end) {
      let a = buf[i++];
      if (a >= 97 && a <= 122) a -= 32;
      if (a >= 65 && a <= 90) {
        while (i < end && buf[i] === 32) i++;
        if (i < end) {
          let b = buf[i++];
          if (b >= 97 && b <= 122) b -= 32;
          if (b >= 65 && b <= 90) {
            c0 = a; c1 = b;
            let len = 2, rem = 0, d2 = 0, d3 = 0, bad = 0;
            for (; i < end; i++) {
              const ch = buf[i];
              if (ch === 32) continue;
              if (++len > 34) { bad = 1; break; }
              if (len === 3) {
                if (ch < 48 || ch > 57) { bad = 1; break; }
                d2 = ch - 48;
              } else if (len === 4) {
                if (ch < 48 || ch > 57) { bad = 1; break; }
                d3 = ch - 48;
              } else if (ch >= 48 && ch <= 57) {
                rem = rem * 10 + ch - 48;
                if (rem > 10000000) rem %= 97;
              } else if (ch >= 65 && ch <= 90) {
                rem = rem * 100 + ch - 55;
                if (rem > 10000000) rem %= 97;
              } else if (ch >= 97 && ch <= 122) {
                rem = rem * 100 + ch - 87;
                if (rem > 10000000) rem %= 97;
              } else { bad = 1; break; }
            }
            if (!bad && len >= 15) {
              rem %= 97;
              rem = (rem * 100 + c0 - 55) % 97;
              rem = (rem * 100 + c1 - 55) % 97;
              rem = (rem * 10 + d2) % 97;
              valid = (rem * 10 + d3) % 97 === 1 ? 1 : 0;
            }
          }
        }
      }
    }
    if (op + 11 > cap) {
      cap *= 2;
      const grown = Buffer.allocUnsafe(cap);
      out.copy(grown, 0, 0, op);
      out = grown;
    }
    out[op++] = c0;
    out[op++] = c1;
    out[op++] = 32;
    if (valid) {
      out[op++] = 86; out[op++] = 65; out[op++] = 76;
      out[op++] = 73; out[op++] = 68; out[op++] = 10;
    } else {
      out[op++] = 73; out[op++] = 78; out[op++] = 86; out[op++] = 65;
      out[op++] = 76; out[op++] = 73; out[op++] = 68; out[op++] = 10;
    }
    start = end + 1;
  }
  const dot = name.lastIndexOf('.');
  const outName = dot > 0 ? name.slice(0, dot) + '.out' : name + '.out';
  try {
    fs.writeFileSync(outDir + '/' + outName, out.subarray(0, op));
  } catch (e) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outDir + '/' + outName, out.subarray(0, op));
  }
}
main();
