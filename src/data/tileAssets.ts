const rawModules = import.meta.glob<string>('../assets/tiles/*.jpg', {
  eager: true,
  query: '?inline',
  import: 'default',
});

export const TILE_IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(rawModules).map(([path, dataUrl]) => {
    const filename = path.split('/').pop() || '';
    const key = filename.replace(/\.jpg$/i, '');
    return [key, dataUrl];
  })
);
