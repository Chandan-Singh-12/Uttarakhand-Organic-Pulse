export default function OffersSection() {
  const offers = [
    {
      title: "20% OFF on all Organic Pulses!",
      desc: "Limited time offer on Uttarakhand special pulses.",
    },
    {
      title: "Buy 1 Get 1 Free – Moong Dal",
      desc: "Pure, organic, chemical-free premium Moong Dal.",
    },
  ];

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
        Special Offers
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="bg-green-100 border border-green-300 rounded-xl p-5 shadow"
          >
            <h3 className="text-xl font-bold text-green-800">
              {offer.title}
            </h3>
            <p className="mt-2 text-gray-700">{offer.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
