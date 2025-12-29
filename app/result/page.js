"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const [result, setResult] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("result");

    if (!stored) {
      router.push("/tests");
      return;
    }

    setResult(JSON.parse(stored));
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading result...
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow text-center w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4">Result</h1>

        <p className="text-lg">
          Total Questions:{" "}
          <span className="font-semibold">
            {result.totalQuestions}
          </span>
        </p>

        <p className="text-lg mt-2">
          Correct Answers:{" "}
          <span className="font-semibold">
            {result.correctAnswers}
          </span>
        </p>

        <p className="text-2xl font-bold text-green-600 mt-4">
          Score: {result.score}
        </p>

        <button
          onClick={() => {
            localStorage.removeItem("result");
            router.push("/tests");
          }}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Back to Tests
        </button>
      </div>
    </main>
  );
}
