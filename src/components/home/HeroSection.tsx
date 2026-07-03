import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gray-950">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-900/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="flex min-h-[680px] items-center py-20">
          <div className="max-w-4xl">
            {/* Small Label */}
            <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-400" />

              <span className="text-sm font-medium text-gray-300">
                Government & Private Project Execution
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Reliable Execution.
              <span className="block text-blue-400">
                Professional Delivery.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Shree Krishna Services provides professional field execution,
              project management, and operational support for government
              organizations and private sector companies.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/services">
                Explore Our Services
              </Button>

              <Button
                href="/contact"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-950"
              >
                Contact Our Team
              </Button>
            </div>

            {/* Trust Points */}
            <div className="mt-14 grid max-w-2xl gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-lg font-bold text-white">
                  Reliable
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Project Execution
                </p>
              </div>

              <div>
                <p className="text-lg font-bold text-white">
                  Professional
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Field Operations
                </p>
              </div>

              <div>
                <p className="text-lg font-bold text-white">
                  Committed
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Timely Delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}