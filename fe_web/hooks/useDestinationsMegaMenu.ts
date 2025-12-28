import { useState, useEffect, useMemo } from "react";
import { Destination } from "@/models/Destination";
import { destinationService } from "@/services/destinationService";

export const useDestinationsMegaMenu = (visible: boolean) => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [activeTab, setActiveTab] = useState<"outbound" | "inbound">(
    "outbound"
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const data = await destinationService.getAllDestinations();
        setDestinations(data);
      } catch (error) {
        console.error("Failed to load destinations in menu", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const groupedDestinations = useMemo(() => {
    const groups: Record<string, Destination[]> = {};
    destinations.forEach((dest) => {
      const regionName = dest.region?.name || "Khác";
      if (!groups[regionName]) {
        groups[regionName] = [];
      }
      groups[regionName].push(dest);
    });
    return groups;
  }, [destinations]);

  const inboundRegions = Object.keys(groupedDestinations).filter(
    (r) =>
      r.includes("Việt Nam") ||
      r.includes("Miền") ||
      r.toLowerCase().includes("trong nước")
  );

  const outboundRegions = Object.keys(groupedDestinations).filter(
    (r) => !inboundRegions.includes(r)
  );

  const currentRegions =
    activeTab === "inbound" ? inboundRegions : outboundRegions;

  return {
    destinations,
    activeTab,
    setActiveTab,
    loading,
    currentRegions,
    groupedDestinations,
  };
};
