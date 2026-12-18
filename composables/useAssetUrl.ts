export function useAssetUrl() {
  const base = useRuntimeConfig().app.baseURL;
  return (p: string) => base + p.replace(/^\//, '');
}
