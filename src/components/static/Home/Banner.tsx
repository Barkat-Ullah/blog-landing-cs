"use client";
import { Button } from "@/components/ui/button";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="py-10 sm:py-12 md:py-16">
      <div className="c">
        <div className="flex flex-col-reverse md:flex-row gap-10 items-center">
          {/* Text Content */}
          <div className="space-y-6 w-full md:w-1/2 text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Welcome to <span className="text-primary">BlogHub</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
              Discover amazing stories, share your thoughts, and connect with a
              community of passionate writers. Your journey to better content
              starts here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/blogs">Explore Blogs</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/create-blog">Start Writing</Link>
              </Button>
            </div>
          </div>

          {/* Animation */}
          <div className="relative w-full md:w-1/2 h-[300px] sm:h-[400px] md:h-[480px] flex justify-center">
            <div className="absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] md:w-[480px] md:h-[480px] rounded-full overflow-hidden">
              <DotLottieReact
                className="h-full w-full"
                src="https://lottie.host/349f1011-6ff3-4839-a3d0-5f7b1453ff37/WSoRSAzdnp.lottie"
                loop
                autoplay
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
