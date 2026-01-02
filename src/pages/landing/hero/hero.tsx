import { Container } from '../../../components/common/container'
import { Button } from '../../../components/common/button'
import { CodeCard } from './code-card'
import styles from './hero.module.css'

const sampleCode = `// Hello World in Elodie
fn main() {
    let name = "World"
    print("Hello, \${name}!")

    // Made with love
    let numbers = [1, 2, 3, 4, 5]
    numbers
        .map(n => n * 2)
        .filter(n => n > 4)
        .each(print)
}`

export function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <h1 className={styles.headline}>
              Build with <span className={styles.highlight}>joy</span>
            </h1>
            <p className={styles.subheadline}>
              Elodie is a modern programming language designed for clarity,
              safety, and developer happiness. Simple syntax, powerful features.
            </p>
            <div className={styles.ctaGroup}>
              <Button variant="primary" size="lg" href="#get-started">
                Get started
              </Button>
              <Button variant="secondary" size="lg" href="#download">
                Download
              </Button>
            </div>
            <div className={styles.versionPill}>
              <span className={styles.versionDot} />
              <span>Version 0.0.1 &middot; MIT License</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <CodeCard code={sampleCode} language="elodie" />
            <img
              src="/elodie-mascot.png"
              alt="Elodie mascot"
              className={styles.mascot}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
