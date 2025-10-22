"use client";

import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { increment, decrement } from "@/redux/slice/counter/index"

export default function Counter() {
  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
}