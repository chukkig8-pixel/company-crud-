import CompanyList from "./components/CompanyList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Company Manager</h1>
      <CompanyList />
    </div>
  );
}

export default App;
