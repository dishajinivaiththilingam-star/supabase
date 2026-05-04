

import { useEffect, useState } from "react";
import { supabase } from "./config/supabaseClient";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  // ✅ FETCH
  async function fetchStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*");

    if (error) {
      console.log("Fetch error:", error);
    } else {
      setStudents(data || []);
    }
  }

  // 🗑 DELETE (FIXED)
  async function deleteStudent(id) {
    const ok = window.confirm("Are you sure you want to delete?");
    if (!ok) return;

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Delete error:", error);
    } else {
      fetchStudents();
    }
  }

  // ✏️ UPDATE (FIXED - safer)
  async function updateStudent() {
    const { id, name, description, rating } = editing;

    const { error } = await supabase
      .from("students")
      .update({
        name,
        description,
        rating: Number(rating), // important fix
      })
      .eq("id", id);

    if (error) {
      console.log("Update error:", error);
    } else {
      setEditing(null);
      fetchStudents();
    }
  }

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      
      {/* CARD LIST */}
      {students.map((s) => (
        <div key={s.id} style={cardStyle}>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <p>{"⭐".repeat(s.rating)}</p>

          <button onClick={() => setEditing({ ...s })}>
            ✏️ Edit
          </button>

          <button onClick={() => deleteStudent(s.id)}>
            🗑 Delete
          </button>
        </div>
      ))}

      {/* EDIT MODAL */}
      {editing && (
        <div style={modalStyle}>
          <h3>Edit Student</h3>

          <input
            value={editing.name}
            onChange={(e) =>
              setEditing({ ...editing, name: e.target.value })
            }
          />

          <input
            value={editing.description}
            onChange={(e) =>
              setEditing({ ...editing, description: e.target.value })
            }
          />

          <input
            type="number"
            min="1"
            max="5"
            value={editing.rating}
            onChange={(e) =>
              setEditing({
                ...editing,
                rating: e.target.value,
              })
            }
          />

          <br /><br />

          <button onClick={updateStudent}>💾 Save</button>
          <button onClick={() => setEditing(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}

// 🎨 UI STYLES
const cardStyle = {
  background: "#1e1e1e",
  color: "white",
  padding: "15px",
  borderRadius: "10px",
  width: "200px",
};

const modalStyle = {
  position: "fixed",
  top: "30%",
  left: "40%",
  background: "#333",
  padding: "20px",
  borderRadius: "10px",
  color: "white",
};








