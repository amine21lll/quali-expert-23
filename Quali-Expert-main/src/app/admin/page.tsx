import { prisma } from "@/lib/prisma";
import DashboardClient from "./DashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  // Fetch real data from Prisma
  const [
    totalLeads,
    recentLeads,
    statusCounts,
    urgencyCounts,
    leadsOverTime
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.lead.groupBy({
      by: ["status"],
      _count: { id: true },
    }),
    prisma.lead.groupBy({
      by: ["urgence"],
      _count: { id: true },
    }),
    // Approximation for last 7 days (would need raw query for true daily breakdown in sqlite, 
    // but doing simple fetch for demo purposes)
    prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 100, // get recent to process in memory
    })
  ]);

  // Calculate new leads (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const newLeads = leadsOverTime.filter(l => new Date(l.createdAt) >= sevenDaysAgo).length;

  // Process status chart data
  const statusChartData = statusCounts.map(item => ({
    name: item.status,
    value: item._count.id
  }));

  // Process urgency chart data
  const urgencyChartData = urgencyCounts.map(item => ({
    name: item.urgence,
    value: item._count.id
  }));

  // Process timeline data (group by day)
  const timelineDataMap = new Map();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
    timelineDataMap.set(dateStr, 0);
  }
  
  leadsOverTime.forEach(lead => {
    const d = new Date(lead.createdAt);
    if (d >= sevenDaysAgo) {
      const dateStr = d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
      if (timelineDataMap.has(dateStr)) {
        timelineDataMap.set(dateStr, timelineDataMap.get(dateStr) + 1);
      }
    }
  });

  const timelineChartData = Array.from(timelineDataMap.entries()).map(([date, count]) => ({
    date,
    demandes: count
  }));

  // Conversion rate (mocked based on 'Traité' vs total)
  const processedCount = statusCounts.find(s => s.status === "Traité")?._count.id || 0;
  const conversionRate = totalLeads > 0 ? Math.round((processedCount / totalLeads) * 100) : 0;

  return (
    <DashboardClient 
      data={{
        totalLeads,
        newLeads,
        conversionRate,
        urgentLeads: urgencyCounts.find(u => u.urgence.toLowerCase().includes("immédiat"))?._count.id || 0,
        statusChartData,
        urgencyChartData,
        timelineChartData,
        recentLeads
      }}
    />
  );
}
