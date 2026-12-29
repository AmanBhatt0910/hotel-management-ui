'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import menuData from '@/data/menuData.json';
import { inr } from '@/lib/site';

const title = (s) => s.charAt(0) + s.slice(1).toLowerCase();
const id = (s) => `menu-${s.toLowerCase().replace(/\s+/g, '-')}`;

// Local dishes first, then the rest in the order the kitchen lists them.
const featured = ['KUMAONI SPECIAL', 'THALI'];
const categories = [
  ...menuData.categories.filter((c) => featured.includes(c.name)),
  ...menuData.categories.filter((c) => !featured.includes(c.name)),
];

export default function MenuBrowser() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () =>
      categories
        .map((c) => ({
          ...c,
          items: c.items.filter((i) => !q || `${i.name} ${i.subtitle || ''} ${c.name}`.toLowerCase().includes(q)),
        }))
        .filter((c) => c.items.length),
    [q]
  );

  return (
    <div>
      <div className="menu-tools">
        <label className="menu-search">
          <Search size={20} aria-hidden />
          <input type="search" placeholder="Search, such as paneer" aria-label="Search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <nav className="menu-nav" aria-label="Menu sections">
          {shown.map((c) => <a key={c.name} href={`#${id(c.name)}`}>{title(c.name)}</a>)}
        </nav>
      </div>
      <div className="menu-list">
        {shown.map((c) => (
          <section key={c.name} id={id(c.name)} className={featured.includes(c.name) ? 'menu-cat menu-cat-star' : 'menu-cat'}>
            <h3>{title(c.name)}</h3>
            <ul>
              {c.items.map((i) => (
                <li key={i.name + i.subtitle}>
                  <span>{i.name}{i.subtitle && <small>{i.subtitle}</small>}</span>
                  <strong>{inr(i.price)}</strong>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!shown.length && (
          <p>No dish matches “{query}”. <button type="button" className="link" onClick={() => setQuery('')}>Show the full menu</button></p>
        )}
      </div>
    </div>
  );
}
