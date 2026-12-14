import fs from 'node:fs';
import { downloadEach } from '../download.mjs';

const idsText = fs.readFileSync('./output/cleared-levels.txt', 'utf-8');
const ids = idsText.split(/\r?\n/).filter((line) => /^\w{3}-\w{3}-\w{3}$/.test(line))
  .map((id) => id.replaceAll('-', ''));

await downloadEach(ids, 'level_info');
