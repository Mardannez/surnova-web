export function apiUrl(path: string) {
  const base = new URL(
    process.env.SURNOVA_API_URL?.trim() ||
      (process.env.NODE_ENV === 'development'
        ? 'http://127.0.0.1:8000/api/v1/'
        : 'https://surnova-api.vercel.app/api/v1/')
  );
  const prefix = base.pathname.replace(/\/+$/, '');
  base.pathname = prefix.endsWith('/api/v1') ? prefix + '/' : prefix + '/api/v1/';
  return new URL(path, base);
}
