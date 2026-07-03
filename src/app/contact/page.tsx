import type { Metadata } from "next";
import Container from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Shree Krishna Services to discuss government projects, private sector work, field execution, manpower, and project management requirements.",
};

const contactDetails = [
  {
    label: "Email",
    value: "info@skeservices.in",
  },
  {
    label: "Phone",
    value: "To be updated",
  },
  {
    label: "Office",
    value: "India",
  },
  {
    label: "Business Hours",
    value: "Monday - Saturday",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gray-950 py-20 text-white sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              Contact Us
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Discuss Your
              <span className="block text-blue-400">
                Project Requirements
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              Connect with our team to discuss project execution, field
              operations, manpower, or operational support requirements.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Side */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Get in Touch
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Tell Us About Your Project
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-600">
                Share your project requirements with our team. We&apos;ll
                connect with you to understand the scope, execution needs, and
                operational requirements.
              </p>

              {/* Contact Details */}
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-xl border border-gray-200 p-5"
                  >
                    <p className="text-sm font-semibold text-blue-700">
                      {detail.label}
                    </p>

                    <p className="mt-2 font-medium text-gray-900">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-gray-50 p-6">
                <p className="text-sm leading-7 text-gray-600">
                  Phone number, complete office address, and official business
                  email will be updated after final company information is
                  confirmed.
                </p>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Send an Inquiry
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Fill in your details and project requirements below.
              </p>

              <form className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-gray-900"
                    >
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Company / Organization
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Enter company name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Project Requirements
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us about your project requirements"
                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Submit Inquiry
                </button>
              </form>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                Form submission functionality will be connected in the next
                development phase.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}