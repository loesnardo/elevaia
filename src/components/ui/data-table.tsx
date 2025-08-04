import * as React from "react"
import { cn } from "@/lib/utils"

interface Column {
  key: string
  header: string
  accessor?: string
  render?: (item: any) => React.ReactNode
  className?: string
  sortable?: boolean
  width?: string
}

interface DataTableProps {
  columns: Column[]
  data: any[]
  onRowClick?: (item: any) => void
  className?: string
  emptyStateComponent?: React.ReactNode
  emptyStateText?: string
  sortable?: boolean
  onSort?: (key: string, direction: 'asc' | 'desc') => void
}

const DataTable = React.forwardRef<HTMLTableElement, DataTableProps>(
  ({ columns, data, onRowClick, className, emptyStateComponent, emptyStateText = "Nenhum dado encontrado", sortable = false, onSort }, ref) => {
    const [sortKey, setSortKey] = React.useState<string | null>(null)
    const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc'>('asc')

    const handleSort = (column: Column) => {
      if (!column.sortable || !sortable) return
      
      const newDirection = sortKey === column.key && sortDirection === 'asc' ? 'desc' : 'asc'
      setSortKey(column.key)
      setSortDirection(newDirection)
      onSort?.(column.key, newDirection)
    }
    if (data.length === 0) {
      return (
        <div className="text-center py-8">
          {emptyStateComponent || (
            <div>
              <p className="text-muted-foreground">{emptyStateText}</p>
            </div>
          )}
        </div>
      )
    }

    return (
      <div className="overflow-x-auto">
        <table ref={ref} className={cn("w-full", className)}>
          <thead>
            <tr className="border-b border-border">
              {columns.map((column) => (
                <th 
                  key={column.key}
                  className={cn(
                    "text-left py-3 px-2 font-medium text-muted-foreground",
                    column.sortable && sortable && "cursor-pointer hover:text-foreground transition-colors select-none",
                    column.className
                  )}
                  style={{ width: column.width }}
                  onClick={() => handleSort(column)}
                >
                  <div className="flex items-center gap-1">
                    {column.header}
                    {column.sortable && sortable && (
                      <span className="text-xs opacity-50">
                        {sortKey === column.key ? (sortDirection === 'asc' ? '↑' : '↓') : '↕'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr 
                key={item.id || index}
                className={cn(
                  "border-b border-border/50 hover:bg-muted/50 transition-colors",
                  onRowClick && "cursor-pointer"
                )}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column) => (
                  <td key={column.key} className="py-4 px-2">
                    {column.render 
                      ? column.render(item)
                      : column.accessor 
                        ? item[column.accessor]
                        : item[column.key]
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
)
DataTable.displayName = "DataTable"

export { DataTable, type Column }