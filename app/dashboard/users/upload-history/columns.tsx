"use client"
 
import { ColumnDef } from "@tanstack/react-table"

export type UploadHistory = {
  id: string
  fileName: string
  size: string
  uploadedAt: string
  status: "success" | "failed" | "processing"
}

export const columns: ColumnDef<UploadHistory>[] = [
  {
    accessorKey: "fileName",
    header: "File name",
    cell: ({ row }) => <div className="lowercase">{row.getValue("fileName")}</div>,
  },
    {
    accessorKey: "size",
    header: "Size",
    cell: ({ row }) => (
      <div>{row.getValue("size")}</div>
    ),
  },
    {
    accessorKey: "uploadedAt",
    header: "Date",
    cell: ({ row }) => (
      <div>{row.getValue("uploadedAt")}</div>
    ),
  },
    {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("status")}</div>
    ),
  },
]