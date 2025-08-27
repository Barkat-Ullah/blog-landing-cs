import CreateBlogForm from "@/components/dynamic/Blog/CreateForm";

const CreateBlogPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Create New Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Share your thoughts, insights, and stories with the community
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <CreateBlogForm />
          </div>
        </section>
      </main>
    </div>
  );
};

export default CreateBlogPage;
