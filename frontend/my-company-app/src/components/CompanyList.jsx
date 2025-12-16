import { useEffect, useState } from "react";
import { getCompanies, deleteCompany } from "../api/api";
import CompanyCard from "./CompanyCard";
import CompanyForm from "./CompanyForm";

export default function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [editing, setEditing] = useState(null);

  // Load company data
  const loadData = async () => {
    const res = await getCompanies();
    setCompanies(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this company?")) {
      await deleteCompany(id);
      loadData();
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      <CompanyForm
        editing={editing}
        onSaved={loadData}
        onCancel={() => setEditing(null)}
      />

      {companies.length === 0 && (
        <p className="text-center text-gray-600">No companies found.</p>
      )}

      {companies.map((c) => (
        <CompanyCard
          key={c.id}
          company={c}
          onEdit={() => setEditing(c)}
          onDelete={() => handleDelete(c.id)}
        />
      ))}
    </div>
  );
}
