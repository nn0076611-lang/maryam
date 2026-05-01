export default function Features() {
  const features = [
    "Investor Ready Design",
    "Modern Layout",
    "Fast Performance",
    "Easy Customization",
  ];

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Features
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((item) => (
          <div
            key={item}
            className="bg-white p-4 rounded shadow text-center"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}