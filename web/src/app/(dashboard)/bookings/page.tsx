"use client";

import { useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Plus,
    Search,
    User,
    Clock,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { BookingModal } from "@/components/modals/booking-modal";

import { format, addDays, subDays } from "date-fns";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hours = Array.from({ length: 11 }, (_, i) => i + 9); // 9 AM to 7 PM

const initialBookings = [
    {
        id: "1",
        customer: "John Smith",
        service: "Premium Haircut",
        employee: "Marco Valentino",
        start: "10:00",
        end: "10:45",
        date: "2026-02-25",
        status: "Confirmed"
    },
    {
        id: "2",
        customer: "Alice Wong",
        service: "Facial Treatment",
        employee: "Sophia Chen",
        start: "14:00",
        end: "15:00",
        date: "2026-02-25",
        status: "Pending"
    }
];

export default function BookingsPage() {
    const [currentDate, setCurrentDate] = useState(new Date("2026-02-25"));
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bookings, setBookings] = useState(initialBookings);

    const handlePrevDate = () => setCurrentDate(prev => subDays(prev, 1));
    const handleNextDate = () => setCurrentDate(prev => addDays(prev, 1));

    const handleNewBooking = () => {
        setIsModalOpen(true);
    };

    const handleSaveBooking = (bookingData: any) => {
        const newBooking = {
            id: bookingData.id,
            customer: bookingData.customerName,
            service: bookingData.serviceId === "1" ? "Premium Haircut" : bookingData.serviceId === "2" ? "Beard Trim" : "Full Facial",
            employee: bookingData.employeeId === "1" ? "Marco Valentino" : bookingData.employeeId === "2" ? "Sophia Chen" : "David Miller",
            start: bookingData.time,
            end: "11:00", // Default end time
            date: bookingData.date,
            status: "Confirmed"
        };
        setBookings([...bookings, newBooking]);
    };

    const filteredBookings = bookings.filter(booking =>
        booking.date === format(currentDate, "yyyy-MM-dd")
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-white italic">Booking Calendar</h1>
                    <p className="text-gray-400">Manage appointments and daily schedule.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
                        <Button
                            variant="ghost"
                            className="h-9 w-9 p-0 hover:bg-white/10 text-white"
                            onClick={handlePrevDate}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <span className="px-4 text-sm font-semibold min-w-[120px] text-center">
                            {format(currentDate, "MMM dd, yyyy")}
                        </span>
                        <Button
                            variant="ghost"
                            className="h-9 w-9 p-0 hover:bg-white/10 text-white"
                            onClick={handleNextDate}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                    <Button
                        onClick={handleNewBooking}
                        className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all"
                    >
                        <Plus className="w-4 h-4" /> New Booking
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Daily Schedule View */}
                <div className="lg:col-span-3">
                    <Card className="bg-white/5 border-white/10 text-white overflow-hidden backdrop-blur-sm shadow-2xl">
                        <div className="border-b border-white/10 bg-[#0f172a]/50 p-4">
                            <div className="grid grid-cols-8 text-center text-xs font-medium text-gray-500 uppercase tracking-widest">
                                <div className="col-span-1">Time</div>
                                <div className="col-span-7">
                                    {format(currentDate, "EEEE, MMM dd")}
                                </div>
                            </div>
                        </div>
                        <CardContent className="p-0 max-h-[600px] overflow-y-auto custom-scrollbar">
                            <div className="relative">
                                {hours.map((hour) => (
                                    <div key={hour} className="grid grid-cols-8 border-b border-white/5 h-20">
                                        <div className="col-span-1 border-r border-white/5 flex items-start justify-center pt-2 text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                                            {hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                                        </div>
                                        <div className="col-span-7 relative group hover:bg-white/[0.02] transition-colors">
                                            {filteredBookings.map((booking) => {
                                                const [bHour] = booking.start.split(":").map(Number);
                                                if (bHour === hour) {
                                                    return (
                                                        <div key={booking.id} className="absolute inset-x-2 top-2 bottom-2 rounded-xl bg-indigo-600/20 border-l-4 border-indigo-500 p-3 shadow-lg backdrop-blur-sm group/card cursor-pointer hover:bg-indigo-600/30 transition-all z-10 animate-in zoom-in-95 duration-300">
                                                            <div className="flex justify-between items-start">
                                                                <div>
                                                                    <div className="text-xs font-bold text-indigo-100">{booking.customer}</div>
                                                                    <div className="text-[10px] text-indigo-300 font-medium">{booking.service} • {booking.employee}</div>
                                                                </div>
                                                                <Badge className={cn(
                                                                    "text-[8px] h-4 px-1 leading-none uppercase tracking-tighter border-none",
                                                                    booking.status === "Confirmed" ? "bg-emerald-500/80" : "bg-amber-500/80"
                                                                )}>
                                                                    {booking.status}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    );
                                                }
                                                return null;
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar: Upcoming / Stats */}
                <div className="space-y-6">
                    <Card className="bg-white/5 border-white/10 text-white shadow-xl">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                {format(currentDate, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd") ? "Today's Stats" : "Day's Stats"}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-gray-400 font-medium">Confirmed</span>
                                <span className="font-bold">18</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[80%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
                            </div>
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-gray-400 font-medium">Pending</span>
                                <span className="font-bold">4</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full w-[20%] rounded-full shadow-[0_0_8px_rgba(245,158,11,0.3)]" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-white/5 border-white/10 text-white shadow-xl border-l-2 border-l-indigo-500">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-indigo-400" /> Staff Availability
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {["Marco", "Sophia", "David"].map((name) => (
                                <div key={name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-400">
                                        {name[0]}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[10px] font-bold">{name}</div>
                                        <div className="text-[9px] text-gray-500">9:00 AM - 6:00 PM</div>
                                    </div>
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <BookingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveBooking}
            />
        </div>
    );
}
