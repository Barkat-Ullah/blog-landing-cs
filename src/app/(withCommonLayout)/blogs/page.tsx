import BlogsClient from "@/components/dynamic/Blog/BlogsClient";
import { Button } from "@/components/ui/button";
import { getAllBlog } from "@/services";
import Link from "next/link";

export const dynamic = "force-dynamic";
const BlogsPage = async () => {
  const { success, data: blogs } = await getAllBlog();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              All Blog Posts
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover insights, stories, and knowledge from our community of
              writers
            </p>
          </div>
        </section>

        {/* Blogs Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {!success || blogs.length === 0 ? (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <h3 className="text-2xl font-semibold text-foreground mb-4">
                    No Blogs Found
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Be the first to share your thoughts and create a blog post!
                  </p>
                  <Link href="/create-blog">
                    <Button size="lg">Create Your First Blog</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <BlogsClient blogs={blogs} />
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default BlogsPage;
