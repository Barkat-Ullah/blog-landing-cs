/* eslint-disable react/no-unescaped-entities */
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Heart, Zap } from "lucide-react";

const AboutPage = () => {
  const features = [
    {
      icon: Users,
      title: "Community Driven",
      description:
        "Built by writers, for writers. Our platform thrives on the diverse voices and perspectives of our community.",
    },
    {
      icon: Target,
      title: "Quality Content",
      description:
        "We prioritize high-quality, well-researched content that provides real value to our readers.",
    },
    {
      icon: Heart,
      title: "Passion for Writing",
      description:
        "We believe in the power of storytelling and the impact that great writing can have on the world.",
    },
    {
      icon: Zap,
      title: "Easy to Use",
      description:
        "Our intuitive platform makes it simple to create, publish, and discover amazing content.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              About BlogHub
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Empowering writers and readers to connect through meaningful
              content
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                BlogHub was created with a simple yet powerful vision: to
                provide a platform where writers can share their knowledge,
                experiences, and creativity with the world. We believe that
                everyone has a story to tell and valuable insights to share.
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                In today's fast-paced digital world, quality content often gets
                lost in the noise. BlogHub aims to cut through that noise by
                creating a space dedicated to thoughtful, well-crafted articles
                across diverse topics including programming, education, science,
                sports, business, and medicine.
              </p>

              <p className="mb-6">
                Whether you're a seasoned professional looking to share your
                expertise, a student eager to document your learning journey, or
                simply someone with a passion for writing, BlogHub provides the
                tools and community you need to succeed.
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Makes Us Different
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We're more than just a blogging platform - we're a community
                dedicated to excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              BlogHub is powered by passionate individuals who believe in the
              transformative power of great content. We're constantly working to
              improve the platform and create new opportunities for writers and
              readers to connect.
            </p>
            <p className="text-lg text-muted-foreground">
              Ready to start your blogging journey? Join thousands of writers
              who have already made BlogHub their home for sharing ideas,
              building audiences, and making an impact.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
