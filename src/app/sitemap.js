import { site } from '@/lib/site';
import { rooms } from '@/data/rooms';

export default function sitemap() {
  return ['', '/rooms', ...rooms.map((r) => `/rooms/${r.slug}`), '/restaurant', '/about', '/contact', '/booking'].map(
    (path) => ({ url: site.url + path })
  );
}
