import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const FeaturedAuthors = () => {
  const authors = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://i.ibb.co.com/Xrx7FQR4/team.jpg",
      specialty: "Programming",
      posts: 24,
      followers: "2.1k",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      avatar: "https://i.ibb.co.com/1J7dm4n5/doctor.jpg",
      specialty: "Medicine",
      posts: 18,
      followers: "1.8k",
    },
    {
      id: 3,
      name: "Emm Rodriguez",
      avatar: "https://i.ibb.co.com/VWYkDFph/avater.jpg",
      specialty: "Education",
      posts: 32,
      followers: "3.2k",
    },
    {
      id: 4,
      name: "James Wilson",
      avatar: "https://i.ibb.co.com/Yhtyj69/profile2.webp",
      specialty: "Business",
      posts: 21,
      followers: "1.9k",
    },
  ];

  return (
    <section className="py-8 ">
      <div className="">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Authors
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet our top contributors who share their expertise and insights
            with our community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {authors.map((author) => (
            <Card
              key={author.id}
              className="text-center hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage
                    src={author.avatar || "/placeholder.svg"}
                    alt={author.name}
                  />
                  <AvatarFallback>
                    {author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold text-lg mb-2">{author.name}</h3>
                <Badge variant="secondary" className="mb-3">
                  {author.specialty}
                </Badge>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{author.posts} Posts</span>
                  <span>{author.followers} Followers</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAuthors;
