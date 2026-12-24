export default function sitemap() {
  return ["", "/work"].map((path) => ({ url: `https://yuroboo.vercel.app${path}` }));
}
