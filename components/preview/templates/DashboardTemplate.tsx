// Dashboard Preview Template
// Shows how the design system looks in a dashboard/application layout

"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DashboardTemplate() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--background-color)" }}>
      {/* Dashboard Header */}
      <header
        className="border-b px-6 py-4 flex items-center justify-between"
        style={{ borderColor: "var(--border-color, #e5e7eb)" }}
      >
        <h1
          className="font-bold"
          style={{
            fontSize: "var(--text-h3)",
            lineHeight: "var(--line-height-h3)",
            color: "var(--text-color)",
          }}
        >
          Dashboard
        </h1>
        <div className="flex items-center gap-4">
          <Input placeholder="Search..." className="w-64" />
          <Button dsTheme="primary">Create New</Button>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card dsTheme="primary" dsElevation="subtle">
            <CardHeader className="pb-2">
              <CardDescription>Total Revenue</CardDescription>
              <CardTitle
                className="text-3xl font-bold"
                style={{ color: "var(--primary-color)" }}
              >
                $45,231
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card dsTheme="secondary" dsElevation="subtle">
            <CardHeader className="pb-2">
              <CardDescription>Active Users</CardDescription>
              <CardTitle
                className="text-3xl font-bold"
                style={{ color: "var(--secondary-color)" }}
              >
                2,350
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                +15% from last month
              </p>
            </CardContent>
          </Card>

          <Card dsTheme="neutral" dsElevation="subtle">
            <CardHeader className="pb-2">
              <CardDescription>New Signups</CardDescription>
              <CardTitle
                className="text-3xl font-bold"
                style={{ color: "var(--accent-color)" }}
              >
                +573
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card dsElevation="subtle">
            <CardHeader className="pb-2">
              <CardDescription>Conversion Rate</CardDescription>
              <CardTitle className="text-3xl font-bold">3.24%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                +2.5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Card */}
          <Card className="lg:col-span-2" dsElevation="medium">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
              <CardDescription>
                Your performance over the last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Simulated Chart Bars */}
                {[85, 60, 75, 90, 70, 95, 80].map((height, i) => (
                  <div key={i} className="flex items-end gap-2">
                    <span className="text-xs text-muted-foreground w-12">
                      Week {i + 1}
                    </span>
                    <div className="flex-1 flex items-end gap-1">
                      <div
                        className="h-8 rounded"
                        style={{
                          width: `${height}%`,
                          backgroundColor: "var(--primary-color)",
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      ${height * 100}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card dsElevation="medium">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates from your team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { user: "Sarah J.", action: "completed a task", time: "2m ago" },
                  { user: "Mike T.", action: "added a comment", time: "15m ago" },
                  { user: "Alex K.", action: "uploaded files", time: "1h ago" },
                  { user: "Emma R.", action: "updated project", time: "2h ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                      style={{
                        backgroundColor: "var(--primary-color)",
                        color: "var(--background-color)",
                      }}
                    >
                      {activity.user[0]}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-color)" }}
                      >
                        <span className="font-medium">{activity.user}</span>{" "}
                        {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Items */}
        <Card dsElevation="medium">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Action Items</CardTitle>
                <CardDescription>Tasks that need your attention</CardDescription>
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { task: "Review Q4 budget proposal", priority: "high", status: "pending" },
                { task: "Update team documentation", priority: "medium", status: "in-progress" },
                { task: "Prepare monthly report", priority: "high", status: "pending" },
                { task: "Schedule team meeting", priority: "low", status: "pending" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded border"
                  style={{ borderColor: "var(--border-color, #e5e7eb)" }}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      style={{ accentColor: "var(--primary-color)" }}
                    />
                    <span style={{ color: "var(--text-color)" }}>
                      {item.task}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs px-2 py-1 rounded"
                      style={{
                        backgroundColor:
                          item.priority === "high"
                            ? "var(--accent-color)"
                            : item.priority === "medium"
                            ? "var(--secondary-color)"
                            : "var(--primary-color)",
                        color: "var(--background-color)",
                      }}
                    >
                      {item.priority}
                    </span>
                    <Button size="sm" variant="ghost">
                      View
                    </Button>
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
