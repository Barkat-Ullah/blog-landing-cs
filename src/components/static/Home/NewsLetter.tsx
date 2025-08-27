import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NewsletterSection = () => {
  return (
    <section className="py-16 my-8 bg-gray-900 text-white rounded-2xl">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter and get the latest articles, tips, and
          insights delivered straight to your inbox
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-white text-gray-900"
          />
          <Button variant="outline" size="lg" className="text-black">
            Subscribe
          </Button>
        </div>

        <p className="text-sm text-gray-400 mt-4">
          No spam, unsubscribe at any time
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
