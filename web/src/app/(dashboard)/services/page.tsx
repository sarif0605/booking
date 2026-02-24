"use client";

import { useState } from "react";
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Scissors,
    Clock,
    Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { ServiceModal } from "@/components/modals/service-modal";
import { toast } from "sonner";

const initialServices = [
    { id: "1", name: "Premium Haircut", price: 35.00, duration: 45, category: "Hair" },
    { id: "2", name: "Beard Trim", price: 20.00, duration: 25, category: "Grooming" },
    { id: "3", name: "Full Facial", price: 50.00, duration: 60, category: "Skin" },
    { id: "4", name: "Hair Coloring", price: 85.00, duration: 120, category: "Chemical" },
    { id: "5", name: "Scalp Treatment", price: 40.00, duration: 30, category: "Therapy" },
];

export default function ServicesPage() {
    const [services, setServices] = useState(initialServices);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState<string | null>(null);
    const [editingService, setEditingService] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const handleAddService = () => {
        setEditingService(null);
        setIsModalOpen(true);
    };

    const handleEditService = (service: any) => {
        setEditingService(service);
        setIsModalOpen(true);
    };

    const handleDuplicateService = (service: any) => {
        const newService = {
            ...service,
            id: Math.random().toString(36).substr(2, 9),
            name: `${service.name} (Copy)`,
        };
        setServices([...services, newService]);
        toast.success("Service Duplicated", {
            description: `${service.name} has been duplicated successfully.`,
        });
    };

    const confirmDelete = (id: string) => {
        setServiceToDelete(id);
        setIsDeleteAlertOpen(true);
    };

    const handleDeleteService = () => {
        if (serviceToDelete) {
            const service = services.find(s => s.id === serviceToDelete);
            setServices(services.filter(s => s.id !== serviceToDelete));
            toast.error("Service Removed", {
                description: `${service?.name} has been deleted from the catalog.`,
            });
            setIsDeleteAlertOpen(false);
            setServiceToDelete(null);
        }
    };

    const handleSaveService = (serviceData: any) => {
        if (editingService) {
            setServices(services.map(s => s.id === editingService.id ? serviceData : s));
            toast.success("Service Updated", {
                description: "Changes have been saved to the catalog.",
            });
        } else {
            const newService = {
                ...serviceData,
                id: Math.random().toString(36).substr(2, 9),
            };
            setServices([...services, newService]);
            toast.success("Service Created", {
                description: "New service is now available for booking.",
            });
        }
    };

    const filteredServices = services.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const avgPrice = services.reduce((a, b) => a + b.price, 0) / services.length;
    const avgDuration = services.reduce((a, b) => a + b.duration, 0) / services.length;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white italic">Service Catalog</h1>
                    <p className="text-gray-400">Manage your salon services, pricing, and durations.</p>
                </div>
                <Button
                    onClick={handleAddService}
                    className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all h-11 px-6"
                >
                    <Plus className="w-4 h-4" /> Add Service
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full text-white">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                        placeholder="Search services by name or category..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-white/5 border-white/10 text-white focus:ring-indigo-500 h-11"
                    />
                </div>
                <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 flex items-center gap-2 h-11">
                    <Filter className="w-4 h-4" /> Filter
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm shadow-xl">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                            <Scissors className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                            <CardTitle className="text-sm font-medium text-gray-400">Total Services</CardTitle>
                            <CardDescription className="text-gray-500 text-[10px] uppercase tracking-wider">Active items</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold tracking-tight">{services.length}</div>
                    </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm shadow-xl">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-600/20 flex items-center justify-center">
                            <Target className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                            <CardTitle className="text-sm font-medium text-gray-400">Avg. Price</CardTitle>
                            <CardDescription className="text-gray-500 text-[10px] uppercase tracking-wider">Across catalog</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold tracking-tight">${avgPrice.toFixed(2)}</div>
                    </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm shadow-xl">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 rounded-xl bg-amber-600/20 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <CardTitle className="text-sm font-medium text-gray-400">Avg. Duration</CardTitle>
                            <CardDescription className="text-gray-500 text-[10px] uppercase tracking-wider">Per session</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold tracking-tight">{Math.round(avgDuration)} min</div>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-white/5 border-white/10 text-white overflow-hidden shadow-2xl">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-white/5">
                            <TableRow className="border-white/10 hover:bg-transparent">
                                <TableHead className="text-gray-400 font-semibold py-4">Service Name</TableHead>
                                <TableHead className="text-gray-400 font-semibold">Category</TableHead>
                                <TableHead className="text-gray-400 font-semibold text-right">Duration</TableHead>
                                <TableHead className="text-gray-400 font-semibold text-right">Price</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredServices.map((service) => (
                                <TableRow key={service.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                                    <TableCell className="font-medium text-white py-4 group-hover:text-indigo-400 transition-colors">
                                        {service.name}
                                    </TableCell>
                                    <TableCell>
                                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                            {service.category}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right text-gray-400">{service.duration} min</TableCell>
                                    <TableCell className="text-right font-bold text-white">${service.price.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10 text-gray-400">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="bg-[#1e293b] border-white/10 text-white shadow-2xl p-1">
                                                <DropdownMenuItem onClick={() => handleEditService(service)} className="hover:bg-white/5 cursor-pointer rounded-md focus:bg-white/5">
                                                    Edit Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleDuplicateService(service)} className="hover:bg-white/5 cursor-pointer rounded-md focus:bg-white/5">
                                                    Duplicate
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => confirmDelete(service.id)} className="hover:bg-red-500/20 text-red-500 cursor-pointer rounded-md focus:bg-red-500/30">
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <ServiceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveService}
                editingService={editingService}
            />

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent className="bg-[#1e293b] border-white/10 text-white border-white/20 shadow-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-bold">Delete Service Catalog</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to remove this service? This action will permanently delete it from the system.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-4">
                        <AlertDialogCancel className="bg-white/5 border-white/10 hover:bg-white/10 text-white">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteService}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold"
                        >
                            Confirm Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
