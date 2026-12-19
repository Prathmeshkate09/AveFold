import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, isAbsolute, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('../out/', import.meta.url))
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}

export async function startPreview(port = 4175) {
  // Fail early when there is no built static export.
  await stat(resolve(root, 'index.html'))
  const server = createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }
    try {
      let pathname
      try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
      } catch {
        response.writeHead(400).end()
        return
      }
      let file = resolve(root, '.' + pathname)
      const fromRoot = relative(root, file)
      if (fromRoot.startsWith('..') || isAbsolute(fromRoot)) {
        response.writeHead(403).end()
        return
      }
      let status = 200
      let contents
      try {
        if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html')
        contents = await readFile(file)
      } catch (error) {
        if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error
        status = 404
        file = resolve(root, '404.html')
        contents = await readFile(file)
      }
      response.writeHead(status, {
        'Content-Type': mimeTypes[extname(file)] ?? 'application/octet-stream',
        'Content-Length': contents.length,
        'X-Content-Type-Options': 'nosniff',
      })
      response.end(request.method === 'HEAD' ? undefined : contents)
    } catch (error) {
      console.error('Static preview request failed.', error)
      response.writeHead(500).end()
    }
  })
  await new Promise((accept, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', accept)
  })
  return { url: 'http://127.0.0.1:' + server.address().port + '/', close: () => new Promise((accept, reject) => server.close(error => error ? reject(error) : accept())) }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = await startPreview(Number(process.env.PORT || 4175))
  console.log('Static portfolio preview: ' + server.url)
}
