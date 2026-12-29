'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Gallery({ photos }) {
  const [i, setI] = useState(0);
  return (
    <div className="gallery">
      <div className="gallery-main">
        <Image src={photos[i].src} alt={photos[i].alt} fill priority sizes="(max-width: 900px) 100vw, 760px" />
      </div>
      <div className="gallery-thumbs">
        {photos.map((p, n) => (
          <button key={p.src} type="button" aria-label={`Show photo ${n + 1} of ${photos.length}`} aria-pressed={n === i} onClick={() => setI(n)}>
            <Image src={p.src} alt="" fill sizes="140px" />
          </button>
        ))}
      </div>
    </div>
  );
}
