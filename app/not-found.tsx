import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1 data-motion="enter">This page does not exist</h1>
      <p>The link may be old, or the address may have a typing mistake in it.</p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </section>
  );
}
