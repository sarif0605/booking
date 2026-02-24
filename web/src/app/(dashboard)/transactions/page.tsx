import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const transactions = [
    { id: "TRX-001", customer: "John Doe", amount: 150.00, status: "SUCCESS", date: "2024-03-20" },
    { id: "TRX-002", customer: "Jane Smith", amount: 200.00, status: "SUCCESS", date: "2024-03-21" },
];

export default function TransactionsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold italic tracking-tight text-white">Transactions History</h1>
            </div>

            <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader>
                    <CardTitle className="text-lg font-medium">Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-white/5">
                                <TableHead className="text-gray-400">Order ID</TableHead>
                                <TableHead className="text-gray-400">Customer</TableHead>
                                <TableHead className="text-gray-400">Amount</TableHead>
                                <TableHead className="text-gray-400">Status</TableHead>
                                <TableHead className="text-gray-400">Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((trx) => (
                                <TableRow key={trx.id} className="border-white/5 hover:bg-white/5">
                                    <TableCell className="font-medium">{trx.id}</TableCell>
                                    <TableCell>{trx.customer}</TableCell>
                                    <TableCell>${trx.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/20 hover:bg-green-500/30">
                                            {trx.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-gray-400">{trx.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
