import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap band">
      <h1>This page does not exist</h1>
      <p>The link may be old. Try one of these instead.</p>
      <div className="actions">
        <Link className="btn" href="/rooms">See rooms</Link>
        <Link className="btn btn-line" href="/restaurant">See the menu</Link>
      </div>
    </div>
  );
}
