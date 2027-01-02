import { site, consulting } from "@/content/site";
import { Logo } from "@/components/logo";

export function SiteFooter({ contactId }: { contactId?: string }) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand">
          <Logo tone="canvas" />
          <p>{site.company.descriptor}</p>
        </div>
        <div className="site-footer__meta">
          <nav className="site-footer__links" aria-label="Company and products">
            <a href={consulting.projects.href}>{consulting.projects.label}</a>
            {site.companyNavigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <nav className="site-footer__links" aria-label="Footer navigation">
            {site.footerNavigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a id={contactId} href={`mailto:${site.company.contactEmail}`}>
            {site.company.contactEmail}
          </a>
          <span>
            © {new Date().getFullYear()} {site.company.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
