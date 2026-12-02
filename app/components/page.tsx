import {
  ArrowUpRight,
  Bell,
  Check,
  Command,
  CreditCard,
  Layers3,
  Search,
  Settings2,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="mt-0.5 font-mono text-xs text-muted-foreground">{number}</span>
      <div>
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-muted/30 text-foreground">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-4" />
            </span>
            Interface kit
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a className="text-foreground" href="#foundations">Foundations</a>
            <a className="hover:text-foreground" href="#components">Components</a>
            <a className="hover:text-foreground" href="#patterns">Patterns</a>
          </div>
          <Button size="sm" className="gap-2">
            <Sparkles className="size-3.5" />
            Start building
          </Button>
        </div>
      </header>

      <div id="top" className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14 lg:py-14">
        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
              <nav className="flex flex-col gap-1 text-sm">
                <a href="#foundations" className="rounded-md px-3 py-2 text-muted-foreground hover:bg-background hover:text-foreground">Foundations</a>
                <a href="#components" className="rounded-md bg-background px-3 py-2 font-medium shadow-sm">Components</a>
                <a href="#patterns" className="rounded-md px-3 py-2 text-muted-foreground hover:bg-background hover:text-foreground">Patterns</a>
              </nav>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-muted"><Command className="size-4" /></div>
              <p className="text-sm font-medium">Built for your next idea</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Accessible building blocks, ready to make your own.</p>
              <a href="#components" className="mt-3 inline-flex items-center gap-1 text-xs font-medium">Explore components <ArrowUpRight className="size-3" /></a>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <section className="mb-12">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1"><Sparkles className="size-3" /> UI library</Badge>
              <span className="text-xs text-muted-foreground">Updated today</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Components that make<br className="hidden sm:block" /> a great starting point.</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">A small collection of thoughtful, flexible building blocks. Explore the defaults, then adapt them to fit your product.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button className="gap-2">Browse components <ArrowUpRight className="size-4" /></Button>
              <Button variant="outline" className="gap-2"><Command className="size-4" /> View docs</Button>
            </div>
          </section>

          <Separator className="mb-10" />

          <section id="foundations" className="mb-12 scroll-mt-8">
            <SectionHeading number="01" title="Foundations" description="A calm neutral palette, clear type, and a few useful tokens." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Color palette</CardTitle>
                  <CardDescription>Neutral tones with a crisp, accessible contrast.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-5 gap-2">
                  {[
                    ["Background", "bg-background border"],
                    ["Muted", "bg-muted"],
                    ["Secondary", "bg-secondary"],
                    ["Foreground", "bg-foreground"],
                    ["Primary", "bg-primary"],
                  ].map(([name, color]) => (
                    <div key={name}>
                      <div className={`h-12 rounded-lg ${color}`} />
                      <p className="mt-2 truncate text-[11px] text-muted-foreground">{name}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Type scale</CardTitle>
                  <CardDescription>DM Sans keeps the interface warm and readable.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-2xl font-semibold tracking-tight">Display title</p>
                  <p className="text-lg font-medium">Section heading</p>
                  <p className="text-sm">Body copy for everyday reading.</p>
                  <p className="text-xs text-muted-foreground">CAPTION / LABEL</p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="components" className="mb-12 scroll-mt-8">
            <SectionHeading number="02" title="Components" description="Common controls and interface elements, shown in their default theme." />
            <div className="grid gap-4 xl:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Buttons and badges</CardTitle>
                  <CardDescription>Actions at different levels of emphasis.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button>Primary action</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">In progress</Badge>
                    <Badge variant="outline">Draft</Badge>
                    <Badge variant="destructive">Needs attention</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Form controls</CardTitle>
                  <CardDescription>Inputs, selection, and settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="workspace-name">Workspace name</Label>
                    <Input id="workspace-name" placeholder="e.g. Studio North" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="plan">Plan</Label>
                      <Select defaultValue="starter">
                        <SelectTrigger id="plan" className="w-full"><SelectValue placeholder="Choose a plan" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="starter">Starter</SelectItem>
                          <SelectItem value="team">Team</SelectItem>
                          <SelectItem value="business">Business</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-end justify-between rounded-lg border px-3 py-2">
                      <div><p className="text-sm font-medium">Email updates</p><p className="text-xs text-muted-foreground">A weekly product digest</p></div>
                      <Switch defaultChecked aria-label="Email updates" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="terms" defaultChecked />
                    <Label htmlFor="terms" className="text-sm font-normal">Send me occasional product updates</Label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tabs and progress</CardTitle>
                  <CardDescription>Organize content and show a little momentum.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="overview">
                    <TabsList>
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="activity">Activity</TabsTrigger>
                      <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview" className="pt-5">
                      <div className="flex items-center justify-between text-sm"><span className="font-medium">Workspace setup</span><span className="text-muted-foreground">68%</span></div>
                      <Progress value={68} className="mt-3" />
                      <p className="mt-2 text-xs text-muted-foreground">A few more steps and you’re ready to go.</p>
                    </TabsContent>
                    <TabsContent value="activity" className="pt-5 text-sm text-muted-foreground">Your latest workspace activity will appear here.</TabsContent>
                    <TabsContent value="settings" className="pt-5 text-sm text-muted-foreground">Manage preferences for this workspace.</TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feedback and people</CardTitle>
                  <CardDescription>Useful context for communicating status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <Alert>
                    <Check />
                    <AlertTitle>You’re all caught up</AlertTitle>
                    <AlertDescription>Your workspace is up to date and ready to use.</AlertDescription>
                  </Alert>
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">Project team</p><p className="text-xs text-muted-foreground">4 collaborators</p></div>
                    <AvatarGroup>
                      <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
                      <Avatar><AvatarFallback className="bg-primary text-primary-foreground">MK</AvatarFallback></Avatar>
                      <Avatar><AvatarFallback className="bg-secondary text-secondary-foreground">JR</AvatarFallback></Avatar>
                    </AvatarGroup>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="patterns" className="scroll-mt-8">
            <SectionHeading number="03" title="Patterns" description="Bring individual components together into useful flows." />
            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div><CardTitle>Invite your team</CardTitle><CardDescription className="mt-1">Bring your collaborators into the workspace.</CardDescription></div>
                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted"><Bell className="size-4" /></div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2"><Input placeholder="name@company.com" aria-label="Email address" /><Button className="shrink-0">Invite</Button></div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><Check className="size-3.5 text-foreground" /> Invitations are free for your first 5 teammates.</div>
                </CardContent>
                <CardFooter className="justify-between gap-3 text-xs text-muted-foreground"><span>Need a different role?</span><Button variant="link" size="sm" className="px-0">Manage permissions</Button></CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick answers</CardTitle>
                  <CardDescription>Small details that help people get moving.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion>
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Can I change this later?</AccordionTrigger>
                      <AccordionContent>Yes. Workspace settings can be changed at any time by an admin.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Who can see my workspace?</AccordionTrigger>
                      <AccordionContent>Only invited members can access your workspace and its projects.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-4">
              <CardContent className="flex flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted"><CreditCard className="size-5" /></div>
                  <div><p className="font-medium">Ready to make it yours?</p><p className="mt-1 text-sm text-muted-foreground">Start with these pieces and shape a product that feels like you.</p></div>
                </div>
                <Button variant="outline" className="shrink-0 gap-2"><Settings2 className="size-4" /> Customize kit</Button>
              </CardContent>
            </Card>
          </section>

          <footer className="mt-12 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>Interface kit · Made for good ideas</span>
            <span className="inline-flex items-center gap-2"><Search className="size-3.5" /> DM Sans · Neutral theme</span>
          </footer>
        </div>
      </div>
    </main>
  );
}
