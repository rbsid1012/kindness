import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Gift } from "lucide-react";

import RewardCard from "../components/rewards/RewardCard";
import RedemptionHistory from "../components/rewards/RedemptionHistory";
import RankProgress from "../components/rewards/RankProgress";

export default function Rewards() {
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: rewards = [] } = useQuery({
    queryKey: ['rewards'],
    queryFn: () => base44.entities.Reward.filter({ is_available: true }, '-points_required'),
    initialData: [],
  });

  const { data: redemptions = [] } = useQuery({
    queryKey: ['myRedemptions', user?.email],
    queryFn: () => base44.entities.Redemption.filter({ created_by: user.email }, '-created_date'),
    enabled: !!user,
    initialData: [],
  });

  const categorizedRewards = {
    "Recognition": rewards.filter(r => r.category === "Recognition"),
    "Certificate": rewards.filter(r => r.category === "Certificate"),
    "Merchandise": rewards.filter(r => r.category === "Merchandise"),
    "Experience": rewards.filter(r => r.category === "Experience"),
    "Gift Card": rewards.filter(r => r.category === "Gift Card"),
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Rewards & Recognition
          </h1>
          <p className="text-gray-600">
            Redeem your kindness points for exciting rewards and recognition
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-lg border-2 border-green-500">
            <CardContent className="p-6 text-center">
              <Award className="w-12 h-12 mx-auto mb-3 text-green-600" />
              <p className="text-sm text-gray-600 mb-1">Available Points</p>
              <p className="text-4xl font-bold text-green-600">
                {user?.total_points || 0}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <Gift className="w-12 h-12 mx-auto mb-3 text-blue-600" />
              <p className="text-sm text-gray-600 mb-1">Rewards Claimed</p>
              <p className="text-4xl font-bold text-blue-600">
                {redemptions.length}
              </p>
            </CardContent>
          </Card>

          <RankProgress user={user} />
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="bg-white border border-gray-200">
            <TabsTrigger value="browse">Browse Rewards</TabsTrigger>
            <TabsTrigger value="history">My Redemptions</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-8">
            {Object.entries(categorizedRewards).map(([category, items]) => (
              items.length > 0 && (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{category}</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map(reward => (
                      <RewardCard 
                        key={reward.id} 
                        reward={reward}
                        userPoints={user?.total_points || 0}
                      />
                    ))}
                  </div>
                </div>
              )
            ))}
          </TabsContent>

          <TabsContent value="history">
            <RedemptionHistory redemptions={redemptions} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}