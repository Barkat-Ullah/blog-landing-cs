"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  GraduationCap,
  Microscope,
  Trophy,
  Briefcase,
  Heart,
} from "lucide-react";
import { useRouter } from "next/navigation";

const categories = [
  {
    name: "Programming",
    icon: Code,
    description: "Latest in tech, coding tutorials, and development insights",
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
  },
  {
    name: "Education",
    icon: GraduationCap,
    description: "Learning resources, study tips, and educational content",
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950/20",
  },
  {
    name: "Science",
    icon: Microscope,
    description: "Scientific discoveries, research, and innovations",
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
  },
  {
    name: "Sports",
    icon: Trophy,
    description: "Sports news, analysis, and athletic achievements",
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
  },
  {
    name: "Business",
    icon: Briefcase,
    description: "Business insights, entrepreneurship, and market trends",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/20",
  },
  {
    name: "Medicine",
    icon: Heart,
    description: "Health, medical research, and wellness topics",
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950/20",
  },
];

const CategorySection = () => {
  const router = useRouter();

  return (
    <section className="py-8 bg-background">
      <div className="">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive into diverse topics and find content that matches your
            interests
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={category.name}
                className="hover:shadow-lg transition-shadow h-full"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-lg ${category.bgColor} flex items-center justify-center mb-4`}
                  >
                    <IconComponent className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={() => router.push("/blogs")}
            size="lg"
            className="px-8 py-3 text-lg font-semibold"
          >
            View All Blogs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
