import { PublicLayout } from "@/ui/layouts";
import Link from "next/link";

export default function HomePage() {
    return (
        <PublicLayout>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                {/* Hero Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            Welcome to Selsipads
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                            Multichain launchpad platform for token presales and fairlaunches
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link
                                href="/presale"
                                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                            >
                                Browse Presales
                            </Link>
                            <Link
                                href="/presale/create"
                                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-blue-600"
                            >
                                Create Presale
                            </Link>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
                        <FeatureCard
                            icon="🚀"
                            title="Token Presales"
                            description="Launch your token presale with customizable parameters and automatic liquidity locking"
                            href="/presale"
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Fairlaunch"
                            description="Fair distribution mechanism ensuring equal opportunity for all participants"
                            href="/presale"
                        />
                        <FeatureCard
                            icon="🔒"
                            title="Liquidity Lock"
                            description="Secure liquidity locking with customizable duration and unlock schedules"
                            href="/presale"
                        />
                        <FeatureCard
                            icon="💬"
                            title="Alpha Feed"
                            description="Share and discover alpha from the community with real-time insights"
                            href="/alpha"
                        />
                    </div>

                    {/* Stats */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
                        <StatCard label="Total Presales" value="150+" />
                        <StatCard label="Total Raised" value="$50M+" />
                        <StatCard label="Participants" value="25K+" />
                        <StatCard label="Chains Supported" value="4" />
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}

function FeatureCard({ icon, title, description, href }: { icon: string; title: string; description: string; href?: string }) {
    const content = (
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );

    if (href) {
        return (
            <Link href={href} className="block">
                {content}
            </Link>
        );
    }

    return content;
}

function StatCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-3xl font-bold text-blue-600 mb-2">{value}</div>
            <div className="text-gray-600">{label}</div>
        </div>
    );
}
