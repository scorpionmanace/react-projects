import { useState } from 'react'
import { Link } from 'react-router-dom'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import '../App.css'

export default function Home() {
    const [count, setCount] = useState(0)

    return (
        <div className="container">
            <div className="card">
                <div className="logos">
                    <a href="https://vitejs.dev" target="_blank" rel="noreferrer">
                        <img src={viteLogo} className="logo" alt="Vite logo" />
                    </a>
                    <a href="https://react.dev" target="_blank" rel="noreferrer">
                        <img src={reactLogo} className="logo react" alt="React logo" />
                    </a>
                </div>
                <h1>Welcome <br /> <span className="gradient-text">Home</span></h1>
                <p className="subtitle">Select a demo to explore:</p>

                <div className="interactions" style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '30px' }}>
                    <Link to="/infinite-scroll">
                        <button>Infinite Scroll</button>
                    </Link>
                    <Link to="/virtual-scroll">
                        <button>Virtual Scroll</button>
                    </Link>
                    <Link to="/react-hooks">
                        <button>React Hooks</button>
                    </Link>
                </div>

                <div className="interactions">
                    <button onClick={() => setCount((count) => count + 1)}>
                        Interactive Counter: {count}
                    </button>
                </div>

                <p className="read-the-docs">
                    Edit <code>src/pages/Home.tsx</code> to get started
                </p>
            </div>
        </div>
    )
}
