import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const customers = [
    { id: "CUST-001", name: "John Doe", email: "john@example.com", phone: "+62812345678", bookings: 5 },
    { id: "CUST-002", name: "Jane Smith", email: "jane@example.com", phone: "+62887654321", bookings: 3 },
];

export default function CustomersPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold italic tracking-tight text-white">Customer Base</h1>
            </div>

            <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader>
                    <CardTitle className="text-lg font-medium">Verified Customers</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-white/5">
                                <TableHead className="text-gray-400">Name</TableHead>
                                <TableHead className="text-gray-400">Email</TableHead>
                                <TableHead className="text-gray-400">Phone</TableHead>
                                <TableHead className="text-gray-400 text-center">Total Bookings</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.map((cust) => (
                                <TableRow key={cust.id} className="border-white/5 hover:bg-white/5">
                                    <TableCell className="font-medium">{cust.name}</TableCell>
                                    <TableCell>{cust.email}</TableCell>
                                    <TableCell>{cust.phone}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-400">
                                            {cust.bookings}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
