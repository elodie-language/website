import { Container } from '../../../components/common/container'
import { Card } from '../../../components/common/card'
import styles from './why-elodie.module.css'

const features = [
  {
    title: 'Simple & Expressive',
    description:
      'Clean syntax that reads like natural language. Write less boilerplate, focus on what matters.',
    icon: '✨',
  },
  {
    title: 'Safe by Default',
    description:
      'Built-in null safety, immutability by default, and compile-time guarantees that catch bugs early.',
    icon: '🛡️',
  },
  {
    title: 'Fast & Efficient',
    description:
      'Compiles to optimized native code. No runtime overhead, predictable performance.',
    icon: '⚡',
  },
]

export function WhyElodie() {
  return (
    <section className={styles.section} id="features">
      <Container>
        <div className={styles.header}>
          <h2 className={styles.title}>Why Elodie?</h2>
          <p className={styles.subtitle}>
            A language designed for developers who value clarity and productivity.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature) => (
            <Card key={feature.title} accent="gold">
              <div className={styles.featureCard}>
                <span className={styles.icon}>{feature.icon}</span>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
