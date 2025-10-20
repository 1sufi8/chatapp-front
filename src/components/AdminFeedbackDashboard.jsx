import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminFeedbackDashboard = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/feedback')

      .then(res => {
        console.log("Feedback Response:", res.data); // ✅ Should log an array
        if (Array.isArray(res.data)) {
          setFeedbackList(res.data); // ✅ Save to state
        } else {
          throw new Error("Expected array but got something else");
        }
      })
      .catch(err => {
        console.error("Error fetching feedback", err);
        setError("Failed to load feedback.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <div className="text-gray-500 p-4">Loading feedback...</div>;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Feedback Dashboard</h2>
      {feedbackList.length === 0 ? (
        <p>No feedback available.</p>
      ) : (
        <div className="space-y-4">
          {feedbackList.map((fb, index) => (
            <div key={index} className="p-4 border border-orange-500 rounded dark:bg-slate-800">
              <p><strong>Name:</strong> {fb.name}</p>
              <p><strong>Email:</strong> {fb.email}</p>
              <p><strong>Message:</strong> {fb.message}</p>
              <p><strong>Rating:</strong> {fb.rating}</p>     
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminFeedbackDashboard;
