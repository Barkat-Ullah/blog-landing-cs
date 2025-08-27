/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSingleBlog } from "@/services";

export const dynamic = "force-dynamic";
type Params = Promise<{ blogId: string }>;

const SingleBlogPage = async ({ params }: { params: Params }) => {
  const { blogId } = await params;
  const result = await getSingleBlog(blogId);

  if (!result.success || !result.data) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Blog Not Found
            </h1>
            <p className="text-gray-600 mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Link href="/blogs">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blogs
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const blog = result.data;

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return "Unknown";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/blogs">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </div>

      {/* Blog Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Featured Image */}
          <div className="relative h-64 md:h-96 w-full">
            <Image
              src={blog.thumbnail || "/placeholder.svg?height=400&width=800"}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-6 left-6">
              <Badge
                variant="secondary"
                className="bg-white/90 text-gray-800 text-sm px-3 py-1"
              >
                {blog.category}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {blog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{blog.createdBy}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{formatDate(blog.createdAt)}</span>
                </div>
              </div>
            </header>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                {blog.description}
              </p>

              {/* Additional content sections */}
              <div className="space-y-6">
                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Introduction
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    This comprehensive guide will walk you through everything
                    you need to know about {blog.title.toLowerCase()}. Whether
                    you're a beginner or looking to expand your knowledge, this
                    article provides valuable insights and practical examples to
                    help you succeed.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Key Concepts
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Understanding the fundamental concepts is crucial for
                    mastering any topic in {blog.category.toLowerCase()}. Let's
                    explore the essential elements that form the foundation of
                    this subject.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Core principles and methodologies</li>
                    <li>Best practices and industry standards</li>
                    <li>Common challenges and solutions</li>
                    <li>Tools and resources for implementation</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Practical Applications
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Real-world applications demonstrate the practical value of
                    these concepts. Through hands-on examples and case studies,
                    you'll see how these principles can be applied to solve
                    actual problems and create meaningful solutions.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Conclusion
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {blog.description} This knowledge will serve as a solid
                    foundation for your continued learning and professional
                    development in the field of {blog.category.toLowerCase()}.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-center">
          <Link href="/blogs">
            <Button size="lg" className="px-8">
              Explore More Blogs
            </Button>
          </Link>
        </div>
      </article>
    </div>
  );
};

export default SingleBlogPage;
