/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Upload, Loader2 } from "lucide-react";
import Image from "next/image";
import { createBlog } from "@/services";
import { toast } from "sonner"; // ✅ using sonner

const CATEGORIES = [
  "Programming",
  "Education",
  "Science",
  "Sports",
  "Business",
];

const CreateBlogForm = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    createdBy: "",
    thumbnail: null as File | null,
  });

  useEffect(() => {
    const savedAuthor = localStorage.getItem("blogAuthor");
    if (savedAuthor) {
      setFormData((prev) => ({ ...prev, createdBy: savedAuthor }));
    }
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "createdBy" && value.trim()) {
      localStorage.setItem("blogAuthor", value.trim());
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, thumbnail: file }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.createdBy
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!formData.thumbnail) {
      toast.error("Please upload a thumbnail image");
      return;
    }

    setIsSubmitting(true);

    try {
      const submitFormData = new FormData();
      submitFormData.append(
        "data",
        JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          createdBy: formData.createdBy,
        })
      );
      submitFormData.append("thumbnail", formData.thumbnail);

      const result = await createBlog(submitFormData);

      if (result.success) {
        localStorage.setItem("blogAuthor", formData.createdBy);
        toast.success("Blog created successfully!");
        router.push("/blogs");
      } else {
        toast.error(result.message || "Failed to create blog");
      }
    } catch (error) {
      console.log(error);
      toast.error("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Create Your Blog Post
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Blog Title *</Label>
            <Input
              id="title"
              placeholder="Enter your blog title..."
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="text-lg"
            />
          </div>

          {/* Author */}
          <div className="space-y-2">
            <Label htmlFor="author">Author Name *</Label>
            <Input
              id="author"
              placeholder="Your name..."
              value={formData.createdBy}
              onChange={(e) => handleInputChange("createdBy", e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleInputChange("category", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Blog Content *</Label>
            <Textarea
              id="description"
              placeholder="Write your blog content here..."
              value={formData.description}
              onChange={(e: any) =>
                handleInputChange("description", e.target.value)
              }
              className="min-h-[200px] resize-none"
            />
            <p className="text-sm text-muted-foreground">
              {formData.description.length} characters
            </p>
          </div>

          {/* Thumbnail Upload */}
          <div className="space-y-2">
            <Label htmlFor="thumbnail">Thumbnail Image *</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-muted-foreground/50 transition-colors">
              <input
                id="thumbnail"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="thumbnail" className="cursor-pointer">
                {previewImage ? (
                  <div className="space-y-4">
                    <Image
                      src={previewImage || "/placeholder.svg"}
                      alt="Preview"
                      width={400}
                      height={300}
                      className="max-h-48 mx-auto rounded-lg object-cover"
                    />

                    <p className="text-sm text-muted-foreground">
                      Click to change image
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                    <div>
                      <p className="text-lg font-medium">Upload Thumbnail</p>
                      <p className="text-sm text-muted-foreground">
                        Click to select an image file (JPG, PNG, GIF)
                      </p>
                    </div>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Blog"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreateBlogForm;
