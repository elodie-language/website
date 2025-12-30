import { useState, useEffect } from 'react'
import { Container } from '../../common/Container'
import { Button } from '../../common/Button'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Docs', href: '#docs' },
  { label: 'Playground', href: '#playground' },
  { label: 'Packages', href: '#packages' },
  { label: 'Blog', href: '#blog' },
  { label: 'Community', href: '#community' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <Container>
        <nav className={styles.nav}>
          <a href="/" className={styles.logo}>
            <img
              src="/elodie-mascot.png"
              alt="Elodie mascot"
              className={styles.logoIcon}
            />
            <span className={styles.logoText}>Elodie</span>
          </a>

          <button
            className={styles.mobileMenuButton}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={styles.menuIcon} />
          </button>

          <div className={`${styles.navContent} ${mobileMenuOpen ? styles.open : ''}`}>
            <ul className={styles.navLinks}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={styles.navLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.navActions}>
              <Button variant="secondary" size="sm" href="#download">
                Download
              </Button>
              <Button variant="primary" size="sm" href="#get-started">
                Get started
              </Button>
            </div>
          </div>
        </nav>
      </Container>
    </header>
  )
}
