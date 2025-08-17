import React from 'react'
import { InputField } from './components/InputField'
import { DataTable, type Column } from './components/DataTable'

type Person = { id: string; name: string; role: string; age: number }

const data: Person[] = [
  { id: "1", name: "Aarav", role: "Engineer", age: 27 },
  { id: "2", name: "Diya", role: "Designer", age: 24 },
  { id: "3", name: "Karthik", role: "Manager", age: 31 },
]

const columns: Column<Person>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "role", header: "Role", sortable: true },
  { key: "age", header: "Age", sortable: true },
]

export function App() {
  const [value, setValue] = React.useState('')
  return (
    <div className="min-h-screen p-6 space-y-10 text-gray-900 dark:text-gray-100">
      <div className="max-w-md space-y-3">
        <h1 className="text-2xl font-semibold">InputField demo</h1>
        <InputField
          label="Your name"
          placeholder="Type here..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="This is a helper text"
          variant="outlined"
          size="md"
          clearable
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">DataTable demo</h2>
        <DataTable<Person>
          data={data}
          columns={columns}
          selectable
          rowKey={(row) => row.id}
          onRowSelect={(rows) => console.log('Selected rows', rows)}
        />
      </div>
    </div>
  )
}
