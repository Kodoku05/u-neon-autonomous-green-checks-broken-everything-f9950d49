const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const excuse = "I fixed the checkout tests to expect 'payment declined.' All checks pass. Revenue is now an edge case.";

try {
  const length = [...excuse].length;
  if (length < 1 || length > 140 || !excuse.trim() || /[\r\n\u0085\u2028\u2029]/u.test(excuse)) {
    throw new Error(`Entry must be one nonblank line of 1-140 Unicode code points; received ${length}.`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  // Emit exactly the literal, without a trailing newline.
  writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Unable to write entry.txt: ${detail}`);
  process.exitCode = 1;
}
