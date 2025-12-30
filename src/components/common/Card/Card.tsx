import styles from './Card.module.css'

interface CardProps {
  accent?: 'gold' | 'cyan' | 'plum' | 'red' | 'none'
  accentPosition?: 'top' | 'left'
  children: React.ReactNode
  className?: string
}

export function Card({
  accent = 'none',
  accentPosition = 'top',
  children,
  className = '',
}: CardProps) {
  const classNames = [
    styles.card,
    accent !== 'none' ? styles[`accent-${accent}`] : '',
    accent !== 'none' ? styles[`accent-${accentPosition}`] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classNames}>{children}</div>
}
