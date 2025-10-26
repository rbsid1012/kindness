"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import {
  Home,
  Trophy,
  Gift,
  Target,
  Heart,
  LogOut,
  Award,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const queryClient = new QueryClient();

const navigationItems = [
  { title: "Profile", url: "/profile", icon: Home },
  { title: "Challenges", url: "/challenges", icon: Target },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "Rewards", url: "/rewards", icon: Gift },
  { title: "My Donations", url: "/donation", icon: Heart },
];

const rankColors = {
  Beginner: "bg-gray-100 text-gray-700",
  "Change Maker": "bg-blue-100 text-blue-700",
  "Kindness Champion": "bg-green-100 text-green-700",
  "Impact Leader": "bg-purple-100 text-purple-700",
  "Humanity Hero": "bg-yellow-100 text-yellow-700",
};

function LayoutContent({ children }) {
  const pathname = usePathname();

  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
    initialData: null,
  });

  return (
    <html lang="en">
      <body>
        <SidebarProvider>
          <style>{`
            :root {
              --primary-green: #10b981;
              --primary-green-dark: #059669;
              --primary-green-light: #d1fae5;
              --background: #fafaf9;
            }
          `}</style>

          <div
            className="min-h-screen flex w-full"
            style={{ backgroundColor: "var(--background)" }}
          >
            {/* Sidebar */}
            <Sidebar className="border-r border-gray-200 bg-white">
              <SidebarHeader className="border-b border-gray-200 p-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-dark) 100%)",
                    }}
                  >
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">Kindness App</h2>
                    <p className="text-xs text-gray-500">Society Youth United</p>
                  </div>
                </div>
              </SidebarHeader>

              <SidebarContent className="p-3">
                {user && (
                  <div
                    className="mb-6 p-4 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--primary-green-light) 0%, #ecfdf5 100%)",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                        <AvatarImage src={user.profile_photo} />
                        <AvatarFallback
                          style={{ backgroundColor: "var(--primary-green)" }}
                          className="text-white"
                        >
                          {user.full_name?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {user.full_name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {user.college || "College Student"}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Points</span>
                        <span
                          className="font-bold"
                          style={{ color: "var(--primary-green)" }}
                        >
                          {user.total_points || 0}
                        </span>
                      </div>
                      <Badge
                        className={`w-full justify-center ${
                          rankColors[user.current_rank || "Beginner"]
                        }`}
                      >
                        <Award className="w-3 h-3 mr-1" />
                        {user.current_rank || "Beginner"}
                      </Badge>
                    </div>
                  </div>
                )}

                <SidebarGroup>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {navigationItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton
                            asChild
                            className={`hover:bg-green-50 transition-colors duration-200 rounded-lg mb-1 ${
                              pathname === item.url ? "bg-green-50" : ""
                            }`}
                          >
                            <Link
                              href={item.url}
                              className="flex items-center gap-3 px-3 py-2"
                            >
                              <item.icon
                                className="w-5 h-5"
                                style={{
                                  color:
                                    pathname === item.url
                                      ? "var(--primary-green)"
                                      : "#6b7280",
                                }}
                              />
                              <span
                                className={`font-medium ${
                                  pathname === item.url
                                    ? "text-green-700"
                                    : "text-gray-700"
                                }`}
                              >
                                {item.title}
                              </span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>

              <SidebarFooter className="border-t border-gray-200 p-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-gray-700 hover:text-red-600 hover:bg-red-50"
                  onClick={() => base44.auth.logout()}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </SidebarFooter>
            </Sidebar>

            {/* Main content */}
            <main className="flex-1 flex flex-col">
              <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden">
                <div className="flex items-center gap-4">
                  <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
                  <h1 className="text-xl font-semibold">Kindness App</h1>
                </div>
              </header>

              <div className="flex-1 overflow-auto">{children}</div>
            </main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <LayoutContent>{children}</LayoutContent>
    </QueryClientProvider>
  );
}
