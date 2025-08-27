export type TBlog = {
  _id?: string;
  title: string;
  description: string;
  thumbnail: string;
  category: "Programming" | "Education" | "Science" | "Sports" | "Business";
  createdBy: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CreateBlogData = {
  title: string;
  description: string;
  thumbnail: File;
  category: "Programming" | "Education" | "Science" | "Sports" | "Business";
};
