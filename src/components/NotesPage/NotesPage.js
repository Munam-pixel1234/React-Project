import React, { useState } from "react";
import "./NotesPage.css";

function NotesPage({ group, addNote, onBack }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      addNote(group.id, text);
      setText("");
    }
  };

  return (
    <div className="notesSection">
      {/* Header */}
      <div className="notesHeader">
        <button className="backBtn" onClick={onBack}>←</button>
        <div className="headerIcon" style={{ backgroundColor: group.color }}>
          {group.initials}
        </div>
        <div className="headerTitle">{group.name}</div>
      </div>

      {/* Notes Display */}
      <div className="notesArea">
        {group.notes.map((n) => (
          <div className="noteCard" key={n.id}>
            <div className="noteText">{n.text}</div>
            <div className="noteFooter">
              {n.date} • {n.time}
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="messageBoxContainer">
        <div className="messageBox">
          <textarea
            placeholder="Enter your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
          <button
            className={`sendBtn ${text.trim() ? "enabled" : ""}`}
            onClick={handleSend}
            disabled={!text.trim()}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotesPage;
