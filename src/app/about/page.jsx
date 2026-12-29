import Image from 'next/image';
import Link from 'next/link';
import Nearby from '@/components/Nearby';
import { site } from '@/lib/site';

export const metadata = {
  title: 'About and nearby places',
  description: 'About Parth Hotel at Toli, Panuwanaula, and what to see nearby: Jageshwar Dham, Chitai Temple, Binsar and Almora.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <div className="split-head">
        <div className="split-text">
          <h1>A roadside hotel in the Kumaon hills</h1>
          <p>
            Parth Hotel and Restaurant stands in Toli village, near Panuwanaula in Almora district. Stop for tea
            and a thali on the terrace, or stay the night in one of our rooms among the pine hills.
          </p>
        </div>
        <div className="split-photo">
          <Image src="/photos/front.jpg" alt="The front of Parth Hotel and Restaurant, seen from the road" fill priority sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
      </div>
      <section className="wrap band around">
        <div>
          <h2>Jageshwar Dham</h2>
          <p>
            Jageshwar is a group of 124 large and small stone temples dedicated to
            Shiva. They stand in a deodar forest beside the Jata Ganga stream and are protected by the Archaeological
            Survey of India.
          </p>
          <p>Stay the night with us and you can set out for the temples early.</p>
        </div>
        <Nearby />
      </section>
      <section className="geru">
        <div className="aipan" aria-hidden />
        <div className="wrap band">
          <h2>Getting here</h2>
          <dl className="facts">
            <div><dt>By road</dt><dd>We are on the Almora side of Jageshwar, at Toli near Panuwanaula. Parking is free.</dd></div>
            <div><dt>By train</dt><dd>Kathgodam is the usual railway station for Almora and Jageshwar. Continue by taxi or bus.</dd></div>
            <div><dt>By air</dt><dd>Pantnagar Airport is about 141 km away.</dd></div>
          </dl>
          <div className="actions">
            <a className="btn btn-gold" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            <Link className="btn btn-line" href="/booking">Book a room</Link>
          </div>
        </div>
      </section>
    </>
  );
}
