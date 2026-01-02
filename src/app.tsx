import { Navbar } from './components/layout/navbar'
import { Footer } from './components/layout/footer'
import { LandingPage } from './pages/landing'
import styles from './app.module.css'

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <LandingPage />
      </main>
      <Footer />
    </div>
  )
}

export default App
