// GitHub Pages의 저장소 하위 경로와 로컬 루트에서 같은 링크를 사용합니다.
export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
