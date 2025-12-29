"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function AttemptTestPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch test
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchTest = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tests/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          setTest(null);
          return;
        }

        setTest(data);
      } catch (error) {
        setTest(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTest();
  }, [id, router]);

  // 🔹 Select answer
  const handleSelect = (qIndex, oIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [qIndex]: oIndex,
    }));
  };

  // 🔹 SUBMIT TEST (FINAL SCORING)
  const handleSubmit = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/results/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            testId: test._id,
            answers,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Submission failed");
        return;
      }

      // Save result & redirect
      localStorage.setItem("result", JSON.stringify(data));
      router.push("/result");
    } catch (error) {
      alert("Something went wrong");
    }
  };

  /* ================= SAFE RENDERING ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading test...</p>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-red-600">Test not found</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {test.title}
        </h1>

        {test.questions.map((q, qIndex) => (
          <div key={q._id} className="mb-6 border-b pb-4">
            <h2 className="font-semibold mb-3 text-gray-800">
              Q{qIndex + 1}. {q.question}
            </h2>

            {q.options.map((opt, oIndex) => (
              <label
                key={oIndex}
                className="flex items-center gap-2 mb-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name={`q-${qIndex}`}
                  checked={answers[qIndex] === oIndex}
                  onChange={() => handleSelect(qIndex, oIndex)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          Submit Test
        </button>
      </div>
    </main>
  );
}
