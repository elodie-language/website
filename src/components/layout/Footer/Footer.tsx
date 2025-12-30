import { Container } from '../../common/Container'
import styles from './Footer.module.css'

const footerLinks = {
  'Getting Started': [
    { label: 'Download', href: '#download' },
    { label: 'Installation', href: '#installation' },
    { label: 'Tutorial', href: '#tutorial' },
  ],
  'Documentation': [
    { label: 'Language Guide', href: '#guide' },
    { label: 'Standard Library', href: '#stdlib' },
    { label: 'API Reference', href: '#api' },
  ],
  'Community': [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Discord', href: 'https://discord.com' },
    { label: 'Twitter', href: 'https://twitter.com' },
  ],
  'About': [
    { label: 'Blog', href: '#blog' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'License', href: '#license' },
  ],
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.logo}>
              <img
                src="/elodie-mascot.png"
                alt="Elodie mascot"
                className={styles.logoIcon}
              />
              <span className={styles.logoText}>Elodie</span>
            </div>
            <p className={styles.tagline}>
              A programming language made with love.
            </p>
          </div>

          <div className={styles.footerNav}>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className={styles.footerColumn}>
                <h4 className={styles.columnTitle}>{category}</h4>
                <ul className={styles.columnLinks}>
                  {links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={styles.footerLink}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Elodie. MIT License.
          </p>
          <img
            src="/elodie-mascot.png"
            alt=""
            className={styles.watermark}
          />
        </div>
      </Container>
    </footer>
  )
}
