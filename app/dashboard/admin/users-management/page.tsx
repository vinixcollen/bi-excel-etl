import { columns, UserManagement } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<UserManagement[]> { 
    return [
        { name: "Alice Wong", email: "alice.wong@company.com", role: "Admin" },
        { name: "Bob Tan", email: "bob.tan@company.com", role: "User" },
        { name: "Charlie Kim", email: "charlie.kim@company.com", role: "User" },
        { name: "Diana Martinez", email: "diana.martinez@company.com", role: "Admin" },
        { name: "Eric Lim", email: "eric.lim@company.com", role: "User" },
        { name: "Fiona Smith", email: "fiona.smith@company.com", role: "User" },
        { name: "George Harris", email: "george.harris@company.com", role: "User" },
        { name: "Hannah Patel", email: "hannah.patel@company.com", role: "Admin" },
        { name: "Ivan Rodriguez", email: "ivan.rodriguez@company.com", role: "User" },
        { name: "Julia Nguyen", email: "julia.nguyen@company.com", role: "User" },
        { name: "Kevin O'Neill", email: "kevin.oneill@company.com", role: "User" },
        { name: "Linda Chen", email: "linda.chen@company.com", role: "Admin" },
        { name: "Michael Brown", email: "michael.brown@company.com", role: "User" },
        { name: "Nina Das", email: "nina.das@company.com", role: "User" },
        { name: "Oscar Flores", email: "oscar.flores@company.com", role: "User" },
        { name: "Paula Johnson", email: "paula.johnson@company.com", role: "Admin" },
        { name: "Quentin Dubois", email: "quentin.dubois@company.com", role: "User" },
        { name: "Rachel Evans", email: "rachel.evans@company.com", role: "User" },
        { name: "Samuel Wright", email: "samuel.wright@company.com", role: "User" },
        { name: "Tina Yamada", email: "tina.yamada@company.com", role: "Admin" },
        { name: "Umar Zafar", email: "umar.zafar@company.com", role: "User" },
        { name: "Victor Alvarez", email: "victor.alvarez@company.com", role: "User" },
        { name: "Wendy Quinn", email: "wendy.quinn@company.com", role: "User" },
        { name: "Xavier Ibrahim", email: "xavier.ibrahim@company.com", role: "User" },
        { name: "Yasmin Ulrich", email: "yasmin.ulrich@company.com", role: "Admin" },
        { name: "Zachary Green", email: "zachary.green@company.com", role: "User" },
        { name: "Amelia Foster", email: "amelia.foster@company.com", role: "User" },
        { name: "Benjamin Lee", email: "benjamin.lee@company.com", role: "User" },
        { name: "Clara Novak", email: "clara.novak@company.com", role: "Admin" },
        { name: "Daniel Rossi", email: "daniel.rossi@company.com", role: "User" },
        { name: "Elena Petrova", email: "elena.petrova@company.com", role: "User" },
        { name: "Farhan Malik", email: "farhan.malik@company.com", role: "User" },
        { name: "Grace Thompson", email: "grace.thompson@company.com", role: "Admin" },
        { name: "Henry Wilson", email: "henry.wilson@company.com", role: "User" },
    ]
}

export default async function UserManagementPage() {
    const data = await getData()

    return (
        <div className="container mx-auto">
            <DataTable columns={columns} data={data} />
        </div>
    )
}