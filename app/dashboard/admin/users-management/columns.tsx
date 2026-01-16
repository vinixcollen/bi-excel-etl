"use client"
 
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"

export type UserManagement = {
    name: string
    email: string
    role: "Admin" | "User"
}

export const columns: ColumnDef<UserManagement>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
  },
    {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
    {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("role")}</div>
    ),
  },
  {
    id: "actions",
    cell: () => {
      return (
        <div className="space-x-3">
            <Button variant="default">Edit Role</Button>
            <Button variant="secondary" className="bg-red-200 hover:bg-red-100 text-red-700">Revoke Access</Button>
        </div>
      )
    },
  },

]