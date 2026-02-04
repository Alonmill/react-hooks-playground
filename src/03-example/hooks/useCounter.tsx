import { useState } from "react";

export const useCounter = (initial: number) => {
  const [counter, setCounter] = useState(initial);

  const increment = () => {
    setCounter(prev => {
        const number = prev + 1;
        return number;
    })
  }

  const decrement = () => {
    if (counter === 1) return;
    setCounter(prev => prev - 1)
  }

  return {
    counter,
    decrement,
    increment
  }
}
