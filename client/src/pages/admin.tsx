import { Layout } from "@/components/layout";
import { useState } from "react";
import { EVENTS, Event } from "@/lib/mock-data";
import { 
  BarChart3, 
  Users, 
  Calendar, 
  Settings, 
  Plus, 
  Edit2, 
  Trash2, 
  Search,
  Download,
  CheckCircle2,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock registrations
  const mockRegistrations = [
    { id: "REG001", name: "John Doe", email: "john@example.com", event: "Hackathon: Code the Future", status: "Paid", date: "2026-03-10" },
    { id: "REG002", name: "Sarah Smith", email: "sarah@example.com", event: "RoboWars", status: "Paid", date: "2026-03-11" },
    { id: "REG003", name: "Mike Johnson", email: "mike@example.com", event: "AI Workshop", status: "Pending", date: "2026-03-12" },
    { id: "REG004", name: "Emily Brown", email: "emily@example.com", event: "Hackathon: Code the Future", status: "Paid", date: "2026-03-12" },
    { id: "REG005", name: "David Wilson", email: "david@example.com", event: "Neon Night Concert", status: "Paid", date: "2026-03-13" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold">Admin <span className="text-primary">Dashboard</span></h1>
            <p className="text-muted-foreground">Manage RITHI 2026 events and registrations.</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => (window.location.href = "/home")} variant="outline" className="border-white/10 gap-2">
              <ArrowRight className="h-4 w-4 rotate-180" /> Back to Portal
            </Button>
            <Button variant="outline" className="border-white/10 gap-2 hidden md:flex">
              <Download className="h-4 w-4" /> Export Data
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="h-4 w-4" /> Create Event
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-8" onValueChange={setActiveTab}>
          <TabsList className="bg-white/5 border border-white/10 p-1 w-full md:w-auto overflow-x-auto justify-start">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" /> Overview
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-2">
              <Calendar className="h-4 w-4" /> Events
            </TabsTrigger>
            <TabsTrigger value="registrations" className="gap-2">
              <Users className="h-4 w-4" /> Registrations
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="h-4 w-4" /> Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Total Registrations", value: "1,248", icon: Users, color: "text-blue-400", change: "+12%" },
                { title: "Active Events", value: "42", icon: Calendar, color: "text-primary", change: "+4" },
                { title: "Total Revenue", value: "$12,450", icon: BarChart3, color: "text-green-400", change: "+18%" },
                { title: "Pending Approvals", value: "15", icon: Clock, color: "text-yellow-400", change: "-5" },
              ].map((stat, i) => (
                <Card key={i} className="bg-card/40 border-white/10 cyber-border">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                        <p className={`text-xs mt-1 ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {stat.change} from last week
                        </p>
                      </div>
                      <div className={`p-2 bg-white/5 rounded-lg ${stat.color}`}>
                        <stat.icon className="h-5 w-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <Card className="bg-card/40 border-white/10">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockRegistrations.slice(0, 4).map((reg) => (
                      <div key={reg.id} className="flex items-center gap-4 text-sm">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          {reg.name[0]}
                        </div>
                        <div className="flex-grow">
                          <p><span className="font-bold">{reg.name}</span> registered for <span className="text-primary">{reg.event}</span></p>
                          <p className="text-xs text-muted-foreground">{reg.date}</p>
                        </div>
                        <Badge variant="outline" className="border-primary/30 text-primary">{reg.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card/40 border-white/10">
                <CardHeader>
                  <CardTitle className="text-lg">Top Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {EVENTS.slice(0, 4).map((event) => (
                      <div key={event.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{event.title}</span>
                          <span className="text-muted-foreground">85% full</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: "85%" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <div className="flex justify-between gap-4">
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search events..." className="pl-10 bg-white/5 border-white/10" />
              </div>
            </div>
            
            <div className="border border-white/10 rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow>
                    <TableHead>Event Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {EVENTS.map((event) => (
                    <TableRow key={event.id} className="hover:bg-white/5 border-white/5">
                      <TableCell className="font-medium">{event.title}</TableCell>
                      <TableCell><Badge variant="outline">{event.category}</Badge></TableCell>
                      <TableCell>
                        <div className="text-xs">
                          <p>{event.date}</p>
                          <p className="text-muted-foreground">{event.startTime} - {event.endTime}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: "70%" }} />
                          </div>
                          <span className="text-xs">70%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="registrations">
            <div className="border border-white/10 rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow>
                    <TableHead>Attendee</TableHead>
                    <TableHead>Event</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockRegistrations.map((reg) => (
                    <TableRow key={reg.id} className="hover:bg-white/5 border-white/5">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{reg.name}</span>
                          <span className="text-xs text-muted-foreground">{reg.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>{reg.event}</TableCell>
                      <TableCell>{reg.date}</TableCell>
                      <TableCell>
                        <Badge className={reg.status === 'Paid' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}>
                          {reg.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">View Details</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
          
          <TabsContent value="settings">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card/40 border-white/10">
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                  <CardDescription>Global configuration for RITHI 2026</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Event Name</label>
                    <Input defaultValue="RITHI 2026" className="bg-white/5 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Email</label>
                    <Input defaultValue="support@rithi2026.com" className="bg-white/5 border-white/10" />
                  </div>
                  <Button className="bg-primary w-full">Save Changes</Button>
                </CardContent>
              </Card>
              
              <Card className="bg-card/40 border-white/10">
                <CardHeader>
                  <CardTitle>Branding & Theme</CardTitle>
                  <CardDescription>Customize the visual identity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
                    <span className="text-sm">Primary Color</span>
                    <div className="w-8 h-8 rounded-full bg-primary border border-white/20" />
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
                    <span className="text-sm">Secondary Color</span>
                    <div className="w-8 h-8 rounded-full bg-secondary border border-white/20" />
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg">
                    <span className="text-sm">Default Radius</span>
                    <span className="text-xs font-mono">0px (Cyber)</span>
                  </div>
                  <Button variant="outline" className="w-full border-white/10">Reset to Defaults</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
