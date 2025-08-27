const StatsSection = () => {
  const stats = [
    { number: "10K+", label: "Active Readers" },
    { number: "500+", label: "Published Articles" },
    { number: "50+", label: "Expert Authors" },
    { number: "25+", label: "Categories" },
  ];

  return (
    <section className="py-12 ">
      <div className="">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Growing Community</h2>
          <p className=" max-w-2xl mx-auto">
            Join thousands of readers and writers who trust BlogHub for quality
            content
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <div className="">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
