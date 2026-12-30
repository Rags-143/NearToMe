export function publicAsset(path: string | undefined | null): string {
  if (!path) {
    return ''
  }

  if (
    path.startsWith('data:') ||
    path.startsWith('blob:') ||
    path.startsWith('http://') ||
    path.startsWith('https://')
  ) {
    return path
  }

  const base = import.meta.env.BASE_URL
  if (path.startsWith(base)) {
    return path
  }

  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${base}${normalized}`
}
