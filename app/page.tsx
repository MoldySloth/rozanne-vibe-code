import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Layers3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const destinations = [
  {
    title: "Explore the library",
    description:
      "Browse a growing collection of thoughtfully made components, patterns, and small details for your next project.",
    href: "/components",
    action: "Browse components",
    icon: Layers3,
  },
  {
    title: "Find your direction",
    description:
      "Start with a clear path and discover ideas that fit the way you like to build.",
    href: "/components",
    action: "Get inspired",
    icon: Compass,
  },
  {
    title: "Learn as you go",
    description:
      "Pick up practical techniques, explore useful examples, and make each new project a little easier than the last.",
    href: "/components",
    action: "Start learning",
    icon: BookOpen,
  },
  {
    title: "Make something great",
    description:
      "Bring a fresh idea to life with a flexible toolkit designed to help you move from first sketch to finished experience with confidence.",
    href: "/components",
    action: "Start creating",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold tracking-wide text-primary">YOUR NEXT IDEA STARTS HERE</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          A little inspiration goes a long way.
        </h1>
        <p className="mt-3 text-muted-foreground">
          Find the tools and ideas to take your next project from concept to creation.
        </p>
      </div>

      <section aria-label="Explore" className="grid flex-1 auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {destinations.map(({ title, description, href, action, icon: Icon }) => (
          <Card key={title} className="h-full gap-0 p-0">
            <CardHeader className="gap-4 p-6 pb-0">
              <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.8} />
              <CardTitle className="text-lg font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-6 pt-3">
              <p className="text-sm leading-6 text-muted-foreground">{description}</p>
              <Button
                nativeButton={false}
                render={<Link href={href} />}
                className="mt-auto w-fit"
              >
                {action}
                <ArrowRight aria-hidden="true" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
