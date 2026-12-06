"use client";

import { useState } from "react";

function Title() {
  console.log("Rendering Title component");
  return <h1 className="mb-8 text-center text-4xl font-bold">Render Lab</h1>;
}

function Counter({ value }: { value: number }) {
  console.log("Rendering Counter component with value:", value);
  return <p className="mb-8 text-center text-2xl">Count: {value}</p>;
}

export default function Page() {
  const [count, setCount] = useState(0);
  console.log("Rendering Page component with count:", count);

  // Three separate updates: each updater receives the result of the previous one, so this adds 3.
  // (With setCount(count + 1) all three would read this render's snapshot and add only 1.)
  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <Title />
      <Counter value={count} />
      <button
        className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        onClick={() => setCount((c) => c + 1)}
      >
        Increment +1
      </button>
      <button
        className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        onClick={addThree}
      >
        Add Three
      </button>
    </main>
  );
}
