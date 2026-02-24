"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Calendar,
    Scissors,
    Users,
    History,
    Settings,
    LogOut,
    ChevronRight
} from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const sidebarItems = [
    { name: "Overview", href: "/", icon: LayoutDashboard },
    { name: "Bookings", href: "/bookings", icon: Calendar },
    { name: "Services", href: "/services", icon: Scissors },
    { name: "Staff", href: "/employees", icon: Users },
    { name: "Transactions", href: "/transactions", icon: History },
    { name: "Customers", href: "/customers", icon: Users },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/login");
    };

    return (
        <div className="w-64 h-full bg-[#0f172a] text-gray-400 flex flex-col border-r border-white/5">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <Scissors className="text-white w-5 h-5" />
                </div>
                <span className="text-white font-bold text-lg">Luxury Salon</span>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-indigo-600/10 text-white"
                                    : "hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5",
                                isActive ? "text-indigo-500" : "group-hover:text-indigo-400"
                            )} />
                            <span className="flex-1 font-medium">{item.name}</span>
                            {isActive && <ChevronRight className="w-4 h-4 text-indigo-500" />}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <button
                            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all text-left group"
                        >
                            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">Logout Session</span>
                        </button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-[#1e293b] border-white/10 text-white">
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-400">
                                This will end your current session and you will need to login again to access the dashboard.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleLogout}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Logout
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    );
}
