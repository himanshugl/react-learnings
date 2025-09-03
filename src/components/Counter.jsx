import {useState} from 'react'

const Counter = () => {

    const [count, setCount] = useState(0)
    const [toggle, setToggle] = useState(true)

    const increment = () => {

        setCount(count + 1)

    }

    const decrement = () => {

        setCount(count - 1)

    }

    const handleClick = () => {
        setToggle(!toggle)
    }

    return (
        <div>
           <h1>Counter: {count}</h1>
           { toggle ? <button onClick={increment}>Increment</button>
            : <button onClick={decrement}>Decrement</button>
    }
    <button onClick={handleClick}>Toggle</button>
        </div>
    )

}

export default Counter;