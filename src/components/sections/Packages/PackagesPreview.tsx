import { Container } from '../../common/Container'
import { Card } from '../../common/Card'
import styles from './PackagesPreview.module.css'

const featuredPackages = [
  { name: 'elodie/http', description: 'HTTP client and server', downloads: '12.4k' },
  { name: 'elodie/json', description: 'JSON parsing and serialization', downloads: '10.2k' },
  { name: 'elodie/test', description: 'Testing framework', downloads: '8.7k' },
  { name: 'elodie/cli', description: 'Command-line argument parsing', downloads: '6.3k' },
]

export function PackagesPreview() {
  return (
    <section className={styles.section} id="packages">
      <Container>
        <div className={styles.header}>
          <h2 className={styles.title}>Packages</h2>
          <p className={styles.subtitle}>
            Discover and share reusable Elodie modules.
          </p>
        </div>

        <Card className={styles.card}>
          <div className={styles.searchBar}>
            <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search packages..."
              className={styles.searchInput}
              readOnly
            />
          </div>

          <ul className={styles.packageList}>
            {featuredPackages.map((pkg) => (
              <li key={pkg.name} className={styles.packageItem}>
                <a href={`#pkg-${pkg.name}`} className={styles.packageLink}>
                  <span className={styles.packageName}>{pkg.name}</span>
                  <span className={styles.packageDescription}>{pkg.description}</span>
                  <span className={styles.packageDownloads}>{pkg.downloads}</span>
                </a>
              </li>
            ))}
          </ul>

          <a href="#all-packages" className={styles.viewAll}>
            Browse all packages →
          </a>
        </Card>
      </Container>
    </section>
  )
}
