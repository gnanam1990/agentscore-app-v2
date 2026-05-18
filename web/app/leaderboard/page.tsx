import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Leaderboard — AgentScore",
};

export default function LeaderboardPage() {
  return (
    <div className="container max-w-screen-2xl py-6 space-y-6">
      <h1 className="text-3xl font-bold">Agent Leaderboard</h1>
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No agents scored yet.
        </CardContent>
      </Card>
    </div>
  );
}
