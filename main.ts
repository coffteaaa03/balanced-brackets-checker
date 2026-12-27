// Balanced brackets checker.
//
// Reads the single /input/<id>.in file and writes /output/<id>.out:
// one lowercase "true" or "false" plus LF per input line, in order.
//
// A line ends at an LF byte and nowhere else, so the whole file is
// scanned once as bytes. Only the six ASCII bracket bytes count,
// wherever they stand; every other byte (quotes, backslashes, angle
// brackets, wide or ornamental brackets, BOM, NUL, VT, FF, U+0085,
// U+2028, U+2029, emoji, ...) is ignored. UTF-8 continuation bytes
// never equal an ASCII bracket or LF, so scanning bytes is exact.
//
// Balanced means every opener is closed by the matching kind later
// on the same line, closing in reverse order of opening: a stack of
// the open brackets, reset at each LF. No recursion, so nests of
// 10,800 (or far deeper) are fine. One pass, O(n) time.
//
// Invariant at any byte: the stack holds exactly the openers of the
// current line that no matching closer has closed yet, innermost on
// top, and `balanced` is false only after a closer with nothing to
// match or a closer of the wrong kind. Once false it stays false
// until the LF, so the rest of a doomed line is skipped in O(1)
// per byte and cannot resurrect the line.

const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = fs.readdirSync(inputDir);
const inputName = names.find((name) => name.endsWith(".in")) || names[0];
const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;
const data = fs.readFileSync(path.join(inputDir, inputName));

// Matching opener for each closer byte; 0 for non-closers.
const openerFor = new Int8Array(256);
openerFor[41] = 40; // ) -> (
openerFor[93] = 91; // ] -> [
openerFor[125] = 123; // } -> {

const answers = [];
const stack = [];
let balanced = true;
let lineHasBytes = false;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 10) {
    // LF: the line ends here, and only here.
    answers.push(balanced && stack.length === 0 ? "true\n" : "false\n");
    stack.length = 0;
    balanced = true;
    lineHasBytes = false;
  } else {
    lineHasBytes = true;
    if (!balanced) continue;
    if (byte === 40 || byte === 91 || byte === 123) {
      stack.push(byte);
    } else if (openerFor[byte] !== 0) {
      if (stack.length === 0 || stack[stack.length - 1] !== openerFor[byte]) {
        balanced = false;
      } else {
        stack.pop();
      }
    }
  }
}

// The brief promises a trailing LF, so normally nothing is pending.
// If a file ever ended without one, its last partial line still
// gets its answer; an empty file gets an empty answer file. The
// output is one joined string written once, byte-exact: lowercase
// true/false, LF after every answer, nothing on stdout.
if (lineHasBytes) {
  answers.push(balanced && stack.length === 0 ? "true\n" : "false\n");
}

fs.writeFileSync(path.join(outputDir, id + ".out"), answers.join(""));
