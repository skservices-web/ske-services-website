import Link from "next/link";
import Container from "@/components/layout/Container";
import { navigation } from "@/data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <Container>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col">
              <span className="text-xl font-bold">
                Shree Krishna
              </span>

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Services
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Professional project execution and operational support for
              government organizations and private sector companies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-semibold">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>Government Projects</li>
              <li>Private Sector Projects</li>
              <li>Field Execution</li>
              <li>Project Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-3 text-sm leading-6 text-gray-400">
              <p>
                Shree Krishna Services
              </p>

              <p>
                Email: info@skeservices.in
              </p>

              <p>
                India
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex text-sm font-semibold text-white transition-opacity hover:opacity-70"
            >
              Contact Our Team →
            </Link>
          </div>
        </div>
      </Container>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <Container>
          <div className="flex flex-col gap-3 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {currentYear} Shree Krishna Services. All rights reserved.
            </p>

            <p>
              Government & Private Project Execution
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}