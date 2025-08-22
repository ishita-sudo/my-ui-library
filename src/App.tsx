import DarkModeToggle from "./components/DArkModeToggle";
import { DataTable } from "./components/DataTable/DataTable";
import type { Column } from "./components/DataTable/DataTable";
import { InputField } from "./components/InputField/InputField";
import  { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
  { key: "role", title: "Role", dataIndex: "role" },
];

const data: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Editor" },
];

function App() {
  const [search, setSearch] = useState("");

  return (
    <div  className="bg-white text-black p-6 rounded-lg h-[100vh] flex  flex-col  justify-center items-center ">
      <h1 className="text-3xl font-bold mb-4">Demo DataTable</h1>
      <DarkModeToggle/>
      <InputField
        label="Search"
        placeholder="Type to search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="md"
        variant="outlined"
      />
      <div className="mt-4">
        <DataTable<User>
          data={data}
          columns={columns}
          selectable
          onRowSelect={(rows) => console.log("Selected:", rows)}
        />
      </div>
    </div>
  );
}
export default App