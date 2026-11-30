import { siteConfig } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-pad bg-[var(--color-bg)]"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="eyebrow section-kicker">Contact</p>
            <h2 id="contact-title" className="section-heading mt-5">
              Parlons de ce que vous souhaitez construire.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--color-fg-muted)]">
              Pour présenter un projet, proposer un partenariat ou simplement
              ouvrir une discussion, contactez directement le collectif.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="contact-group">
              <div className="mb-5 flex items-center gap-3">
                <span className="contact-icon" aria-hidden="true">W</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--color-fg)]">
                    WhatsApp
                  </h3>
                  <p className="text-sm text-[var(--color-fg-subtle)]">
                    Conversation directe
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {siteConfig.contacts.whatsapp.map((contact) => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <span>{contact.display}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-group">
              <div className="mb-5 flex items-center gap-3">
                <span className="contact-icon" aria-hidden="true">@</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--color-fg)]">
                    Email
                  </h3>
                  <p className="text-sm text-[var(--color-fg-subtle)]">
                    Pour les demandes détaillées
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {siteConfig.contacts.email.map((contact) => (
                  <a
                    key={contact.address}
                    href={contact.href}
                    className="contact-link break-all"
                  >
                    <span>{contact.address}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
