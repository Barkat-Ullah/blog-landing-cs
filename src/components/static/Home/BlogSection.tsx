import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import type { TBlog } from "@/types/blog";
import { getAllBlog } from "@/services";

const BlogSection = async () => {
  const { success, data: blogPosts } = await getAllBlog();

  // Display 6 blogs for the section
  const displayBlogs = success ? blogPosts.slice(0, 6) : [];

  return (
    <section className="py-16 bg-background">
      <div className="">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Blogs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of insightful articles and stories
          </p>
        </div>

        {!success || displayBlogs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No blogs available at the moment.
            </p>
            <Link href="/create-blog">
              <Button className="mt-4">Write Your First Blog</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayBlogs.map((blog: TBlog) => (
                <Card
                  key={blog._id}
                  className="group hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={
                          blog.thumbnail ||
                          "/placeholder.svg?height=200&width=400"
                        }
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge
                          variant="secondary"
                          className="bg-white/90 text-gray-800"
                        >
                          {blog.category}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3 mb-4">
                      {blog.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{blog.createdBy}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {blog.createdAt
                            ? new Date(blog.createdAt).toLocaleDateString()
                            : "Unknown"}
                        </span>
                      </div>
                    </div>

                    <Link href={`/blogs/${blog._id}`}>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                      >
                        Read More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/blogs">
                <Button size="lg" className="px-8">
                  View All Blogs
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
