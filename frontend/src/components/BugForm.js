import React, { useState } from "react";

function BugForm({ onBugAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bugData = { title, description, priority, status: "Open" };

    try {
      const res = await fetch("http://localhost:5000/api/bugs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bugData),
      });
      const savedBug = await res.json();
      setTitle(""); setDescription(""); setPriority("Low");
      onBugAdded(savedBug);
    } catch (err) { console.error(err); }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-6 flex flex-col gap-4 mb-6">
      <h2 className="text-xl font-bold text-gray-700">Report a Bug</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Bug Title" className="border rounded p-2"/>
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" className="border rounded p-2"/>
      <select value={priority} onChange={e => setPriority(e.target.value)} className="border rounded p-2">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button className="bg-blue-500 text-white rounded-lg px-4 py-2 font-semibold hover:bg-blue-600 transition">Add Bug</button>
    </form>
  );
}

export default BugForm;
