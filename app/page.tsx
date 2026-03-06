import Image from "next/image";
import Link from "next/link";
import {
    assets,
    benefits,
    brainwaveServices,
    brainwaveServicesIcons,
    collabApps,
    collabContent,
    heroIcons,
    navigation,
    pricing,
    roadmap,
    socials,
} from "@/constants/data";

export default function Home() {
    return (
        <main className="bg-white text-zinc-900">
            <header className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
                    <Link href="/" className="flex items-center gap-3">
                        <Image
                            src={assets.logos.brainwaveSymbol}
                            alt="Chattie logo"
                            width={28}
                            height={28}
                        />
                        <span className="text-lg font-bold tracking-tight">Chattie</span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navigation
                            .filter((item) => !("onlyMobile" in item && item.onlyMobile))
                            .map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.url}
                                    className="text-sm font-medium text-zinc-600 transition hover:text-purple-600"
                                >
                                    {item.title}
                                </Link>
                            ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/auth/sign-in"
                            className="hidden rounded-lg px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 sm:inline-flex"
                        >
                            Sign in
                        </Link>
                        <Link
                            href="/auth/sign-up"
                            className="inline-flex h-10 items-center justify-center rounded-xl bg-purple-600 px-4 text-sm font-semibold text-white transition hover:bg-purple-700"
                        >
                            Get started
                        </Link>
                    </div>
                </div>
            </header>

            <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.18),_transparent_35%),linear-gradient(to_bottom_right,_#faf5ff,_#f8fafc,_#ffffff)]">
                <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-14 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:px-12 lg:py-24">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-purple-700 shadow-sm backdrop-blur">
                            <Image
                                src={assets.logos.brainwaveSymbol}
                                alt="Brand symbol"
                                width={18}
                                height={18}
                            />
                            AI-powered conversations for modern teams
                        </div>

                        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Meet <span className="text-purple-600">Chattie</span>, the smart way
                            to chat, create, and get work done faster.
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
                            From quick answers to polished workflows, Chattie helps you stay
                            organized, collaborate better, and move from idea to execution
                            without friction.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <Link
                                href="/auth/sign-up"
                                className="inline-flex h-12 items-center justify-center rounded-xl bg-purple-600 px-6 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:bg-purple-700"
                            >
                                Start for free
                            </Link>
                            <Link
                                href="/auth/sign-in"
                                className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
                            >
                                Sign in
                            </Link>
                        </div>

                        <div className="mt-10">
                            <p className="mb-4 text-sm font-medium text-zinc-500">
                                Designed for speed, clarity, and delightful productivity
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                {heroIcons.map((icon) => (
                                    <div
                                        key={icon}
                                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-white/80 shadow-sm"
                                    >
                                        <Image src={icon} alt="Feature icon" width={22} height={22} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-purple-300/30 blur-3xl" />
                        <div className="absolute -right-8 bottom-10 h-44 w-44 rounded-full bg-fuchsia-300/30 blur-3xl" />

                        <div className="relative rounded-[2rem] border border-white/50 bg-white/60 p-3 shadow-2xl shadow-purple-200/40 backdrop-blur-xl">
                            <div className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-zinc-950">
                                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                                    </div>
                                    <span className="text-xs text-zinc-400">Chattie Workspace</span>
                                </div>

                                <div className="relative">
                                    <Image
                                        src={assets.hero.robot}
                                        alt="AI assistant"
                                        width={900}
                                        height={900}
                                        className="h-auto w-full object-cover"
                                        priority
                                    />
                                    <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/60 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                                        <p className="text-sm font-medium text-white">
                                            “Summarize my tasks, draft a reply, and keep the workflow moving.”
                                        </p>
                                        <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-zinc-300">
                        Smart assistance active
                      </span>
                                            <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-200">
                        Live
                      </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -left-4 bottom-8 hidden rounded-2xl border border-purple-200 bg-white/90 px-4 py-3 shadow-lg md:block">
                            <p className="text-sm font-semibold text-zinc-900">Faster replies</p>
                            <p className="text-xs text-zinc-500">Respond in seconds, not minutes</p>
                        </div>

                        <div className="absolute -right-4 top-8 hidden rounded-2xl border border-zinc-200 bg-white/90 px-4 py-3 shadow-lg md:block">
                            <p className="text-sm font-semibold text-zinc-900">Cleaner workflow</p>
                            <p className="text-xs text-zinc-500">One place for tasks and chats</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="features" className="border-y border-zinc-200 bg-zinc-50/70">
                <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {brainwaveServicesIcons.map((icon, index) => (
                            <div
                                key={icon}
                                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm"
                            >
                                <Image
                                    src={icon}
                                    alt={brainwaveServices[index] ?? "Service icon"}
                                    width={20}
                                    height={20}
                                />
                                <span className="text-sm font-medium text-zinc-700">
                  {brainwaveServices[index] ?? "Smart feature"}
                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
            Why teams love Chattie
          </span>
                    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                        Everything you need for a better AI workspace
                    </h2>
                    <p className="mt-4 text-zinc-600">
                        Thoughtful features, cleaner interactions, and a modern interface
                        designed to keep your work flowing.
                    </p>
                </div>

                <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {benefits.map((benefit) => (
                        <div
                            key={benefit.id}
                            className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50">
                                <Image
                                    src={benefit.iconUrl}
                                    alt={benefit.title}
                                    width={28}
                                    height={28}
                                />
                            </div>

                            <h3 className="mt-6 text-xl font-semibold">{benefit.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-zinc-600">
                                {benefit.text}
                            </p>

                            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-100 bg-zinc-50">
                                <Image
                                    src={benefit.imageUrl}
                                    alt={benefit.title}
                                    width={600}
                                    height={400}
                                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="how-to-use" className="bg-zinc-950 text-white">
                <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-12">
                    <div>
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-purple-300">
              Integrations & collaboration
            </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            Connect the tools your team already loves
                        </h2>
                        <p className="mt-4 max-w-xl text-zinc-400">
                            Chattie brings collaboration, automation, and communication into
                            one smooth experience so your team can work smarter together.
                        </p>

                        <div className="mt-8 space-y-5">
                            {collabContent.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                                >
                                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {collabApps.map((app) => (
                            <div
                                key={app.id}
                                className="flex min-h-32 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center"
                            >
                                <Image
                                    src={app.icon}
                                    alt={app.title}
                                    width={app.width}
                                    height={app.height}
                                    className="object-contain"
                                />
                                <p className="mt-4 text-sm font-medium text-zinc-200">
                                    {app.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="pricing" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
            Pricing
          </span>
                    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                        Plans for individuals, teams, and growing products
                    </h2>
                    <p className="mt-4 text-zinc-600">
                        Start free, upgrade when you need more power, and scale with
                        confidence.
                    </p>
                </div>

                <div className="mt-14 grid gap-6 lg:grid-cols-3">
                    {pricing.map((plan, index) => (
                        <div
                            key={plan.id}
                            className={`rounded-3xl border p-8 shadow-sm ${
                                index === 1
                                    ? "border-purple-300 bg-purple-50 shadow-purple-100"
                                    : "border-zinc-200 bg-white"
                            }`}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold">{plan.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                                        {plan.description}
                                    </p>
                                </div>
                                {index === 1 && (
                                    <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                    Popular
                  </span>
                                )}
                            </div>

                            <div className="mt-8">
                                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price ? `$${plan.price}` : "Custom"}
                  </span>
                                    {plan.price && <span className="pb-1 text-zinc-500">/ month</span>}
                                </div>
                            </div>

                            <ul className="mt-8 space-y-4">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <Image
                                            src={assets.ui.check}
                                            alt="Check"
                                            width={18}
                                            height={18}
                                            className="mt-0.5"
                                        />
                                        <span className="text-sm text-zinc-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={index === 2 ? "/auth/sign-up" : "/auth/sign-up"}
                                className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold transition ${
                                    index === 1
                                        ? "bg-purple-600 text-white hover:bg-purple-700"
                                        : "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50"
                                }`}
                            >
                                {index === 2 ? "Contact sales" : "Get started"}
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section id="roadmap" className="bg-zinc-50">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
                    <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-medium text-purple-700">
              Roadmap
            </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                            Built with momentum and a clear product direction
                        </h2>
                        <p className="mt-4 text-zinc-600">
                            We’re shaping Chattie into a smarter, faster, and more collaborative
                            experience with features users actually want.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2">
                        {roadmap.map((item) => (
                            <div
                                key={item.id}
                                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm"
                            >
                                <Image
                                    src={item.imageUrl}
                                    alt={item.title}
                                    width={900}
                                    height={500}
                                    className="h-56 w-full object-cover"
                                />
                                <div className="p-6">
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-sm text-zinc-500">{item.date}</span>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                item.status === "done"
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-amber-100 text-amber-700"
                                            }`}
                                        >
                      {item.status}
                    </span>
                                    </div>
                                    <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
                <div className="rounded-[2rem] bg-zinc-950 px-8 py-14 text-center text-white shadow-2xl sm:px-12">
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-purple-300">
            Ready to begin?
          </span>
                    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                        Start chatting smarter with Chattie today
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
                        Create your account, explore the workspace, and bring AI-powered
                        productivity into your daily flow.
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                        <Link
                            href="/auth/sign-up"
                            className="inline-flex h-12 items-center justify-center rounded-xl bg-purple-600 px-6 text-sm font-semibold text-white transition hover:bg-purple-700"
                        >
                            Create account
                        </Link>
                        <Link
                            href="/auth/sign-in"
                            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Sign in
                        </Link>
                    </div>
                </div>
            </section>

            <footer className="border-t border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                    <div>
                        <div className="flex items-center gap-3">
                            <Image
                                src={assets.logos.brainwaveSymbol}
                                alt="Chattie logo"
                                width={24}
                                height={24}
                            />
                            <span className="text-lg font-bold">Chattie</span>
                        </div>
                        <p className="mt-3 text-sm text-zinc-500">
                            AI-powered communication and workflow support for modern teams.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                        {socials.map((social) => (
                            <Link
                                key={social.id}
                                href={social.url}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white transition hover:border-purple-300 hover:bg-purple-50"
                                aria-label={social.title}
                            >
                                <Image
                                    src={social.iconUrl}
                                    alt={social.title}
                                    width={18}
                                    height={18}
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </footer>
        </main>
    );
}