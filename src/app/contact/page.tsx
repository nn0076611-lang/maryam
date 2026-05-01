export default function Contact() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Contact
      </h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
        />

        <textarea
          placeholder="Message"
          className="border p-2 rounded"
        />

        <button className="bg-blue-600 text-white p-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}