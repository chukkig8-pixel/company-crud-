export default function CompanyCard({ company, onEdit, onDelete }) {
  return (
    <div className="p-4 border rounded flex justify-between items-center shadow-sm bg-white">
      <div>
        <h2 className="font-bold text-lg">{company.company_name}</h2>
        <p className="text-sm">{company.email_id}</p>
        <p className="text-sm">
          Code: {company.company_code || "—"} | Website:{" "}
          {company.website || "—"}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="px-3 py-1 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
