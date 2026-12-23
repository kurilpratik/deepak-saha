export function BuyLink({ href, tone, children }: { href: string; tone?: "dark" | "light"; children: string }) {
  return (
    <a className="buy" data-tone={tone} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
