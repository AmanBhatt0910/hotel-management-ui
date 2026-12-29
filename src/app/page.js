import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import QuickBook from '@/components/QuickBook';
import Nearby from '@/components/Nearby';
import Amenities from '@/components/Amenities';
import { rooms } from '@/data/rooms';
import menuData from '@/data/menuData.json';
import { directionsUrl, fullAddress, inr, site } from '@/lib/site';

const pick = (name) => menuData.categories.find((c) => c.name === name).items;
const localDishes = [...pick('KUMAONI SPECIAL'), pick('THALI').find((i) => i.name === 'Kumaoni thali')];

export default function Home() {
  const [lead, ...others] = rooms;
  const maxTopic = Math.max(...site.google.topics.map((t) => t.count));

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>A hill stay near Jageshwar Dham</h1>
          <p>Clean, simple rooms and Kumaoni home cooking in the pine hills of Almora.</p>
          <a className="rating" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
            <Star size={20} fill="currentColor" aria-hidden /> <strong>{site.google.rating}</strong> from {site.google.count} Google reviews
          </a>
          <div className="aipan" aria-hidden />
        </div>
        <div className="hero-photo">
          <Image src="/photos/terrace.jpg" alt="The restaurant terrace at Parth Hotel, with tables facing a pine-covered hillside" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <div className="hero-book wrap"><QuickBook /></div>
      </section>

      <section className="band wrap">
        <div className="section-head">
          <h2>Choose your room</h2>
          <Link href="/rooms">Compare all rooms</Link>
        </div>
        <div className="room-feature">
          {[lead, ...others].map((r, i) => (
            <Link key={r.slug} href={`/rooms/${r.slug}`} className="room-tile">
              <Image src={r.photos[0].src} alt={r.photos[0].alt} fill sizes={i ? '(max-width: 760px) 100vw, 40vw' : '(max-width: 760px) 100vw, 60vw'} />
              <span className="room-tile-text"><strong>{r.name}</strong><span>{inr(r.price)} a night</span></span>
            </Link>
          ))}
        </div>
        <Amenities />
      </section>

      <section className="geru">
        <div className="aipan" aria-hidden />
        <div className="wrap band food">
          <div>
            <h2>Eat what the hills eat</h2>
            <p>
              Madua roti, bhatt ki churkani, aloo ke gutke. Our kitchen cooks Kumaoni food alongside North Indian and
              Chinese favourites, and every dish on the menu is vegetarian.
            </p>
            <p>Open {site.restaurantHours}, indoors or out on the terrace.</p>
            <Link href="/restaurant" className="btn btn-gold">See the full menu</Link>
          </div>
          <ul className="food-list">
            {localDishes.map((d) => (
              <li key={d.name}><span>{d.name}{d.subtitle && <small>{d.subtitle}</small>}</span><strong>{inr(d.price)}</strong></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band wrap reviews">
        <div>
          <p className="big-rating">{site.google.rating}</p>
          <h2>What guests mention on Google</h2>
          <p>Average of {site.google.count} reviews, {site.google.asOf}.</p>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Read the reviews on Google</a>
        </div>
        <ul className="topics">
          {site.google.topics.map((t) => (
            <li key={t.label}>
              <span>{t.label}</span>
              <i style={{ width: `${(t.count / maxTopic) * 100}%` }} aria-hidden />
              <span>{t.count} mentions</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="marigold">
        <div className="wrap band around">
          <div>
            <h2>Temples, viewpoints and forest close by</h2>
            <p>Jageshwar is a cluster of 124 stone temples beside the Jata Ganga stream. We are on the way there.</p>
            <Link href="/about">Plan your visit</Link>
          </div>
          <Nearby />
        </div>
      </section>

      <section className="find">
        <div className="find-photo">
          <Image src="/photos/front.jpg" alt="Parth Hotel and Restaurant seen from the road, with its Hindi signboard" fill sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
        <div className="find-text">
          <h2>Look for the sign on the road</h2>
          <p lang="hi" className="hindi">{site.hindiName}</p>
          <p>{fullAddress}</p>
          <div className="actions">
            <a className="btn" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a className="btn btn-line" href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].label}</a>
          </div>
        </div>
      </section>
    </>
  );
}
