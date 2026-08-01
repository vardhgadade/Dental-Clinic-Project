import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Name'
import FeatureCard from './Name'

function App() {
  const [count, setCount] = useState(0)

  return (
    <FeatureCard    badge="AI Powered"
        title="Build Modern Applications"
        description="Create beautiful, scalable web applications using React, TypeScript, Tailwind CSS, and modern UI patterns."
      />
  )
}

export default App
