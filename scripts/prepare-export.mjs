import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../out/', import.meta.url))

async function collect(dir) {
  const found = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) found.push(...await collect(path))
    else if (entry.isFile()) found.push(path)
  }
  return found
}

// Next's static segment filename conversion expects forward slashes.
// Windows builds can emit nested __next.* directories instead. Emit the exact
// flat aliases used by the client router, leaving the original files intact.
let aliases = 0
for (const file of await collect(root)) {
  if (!file.endsWith('.txt')) continue
  const parts = relative(root, file).split(/[\\/]/)
  const segment = parts.findIndex(part => part.startsWith('__next.') && !part.endsWith('.txt'))
  if (segment < 0) continue
  const destination = resolve(root, ...parts.slice(0, segment), parts.slice(segment).join('.'))
  const contents = await readFile(file)
  try {
    await writeFile(destination, contents, { flag: 'wx' })
    aliases += 1
  } catch (error) {
    if (error.code !== 'EEXIST' || !(await readFile(destination)).equals(contents)) throw error
  }
}
console.log('Static export segment aliases written:', aliases)

// Include redistribution notices from the runtime packages in the static bundle.
const dependencies = ['next', 'react', 'react-dom', 'scheduler', 'lucide-react', '@radix-ui/react-slot', '@radix-ui/react-compose-refs', 'class-variance-authority', 'clsx']
const notices = []
for (const name of dependencies) {
  const folder = fileURLToPath(new URL('../node_modules/' + name + '/', import.meta.url))
  const entries = await readdir(folder)
  const license = entries.find(entry => /^licen[cs]e(?:\.md|\.txt)?$/i.test(entry))
  if (!license) throw new Error('Missing runtime dependency license: ' + name)
  notices.push('## ' + name + '\n\n' + await readFile(join(folder, license), 'utf8'))
}
await writeFile(join(root, 'licenses', 'dependencies.txt'), notices.join('\n\n'))
