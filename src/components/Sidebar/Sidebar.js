import React from "react";
import "./Sidebar.css";

function Sidebar({ groups, onGroupSelect, onAddGroup }) {
  return (
    <div className="sidebar">
      {/* Sticky Header */}
      <h2 className="sidebarTitle">Pocket Notes</h2>

      {/* Scrollable Group List */}
      <div className="groupList">
        {groups.map((g) => (
          <div
            key={g.id}
            className="groupItem"
            onClick={() => onGroupSelect(g)}
          >
            <div
              className="groupIcon"
              style={{ backgroundColor: g.color }}
            >
              {g.initials}
            </div>
            <div className="groupName">{g.name}</div>
          </div>
        ))}
      </div>

      {/* Sticky Add Group Button */}
      <button className="addGroupBtn" onClick={onAddGroup}>
        +
      </button>
    </div>
  );
}

export default Sidebar;
