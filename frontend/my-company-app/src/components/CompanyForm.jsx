import { useState, useEffect } from "react";
import { createCompany, updateCompany } from "../api/api";

export default function CompanyForm({ editing, onSaved, onCancel }) {
  const blank = {
    company_name: "",
    email_id: "",
    company_code: "",
    website: "",
  };

  const [form, setForm] = useState(blank);

  // Load the editing data into form
  useEffect(() => {
    if (editing) setForm(editing);
    else setForm(blank);
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing) {
      await updateCompany(editing.id, form);
    } else {
      await createCompany(form);
    }

    onSaved(); // refresh list
    setForm(blank); // reset form

    if (onCancel) onCancel();
  };

  return (
    <form
      className="p-4 bg-white shadow-md rounded mb-4"
      onSubmit={handleSubmit}
    >
      <h2 className="font-bold text-xl mb-3">
        {editing ? "Edit Company" : "Add New Company"}
      </h2>

      <input
        className="border p-2 w-full mb-2"
        placeholder="Company Name (min 5 characters)"
        value={form.company_name}
        onChange={(e) =>
          setForm({ ...form, company_name: e.target.value })
        }
        required
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Email"
        value={form.email_id}
        onChange={(e) => setForm({ ...form, email_id: e.target.value })}
        required
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Company Code (optional)"
        value={form.company_code}
        onChange={(e) => setForm({ ...form, company_code: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Website (optional)"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
      />

      <div className="flex gap-2 mt-2">
        <button className="px-4 py-2 bg-green-600 text-white rounded">
          {editing ? "Update" : "Create"}
        </button>

        {editing && (
          <button
            className="px-4 py-2 bg-gray-600 text-white rounded"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
