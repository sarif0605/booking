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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface ScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    employee?: any;
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function ScheduleModal({ isOpen, onClose, employee }: ScheduleModalProps) {
    const [workingDays, setWorkingDays] = useState(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);

    const handleSave = () => {
        toast.success(`Schedule updated for ${employee?.name}`);
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-[#0f172a] border-white/10 text-white shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        Manage Schedule
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Adjust work hours for {employee?.name || "Staff Member"}.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-4">
                        {days.map((day) => (
                            <div key={day} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id={day}
                                        checked={workingDays.includes(day)}
                                        onCheckedChange={(checked: boolean) => {
                                            if (checked) setWorkingDays([...workingDays, day]);
                                            else setWorkingDays(workingDays.filter(d => d !== day));
                                        }}
                                    />
                                    <Label htmlFor={day} className="font-medium cursor-pointer">{day}</Label>
                                </div>
                                {workingDays.includes(day) && (
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="time"
                                            defaultValue="09:00"
                                            className="h-8 w-24 bg-transparent border-white/10 text-xs px-2"
                                        />
                                        <span className="text-gray-500 text-xs">-</span>
                                        <Input
                                            type="time"
                                            defaultValue="17:00"
                                            className="h-8 w-24 bg-transparent border-white/10 text-xs px-2"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={onClose}
                        className="text-gray-400"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                    >
                        Save Schedule
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
