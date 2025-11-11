import React, { useState, useEffect } from "react";
import welcomeImage from "./assets/welcome.png";
import lockIcon from "./assets/lock.png";

import Sidebar from "./components/Sidebar/Sidebar";
import NotesPage from "./components/NotesPage/NotesPage";
import AddGroupModal from "./components/AddGroupModal/AddGroupModal";

import "./App.css";

// --------------------------------------------------------
// Function to generate group initials
// --------------------------------------------------------
function getGroupInitials(name) {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  } else {
    return words
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }
}

// --------------------------------------------------------
// Main App Component
// --------------------------------------------------------
function App() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);

  //  Load data from localStorage on first render and filter out old data
  useEffect(() => {
    const cutoffDate = new Date("2025-11-05T00:00:00"); // filter start date
    const savedGroups = localStorage.getItem("pocket-notes-groups");

    if (savedGroups) {
      const parsed = JSON.parse(savedGroups);

      // Keep only groups created after 5 Nov 2025
      const filtered = parsed.filter((g) => {
        const groupDate = new Date(g.createdDate || 0);
        return groupDate >= cutoffDate;
      });

      // Filter notes inside each group as well
      const cleanGroups = filtered.map((g) => ({
        ...g,
        notes: g.notes
          ? g.notes.filter((n) => new Date(n.createdDate || 0) >= cutoffDate)
          : [],
      }));

      setGroups(cleanGroups);
      localStorage.setItem("pocket-notes-groups", JSON.stringify(cleanGroups));
    }
  }, []);

  //  Save to localStorage whenever groups change
  useEffect(() => {
    localStorage.setItem("pocket-notes-groups", JSON.stringify(groups));
  }, [groups]);

  // --------------------------------------------------------
  // Add new group
  // --------------------------------------------------------
  const addGroup = (name, color) => {
    const trimmedName = name.trim();

    const isDuplicate = groups.some(
      (g) => g.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      alert("Group name already exists! Please choose a different name.");
      return;
    }

    const initials = getGroupInitials(trimmedName);
    const newGroup = {
      id: Date.now(),
      name: trimmedName,
      color,
      initials,
      notes: [],
      createdDate: new Date().toISOString(), // ✅ save creation date
    };

    setGroups([...groups, newGroup]);
    setShowModal(false);
  };

  // --------------------------------------------------------
  // Add a note to a group
  // --------------------------------------------------------
  const addNote = (groupId, text) => {
    const formatDate = (date) => {
      const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
      ];
      return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
    };

    const now = new Date();

    const updatedGroups = groups.map((g) =>
      g.id === groupId
        ? {
            ...g,
            notes: [
              ...g.notes,
              {
                id: Date.now(),
                text,
                date: formatDate(now),
                time: now.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                }),
                createdDate: now.toISOString(), // ✅ save creation date for note
              },
            ],
          }
        : g
    );

    setGroups(updatedGroups);
  };

  // --------------------------------------------------------
  // Handle back (mobile)
  // --------------------------------------------------------
  const handleBack = () => {
    setSelectedGroup(null);
  };

  
  return (
    <div className="app">
      {/* Sidebar (hidden on mobile when a group is open) */}
      <div className={`sidebar-container ${selectedGroup ? "hide-sidebar" : ""}`}>
        <Sidebar
          groups={groups}
          onGroupSelect={(g) => setSelectedGroup(g)}
          onAddGroup={() => setShowModal(true)}
        />
      </div>

      {/* Notes Section */}
      <div className={`notes-container ${selectedGroup ? "show-notes" : ""}`}>
        {selectedGroup ? (
          <NotesPage
            group={groups.find((g) => g.id === selectedGroup.id)}
            addNote={addNote}
            onBack={handleBack}
          />
        ) : (
          <div className="mainEmpty">
            <img src={welcomeImage} alt="Welcome" className="welcomeImage" />
            <h1>Pocket Notes</h1>
            <p>
              Send and receive messages without keeping your phone online.
              <br />
              Use Pocket Notes on up to 4 linked devices and 1 mobile phone.
            </p>
            <div className="encryptionInfo">
              <img src={lockIcon} alt="Lock" className="lockIcon" />
              <p>end-to-end encrypted</p>
            </div>
          </div>
        )}
      </div>

      {/* Add Group Modal */}
      {showModal && (
        <AddGroupModal
          onClose={() => setShowModal(false)}
          onCreate={addGroup}
        />
      )}
    </div>
  );
}

export default App;
