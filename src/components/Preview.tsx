import Image from "next/image";

export default function Preview() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Pitch Preview
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Image
          src="/pitch1.jpg"
          alt="Pitch 1"
          width={500}
          height={300}
          className="rounded"
        />

        <Image
          src="/pitch2.jpg"
          alt="Pitch 2"
          width={500}
          height={300}
          className="rounded"
        />
      </div>
    </section>
  );
}