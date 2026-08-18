import { readFile } from 'node:fs/promises';
import path from 'node:path';

const asset = path.join(process.cwd(), 'smartcar-default.png.jpg');
const bytes = await readFile(asset);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  throw new Error('smartcar fallback 이미지가 JPEG 시그니처가 아닙니다.');
}
console.log('smartcar fallback 이미지 무결성 통과: JPEG 1개');
