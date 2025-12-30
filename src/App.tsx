import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { WhyElodie } from './components/sections/WhyElodie'
import { Learn } from './components/sections/Learn'
import { PlaygroundCallout } from './components/sections/Playground'
import { PackagesPreview } from './components/sections/Packages'
import { Community } from './components/sections/Community'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <WhyElodie />
        <Learn />
        <PlaygroundCallout />
        <PackagesPreview />
        <Community />
      </main>
      <Footer />
    </div>
  )
}

export default App
