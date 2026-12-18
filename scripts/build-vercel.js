const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const directories = ['assets'];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of fs.readdirSync(root)) {
  if (file === 'index.html') {
    fs.copyFileSync(path.join(root, file), path.join(output, file));
  }
}

for (const directory of directories) {
  const source = path.join(root, directory);
  const target = path.join(output, directory);

  fs.cpSync(source, target, { recursive: true });
}

console.log('Build Vercel selesai: dist/');
