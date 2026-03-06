"use client";

import {
  Activity,
  ArrowUpRight,
  Bot,
  Clock3,
  Filter,
  MessageSquare,
  Search,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const overviewStats = [
  {
    title: "Active conversations",
    value: "1,284",
    change: "+12.4%",
    description: "More chat activity this week",
    icon: MessageSquare,
  },
  {
    title: "AI responses generated",
    value: "8,942",
    change: "+18.2%",
    description: "Assistant output across the workspace",
    icon: Bot,
  },
  {
    title: "Resolved tasks",
    value: "326",
    change: "+7.8%",
    description: "Workflow completions this month",
    icon: Zap,
  },
  {
    title: "Team productivity",
    value: "94%",
    change: "+4.1%",
    description: "Average efficiency score",
    icon: TrendingUp,
  },
];

const quickActions = [
  "Create new conversation",
  "Summarize recent activity",
  "Draft a smart reply",
  "Generate project ideas",
];

const recentActivity = [
  {
    title: "Weekly summary generated",
    time: "2 min ago",
    status: "completed",
  },
  {
    title: "New team conversation started",
    time: "18 min ago",
    status: "live",
  },
  {
    title: "Content draft prepared by AI",
    time: "1 hour ago",
    status: "completed",
  },
  {
    title: "Project notes organized",
    time: "3 hours ago",
    status: "review",
  },
];

const topConversations = [
  {
    title: "Product launch planning",
    messages: 124,
    owner: "JW",
    mood: "High engagement",
  },
  {
    title: "Customer support assistant",
    messages: 98,
    owner: "AB",
    mood: "Stable",
  },
  {
    title: "Marketing content generation",
    messages: 87,
    owner: "CD",
    mood: "Growing",
  },
];

const usageBreakdown = [
  { label: "Smart replies", value: 82 },
  { label: "Summaries", value: 68 },
  { label: "Task support", value: 54 },
  { label: "Collaboration tools", value: 73 },
];

export default function DashboardPage() {
  return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.10),_transparent_30%),linear-gradient(to_bottom_right,_#faf5ff,_#f8fafc,_#ffffff)]">
        <header className="sticky top-0 z-30 border-b border-purple-100 bg-white/70 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-2 rounded-xl text-zinc-600 hover:bg-purple-50 hover:text-purple-700" />
              <Separator orientation="vertical" className="h-6 bg-purple-100" />
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
                  Dashboard
                </h1>
                <p className="text-xs text-zinc-500">
                  Your AI workspace at a glance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                    placeholder="Search conversations, activity, projects..."
                    className="h-10 w-[320px] rounded-xl border-purple-100 bg-white pl-9 shadow-sm"
                />
              </div>

              <Button
                  variant="outline"
                  size="sm"
                  className="hidden rounded-xl border-purple-200 bg-white hover:bg-purple-50 md:inline-flex"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>

              <LogoutButton variant="outline" size="sm" />
            </div>
          </div>
        </header>

        <main className="space-y-8 p-6">
          <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Card className="overflow-hidden rounded-[2rem] border border-purple-100 bg-white/80 shadow-xl shadow-purple-100/40 backdrop-blur">
              <CardContent className="p-0">
                <div className="grid gap-10 px-8 py-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <Badge className="rounded-full bg-purple-100 px-3 py-1 text-purple-700 hover:bg-purple-100">
                      AI workspace
                    </Badge>

                    <h2 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-zinc-900">
                      Welcome back — here’s what Chattie has been doing for your team.
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600">
                      Track conversation activity, productivity insights, and AI usage
                      across your workspace in one clean dashboard.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button className="rounded-xl bg-purple-600 text-white hover:bg-purple-700">
                        Start new chat
                      </Button>
                      <Button
                          variant="outline"
                          className="rounded-xl border-purple-200 bg-white hover:bg-purple-50"
                      >
                        View reports
                      </Button>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      {quickActions.map((action) => (
                          <div
                              key={action}
                              className="rounded-full border border-purple-100 bg-purple-50/70 px-4 py-2 text-xs font-medium text-purple-700"
                          >
                            {action}
                          </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-4 top-10 h-20 w-20 rounded-full bg-purple-300/30 blur-2xl" />
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-fuchsia-300/25 blur-2xl" />

                    <div className="relative overflow-hidden rounded-[1.75rem] border border-purple-100 bg-zinc-950">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                        </div>
                        <span className="text-xs text-zinc-400">Live assistant</span>
                      </div>

                      <Image
                          src="/assets/hero/robot.jpg"
                          alt="AI workspace preview"
                          width={900}
                          height={700}
                          className="h-72 w-full object-cover"
                          priority
                      />

                      <div className="border-t border-white/10 bg-black/50 px-4 py-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-white">
                            “Summarize today’s team progress.”
                          </p>
                          <Sparkles className="h-4 w-4 text-purple-300" />
                        </div>
                        <p className="mt-2 text-xs leading-5 text-zinc-300">
                          AI summary ready with key highlights, next steps, and open items.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border border-purple-100 bg-white/80 shadow-xl shadow-purple-100/30">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-zinc-900">
                  Recent activity
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  What’s happening in your workspace right now
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((item) => (
                    <div
                        key={item.title}
                        className="flex items-start justify-between rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4"
                    >
                      <div className="flex gap-3">
                        <div className="mt-1 rounded-xl bg-purple-100 p-2 text-purple-700">
                          <Activity className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900">
                            {item.title}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                            <Clock3 className="h-3.5 w-3.5" />
                            {item.time}
                          </div>
                        </div>
                      </div>

                      <Badge
                          className={
                            item.status === "completed"
                                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                                : item.status === "live"
                                    ? "bg-purple-100 text-purple-700 hover:bg-purple-100"
                                    : "bg-amber-100 text-amber-700 hover:bg-amber-100"
                          }
                      >
                        {item.status}
                      </Badge>
                    </div>
                ))}
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {overviewStats.map((item) => (
                <Card
                    key={item.title}
                    className="rounded-[1.75rem] border border-purple-100 bg-white/80 shadow-md shadow-purple-100/20"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        {item.change}
                      </div>
                    </div>

                    <p className="mt-5 text-sm font-medium text-zinc-500">
                      {item.title}
                    </p>
                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">
                      {item.value}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-zinc-500">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <Card className="rounded-[2rem] border border-purple-100 bg-white/80 shadow-md shadow-purple-100/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-900">
                    Top conversations
                  </CardTitle>
                  <CardDescription className="text-zinc-500">
                    Your most active spaces this week
                  </CardDescription>
                </div>
                <Button
                    variant="outline"
                    className="rounded-xl border-purple-200 bg-white hover:bg-purple-50"
                >
                  View all
                </Button>
              </CardHeader>

              <CardContent className="space-y-4">
                {topConversations.map((conversation) => (
                    <div
                        key={conversation.title}
                        className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50/60 p-4"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-11 w-11">
                          <AvatarFallback className="bg-purple-100 font-semibold text-purple-700">
                            {conversation.owner}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="text-sm font-semibold text-zinc-900">
                            {conversation.title}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {conversation.messages} messages • {conversation.mood}
                          </p>
                        </div>
                      </div>

                      <Button
                          variant="ghost"
                          className="rounded-xl text-purple-700 hover:bg-purple-50 hover:text-purple-700"
                      >
                        Open
                      </Button>
                    </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border border-purple-100 bg-white/80 shadow-md shadow-purple-100/20">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-zinc-900">
                  Feature usage
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  How your team is using Chattie
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                {usageBreakdown.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-zinc-700">{item.label}</span>
                        <span className="text-zinc-500">{item.value}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-purple-100/70">
                        <div
                            className="h-full rounded-full bg-purple-600"
                            style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                ))}

                <div className="rounded-2xl border border-purple-100 bg-[linear-gradient(135deg,_rgba(168,85,247,0.08),_rgba(255,255,255,0.95))] p-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    <p className="text-sm font-semibold text-zinc-900">
                      AI recommendation
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-zinc-600">
                    Your team is highly engaged with smart replies. Consider enabling
                    workflow automations to boost task completion even further.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
  );
}