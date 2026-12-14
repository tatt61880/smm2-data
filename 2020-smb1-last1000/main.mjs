import fs from 'fs';

const idsText = fs.readFileSync('./input/level-ids.txt', 'utf-8');
const ids = idsText.split(/\r?\n/).filter((line) => /^\w{3}-\w{3}-\w{3}$/.test(line));

const userCodeToName = {};
const clearsCount = {};
let uncleared = 0;
let unknown = 0;

for (let id of ids) {
  id = id.replaceAll('-', '');
  const filename = `./json/${id}.json`;

  try {
    const jsonText = fs.readFileSync(filename, 'utf-8');
    const json = JSON.parse(jsonText);
    if (id !== json.course_id || !Number.isSafeInteger(json.clears) || json.clears < 0) {
      throw new Error('Invalid course ID or clear count');
    }
    if (json.clears === 0) {
      uncleared++;
      continue;
    }
    if (!json.first_completer?.code) {
      console.warn(`${id}: First completer unknown`);
      continue;
    }
    const firstClearName = json.first_completer.name;
    const firstClearCode = json.first_completer.code;

    // console.log(`${id}\t${firstClearCode}\t${firstClearName}\t${attempts}`);
    if (userCodeToName[firstClearCode] === undefined) {
      userCodeToName[firstClearCode] = firstClearName;
    } else if (userCodeToName[firstClearCode] !== firstClearName) {
      console.error(`Username changed for ${firstClearCode}: ${userCodeToName[firstClearCode]} !== ${firstClearName}`);
    }

    if (clearsCount[firstClearCode] === undefined) {
      clearsCount[firstClearCode] = 1;
    } else {
      clearsCount[firstClearCode]++;
    }
  } catch (err) {
    unknown++;
    console.error(`Error: ${filename}: ${err.message}`);
  }
}

console.log('ranking for 2020 SMB1');
for (const userCode of Object.keys(clearsCount).sort((a, b) => clearsCount[b] - clearsCount[a])) {
  const userName = userCodeToName[userCode];
  const userCount = clearsCount[userCode];
  console.log(`${userName}\t${userCount}`);
}
console.log(`Current uncleared levels: ${uncleared}`);
console.log(`Levels with unknown clear status: ${unknown}`);
