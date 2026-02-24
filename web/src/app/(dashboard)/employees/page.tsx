"use client";

import { useState } from "react";
import {
    Plus,
    Search,
    Mail,
    Phone,
    MapPin,
    Award,
    Calendar,
    MoreVertical,
    Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { EmployeeModal } from "@/components/modals/employee-modal";
import { ScheduleModal } from "@/components/modals/schedule-modal";
import { toast } from "sonner";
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

const initialEmployees = [
    {
        id: "1",
        name: "Marco Valentino",
        role: "Senior Stylist",
        email: "marco@luxurysalon.com",
        phone: "+1 234 567 890",
        rating: 4.9,
        reviews: 128,
        status: "Active",
        specialties: ["Fade", "Coloring", "Beard Sculpting"]
    },
    {
        id: "2",
        name: "Sophia Chen",
        role: "Skin Specialist",
        email: "sophia@luxurysalon.com",
        phone: "+1 234 567 891",
        rating: 4.8,
        reviews: 94,
        status: "Active",
        specialties: ["Facial", "Chemical Peel", "Treatment"]
    },
    {
        id: "3",
        name: "David Miller",
        role: "Junior Barber",
        email: "david@luxurysalon.com",
        phone: "+1 234 567 892",
        rating: 4.7,
        reviews: 45,
        status: "On Break",
        specialties: ["Classic Cut", "Shave"]
    }
];

export default function EmployeesPage() {
    const [employees, setEmployees] = useState(initialEmployees);
    const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<string | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
    const [editingEmployee, setEditingEmployee] = useState<any>(null);

    const handleAddMember = () => {
        setEditingEmployee(null);
        setIsEmployeeModalOpen(true);
    };

    const handleEditEmployee = (emp: any) => {
        setEditingEmployee(emp);
        setIsEmployeeModalOpen(true);
    };

    const handleManageSchedule = (emp: any) => {
        setSelectedEmployee(emp);
        setIsScheduleModalOpen(true);
    };

    const handleSaveEmployee = (empData: any) => {
        if (editingEmployee) {
            setEmployees(employees.map(e => e.id === editingEmployee.id ? empData : e));
            toast.success("Profile Updated", {
                description: `${empData.name}'s information has been saved.`
            });
        } else {
            const newEmp = {
                ...empData,
                id: Math.random().toString(36).substr(2, 9),
                rating: 0,
                reviews: 0,
                specialties: [],
            };
            setEmployees([...employees, newEmp]);
            toast.success("New Member Added", {
                description: `${empData.name} is now part of the team.`
            });
        }
    };

    const confirmDelete = (id: string) => {
        setEmployeeToDelete(id);
        setIsDeleteAlertOpen(true);
    };

    const handleDeleteEmployee = () => {
        if (employeeToDelete) {
            const emp = employees.find(e => e.id === employeeToDelete);
            setEmployees(employees.filter(e => e.id !== employeeToDelete));
            toast.error("Team Member Removed", {
                description: `${emp?.name} has been removed from the system.`
            });
            setIsDeleteAlertOpen(false);
            setEmployeeToDelete(null);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white italic">Staff Management</h1>
                    <p className="text-gray-400">Handle your team, roles, and availability.</p>
                </div>
                <Button
                    onClick={handleAddMember}
                    className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all h-11 px-6 font-semibold"
                >
                    <Plus className="w-4 h-4" /> Add Team Member
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full text-white">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                        placeholder="Search by name or specialty..."
                        className="pl-10 bg-white/5 border-white/10 text-white focus:ring-indigo-500 h-11"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map((employee) => (
                    <Card key={employee.id} className="bg-white/5 border-white/10 text-white hover:border-indigo-500/50 transition-all group overflow-hidden shadow-xl">
                        <CardHeader className="relative pb-4">
                            <div className="absolute top-4 right-4">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10 text-gray-400">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="bg-[#1e293b] border-white/10 text-white">
                                        <DropdownMenuItem onClick={() => handleEditEmployee(employee)} className="hover:bg-white/5 cursor-pointer">
                                            Edit Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => confirmDelete(employee.id)} className="hover:bg-red-500/20 text-red-400 cursor-pointer">
                                            Remove Member
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-2xl font-bold border-4 border-white/5 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    {employee.name.split(" ").map(n => n[0]).join("")}
                                </div>
                                <div>
                                    <CardTitle className="text-xl font-bold">{employee.name}</CardTitle>
                                    <CardDescription className="text-indigo-400 font-medium">{employee.role}</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
                                <div className="flex items-center text-amber-500">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="ml-1 text-sm font-bold">{employee.rating || "NEW"}</span>
                                </div>
                                <div className="text-xs text-gray-500">• {employee.reviews} reviews</div>
                                <div className="ml-auto">
                                    <Badge variant={employee.status === "Active" ? "default" : "secondary"} className={
                                        employee.status === "Active"
                                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                    }>
                                        {employee.status}
                                    </Badge>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-gray-500" />
                                    {employee.email}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-gray-500" />
                                    {employee.phone}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {employee.specialties?.map((s) => (
                                    <span key={s} className="px-2 py-1 rounded-md bg-indigo-500/5 border border-indigo-500/10 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 border-t border-white/5 pt-4 bg-white/[0.02]">
                            <Button
                                onClick={() => handleManageSchedule(employee)}
                                variant="ghost"
                                className="w-full text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 flex items-center gap-2 transition-all font-medium h-10"
                            >
                                <Calendar className="w-4 h-4" /> Manage Schedule
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <EmployeeModal
                isOpen={isEmployeeModalOpen}
                onClose={() => setIsEmployeeModalOpen(false)}
                onSave={handleSaveEmployee}
                editingEmployee={editingEmployee}
            />

            <ScheduleModal
                isOpen={isScheduleModalOpen}
                onClose={() => setIsScheduleModalOpen(false)}
                employee={selectedEmployee}
            />

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent className="bg-[#1e293b] border-white/10 text-white border-white/20 shadow-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-bold">Remove Team Member</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to remove this profile? This member will no longer be able to accept bookings.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-4">
                        <AlertDialogCancel className="bg-white/5 border-white/10 hover:bg-white/10 text-white">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteEmployee}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold"
                        >
                            Confirm Removal
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
