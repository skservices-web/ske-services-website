import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function AboutSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - Visual Area */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
              <div className="flex h-full items-center justify-center">
                <p className="text-sm font-medium text-gray-400">
                  Company / Project Image
                </p>
              </div>
            </div>

            {/* Experience Card */}
            <div className="absolute -bottom-6 right-4 rounded-xl bg-blue-700 px-6 py-5 text-white shadow-xl sm:right-8">
              <p className="text-2xl font-bold">
                Trusted
              </p>

              <p className="mt-1 text-sm text-blue-100">
                Execution Partner
              </p>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <SectionHeading
              subtitle="About Us"
              title="Turning Contracts Into Successful On-Ground Execution"
              description="We work with government organizations and private sector companies to execute projects efficiently, professionally, and responsibly."
              align="left"
              className="mb-6"
            />

            <p className="leading-8 text-gray-600">
              Shree Krishna Services is focused on professional project
              execution, field operations, workforce coordination, and
              operational support. Our approach combines planning, supervision,
              and on-ground execution to help projects move from requirements
              to successful delivery.
            </p>

            {/* Key Points */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="border-l-2 border-blue-700 pl-4">
                <h3 className="font-bold text-gray-900">
                  Field Expertise
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Professional teams for reliable on-ground execution.
                </p>
              </div>

              <div className="border-l-2 border-blue-700 pl-4">
                <h3 className="font-bold text-gray-900">
                  Quality Focus
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Strong focus on standards, coordination, and delivery.
                </p>
              </div>

              <div className="border-l-2 border-blue-700 pl-4">
                <h3 className="font-bold text-gray-900">
                  Timely Execution
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Structured operations designed around project timelines.
                </p>
              </div>

              <div className="border-l-2 border-blue-700 pl-4">
                <h3 className="font-bold text-gray-900">
                  Professional Support
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Clear communication and coordination throughout execution.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <Button href="/about">
                Know More About Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}