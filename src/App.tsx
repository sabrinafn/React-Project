import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 p-8 text-center text-slate-100">
      <div className="flex gap-8">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="h-20" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="h-20" alt="React logo" />
        </a>
      </div>
      <h1 className="text-4xl font-bold">React Dungeon Crawler</h1>
      <p>Vite + React + TypeScript + Tailwind CSS</p>
      <button
        type="button"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button>
      <p className="text-slate-400">
        Edit <code>src/App.tsx</code> and save to test HMR.
      </p>
    </main>
  )
}

export default App
