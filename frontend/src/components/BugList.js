import React, { useState } from "react";

function BugList({ bugs, onStatusChange }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("Low");

  const bugStatuses = [
    "New",
    "Open",
    "Assigned",
    "In Progress",
    "Fixed/Resolved",
    "Verified/Closed",
    "Reopened",
    "Deferred",
    "Duplicate",
    "Cannot Reproduce",
  ];

  const handleEditClick = (bug) => {
    setEditingId(bug._id);
    setEditTitle(bug.title);
    setEditDescription(bug.description);
    setEditPriority(bug.priority);
  };

  const handleSave = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/bugs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle, description: editDescription, priority: editPriority }),
      });
      setEditingId(null);
      onStatusChange();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bug?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/bugs/${id}`, { method: "DELETE" });
      if (res.ok) onStatusChange();
      else console.error("Failed to delete bug");
    } catch (err) { console.error(err); }
  };

  const handleStatusChange = async (bug, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/bugs/${bug._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      onStatusChange();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {bugs.map(bug => (
        <div key={bug._id} className="border rounded p-4 shadow hover:shadow-lg transition">
          {editingId === bug._id ? (
            <>
              <input
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                className="border rounded p-1 mb-2 w-full"
              />
              <textarea
                value={editDescription}
                onChange={e => setEditDescription(e.target.value)}
                className="border rounded p-1 mb-2 w-full"
              />
              <select
                value={editPriority}
                onChange={e => setEditPriority(e.target.value)}
                className="border rounded p-1 mb-2 w-full"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <div className="flex gap-2 mt-2">
                <button onClick={() => handleSave(bug._id)} className="bg-green-500 text-white px-2 py-1 rounded">Save</button>
                <button onClick={() => setEditingId(null)} className="bg-gray-400 text-white px-2 py-1 rounded">Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h3 className="font-bold text-lg">{bug.title}</h3>
              <p>{bug.description}</p>
              <p className={`font-semibold ${bug.priority === "High" ? "text-red-500" : bug.priority === "Medium" ? "text-yellow-500" : "text-green-500"}`}>{bug.priority}</p>
              
              {/* Dropdown for Status */}
              <select
                value={bug.status}
                onChange={(e) => handleStatusChange(bug, e.target.value)}
                className="border rounded p-1 mt-2"
              >
                {bugStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>

              <div className="flex gap-2 mt-2">
                <button onClick={() => handleEditClick(bug)} className="bg-yellow-400 text-white px-2 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(bug._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default BugList;
