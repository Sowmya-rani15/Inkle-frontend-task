import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function EditModal({ row, onClose, onSave, countries }) {
  const [form, setForm] = useState({
    name: row.name || "",
    country: row.country || "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm({
      name: row.name || "",
      country: row.country || "",
    });
  }, [row]);

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSave(form);
    } catch (err) {
      setError("Failed to save");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white dark:bg-[#111214] rounded-2xl shadow-xl w-full max-w-lg border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Edit Customer</h2>
          <button onClick={onClose}>
            <X size={24} className="text-gray-500 dark:text-gray-300" />
          </button>
        </div>

        <div className="space-y-5">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Name <span className="text-red-500">*</span></label>
            <input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter name"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-[#FAFAFA] dark:bg-[#0f0f11] dark:text-gray-200 focus:ring-2 focus:ring-purple-600 outline-none"
            />
            {error && <p className="text-red-600 text-sm">{error}</p>}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Country</label>
            <select
              value={form.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-[#FAFAFA] dark:bg-[#0f0f11] dark:text-gray-200 focus:ring-2 focus:ring-purple-600 outline-none"
            >
              <option value="">Select country</option>
              {countries.map((c) => (
                <option key={c.id} value={c.name ?? c.country}>
                  {c.name ?? c.country}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#0b0b0c] transition" disabled={saving}>
            Cancel
          </button>
          <button onClick={handleSubmit} className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-60" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
