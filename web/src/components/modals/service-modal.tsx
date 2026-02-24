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
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface ServiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (service: any) => void;
    editingService?: any;
}

export function ServiceModal({ isOpen, onClose, onSave, editingService }: ServiceModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        duration: "",
        description: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (editingService) {
            setFormData({
                name: editingService.name,
                category: editingService.category,
                price: editingService.price.toString(),
                duration: editingService.duration.toString(),
                description: editingService.description || "",
            });
        } else {
            setFormData({
                name: "",
                category: "",
                price: "",
                duration: "",
                description: "",
            });
        }
        setErrors({});
    }, [editingService, isOpen]);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "Service name is required";
        if (!formData.category) newErrors.category = "Please select a category";
        if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = "Enter a valid price";
        if (!formData.duration || parseInt(formData.duration) <= 0) newErrors.duration = "Enter a valid duration";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            toast.error("Please fix the errors in the form");
            return;
        }

        onSave({
            ...editingService,
            ...formData,
            price: parseFloat(formData.price),
            duration: parseInt(formData.duration),
        });

        // Toast success is handled in the parent component as well, but we can keep it here or remove it.
        // The parent component 'ServicesPage' already has toast.success in handleSaveService.
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[525px] bg-[#0f172a] border-white/10 text-white shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        {editingService ? "Edit Service" : "Add New Service"}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Enter the details for your salon service. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-6 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name" className="text-gray-400">Service Name</Label>
                        <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: "" });
                            }}
                            placeholder="e.g. Premium Haircut"
                            className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.name ? 'border-red-500/50' : ''}`}
                        />
                        {errors.name && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.name}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="category" className="text-gray-400">Category</Label>
                            <Select
                                value={formData.category}
                                onValueChange={(v) => {
                                    setFormData({ ...formData, category: v });
                                    if (errors.category) setErrors({ ...errors, category: "" });
                                }}
                            >
                                <SelectTrigger className={`bg-white/5 border-white/10 text-white ${errors.category ? 'border-red-500/50' : ''}`}>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1e293b] border-white/10 text-white">
                                    <SelectItem value="Hair">Hair</SelectItem>
                                    <SelectItem value="Grooming">Grooming</SelectItem>
                                    <SelectItem value="Skin">Skin</SelectItem>
                                    <SelectItem value="Chemical">Chemical</SelectItem>
                                    <SelectItem value="Therapy">Therapy</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.category && (
                                <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.category}
                                </div>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="duration" className="text-gray-400">Duration (mins)</Label>
                            <Input
                                id="duration"
                                type="number"
                                value={formData.duration}
                                onChange={(e) => {
                                    setFormData({ ...formData, duration: e.target.value });
                                    if (errors.duration) setErrors({ ...errors, duration: "" });
                                }}
                                placeholder="45"
                                className={`bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.duration ? 'border-red-500/50' : ''}`}
                            />
                            {errors.duration && (
                                <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.duration}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="price" className="text-gray-400">Price ($)</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                value={formData.price}
                                onChange={(e) => {
                                    setFormData({ ...formData, price: e.target.value });
                                    if (errors.price) setErrors({ ...errors, price: "" });
                                }}
                                placeholder="0.00"
                                className={`pl-7 bg-white/5 border-white/10 text-white focus:ring-indigo-500 ${errors.price ? 'border-red-500/50' : ''}`}
                            />
                        </div>
                        {errors.price && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs mt-1 animate-in slide-in-from-left-1">
                                <AlertCircle className="w-3 h-3" />
                                {errors.price}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description" className="text-gray-400">Description (Optional)</Label>
                        <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Briefly describe what this service include..."
                            className="bg-white/5 border-white/10 text-white focus:ring-indigo-500 min-h-[100px]"
                        />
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
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                        >
                            {editingService ? "Update Service" : "Save Service"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
