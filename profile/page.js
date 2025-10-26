import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Award, Heart, Target, TrendingUp, Edit, Camera } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import ProfileStats from "../components/profile/ProfileStats";
import EditProfileDialog from "../components/profile/EditProfileDialog";
import RecentActivity from "../components/profile/RecentActivity";

const rankThresholds = {
  "Beginner": 0,
  "Change Maker": 100,
  "Kindness Champion": 500,
  "Impact Leader": 1500,
  "Humanity Hero": 3000
};

const rankColors = {
  "Beginner": "from-gray-400 to-gray-600",
  "Change Maker": "from-blue-400 to-blue-600",
  "Kindness Champion": "from-green-400 to-green-600",
  "Impact Leader": "from-purple-400 to-purple-600",
  "Humanity Hero": "from-yellow-400 to-yellow-600"
};

export default function Profile() {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: donations = [] } = useQuery({
    queryKey: ['userDonations', user?.email],
    queryFn: () => base44.entities.Donation.filter({ created_by: user.email }, '-created_date'),
    enabled: !!user,
  });

  const { data: participations = [] } = useQuery({
    queryKey: ['userParticipations', user?.email],
    queryFn: () => base44.entities.Participation.filter({ created_by: user.email }, '-created_date'),
    enabled: !!user,
  });

  const verifiedDonations = donations.filter(d => d.status === 'verified');
  const completedChallenges = participations.filter(p => p.status === 'verified');

  const getNextRank = () => {
    const currentPoints = user?.total_points || 0;
    const ranks = Object.keys(rankThresholds);
    for (let i = 0; i < ranks.length; i++) {
      if (currentPoints < rankThresholds[ranks[i]]) {
        return { rank: ranks[i], points: rankThresholds[ranks[i]] };
      }
    }
    return null;
  };

  const nextRank = getNextRank();
  const progress = nextRank 
    ? ((user?.total_points || 0) / nextRank.points) * 100 
    : 100;

  if (userLoading) {
    return (
      <div className="p-8">
        <Skeleton className="h-64 w-full mb-6" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <Card className="overflow-hidden border-none shadow-lg">
          <div 
            className={`h-32 bg-gradient-to-r ${rankColors[user?.current_rank || 'Beginner']}`}
          />
          <CardContent className="relative pt-0 pb-8">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16">
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
                  <AvatarImage src={user?.profile_photo} />
                  <AvatarFallback className="bg-green-500 text-white text-3xl">
                    {user?.full_name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{user?.full_name}</h1>
                    <p className="text-gray-600 mt-1">{user?.email}</p>
                    {user?.college && (
                      <p className="text-sm text-gray-500 mt-1">{user.college} • {user.city}</p>
                    )}
                  </div>
                  <Button 
                    onClick={() => setEditDialogOpen(true)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={`bg-gradient-to-r ${rankColors[user?.current_rank || 'Beginner']} text-white border-none px-4 py-1`}>
                      <Award className="w-4 h-4 mr-1" />
                      {user?.current_rank || 'Beginner'}
                    </Badge>
                    {nextRank && (
                      <span className="text-sm text-gray-600">
                        {nextRank.points - (user?.total_points || 0)} points to {nextRank.rank}
                      </span>
                    )}
                  </div>
                  {nextRank && (
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500 rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  )}
                </div>

                {user?.bio && (
                  <p className="mt-4 text-gray-700">{user.bio}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <ProfileStats 
          totalPoints={user?.total_points || 0}
          donationsCount={verifiedDonations.length}
          challengesCompleted={completedChallenges.length}
        />

        <RecentActivity 
          donations={donations.slice(0, 5)}
          participations={participations.slice(0, 5)}
        />
      </div>

      <EditProfileDialog 
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        user={user}
      />
    </div>
  );
}