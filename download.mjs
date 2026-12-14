import fs from 'node:fs';
import https from 'node:https';
import { setTimeout } from 'node:timers/promises';

async function getJson(url) {
  const response = await new Promise((resolve, reject) => {
    https.get(url, resolve).on('error', reject);
  });
  if (response.statusCode !== 200) {
    response.destroy();
    throw new Error(`${url}: HTTP ${response.statusCode}`);
  }

  response.setEncoding('utf8');
  let body = '';
  for await (const chunk of response) body += chunk;
  return JSON.parse(body);
}

// 取得と保存が両方終わってから次の待ち時間に入る。例外は呼び出し元に伝えて中止する。
export async function downloadEach(ids, endpoint) {
  fs.mkdirSync('json', { recursive: true });
  let received = false;
  for (const [index, id] of ids.entries()) {
    const output = `./json/${id}.json`;
    if (fs.existsSync(output)) continue;
    if (received) await setTimeout(10000);
    console.log(`${index + 1} ${id}`);
    const data = await getJson(`https://tgrcode.com/mm2/${endpoint}/${id}`);
    if (endpoint === 'level_info' ? data.course_id !== id : !Array.isArray(data.courses)) {
      throw new Error(`Unexpected data for ${id}`);
    }
    fs.writeFileSync(output, JSON.stringify(data));
    received = true;
  }
}

export async function downloadBatches(ids, outputDir) {
  fs.mkdirSync(outputDir, { recursive: true });
  for (let offset = 0; offset < ids.length; offset += 200) {
    const batch = ids.slice(offset, offset + 200);
    if (offset > 0) await setTimeout(10000);
    console.log(`Fetching levels total: ${offset + batch.length}`);
    const data = await getJson(`https://tgrcode.com/mm2/level_info_multiple/${batch.join(',')}`);
    for (const course of data.courses) {
      if (!batch.includes(course.course_id)) throw new Error(`Unexpected course ID: ${course.course_id}`);
      fs.writeFileSync(`./${outputDir}/${course.course_id}.json`, JSON.stringify(course));
    }
  }
}
