"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateTestPage() {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
    },
  ]);

  const router = useRouter();

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = value;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Unauthorized");
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ title, questions }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to create test");
        return;
      }

      alert("Test created successfully 🎉");
      setTitle("");
      setQuestions([
        { question: "", options: ["", "", "", ""], correctAnswer: 0 },
      ]);
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Create Test
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Admin Panel – Add new assessment
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Test Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Test Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="JavaScript Basics"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Questions */}
          {questions.map((q, qIndex) => (
            <div
              key={qIndex}
              className="border border-gray-300 rounded-xl p-5 bg-gray-50"
            >
              <h3 className="font-semibold text-gray-800 mb-3">
                Question {qIndex + 1}
              </h3>

              <input
                type="text"
                value={q.question}
                onChange={(e) =>
                  handleQuestionChange(qIndex, e.target.value)
                }
                placeholder="Enter question"
                className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg bg-white"
              />

              {q.options.map((opt, oIndex) => (
                <div key={oIndex} className="flex items-center gap-3 mb-2">
                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={q.correctAnswer === oIndex}
                    onChange={() =>
                      handleCorrectAnswer(qIndex, oIndex)
                    }
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) =>
                      handleOptionChange(
                        qIndex,
                        oIndex,
                        e.target.value
                      )
                    }
                    placeholder={`Option ${oIndex + 1}`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
                  />
                </div>
              ))}

              <p className="text-xs text-gray-500 mt-2">
                Select correct option using radio button
              </p>
            </div>
          ))}

          {/* Buttons */}
          <button
            type="button"
            onClick={addQuestion}
            className="w-full py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-medium"
          >
            + Add Another Question
          </button>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold
            hover:bg-blue-700 transition"
          >
            Create Test
          </button>
        </form>
      </div>
    </main>
  );
}
