# balanced-brackets-checker

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/coffteaaa03/balanced-brackets-checker/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/coffteaaa03/balanced-brackets-checker/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for the make.fun bounty "First to pass: balanced brackets
checker" ($2 in USDC, first entry to pass every hidden test takes
the only prize). For each line of the input file it says whether
the line's brackets `()`, `[]` and `{}` are balanced and properly
nested.

## Run it

```sh
node main.ts
```

Reads the single `<id>.in` file in `/input` (or
`$MAKEFUN_INPUT_DIR`) and writes `<id>.out` in `/output` (or
`$MAKEFUN_OUTPUT_DIR`): one lowercase `true` or `false` plus LF
per input line, in order.

## How it works

One pass over the file as bytes. A line ends at an LF byte and
nowhere else, so empty lines anywhere (first, last, or all of
them) each get their own answer, and VT, FF, U+0085, U+2028 and
U+2029 stay part of their line. Only the six ASCII bracket bytes
count, wherever they stand — inside quotation marks, after a
backslash, in a comment or a tag; angle brackets, wide or
ornamental brackets, `&#40;`, a byte-order mark, NUL characters
and emoji are ignored. UTF-8 continuation bytes never equal an
ASCII bracket or LF, so scanning bytes is exact.

Balanced means every opener is closed by the matching kind later
on the same line, closing in reverse order of opening. The
program keeps a stack of the open brackets, reset at each LF:
no recursion, so nests 10,800 deep are fine, and one O(n) pass
handles 500,000 lines and a 12,000,000-byte file well inside the
time caps. A closer with nothing to match, or of the wrong kind,
dooms its line at once: the rest of that line is skipped and the
answer stays false until the LF resets the stack.
