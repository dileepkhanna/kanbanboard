import React from "react";

/*
 Header: search input, priority filter, and theme toggle.
*/

function Header({ theme, onToggleTheme, searchQuery, setSearchQuery, priorityFilter, setPriorityFilter }) {
  return (
    <header className="header">
      <h1 className="app-title"> Kanban Board</h1>
      <div className="controls">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks by title or description..."
          className="input"
        />
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="select">
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button onClick={onToggleTheme} className="btn">
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </header>
  );
}

export default React.memo(Header);
