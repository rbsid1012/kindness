import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import DonationCard from "../components/donations/DonationCard";
import CreateDonationDialog from "../components/donations/CreateDonationDialog";
import DonationStats from "../components/donations/DonationStats";

export default function Donations() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ['myDonations', user?.email],
    queryFn: () => base44.entities.Donation.filter({ created_by: user.email }, '-created_date'),
    enabled: !!user,
  });

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              My Donations
            </h1>
            <p className="text-gray-600">
              Track your donations and their verification status
            </p>
          </div>
          <Button 
            onClick={() => setCreateDialogOpen(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Donation
          </Button>
        </div>

        <DonationStats donations={donations} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map(donation => (
            <DonationCard key={donation.id} donation={donation} />
          ))}
        </div>

        {donations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No donations yet</p>
            <Button 
              onClick={() => setCreateDialogOpen(true)}
              className="bg-green-600 hover:bg-green-700"
            >
              Submit Your First Donation
            </Button>
          </div>
        )}
      </div>

      <CreateDonationDialog 
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </div>
  );
}