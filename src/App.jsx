
import "./app.css"
import { useState } from "react"

function App() {
  const [count, setcount] = useState(10)

  function increment() {

    setcount(count + 5)
  }
  function decrement() {

    setcount(count - 5)
  }

    return (
      <>
        <h1>Today we have to make increment and decrement counter</h1>
        <p>Muhammad Naveed </p>
        <h2>{count}</h2>

        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
      </>

    )
  }

  export default App;