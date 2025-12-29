"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function TestsPage() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchTests = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tests`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          router.push("/login");
          return;
        }

        setTests(data);
      } catch (err) {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading tests...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Available Tests
        </h1>

        {tests.length === 0 ? (
          <p className="text-gray-500">No tests available</p>
        ) : (
          <div className="space-y-4">
            {tests.map((test) => (
              <div
                key={test._id}
                className="bg-white border rounded-lg p-5 shadow flex justify-between items-center"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {test.title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Created on{" "}
                    {new Date(test.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <button
                  onClick={() => router.push(`/tests/${test._id}`)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Attempt
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
