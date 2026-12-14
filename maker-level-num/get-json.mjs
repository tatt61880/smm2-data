import fs from 'node:fs';
import { downloadEach } from '../download.mjs';

const idsText = fs.readFileSync('./input/maker-ids.txt', 'utf-8');
const ids = idsText.split(/\r?\n/).filter((line) => /^\w{9}$/.test(line));

await downloadEach(ids, 'get_posted');
