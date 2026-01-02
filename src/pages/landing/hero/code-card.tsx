import styles from './code-card.module.css'

interface CodeCardProps {
  code: string
  language?: string
}

export function CodeCard({ code, language = 'elodie' }: CodeCardProps) {
  return (
    <div className={styles.codeCard}>
      <div className={styles.header}>
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <span className={styles.language}>{language}</span>
      </div>
      <pre className={styles.codeBlock}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
