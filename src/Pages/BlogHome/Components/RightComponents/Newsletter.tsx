
import { useState } from "react";

export function NewsletterForm({ vertical = false }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className={`flex gap-2 ${
        vertical ? "flex-col" : "flex-col sm:flex-row"
      }`}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <input
        type="email"
        aria-label="Email address"
        placeholder="Enter your email"
        required
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setSubmitted(false);
        }}
        className="min-w-0 w-full flex-1 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#5032d4]"
      />

      <button
        type="submit"
        className="w-full cursor-pointer rounded-md bg-[#5032d4] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#4024b8]"
      >
        Subscribe
      </button>

      {submitted && (
        <p role="status" className="text-sm text-[#5032d4]">
          Demo only — no email was saved.
        </p>
      )}
    </form>
  );
}

export default function Newsletter() {
  return (
    <section className="my-8 flex flex-col items-center gap-5 rounded-xl bg-[#f8f5ff] p-5 sm:flex-row sm:p-8">

      <div className="flex-1">
        <h2 className="mb-2 text-xl font-bold text-[#15182b]">
          Never miss an update
        </h2>

        <p className="mb-4 text-sm text-gray-600">
          Join thousands of developers and API enthusiasts.
        </p>

        <div className="max-w-lg">
          <NewsletterForm />
        </div>
      </div>

    </section>
  );
}
