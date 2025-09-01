import React, { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Filter, Plus, Pencil, Trash2 } from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

const defaultData = [
  {
    name: "Obcaecati sint ad r",
    company: "Vega Traders",
    phone: "939393838838",
    email: "Asperiores ut do",
  },
  {
    name: "Bowers Vega Traders",
    company: "Bowers Vega Traders",
    phone: "939393838838",
    email: "Asperiores ut do",
  },
  {
    name: "doo",
    company: "Ian Mcgowan",
    phone: "939393838838",
    email: "johhnn@gmail.com",
  },
  {
    name: "Ian Mcgowan",
    company: "Asperiores ut do",
    phone: "939393838838",
    email: "A sit ea aliquam",
  },
  {
    name: "John Doe",
    company: "online bussiness",
    phone: "+92 312 3383833",
    email: "john@gmail.com",
  },
  {
    name: "online bussiness",
    company: "Vega Traders",
    phone: "03501234567",
    email: "www@email.com",
  },
];

const defaultColumns = [
  { accessorKey: "name", header: "NAME", size: 250 },
  { accessorKey: "company", header: "COMPANY", size: 250 },
  { accessorKey: "phone", header: "PHONE", size: 200 },
  { accessorKey: "email", header: "EMAIL", size: 250 },
];

const Lists = () => {
  const [data, setData] = useState(() => [...defaultData]);
  const [columns] = useState(() => [...defaultColumns]);
  // For checkboxes
  const [selectedRows, setSelectedRows] = useState([]);
  const [columnSizing, setColumnSizing] = useState({});

  // Modal state
  const [editCell, setEditCell] = useState(null); // { rowIdx, colKey, value }

  const table = useReactTable({
    data,
    columns,
    state: { columnSizing },
    onColumnSizingChange: setColumnSizing,
    columnResizeMode: "onChange",
    getCoreRowModel: getCoreRowModel(),
  });

  // Open modal for editing
  const handleEditClick = (rowIdx, colKey, value) => {
    setEditCell({ rowIdx, colKey, value });
  };

  // Handle input change
  const handleInputChange = (e) => {
    setEditCell((prev) => ({ ...prev, value: e.target.value }));
  };

  // Save changes
  const handleSave = () => {
    setData((prev) => {
      const updated = [...prev];
      updated[editCell.rowIdx] = {
        ...updated[editCell.rowIdx],
        [editCell.colKey]: editCell.value,
      };
      return updated;
    });
    setEditCell(null);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditCell(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lists</h1>
          <p className="text-gray-600 mt-1">
            Manage and track your sales leads
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Lead
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="w-full overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-4 border-b border-gray-200 text-left w-10">
                  <input
                    type="checkbox"
                    checked={
                      selectedRows.length === data.length && data.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRows(data.map((_, idx) => idx));
                      } else {
                        setSelectedRows([]);
                      }
                    }}
                  />
                </th>
                {table.getHeaderGroups()[0].headers.map((header) => (
                  <th
                    key={header.id}
                    style={{ width: header.getSize() }}
                    className="relative px-6 py-4 font-semibold text-gray-700 border-b border-gray-200 text-sm text-left align-middle whitespace-nowrap"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {/* Resize handle */}
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`absolute right-0 top-0 h-full w-1 cursor-col-resize ${
                        header.column.getIsResizing()
                          ? "bg-blue-400"
                          : "hover:bg-gray-300"
                      }`}
                    />
                  </th>
                ))}
                <th className="px-6 py-4 font-semibold text-gray-700 border-b border-gray-200 text-sm text-left align-middle whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row, rowIdx) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-4 align-middle w-10">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(rowIdx)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRows((prev) => [...prev, rowIdx]);
                        } else {
                          setSelectedRows((prev) =>
                            prev.filter((idx) => idx !== rowIdx)
                          );
                        }
                      }}
                    />
                  </td>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      style={{ width: cell.column.getSize() }}
                      className="px-6 py-4 text-sm text-gray-800 align-middle whitespace-nowrap group relative"
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </span>
                        <button
                          className="ml-2 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() =>
                            handleEditClick(
                              rowIdx,
                              cell.column.id,
                              cell.getValue()
                            )
                          }
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                    </td>
                  ))}
                  <td className="px-6 py-4 text-sm text-gray-800 align-middle whitespace-nowrap text-center">
                    <button
                      className="text-gray-400 hover:text-red-600 transition-opacity"
                      title="Delete"
                      onClick={() => {
                        setData((prev) =>
                          prev.filter((_, idx) => idx !== rowIdx)
                        );
                        setSelectedRows((prev) =>
                          prev.filter((idx) => idx !== rowIdx)
                        );
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editCell && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-30">
          <div className="bg-white rounded-lg shadow-2xl p-0 w-full max-w-2xl mx-4 relative animate-fade-in border border-gray-100">
            <div className="px-8 pt-8 pb-6">
              <div className="text-lg font-semibold mb-2 text-gray-700 capitalize">
                {columns.find((col) => col.accessorKey === editCell.colKey)
                  ?.header || editCell.colKey}
              </div>
              <input
                className="w-full text-[17px] text-gray-800 bg-transparent border-0 focus:ring-0 focus:outline-none mb-2"
                value={editCell.value}
                onChange={handleInputChange}
                autoFocus
                style={{ boxShadow: "none" }}
              />
              <div className="border-b border-blue-200 mb-6" />
              <div className="flex gap-4 mt-4">
                <button
                  className="flex-1 py-3 text-lg font-bold rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-100 transition shadow-none"
                  onClick={handleSave}
                >
                  Save
                </button>
                <button
                  className="flex-1 py-3 text-lg font-bold rounded-md bg-gray-50 text-gray-400 hover:bg-gray-100 border border-gray-100 transition shadow-none"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Lists;
