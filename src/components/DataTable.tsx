import React from 'react'
import { cn } from '../utils/classnames'

export type Column<T> = {
  key: keyof T | string
  header: string
  accessor?: (row: T) => React.ReactNode
  
  sortable?: boolean
  sortAccessor?: (row: T) => any
  width?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  
  onRowSelect?: (selectedRows: T[]) => void
 
  rowKey: (row: T) => string | number
  
  selectionMode?: 'single' | 'multiple'
 
  emptyMessage?: string
  className?: string
}

type SortState<T> = { colIndex: number; dir: 'asc' | 'desc' } | null

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  rowKey,
  selectionMode = 'multiple',
  emptyMessage = 'No data to display.',
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState<T>>(null)
  const [selected, setSelected] = React.useState<Set<string | number>>(new Set())

  const keyToRow = React.useMemo(() => new Map(data.map((r) => [rowKey(r), r])), [data, rowKey])

  const sortedData = React.useMemo(() => {
    if (!sort) return data
    const col = columns[sort.colIndex]
    const getVal = (row: T) => {
      if (col.sortAccessor) return col.sortAccessor(row)
      if (col.accessor) return col.accessor(row) as any
      const k = col.key as keyof T
      return (row as any)[k]
    }
    const arr = [...data]
    arr.sort((a, b) => {
      const va = getVal(a)
      const vb = getVal(b)
      if (va == null && vb == null) return 0
      if (va == null) return -1
      if (vb == null) return 1
      if (typeof va === 'number' && typeof vb === 'number') return sort.dir === 'asc' ? va - vb : vb - va
      return sort.dir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va))
    })
    return arr
  }, [data, columns, sort])

  React.useEffect(() => {
    if (onRowSelect) {
      const rows = Array.from(selected).map((k) => keyToRow.get(k)!).filter(Boolean) as T[]
      onRowSelect(rows)
    }
  }, [selected, keyToRow, onRowSelect])

  function toggleSort(colIndex: number) {
    setSort((prev) => {
      if (!prev || prev.colIndex !== colIndex) return { colIndex, dir: 'asc' }
      return prev.dir === 'asc' ? { colIndex, dir: 'desc' } : null
    })
  }

  function toggleRow(id: string | number) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (selectionMode === 'single') {
        if (prev.has(id)) next.clear()
        else {
          next.clear()
          next.add(id)
        }
      } else {
        if (next.has(id)) next.delete(id)
        else next.add(id)
      }
      return next
    })
  }

  function toggleAll() {
    setSelected((prev) => {
      if (prev.size === sortedData.length) return new Set()
      return new Set(sortedData.map((r) => rowKey(r)))
    })
  }

  const tableRole = 'table'
  const theadRole = 'rowgroup'
  const rowRole = 'row'
  const cellRole = 'cell'
  const columnHeaderRole = 'columnheader'

  return (
    <div className={cn('w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800', className)}>
      <table role={tableRole} className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
        <thead role={theadRole} className="bg-gray-50 dark:bg-gray-900">
          <tr role={rowRole}>
            {selectable && (
              <th role={columnHeaderRole} scope="col" className="w-10 px-3 py-2">
                {selectionMode === 'multiple' && (
                  <input
                    aria-label="Select all rows"
                    type="checkbox"
                    className="h-4 w-4"
                    onChange={toggleAll}
                    checked={selected.size === sortedData.length && sortedData.length > 0}
                  />
                )}
              </th>
            )}
            {columns.map((c, i) => (
              <th
                key={String(c.key)}
                role={columnHeaderRole}
                scope="col"
                className={cn('px-4 py-2 text-left text-sm font-semibold text-gray-700 dark:text-gray-300', c.width && `w-[${c.width}]`)}
              >
                <button
                  type="button"
                  className={cn('inline-flex items-center gap-1', c.sortable ? 'cursor-pointer select-none' : 'cursor-default')}
                  onClick={() => c.sortable && toggleSort(i)}
                  aria-sort={
                    !c.sortable || !sort || sort.colIndex !== i ? 'none' : sort.dir === 'asc' ? 'ascending' : 'descending'
                  }
                >
                  {c.header}
                  {c.sortable && (
                    <span aria-hidden className="text-xs opacity-70">
                      {sort?.colIndex === i ? (sort.dir === 'asc' ? '▲' : '▼') : '↕'}
                    </span>
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-950">
          {loading ? (
            <tr role={rowRole}>
              <td className="px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-400" colSpan={columns.length + (selectable ? 1 : 0)}>
                <span className="inline-flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                  </svg>
                  Loading data...
                </span>
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr role={rowRole}>
              <td className="px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-400" colSpan={columns.length + (selectable ? 1 : 0)}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, idx) => {
              const key = rowKey(row)
              const isSelected = selectable && selected.has(key)
              return (
                <tr
                  key={String(key)}
                  role={rowRole}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault()
                      if (selectable) toggleRow(key)
                    }
                  }}
                  onClick={() => selectable && toggleRow(key)}
                  className={cn(
                    'hover:bg-gray-50 dark:hover:bg-gray-900 focus:bg-blue-50 dark:focus:bg-blue-950',
                    isSelected && 'bg-blue-50 dark:bg-blue-950'
                  )}
                >
                  {selectable && (
                    <td role={cellRole} className="px-3 py-2">
                      <input
                        aria-label={`Select row ${idx + 1}`}
                        type="checkbox"
                        className="h-4 w-4"
                        onChange={() => toggleRow(key)}
                        checked={isSelected}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={String(c.key)} role={cellRole} className="px-4 py-2 text-sm text-gray-800 dark:text-gray-100">
                      {c.accessor
                        ? c.accessor(row)
                        : String((row as any)[c.key as keyof T] ?? '')}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
