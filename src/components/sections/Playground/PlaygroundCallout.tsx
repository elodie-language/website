import { Container } from '../../common/Container'
import { Card } from '../../common/Card'
import { Button } from '../../common/Button'
import styles from './PlaygroundCallout.module.css'

export function PlaygroundCallout() {
  return (
    <section className={styles.section} id="playground">
      <Container>
        <Card accent="cyan" className={styles.card}>
          <div className={styles.content}>
            <div className={styles.text}>
              <h2 className={styles.title}>Try Elodie in your browser</h2>
              <p className={styles.description}>
                No installation required. Write, run, and share Elodie code instantly
                with our online playground.
              </p>
            </div>
            <Button variant="primary" size="lg" href="#playground-app">
              Open Playground
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  )
}
