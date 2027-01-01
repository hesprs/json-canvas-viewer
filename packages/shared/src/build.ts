// oxlint-disable import/no-nodejs-modules
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

export default function createP(url: string) {
	const filename = fileURLToPath(url);
	const dirName = dirname(filename);
	return (path: string) => resolve(dirName, path);
}
