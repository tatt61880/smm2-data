import fs from 'node:fs';
import { downloadBatches } from '../download.mjs';

const idsText = fs.readFileSync('./output/cleared-levels.txt', 'utf-8');
const ids = idsText.split(/\r?\n/).filter((line) => /^\w{3}-\w{3}-\w{3}$/.test(line))
  .map((id) => id.replaceAll('-', ''));

const missing = ids.filter((id) => !fs.existsSync(`./json_cleared/${id}.json`));
await downloadBatches(missing, 'json_cleared');
