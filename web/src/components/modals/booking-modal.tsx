"use client";

import { useState } from "react";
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

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (booking: any) => void;
}

export function BookingModal({ isOpen, onClose, onSave }: BookingModalProps) {
    const [formData, setFormData] = useState({
        customerName: "",
        serviceId: "",
        employeeId: "",
        date: "",
        time: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.customerName) newErrors.customerName = "Customer name is required";
        if (!formData.serviceId) newErrors.serviceId = "Please select a service";
        if (!formData.employeeId) newErrors.employeeId = "Please assign a specialist";
        if (!formData.date) newErrors.date = "Select a date";
        if (!formData.time) newErrors.time = "Select a time";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            toast.error("Please fill in all booking details");
            return;
        }

        onSave({
            ...formData,
            id: Math.random().toString(36).substr(2, 9),
            status: "PENDING",
        });

        toast.success("Booking successfully scheduled!");
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            if (!open) {
                setErrors({});
            }
            onClose();
        }}>
            <DialogContent className="sm:max-w-[425px] bg-[#0f172a] border-white/10 text-white shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        New Booking
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Create a manual appointment for a walk-in or call-in customer.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-5 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="customer" className="text-gray-400">Customer Name</Label>
                        <Input
                            id="customer"
                            value={formData.customerName}
                            onChange={(e) => {
                                setFormData({ ...formData, customerName: e.target.value });
                                if (errors.customerName) setErrors({ ...errors, customerName: "" });
                            }}
                            placeholder="Customer Name"
                            className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.customerName ? 'border-red-500/50' : ''}`}
                        />
                        {errors.customerName && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.customerName}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label className="text-gray-400">Service</Label>
                        <Select value={formData.serviceId} onValueChange={(v) => {
                            setFormData({ ...formData, serviceId: v });
                            if (errors.serviceId) setErrors({ ...errors, serviceId: "" });
                        }}>
                            <SelectTrigger className={`bg-white/5 border-white/10 text-white ${errors.serviceId ? 'border-red-500/50' : ''}`}>
                                <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1e293b] border-white/10 text-white shadow-2xl">
                                <SelectItem value="1">Premium Haircut</SelectItem>
                                <SelectItem value="2">Beard Trim</SelectItem>
                                <SelectItem value="3">Full Facial</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.serviceId && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.serviceId}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label className="text-gray-400">Assign Specialist</Label>
                        <Select value={formData.employeeId} onValueChange={(v) => {
                            setFormData({ ...formData, employeeId: v });
                            if (errors.employeeId) setErrors({ ...errors, employeeId: "" });
                        }}>
                            <SelectTrigger className={`bg-white/5 border-white/10 text-white ${errors.employeeId ? 'border-red-500/50' : ''}`}>
                                <SelectValue placeholder="Select stylist" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1e293b] border-white/10 text-white shadow-2xl">
                                <SelectItem value="1">Marco Valentino</SelectItem>
                                <SelectItem value="2">Sophia Chen</SelectItem>
                                <SelectItem value="3">David Miller</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.employeeId && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.employeeId}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="date" className="text-gray-400">Date</Label>
                            <Input
                                id="date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => {
                                    setFormData({ ...formData, date: e.target.value });
                                    if (errors.date) setErrors({ ...errors, date: "" });
                                }}
                                className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.date ? 'border-red-500/50' : ''}`}
                            />
                            {errors.date && (
                                <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.date}
                                </div>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="time" className="text-gray-400">Time</Label>
                            <Input
                                id="time"
                                type="time"
                                value={formData.time}
                                onChange={(e) => {
                                    setFormData({ ...formData, time: e.target.value });
                                    if (errors.time) setErrors({ ...errors, time: "" });
                                }}
                                className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.time ? 'border-red-500/50' : ''}`}
                            />
                            {errors.time && (
                                <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.time}
                                </div>
                            )}
                        </div>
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
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
                        >
                            Confirm Booking
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
