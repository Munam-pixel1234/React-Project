import React, { useState } from "react";
import "./AddGroupModal.css";

const colors = ["#B38BFA", "#FF79F2", "#43E6FC", "#F19576", "#0047FF", "#6691FF"];

function AddGroupModal({ onCreate }) {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  return (
    <div className="modalOverlay">
      <div className="modal">
        <h3>Create New group</h3>

        <div className="formRow">
          <label>Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>

        <div className="formRow">
          <label>Choose colour</label>
          <div className="colorOptions">
            {colors.map((c, i) => (
              <div
                key={i}
                className={`colorCircle ${selectedColor === c ? "selected" : ""}`}
                style={{ backgroundColor: c }}
                onClick={() => setSelectedColor(c)}
              ></div>
            ))}
          </div>
        </div>

        <div className="modalActions">
          <button
            className="createBtn"
            onClick={() => {
              if (groupName && selectedColor) onCreate(groupName, selectedColor);
            }}
            disabled={!groupName || !selectedColor}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddGroupModal;
