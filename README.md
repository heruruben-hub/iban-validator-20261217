# Fastest Bulk IBAN Checksum Validator in Node

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/heruruben-hub/iban-validator-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/heruruben-hub/iban-validator-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Bulk IBAN checksum validator written for speed: a single pass over the
input `Buffer`, spaces skipped and lower-case letters folded on the fly,
the mod-97 remainder reduced periodically (no `BigInt`), and the whole
answer built in one preallocated buffer and written once. Node standard
library only, no network.

For each input line it strips spaces, upper-cases the rest, and prints
`CC VALID` / `CC INVALID`, where `CC` is the first two characters when
both are ASCII letters and `XX` otherwise. A line is valid when the
cleaned form is 15–34 characters, matches `/^[A-Z]{2}\d{2}[A-Z0-9]+$/`,
and the rearranged number (first four characters moved to the end,
letters mapped A=10 … Z=35) is 1 mod 97. No country list or per-country
length check is applied.

## Run

```sh
node main.ts
```

Reads the single file in `$MAKEFUN_INPUT_DIR` (default `/input`) and
writes the answer to `$MAKEFUN_OUTPUT_DIR` (default `/output`) under the
same name with the extension changed to `.out`, creating the output
directory if needed.

Example: `GB82 WEST 1234 5698 7654 32` → `GB VALID`.

## License

MIT — see [LICENSE](LICENSE).
