import { useState, useRef, useEffect, useMemo, useCallback, useReducer, createContext, useContext } from 'react'
import './ReactHooks.css'

// Context for example
const ThemeContext = createContext('dark')

function UseStateExample() {
    const [count, setCount] = useState(0)
    return (
        <div className="interactive-area">
            <p>Current Count: <span className="highlight">{count}</span></p>
            <div className="control-panel">
                <button onClick={() => setCount(c => c + 1)}>Increment</button>
                <button onClick={() => setCount(c => c - 1)}>Decrement</button>
            </div>
        </div>
    )
}

function UseEffectExample() {
    const [width, setWidth] = useState(window.innerWidth)

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className="interactive-area">
            <p>Window width: <span className="highlight">{width}px</span></p>
            <p className="hook-desc">Resize your window to see this update!</p>
        </div>
    )
}

function UseRefExample() {
    // Use Case 1: Mutable storage without re-renders
    const countRef = useRef(0)
    const [renderCount, setRenderCount] = useState(0)

    // Use Case 2: DOM Access
    const inputRef = useRef<HTMLInputElement>(null)

    const handleRefIncrement = () => {
        countRef.current += 1
        console.log(`Ref count is now: ${countRef.current}`)
        // Note: We don't call a setter, so no re-render happens immediately
    }

    const focusInput = () => {
        inputRef.current?.focus()
        inputRef.current?.style.setProperty('background-color', '#333')
        setTimeout(() => {
            inputRef.current?.style.removeProperty('background-color')
        }, 500)
    }

    return (
        <div className="interactive-area">
            <div className="demo-sub-section">
                <h3>1. Persistence vs Re-renders</h3>
                <p>Ref Value (persisted): <span className="highlight">{countRef.current}</span></p>
                <p>State Value (triggers render): <span className="highlight">{renderCount}</span></p>

                <div className="control-panel">
                    <button onClick={handleRefIncrement}>
                        Increment Ref (Watch Console)
                    </button>
                    <button onClick={() => setRenderCount(c => c + 1)}>
                        Increment State (Trigger Render)
                    </button>
                </div>
                <p className="hook-desc small">
                    Notice that clicking "Increment Ref" doesn't change the displayed number until you click "Increment State", which forces a re-render.
                </p>
            </div>

            <div className="demo-sub-section">
                <h3>2. DOM Access</h3>
                <div className="control-panel">
                    <input ref={inputRef} placeholder="I'm the target input" />
                    <button onClick={focusInput}>Focus Input</button>
                </div>
            </div>
        </div>
    )
}

function UseMemoExample() {
    const [number, setNumber] = useState(0)
    const [dark, setDark] = useState(false)

    // Expensive calculation simulation
    const doubleNumber = useMemo(() => {
        return slowFunction(number)
    }, [number])

    const themeStyles = {
        backgroundColor: dark ? '#333' : '#FFF',
        color: dark ? '#FFF' : '#333',
        padding: '10px',
        borderRadius: '4px'
    }

    return (
        <div className="interactive-area">
            <div className="control-panel">
                <input
                    type="number"
                    value={number}
                    onChange={e => setNumber(parseInt(e.target.value) || 0)}
                />
                <button onClick={() => setDark(prev => !prev)}>Change Theme</button>
            </div>
            <div style={themeStyles}>The doubled number is {doubleNumber}</div>
        </div>
    )
}

function slowFunction(num: number) {
    for (let i = 0; i < 10000000; i++) { } // Artificial delay
    return num * 2
}

// Reducer for useReducer
const initialState = { count: 0 }
function reducer(state: any, action: any) {
    switch (action.type) {
        case 'increment': return { count: state.count + 1 }
        case 'decrement': return { count: state.count - 1 }
        default: throw new Error()
    }
}

function UseReducerExample() {
    const [state, dispatch] = useReducer(reducer, initialState)
    return (
        <div className="interactive-area">
            <p>Count: {state.count}</p>
            <div className="control-panel">
                <button onClick={() => dispatch({ type: 'increment' })}>+</button>
                <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
            </div>
        </div>
    )
}

function UseCallbackExample() {
    const [count, setCount] = useState(0)
    const [dark, setDark] = useState(false)

    const getItems = useCallback(() => {
        return [count, count + 1, count + 2]
    }, [count])

    const themeStyles = {
        backgroundColor: dark ? '#333' : '#FFF',
        color: dark ? '#FFF' : '#333',
        padding: '10px',
        borderRadius: '4px',
        marginTop: '1rem'
    }

    return (
        <div className="interactive-area">
            <div className="control-panel">
                <button onClick={() => setCount(c => c + 1)}>Increment Count</button>
                <button onClick={() => setDark(prev => !prev)}>Toggle Theme</button>
            </div>
            <div style={themeStyles}>
                Items (derived from count): {getItems().join(', ')}
            </div>
            <p className="hook-desc small">
                The `getItems` function reference is stable unless `count` changes.
            </p>
        </div>
    )
}

function UseContextExample() {
    return (
        <ThemeContext.Provider value="dark">
            <Toolbar />
        </ThemeContext.Provider>
    )
}

function Toolbar() {
    return (
        <div>
            <ThemedButton />
        </div>
    )
}

function ThemedButton() {
    const theme = useContext(ThemeContext)
    return (
        <div style={{
            background: theme === 'dark' ? '#333' : '#EEE',
            color: theme === 'dark' ? '#FFF' : '#000',
            padding: '10px',
            borderRadius: '4px'
        }}>
            I am styled by context: {theme}
        </div>
    )
}

export default function ReactHooks() {
    const [activeHook, setActiveHook] = useState('useRef') // Default as requested

    const hooks = [
        {
            id: 'useState',
            name: 'useState',
            desc: 'Manage state in functional components',
            code: `const [count, setCount] = useState(0);

// Update state (triggers re-render)
<button onClick={() => setCount(count + 1)}>
  Count: {count}
</button>`
        },
        {
            id: 'useEffect',
            name: 'useEffect',
            desc: 'Perform side effects (data fetching, subscriptions)',
            code: `useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);
  
  // Cleanup function (runs on unmount)
  return () => window.removeEventListener('resize', handleResize);
}, []); // Empty array = run once on mount`
        },
        {
            id: 'useContext',
            name: 'useContext',
            desc: 'Share data without passing props',
            code: `// 1. Create Context
const ThemeContext = createContext('light');

// 2. Provide Context
<ThemeContext.Provider value="dark">
  <Toolbar />
</ThemeContext.Provider>

// 3. Consume Context
const theme = useContext(ThemeContext);`
        },
        {
            id: 'useRef',
            name: 'useRef',
            desc: 'Persist values without re-renders & Access DOM directly',
            code: `// 1. Persisting values (doesn't trigger render)
const countRef = useRef(0);
countRef.current += 1; // Updates immediately, no re-render

// 2. Accessing DOM elements
const inputRef = useRef(null);
// <input ref={inputRef} />
inputRef.current.focus(); // Direct DOM manipulation`
        },
        {
            id: 'useReducer',
            name: 'useReducer',
            desc: 'Complex state logic management',
            code: `const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
// dispatch({ type: 'increment' })`
        },
        {
            id: 'useCallback',
            name: 'useCallback',
            desc: 'Memoize callback functions',
            code: `const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]); // Only recreates if 'a' or 'b' changes`
        },
        {
            id: 'useMemo',
            name: 'useMemo',
            desc: 'Memoize expensive calculations',
            code: `const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]); // Only re-computes if 'a' or 'b' changes`
        },
    ]

    const renderActiveHook = () => {
        switch (activeHook) {
            case 'useState': return <UseStateExample />
            case 'useEffect': return <UseEffectExample />
            case 'useContext': return <UseContextExample />
            case 'useRef': return <UseRefExample />
            case 'useReducer': return <UseReducerExample />
            case 'useCallback': return <UseCallbackExample />
            case 'useMemo': return <UseMemoExample />
            default: return <UseRefExample />
        }
    }

    return (
        <div className="hooks-container">
            <h1 className="hooks-title">React Hooks Explorer</h1>

            <div className="hooks-nav">
                {hooks.map(hook => (
                    <button
                        key={hook.id}
                        className={`hook-btn ${activeHook === hook.id ? 'active' : ''}`}
                        onClick={() => setActiveHook(hook.id)}
                    >
                        {hook.name}
                    </button>
                ))}
            </div>

            <div className="hook-section">
                <div className="hook-header">
                    <h2 className="hook-name">{activeHook}</h2>
                    <span className="hook-desc"> - {hooks.find(h => h.id === activeHook)?.desc}</span>
                </div>

                <div className="demo-box">
                    <h4>Live Demo</h4>
                    {renderActiveHook()}
                </div>

                <div className="code-block">
                    <h4>Example Code</h4>
                    <pre>{hooks.find(h => h.id === activeHook)?.code}</pre>
                </div>
            </div>
        </div>
    )
}
