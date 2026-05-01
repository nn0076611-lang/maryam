export default function Pricing() {
  const plans = [
    { name: "Basic", price: "$10" },
    { name: "Pro", price: "$25" },
    { name: "Premium", price: "$50" },
  ];

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Pricing
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="bg-white p-6 rounded shadow text-center"
          >
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className="text-2xl my-2">{plan.price}</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Choose
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}