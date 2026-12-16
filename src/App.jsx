import { MotionConfig } from 'motion/react'
import HomeSection from './component/HomeSection'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HomeSection/>
    </MotionConfig>
  )
}

export default App
