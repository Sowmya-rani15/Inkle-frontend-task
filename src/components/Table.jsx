import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
  } from "@tanstack/react-table";
  
  import { useState } from "react";
  import { Pencil, Funnel } from "lucide-react";
  
  export default function Table({ data, onEdit, loading }) {
    const [sorting, setSorting] = useState([]);
  
    const columns = [
      {
        header: () => <span className="text-gray-700 dark:text-gray-200 font-semibold">Entity</span>,
        accessorKey: "name",
        enableSorting: true,
        cell: ({ row }) => (
          <span className="text-blue-600 dark:text-blue-300 font-medium hover:underline cursor-pointer">
            {row.original.name}
          </span>
        ),
      },
      {
        header: () => <span className="text-gray-700 dark:text-gray-200 font-semibold">Gender</span>,
        accessorKey: "gender",
        enableSorting: true,
        cell: ({ getValue }) => {
          let g = getValue()?.toLowerCase();
          if (g !== "male" && g !== "female") g = "unknown";
          return (
            <span
              className={`px-2 py-1 text-xs rounded-full font-medium ${
                g === "male"
                  ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
                  : g === "female"
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                  : "bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
              }`}
            >
              {g}
            </span>
          );
        },
      },
      {
        header: () => <span className="text-gray-700 dark:text-gray-200 font-semibold">Request Date</span>,
        accessorKey: "date",
        enableSorting: true,
        cell: ({ getValue }) => {
          const raw = getValue();
          if (!raw) return "-";
          const date = new Date(raw);
          return (
            <span className="text-gray-700 dark:text-gray-200">
              {date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
            </span>
          );
        },
      },
      {
        header: () => (
          <div className="flex items-center gap-1 text-gray-700 dark:text-gray-200 font-semibold">
            Country
            <Funnel size={14} className="text-gray-400 dark:text-gray-400 cursor-pointer hover:text-gray-600" />
          </div>
        ),
        accessorKey: "country",
        enableSorting: true,
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <button onClick={() => onEdit(row.original)} className="text-gray-600 dark:text-gray-300 hover:text-purple-600 p-2">
            <Pencil size={18} />
          </button>
        ),
      },
    ];
  
    const table = useReactTable({
      data,
      columns,
      state: { sorting },
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
    });
  
    const renderSkeleton = (rows = 6) =>
      Array.from({ length: rows }).map((_, i) => (
        <tr key={`sk-${i}`} className="animate-pulse">
          <td className="p-4 border-b">
            <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </td>
          <td className="p-4 border-b">
            <div className="h-4 w-14 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </td>
          <td className="p-4 border-b">
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </td>
          <td className="p-4 border-b">
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </td>
          <td className="p-4 border-b">
            <div className="h-5 w-5 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
          </td>
        </tr>
      ));
  
    return (
      <div className="w-full border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7F7F8] dark:bg-[#0f0f11] text-[13px] text-gray-600 dark:text-gray-300 font-medium sticky top-0 z-10 border-b dark:border-gray-800">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                    className={`p-4 border-b font-semibold select-none ${header.column.getCanSort() ? "cursor-pointer hover:text-gray-800 dark:hover:text-gray-100" : ""}`}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <span className="text-xs">
                          {{ asc: "▲", desc: "▼" }[header.column.getIsSorted()] ?? ""}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
  
          <tbody>
            {loading
              ? renderSkeleton(8)
              : table.getRowModel().rows.length === 0
              ? (
                <tr>
                  <td colSpan={columns.length} className="text-center p-6 text-gray-500 dark:text-gray-400">
                    No data found.
                  </td>
                </tr>
              )
              : table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAFAFA] dark:hover:bg-[#0b0b0c] transition-all duration-150">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="p-4 border-b text-[14px] dark:border-gray-800 dark:text-gray-200">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
  
        <div className="flex justify-between items-center p-4 bg-white dark:bg-[#0f0f11] border-t dark:border-gray-800 text-sm text-gray-600 dark:text-gray-300">
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-900">
            Prev
          </button>
  
          <span className="font-medium">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
  
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-900">
            Next
          </button>
        </div>
      </div>
    );
  }
  