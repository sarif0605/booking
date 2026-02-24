"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { AuthGuard } from "@/components/auth/auth-guard";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const formattedPath = pathname === "/" ? "Overview" : pathname.split("/").filter(Boolean)[0];
    const pageTitle = formattedPath.charAt(0).toUpperCase() + formattedPath.slice(1);

    return (
        <AuthGuard>
            <div className="flex h-screen bg-[#020617] text-white overflow-hidden">
                <Sidebar />
                <main className="flex-1 flex flex-col overflow-hidden">
                    <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#020617]/50 backdrop-blur-md">
                        <h2 className="text-sm font-medium text-gray-400">Dashboard / {pageTitle}</h2>
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-semibold text-white">Admin Owner</span>
                                <span className="text-xs text-gray-500">owner@luxurysalon.com</span>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold">
                                AO
                            </div>
                        </div>
                    </header>
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        {children}
                    </div>
                </main>
                <Toaster position="top-right" />
            </div>
        </AuthGuard>
    );
}
