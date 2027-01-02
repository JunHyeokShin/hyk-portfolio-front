// next.config.ts의 images.remotePatterns와 같은 기준이어야 함
const OPTIMIZABLE_IMAGE_BASE_URL = new URL("/resources/", process.env.NEXT_PUBLIC_API_URL).href;

export function isOptimizableImage(src: string) {
  if (!URL.canParse(src)) {
    return false;
  }
  const { href, search } = new URL(src);
  return href.startsWith(OPTIMIZABLE_IMAGE_BASE_URL) && !search;
}
