"use client";

import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface EmployeeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (employee: any) => void;
    editingEmployee?: any;
}

export function EmployeeModal({ isOpen, onClose, onSave, editingEmployee }: EmployeeModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        email: "",
        phone: "",
        status: "Active",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (editingEmployee) {
            setFormData({
                name: editingEmployee.name,
                role: editingEmployee.role,
                email: editingEmployee.email,
                phone: editingEmployee.phone,
                status: editingEmployee.status,
            });
        } else {
            setFormData({
                name: "",
                role: "",
                email: "",
                phone: "",
                status: "Active",
            });
        }
        setErrors({});
    }, [editingEmployee, isOpen]);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "Full name is required";
        if (!formData.role) newErrors.role = "Role is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
        if (!formData.phone) newErrors.phone = "Phone number is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            toast.error("Please fix the profile errors");
            return;
        }

        onSave({
            ...editingEmployee,
            ...formData,
        });

        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-[#0f172a] border-white/10 text-white shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        {editingEmployee ? "Edit Team Member" : "Add Team Member"}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Set up profile and contact info for your staff.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-6 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name" className="text-gray-400">Full Name</Label>
                        <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: "" });
                            }}
                            placeholder="John Doe"
                            className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.name ? 'border-red-500/50' : ''}`}
                        />
                        {errors.name && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.name}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="role" className="text-gray-400">Position / Role</Label>
                        <Select
                            value={formData.role}
                            onValueChange={(v) => {
                                setFormData({ ...formData, role: v });
                                if (errors.role) setErrors({ ...errors, role: "" });
                            }}
                        >
                            <SelectTrigger className={`bg-white/5 border-white/10 text-white ${errors.role ? 'border-red-500/50' : ''}`}>
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1e293b] border-white/10 text-white">
                                <SelectItem value="Senior Stylist">Senior Stylist</SelectItem>
                                <SelectItem value="Junior Barber">Junior Barber</SelectItem>
                                <SelectItem value="Skin Specialist">Skin Specialist</SelectItem>
                                <SelectItem value="Receptionist">Receptionist</SelectItem>
                                <SelectItem value="Manager">Manager</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.role && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.role}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email" className="text-gray-400">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => {
                                setFormData({ ...formData, email: e.target.value });
                                if (errors.email) setErrors({ ...errors, email: "" });
                            }}
                            placeholder="john@luxurysalon.com"
                            className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.email ? 'border-red-500/50' : ''}`}
                        />
                        {errors.email && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.email}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="phone" className="text-gray-400">Phone Number</Label>
                        <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => {
                                setFormData({ ...formData, phone: e.target.value });
                                if (errors.phone) setErrors({ ...errors, phone: "" });
                            }}
                            placeholder="+1 234 567 890"
                            className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.phone ? 'border-red-500/50' : ''}`}
                        />
                        {errors.phone && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.phone}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="status" className="text-gray-400">Work Status</Label>
                        <Select
                            value={formData.status}
                            onValueChange={(v) => setFormData({ ...formData, status: v })}
                        >
                            <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1e293b] border-white/10 text-white">
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="On Break">On Break</SelectItem>
                                <SelectItem value="Off Duty">Off Duty</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <DialogFooter className="mt-4">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="text-gray-400 hover:text-white hover:bg-white/5"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8"
                        >
                            {editingEmployee ? "Update Profile" : "Add Member"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
