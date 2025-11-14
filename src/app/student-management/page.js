"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "", course: "" });
  const [editingId, setEditingId] = useState(null);
  const router = useRouter();

  // ✅ Authentication check
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "master") {
      router.push("/welcome");
      return;
    }

    // Load from localStorage (mock)
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, [router]);

  // ✅ Save to localStorage helper
  const saveToLocal = (updated) => {
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  // ✅ Add or update student
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.age || !form.course) {
      alert("Please fill all fields!");
      return;
    }

    if (editingId) {
      const updated = students.map((s) =>
        s.id === editingId ? { ...form, id: editingId } : s
      );
      saveToLocal(updated);
      setEditingId(null);
    } else {
      const newStudent = { ...form, id: Date.now().toString() };
      saveToLocal([...students, newStudent]);
    }
    setForm({ name: "", email: "", age: "", course: "" });
  };

  // ✅ Delete student
  const handleDelete = (id) => {
    if (confirm("Delete this student?")) {
      const updated = students.filter((s) => s.id !== id);
      saveToLocal(updated);
    }
  };

  // ✅ Edit student
  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Clear all
  const handleClearAll = () => {
    if (confirm("This will delete all records. Continue?")) {
      saveToLocal([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-blue-800 drop-shadow">
          🎓 Student Management
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => router.push("/dashboard/master")}
            className="bg-gray-100 border border-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            ← Back to Dashboard
          </button>
          <button
            onClick={handleClearAll}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 mb-10 border border-blue-100"
      >
        <h2 className="text-2xl font-semibold text-blue-700 mb-6">
          {editingId ? "✏️ Edit Student" : "➕ Add New Student"}
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div>
            <label className="block text-gray-600 font-medium mb-2">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-2">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-2">Course</label>
            <input
              type="text"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-4">
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ name: "", email: "", age: "", course: "" });
              }}
              className="px-5 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            {editingId ? "Update" : "Add Student"}
          </button>
        </div>
      </form>

      {/* Table Section */}
      <div className="bg-white shadow-xl rounded-2xl p-6 border border-blue-100">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">📋 Students List</h2>
        {students.length === 0 ? (
          <p className="text-gray-600 text-center py-10">No students added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Age</th>
                  <th className="p-3 text-left">Course</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-3">{s.name}</td>
                    <td className="p-3 text-gray-600">{s.email}</td>
                    <td className="p-3 text-gray-600">{s.age}</td>
                    <td className="p-3 text-gray-600">{s.course}</td>
                    <td className="p-3 flex gap-3">
                      <button
                        onClick={() => handleEdit(s)}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
