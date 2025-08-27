"use server";

import { TBlog } from "../types/blog";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const createBlog = async (
  formData: FormData
): Promise<{ success: boolean; message: string; data?: TBlog }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to create blog",
      };
    }

    return {
      success: true,
      message: "Blog created successfully",
      data: result.data,
    };
  } catch (error) {
    console.error("Error creating blog:", error);
    return {
      success: false,
      message: "An error occurred while creating the blog",
    };
  }
};

export const getAllBlog = async (): Promise<{
  success: boolean;
  data: TBlog[];
  message?: string;
}> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        data: [],
        message: result.message || "Failed to fetch blogs",
      };
    }

    return { success: true, data: result.data || [] };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return {
      success: false,
      data: [],
      message: "An error occurred while fetching blogs",
    };
  }
};

export const getSingleBlog = async (
  id: string
): Promise<{ success: boolean; data?: TBlog; message?: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to fetch blog",
      };
    }

    return { success: true, data: result.data };
  } catch (error) {
    console.error("Error fetching blog:", error);
    return {
      success: false,
      message: "An error occurred while fetching the blog",
    };
  }
};

export const getMyBlog = async (): Promise<{
  success: boolean;
  data: TBlog[];
  message?: string;
}> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/my-blog`, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        data: [],
        message: result.message || "Failed to fetch your blogs",
      };
    }

    return { success: true, data: result.data || [] };
  } catch (error) {
    console.error("Error fetching my blogs:", error);
    return {
      success: false,
      data: [],
      message: "An error occurred while fetching your blogs",
    };
  }
};
