import React, { useState } from "react";

/*
 TaskForm used for adding new tasks. Also reused for edit if needed (for simplification,
 the CardItem opens a small inline edit).
*/

const defaultForm = { title: "", description: "", priority: "Medium" };

function TaskForm({ onSubmit, initial = defaultForm, onCancel }) {
  const [form, setForm] = useState(initial);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Title is required");
    onSubmit({ title: form.title.trim(), description: form.description.trim(), priority: form.priority });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="input" />
      <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Description" className="input" />
      <select name="priority" value={form.priority} onChange={handleChange} className="select">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <div className="form-actions">
        <button type="submit" className="btn">Save</button>
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
      </div>
    </form>
  );
}

export default React.memo(TaskForm);
