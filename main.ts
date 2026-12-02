import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';
const entryText = 'Take your time. I\'ve generated 40,000 words you\'ll never read.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entryText);
