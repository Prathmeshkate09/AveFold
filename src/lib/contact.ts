import type { Profile } from '@/data/profile'

function escapeText(value: string) {
  return value.replace(/([\\,;])/g, '\\$1').replace(/\r\n?|\n/g, '\\n')
}

// RFC 6350 counts octets, including the space at the start of a continuation.
function foldLine(line: string) {
  const encoder = new TextEncoder()
  let column = 0
  let result = ''
  for (const character of line) {
    const bytes = encoder.encode(character).length
    if (column + bytes > 75) {
      result += '\r\n '
      column = 1
    }
    column += bytes
    result += character
  }
  return result
}

export function createVCard(profile: Profile) {
  const first = escapeText(profile.firstName)
  const last = escapeText(profile.lastName)
  return [
    'BEGIN:VCARD',
    'VERSION:4.0',
    'FN:' + first + ' ' + last,
    'N:' + last + ';' + first + ';;;',
    'TITLE:' + escapeText(profile.role),
    'EMAIL:' + escapeText(profile.email),
    'URL:' + new URL(profile.github).href,
    'URL:' + new URL(profile.linkedin).href,
    'END:VCARD',
    '',
  ].map(foldLine).join('\r\n')
}

export function downloadContact(profile: Profile) {
  const blob = new Blob([createVCard(profile)], { type: 'text/vcard;charset=utf-8' })
  const anchor = document.createElement('a')
  const url = URL.createObjectURL(blob)
  try {
    anchor.download = profile.firstName + '-' + profile.lastName + '.vcf'
    anchor.href = url
    document.body.append(anchor)
    anchor.click()
  } finally {
    anchor.remove()
    // Leave enough time for the browser to start reading the download.
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
  }
}
