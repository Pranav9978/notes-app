import { useEffect, useState } from "react";
import "./NotesApp.css";

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    const savedTheme = localStorage.getItem("theme");
    setNotes(savedNotes);
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addOrUpdateNote = () => {
    if (!text.trim()) return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, content: text } : note
        )
      );
      setEditId(null);
    } else {
      setNotes([...notes, { id: Date.now(), content: text }]);
    }
    setText("");
  };

  const editNote = (note) => {
    setText(note.content);
    setEditId(note.id);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) =>
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`notes-wrapper ${darkMode ? "dark" : ""}`}>
      <div className="notes-container">
        <div className="header">
          <h2>📝 Notes App</h2>
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

       

        <textarea
          placeholder="Write your note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="add-btn" onClick={addOrUpdateNote}>
          {editId ? "Update Note" : "Add Note"}
        </button>

        <div className="notes-list">
          {filteredNotes.length === 0 && <p>No notes found</p>}

          {filteredNotes.map((note) => (
            <div className="note-card" key={note.id}>
              <p>{note.content}</p>
              <div className="actions">
                <button onClick={() => editNote(note)}>✏️</button>
                <button onClick={() => deleteNote(note.id)}>❌</button>
              </div>
            </div>
          ))}
        </div>

 <div className="developer">
  <p>
    Developed by{" "}
    <a
      href="https://pranav-portfolio-theta.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <b>Pranav Khegade</b>
    </a>
  </p>
</div>

      </div>

   

    </div>
  );
}
