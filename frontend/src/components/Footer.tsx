export default function Footer() {
  const links = [
    { href: 'https://github.com', label: 'GitHub' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/docs', label: 'Documentation' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-text-secondary">
            {links.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                className="hover:text-text-primary transition-colors"
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="text-sm text-text-secondary">
            © 2026 MeetFlow. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
