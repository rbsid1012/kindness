import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Crown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const rankColors = {
  "Beginner": "bg-gray-100 text-gray-700",
  "Change Maker": "bg-blue-100 text-blue-700",
  "Kindness Champion": "bg-green-100 text-green-700",
  "Impact Leader": "bg-purple-100 text-purple-700",
  "Humanity Hero": "bg-yellow-100 text-yellow-700"
};

export default function Leaderboard() {
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const allUsers = await base44.entities.User.list();
      return allUsers.sort((a, b) => (b.total_points || 0) - (a.total_points || 0));
    },
  });

  const { data: currentUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const currentUserRank = users.findIndex(u => u.email === currentUser?.email) + 1;

  const topThree = users.slice(0, 3);
  const restOfUsers = users.slice(3);

  if (isLoading) {
    return (
      <div className="p-8">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-64" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Leaderboard
          </h1>
          <p className="text-gray-600">
            Top kindness champions making the world a better place
          </p>
        </div>

        {currentUserRank > 0 && (
          <Card className="mb-8 border-2 border-green-500 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-green-600">
                    #{currentUserRank}
                  </div>
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={currentUser?.profile_photo} />
                    <AvatarFallback className="bg-green-500 text-white">
                      {currentUser?.full_name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">You</p>
                    <p className="text-sm text-gray-600">{currentUser?.college}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">
                    {currentUser?.total_points || 0}
                  </p>
                  <p className="text-sm text-gray-600">points</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {topThree.map((user, index) => {
            const icons = [
              <Crown className="w-8 h-8 text-yellow-500" />,
              <Trophy className="w-8 h-8 text-gray-400" />,
              <Medal className="w-8 h-8 text-orange-600" />
            ];
            const bgGradients = [
              "from-yellow-100 to-yellow-50",
              "from-gray-100 to-gray-50",
              "from-orange-100 to-orange-50"
            ];

            return (
              <Card key={user.id} className={`overflow-hidden shadow-lg ${index === 0 ? 'md:col-span-3' : ''}`}>
                <div className={`h-24 bg-gradient-to-br ${bgGradients[index]} flex items-center justify-center`}>
                  {icons[index]}
                </div>
                <CardContent className="p-6 text-center">
                  <Avatar className="w-24 h-24 mx-auto -mt-16 border-4 border-white shadow-lg mb-4">
                    <AvatarImage src={user.profile_photo} />
                    <AvatarFallback className="bg-green-500 text-white text-2xl">
                      {user.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {user.full_name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{user.college}</p>
                  <Badge className={rankColors[user.current_rank || 'Beginner']}>
                    {user.current_rank || 'Beginner'}
                  </Badge>
                  <div className="mt-4">
                    <p className="text-3xl font-bold text-green-600">
                      {user.total_points || 0}
                    </p>
                    <p className="text-sm text-gray-600">kindness points</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-0">
            <div className="divide-y divide-gray-200">
              {restOfUsers.map((user, index) => (
                <div 
                  key={user.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-xl font-bold text-gray-400 w-12 text-center">
                      #{index + 4}
                    </div>
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={user.profile_photo} />
                      <AvatarFallback className="bg-green-500 text-white">
                        {user.full_name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{user.full_name}</p>
                      <p className="text-sm text-gray-600">{user.college}</p>
                    </div>
                    <Badge className={`${rankColors[user.current_rank || 'Beginner']} hidden md:flex`}>
                      {user.current_rank || 'Beginner'}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-600">
                      {user.total_points || 0}
                    </p>
                    <p className="text-sm text-gray-600">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}