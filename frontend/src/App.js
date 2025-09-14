import React, { useEffect, useState } from "react";
import BugForm from "./components/BugForm";
import BugList from "./components/BugList";

function App() {
  const [bugs, setBugs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

  const fetchBugs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bugs");
      const data = await res.json();
      setBugs(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchBugs(); }, []);

  const handleBugAdded = (newBug) => setBugs(prev => [newBug, ...prev]);
  const handleRefresh = () => fetchBugs();

  const filteredBugs = bugs
    .filter(bug => statusFilter === "All" || bug.status === statusFilter)
    .filter(bug => priorityFilter === "All" || bug.priority === priorityFilter)
    .filter(bug => 
      (bug.title || "").toLowerCase().includes(searchText.toLowerCase()) ||
      (bug.description || "").toLowerCase().includes(searchText.toLowerCase())
    );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🐞 Bug Tracker</h1>

      <div className="flex gap-4 mb-4 flex-wrap justify-center">
        <input type="text" placeholder="Search bugs..."
          value={searchText} onChange={e => setSearchText(e.target.value)}
          className="border rounded p-2 flex-1 min-w-[200px]" />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border rounded p-2">
          <option>All</option>
          <option>New/Open</option>
          <option>Assigned</option>
          <option>In Progress</option>
          <option>Fixed/Resolved</option>
          <option>Verified/Closed</option>
          <option>Reopened</option>
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="border rounded p-2">
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <BugForm onBugAdded={handleBugAdded} />
      <BugList bugs={filteredBugs} onStatusChange={handleRefresh} />
    </div>
  );
}

export default App;
