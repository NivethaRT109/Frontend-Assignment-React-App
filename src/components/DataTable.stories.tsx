import type { Meta, StoryObj } from '@storybook/react'
import { DataTable, type Column } from './DataTable'
import { fn } from '@storybook/test'
type Person = { id: string; name: string; country: string; age: number }

const meta = {
  title: 'Components/DataTable',
  component: DataTable<Person>,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Data table with sorting, selection, and loading/empty states.' } },
  },
  tags: ['autodocs'],
  args: {
    onRowSelect: fn(),   
  }
} satisfies Meta<typeof DataTable<Person>>
export default meta
type Story = StoryObj<typeof meta>

const data: Person[] = [
  { id: '1', name: 'Aisha', country: 'India', age: 28 },
  { id: '2', name: 'Ravi', country: 'India', age: 34 },
  { id: '3', name: 'Sara', country: 'UAE', age: 22 },
  { id: '4', name: 'Liu', country: 'China', age: 30 },
]

const columns: Column<Person>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'country', header: 'Country', sortable: true },
  { key: 'age', header: 'Age', sortable: true },
]

export const Default: Story = {
  args: {
    data,
    columns,
    rowKey: (r) => r.id,
  }
}

export const Loading: Story = {
  args: {
    data: [],
    columns,
    rowKey: (r) => r.id,
    loading: true,
  }
}

export const Empty: Story = {
  args: {
    data: [],
    columns,
    rowKey: (r) => r.id,
  }
}

export const SelectableMultiple: Story = {
  args: {
    data,
    columns,
    rowKey: (r) => r.id,
    selectable: true,
    selectionMode: 'multiple',
  }
}

export const SelectableSingle: Story = {
  args: {
    data,
    columns,
    rowKey: (r) => r.id,
    selectable: true,
    selectionMode: 'single',
  }
}
