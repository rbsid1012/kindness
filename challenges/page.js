import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

import ChallengeCard from "../components/challenges/ChallengeCard";
import MyChallenges from "../components/challenges/MyChallenges";

export default function Challenges() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: challenges = [], isLoading } = useQuery({
    queryKey: ['challenges'],
    queryFn: () => base44.entities.Challenge.filter({ is_active: true }, '-created_date'),
    initialData: [],
  });

  const { data: participations = [] } = useQuery({
    queryKey: ['myParticipations', user?.email],
    queryFn: () => base44.entities.Participation.filter({ created_by: user.email }),
    enabled: !!user,
    initialData: [],
  });

  const filteredChallenges = challenges.filter(challenge => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeTab === "all" || challenge.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", "Donation", "Volunteering", "Awareness", "Community Service", "Environmental"];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Kindness Challenges
          </h1>
          <p className="text-gray-600">
            Complete challenges, earn points, and make a difference in your community
          </p>
        </div>

        <Tabs defaultValue="explore" className="space-y-6">
          <TabsList className="bg-white border border-gray-200">
            <TabsTrigger value="explore">Explore Challenges</TabsTrigger>
            <TabsTrigger value="my-challenges">My Challenges</TabsTrigger>
          </TabsList>

          <TabsContent value="explore" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search challenges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === category
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {category === "all" ? "All" : category}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChallenges.map(challenge => (
                <ChallengeCard 
                  key={challenge.id} 
                  challenge={challenge}
                  userEmail={user?.email}
                  existingParticipation={participations.find(p => p.challenge_id === challenge.id)}
                />
              ))}
            </div>

            {filteredChallenges.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No challenges found</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="my-challenges">
            <MyChallenges participations={participations} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}