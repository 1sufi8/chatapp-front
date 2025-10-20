import { useState } from "react";
import toast from "react-hot-toast";

function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", rating: 0 });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.name || !form.email || !form.message || form.rating < 1 || form.rating > 5) {
      toast.error("Please fill out all fields correctly.");
      return;
    }

    try {
      await fetch("http://localhost:8080/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      toast.success("Your message is submitted!");
      setForm({ name: "", email: "", message: "", rating: 0 });
    } catch (error) {
      toast.error("Failed to submit feedback. Try again later.");
    }
  };

  return (
    <div className='flex items-center justify-center'>
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow-lg space-y-4">
          <div className="flex items-center justify-center">
             <p className="text-2xl font-medium font-serif">
              Feedback Form
            </p>
          </div>
          <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className='w-full dark:bg-slate-600 rounded px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500' />
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}     className='w-full dark:bg-slate-600 rounded px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500'/>
          <textarea placeholder="Your feedback" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}     className='w-full dark:bg-slate-600 rounded px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500'></textarea>
          <input type="number" min="1" max="5" placeholder="Rating (1-5)" value={form.rating} onChange={e => setForm({ ...form, rating: parseInt    (e.target.value) })} className='w-full dark:bg-slate-600 rounded px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500' />
          <button type="submit" className="dark:bg-blue-500 dark:hover:bg-blue-700 rounded text-white px-4 py-2">Submit</button>
          <div className=" flex items-center justify-center p-3 cursor-pointer text-white hover:text-amber-400 hover:drop-shadow-[0_0_6px_rgb(0,212,255)] transition duration-300">
            <a href="/results">View Feedback</a>
          </div>
        </form>
    </div>
  );
}

export default FeedbackForm;
