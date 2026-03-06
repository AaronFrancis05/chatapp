"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    MessageSquare,
    Sparkles,
    FolderKanban,
    Bell,
    Settings,
    User,
    ChevronLeft,
    CreditCard,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const workspaceItems = [
    {
        title: "Overview",
        url: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Conversations",
        url: "/dashboard/conversations",
        icon: MessageSquare,
    },
    {
        title: "AI Tools",
        url: "/dashboard/ai-tools",
        icon: Sparkles,
    },
    {
        title: "Projects",
        url: "/dashboard/projects",
        icon: FolderKanban,
    },
];

const accountItems = [
    {
        title: "Notifications",
        url: "/dashboard/notifications",
        icon: Bell,
    },
    {
        title: "Billing",
        url: "/dashboard/billing",
        icon: CreditCard,
    },
    {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
    },
];

interface AppSidebarProps {
    user?: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
}

export function AppSidebar({ user }: AppSidebarProps) {
    const pathname = usePathname();
    const { state, toggleSidebar } = useSidebar();
    const isCollapsed = state === "collapsed";

    const initials =
        user?.name
            ?.split(" ")
            .map((part) => part[0])
            .join("")
            .toUpperCase() || "U";

    return (
        <Sidebar
            collapsible="icon"
            className="border-r border-purple-100 bg-white/85 backdrop-blur-xl"
        >
            <SidebarHeader className="border-b border-purple-100 px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <Image
                            src="/assets/brainwave-symbol.svg"
                            alt="Chattie logo"
                            width={28}
                            height={28}
                        />
                        {!isCollapsed && (
                            <div className="flex flex-col">
                <span className="text-sm font-semibold leading-none text-zinc-900">
                  Chattie
                </span>
                                <span className="text-xs text-zinc-500">AI Workspace</span>
                            </div>
                        )}
                    </Link>

                    {!isCollapsed && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-xl text-zinc-500 hover:bg-purple-50 hover:text-purple-700"
                            onClick={toggleSidebar}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </SidebarHeader>

            <SidebarContent className="px-3 py-4">
                <SidebarGroup>
                    <SidebarGroupLabel className="px-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                        Workspace
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {workspaceItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={pathname === item.url}
                                        tooltip={item.title}
                                        className={cn(
                                            "rounded-xl text-zinc-600 transition-all hover:bg-purple-50 hover:text-purple-700",
                                            pathname === item.url &&
                                            "bg-purple-600 text-white hover:bg-purple-600 hover:text-white"
                                        )}
                                    >
                                        <Link href={item.url}>
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup className="mt-6">
                    <SidebarGroupLabel className="px-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                        Account
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {accountItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={pathname === item.url}
                                        tooltip={item.title}
                                        className={cn(
                                            "rounded-xl text-zinc-600 transition-all hover:bg-purple-50 hover:text-purple-700",
                                            pathname === item.url &&
                                            "bg-purple-600 text-white hover:bg-purple-600 hover:text-white"
                                        )}
                                    >
                                        <Link href={item.url}>
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="border-t border-purple-100 p-4">
                {!isCollapsed && (
                    <div className="mb-4 rounded-2xl border border-purple-100 bg-[linear-gradient(135deg,_rgba(168,85,247,0.08),_rgba(255,255,255,0.9))] p-4">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-purple-600" />
                            <p className="text-sm font-semibold text-zinc-900">Upgrade workspace</p>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-zinc-500">
                            Unlock smarter automations, better analytics, and premium AI tools.
                        </p>
                        <Button
                            size="sm"
                            className="mt-3 w-full rounded-xl bg-purple-600 text-white hover:bg-purple-700"
                        >
                            View plans
                        </Button>
                    </div>
                )}

                <Link
                    href="/profile"
                    className="flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-purple-100 hover:bg-purple-50/70"
                >
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
                        <AvatarFallback className="bg-purple-100 text-sm font-semibold text-purple-700">
                            {initials}
                        </AvatarFallback>
                    </Avatar>

                    {!isCollapsed && (
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-zinc-900">
                                {user?.name || "User"}
                            </p>
                            <p className="truncate text-xs text-zinc-500">
                                {user?.email || "user@example.com"}
                            </p>
                        </div>
                    )}

                    {!isCollapsed && <User className="h-4 w-4 text-zinc-400" />}
                </Link>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}