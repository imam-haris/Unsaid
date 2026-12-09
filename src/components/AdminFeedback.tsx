"use client";

import React, { useEffect, useState } from 'react';

interface Feedback {
  id: string;
  message: string;
  createdAt: string;
}

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await fetch('/api/admin/feedback', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          console.log("Feedbacks received:", data.feedbacks);
          setFeedbacks(data.feedbacks || []);
        } else {
          console.error("API Error:", res.status);
        }
      } catch (error) {
        console.error("Error fetching feedback:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  if (loading) return <div>Loading feedback...</div>;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Message</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {feedbacks.length === 0 ? (
            <tr>
              <td colSpan={2} className="px-6 py-4 text-center text-gray-500">No feedback submitted yet.</td>
            </tr>
          ) : (
            feedbacks.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 break-words max-w-xl">
                  {item.message}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
