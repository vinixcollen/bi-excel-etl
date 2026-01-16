import { columns, UploadHistory } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<UploadHistory[]> {
  return [
    {
      id: "file_001",
      fileName: "items",
      size: "1.2 MB",
      uploadedAt: "2026-01-05 09:15",
      status: "success",
    },
    {
      id: "file_002",
      fileName: "journal",
      size: "850 KB",
      uploadedAt: "2026-01-05 10:42",
      status: "processing",
    },
    {
      id: "file_003",
      fileName: "BIMS",
      size: "3.4 MB",
      uploadedAt: "2026-01-06 14:03",
      status: "failed",
    },
    {
      id: "file_004",
      fileName: "test",
      size: "2.1 MB",
      uploadedAt: "2026-01-06 16:30",
      status: "success",
    },
      {
      id: "file_005",
      fileName: "customers",
      size: "980 KB",
      uploadedAt: "2026-01-07 08:05",
      status: "success",
    },
    {
      id: "file_006",
      fileName: "suppliers",
      size: "1.6 MB",
      uploadedAt: "2026-01-07 09:12",
      status: "processing",
    },
    {
      id: "file_007",
      fileName: "transactions",
      size: "4.8 MB",
      uploadedAt: "2026-01-07 10:27",
      status: "failed",
    },
    {
      id: "file_008",
      fileName: "inventory",
      size: "2.9 MB",
      uploadedAt: "2026-01-07 11:40",
      status: "success",
    },
    {
      id: "file_009",
      fileName: "payments",
      size: "1.1 MB",
      uploadedAt: "2026-01-07 13:02",
      status: "success",
    },
    {
      id: "file_010",
      fileName: "employees",
      size: "720 KB",
      uploadedAt: "2026-01-07 14:18",
      status: "processing",
    },
    {
      id: "file_011",
      fileName: "ledger",
      size: "5.3 MB",
      uploadedAt: "2026-01-07 15:46",
      status: "failed",
    },
    {
      id: "file_012",
      fileName: "assets",
      size: "2.4 MB",
      uploadedAt: "2026-01-07 16:55",
      status: "success",
    },
    {
      id: "file_013",
      fileName: "tax-report",
      size: "1.9 MB",
      uploadedAt: "2026-01-07 17:30",
      status: "processing",
    },
    {
      id: "file_014",
      fileName: "audit-log",
      size: "3.1 MB",
      uploadedAt: "2026-01-07 18:10",
      status: "success",
    },
    {
    id: "file_015",
    fileName: "sales-2025-q4",
    size: "6.2 MB",
    uploadedAt: "2026-01-08 09:05",
    status: "success",
  },
  {
    id: "file_016",
    fileName: "purchase-orders",
    size: "3.7 MB",
    uploadedAt: "2026-01-08 09:42",
    status: "processing",
  },
  {
    id: "file_017",
    fileName: "returns",
    size: "1.3 MB",
    uploadedAt: "2026-01-08 10:18",
    status: "failed",
  },
  {
    id: "file_018",
    fileName: "pricing-rules",
    size: "540 KB",
    uploadedAt: "2026-01-08 11:03",
    status: "success",
  },
  {
    id: "file_019",
    fileName: "exchange-rates",
    size: "420 KB",
    uploadedAt: "2026-01-08 11:47",
    status: "success",
  },
  {
    id: "file_020",
    fileName: "budget-2026",
    size: "2.8 MB",
    uploadedAt: "2026-01-08 13:15",
    status: "processing",
  },
  {
    id: "file_021",
    fileName: "forecast",
    size: "1.9 MB",
    uploadedAt: "2026-01-08 14:02",
    status: "success",
  },
  {
    id: "file_022",
    fileName: "bank-statements",
    size: "4.1 MB",
    uploadedAt: "2026-01-08 14:55",
    status: "failed",
  },
  {
    id: "file_023",
    fileName: "payroll-jan",
    size: "860 KB",
    uploadedAt: "2026-01-08 15:30",
    status: "success",
  },
  {
    id: "file_024",
    fileName: "reconciliation",
    size: "2.2 MB",
    uploadedAt: "2026-01-08 16:10",
    status: "processing",
  },
  {
    id: "file_025",
    fileName: "cost-centers",
    size: "1.1 MB",
    uploadedAt: "2026-01-08 16:48",
    status: "success",
  },
  {
    id: "file_026",
    fileName: "profit-loss",
    size: "3.6 MB",
    uploadedAt: "2026-01-08 17:20",
    status: "success",
  },
  {
    id: "file_027",
    fileName: "cashflow",
    size: "2.9 MB",
    uploadedAt: "2026-01-08 18:05",
    status: "failed",
  },
  {
    id: "file_028",
    fileName: "vat-report",
    size: "1.4 MB",
    uploadedAt: "2026-01-09 08:12",
    status: "processing",
  },
  {
    id: "file_029",
    fileName: "fixed-assets",
    size: "3.3 MB",
    uploadedAt: "2026-01-09 09:00",
    status: "success",
  },
  {
    id: "file_030",
    fileName: "depreciation",
    size: "980 KB",
    uploadedAt: "2026-01-09 09:38",
    status: "success",
  },
  {
    id: "file_031",
    fileName: "opening-balances",
    size: "1.7 MB",
    uploadedAt: "2026-01-09 10:15",
    status: "processing",
  },
  {
    id: "file_032",
    fileName: "closing-balances",
    size: "1.8 MB",
    uploadedAt: "2026-01-09 11:02",
    status: "success",
  },
  {
    id: "file_033",
    fileName: "trial-balance",
    size: "2.6 MB",
    uploadedAt: "2026-01-09 11:45",
    status: "failed",
  },
  {
    id: "file_034",
    fileName: "general-ledger",
    size: "7.5 MB",
    uploadedAt: "2026-01-09 12:30",
    status: "success",
  },
  ]
}


export default async function UploadHistoryPage() {
      const data = await getData()
  
      return (
          <div className="container mx-auto">
              <DataTable columns={columns} data={data} />
          </div>
      )
}
