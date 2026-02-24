"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Scissors, AlertCircle, Loader2 } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const router = useRouter();

    const validateForm = () => {
        const newErrors: { email?: string; password?: string } = {};
        if (!email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Email is invalid";

        if (!password) newErrors.password = "Password is required";
        else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);

        try {
            const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
            const res = await fetch(`${apiBaseUrl}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("token", data.access_token);
                localStorage.setItem("user", JSON.stringify(data.user));
                toast.success("Login successful! Welcome to Luxury Salon.");
                router.push("/");
            } else {
                toast.error(data.message || "Invalid credentials. Please try again.");
            }
        } catch (error) {
            toast.error("Something went wrong. Please check your connection.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#020617] relative overflow-hidden font-sans">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)]" />
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-700" />

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="flex flex-col items-center mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/20 rotate-12 hover:rotate-0 transition-transform cursor-pointer">
                        <Scissors className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-white mb-2 italic">LUXURY SALON</h1>
                    <p className="text-gray-400 font-medium">Management Portal Access</p>
                </div>

                <Card className="bg-white/[0.03] border-white/10 backdrop-blur-2xl text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-t-white/20 animate-in fade-in zoom-in-95 duration-500 delay-200">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-xl font-bold">Welcome Back</CardTitle>
                        <CardDescription className="text-gray-400">
                            Enter your credentials to secure your session
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleLogin}>
                        <CardContent className="space-y-5">
                            <div className="space-y-2 group">
                                <Label htmlFor="email" className="text-sm font-semibold text-gray-300 group-focus-within:text-indigo-400 transition-colors">Email Address</Label>
                                <div className="relative">
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="owner@luxurysalon.com"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (errors.email) setErrors({ ...errors, email: "" });
                                        }}
                                        className={`bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus:ring-2 focus:ring-indigo-500 h-12 transition-all ${errors.email ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                    />
                                    {errors.email && (
                                        <div className="flex items-center gap-1.5 mt-2 text-red-400 text-xs animate-in slide-in-from-left-2 duration-300">
                                            <AlertCircle className="w-3.5 h-3.5" />
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2 group">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-sm font-semibold text-gray-300 group-focus-within:text-indigo-400 transition-colors">Security Key</Label>
                                    <button type="button" className="text-[10px] uppercase font-bold text-indigo-400 hover:text-indigo-300 transition-colors tracking-widest">Forgot?</button>
                                </div>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            if (errors.password) setErrors({ ...errors, password: "" });
                                        }}
                                        placeholder="••••••••"
                                        className={`bg-white/5 border-white/10 text-white focus:ring-2 focus:ring-indigo-500 h-12 transition-all ${errors.password ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                    />
                                    {errors.password && (
                                        <div className="flex items-center gap-1.5 mt-2 text-red-400 text-xs animate-in slide-in-from-left-2 duration-300">
                                            <AlertCircle className="w-3.5 h-3.5" />
                                            {errors.password}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-2 pb-8">
                            <Button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-12 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95 flex items-center justify-center gap-2"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    "Authorize Access"
                                )}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
                <p className="mt-8 text-center text-gray-500 text-xs tracking-widest uppercase font-medium animate-in fade-in duration-1000 delay-500">
                    Secure Dashboard Environment © 2026
                </p>
            </div>
        </div>
    );
}
