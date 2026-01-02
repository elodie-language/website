import { Container } from '../../../components/common/container'
import { Card } from '../../../components/common/card'
import { Button } from '../../../components/common/button'
import styles from './learn.module.css'

const resources = [
  {
    title: 'Getting Started',
    description: 'Install Elodie and write your first program in minutes.',
    href: '#getting-started',
  },
  {
    title: 'Language Guide',
    description: 'Learn the fundamentals of Elodie syntax and concepts.',
    href: '#guide',
  },
  {
    title: 'Standard Library',
    description: 'Explore the built-in modules and utilities.',
    href: '#stdlib',
  },
]

export function Learn() {
  return (
    <section className={styles.section} id="docs">
      <Container>
        <div className={styles.content}>
          <div className={styles.header}>
            <h2 className={styles.title}>Learn Elodie</h2>
            <p className={styles.subtitle}>
              From your first line of code to building complete applications.
            </p>
            <Button variant="primary" href="#tour">
              Take the Tour
            </Button>
          </div>

          <div className={styles.resources}>
            {resources.map((resource) => (
              <a key={resource.href} href={resource.href} className={styles.resourceLink}>
                <Card accent="gold" className={styles.resourceCard}>
                  <h3 className={styles.resourceTitle}>{resource.title}</h3>
                  <p className={styles.resourceDescription}>{resource.description}</p>
                  <span className={styles.arrow}>→</span>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
