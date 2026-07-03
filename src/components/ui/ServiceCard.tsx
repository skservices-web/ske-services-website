import Link from "next/link";
import { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
        {service.id}
      </div>

      <h3 className="text-xl font-bold text-gray-900">
        {service.title}
      </h3>

      <p className="mt-3 leading-7 text-gray-600">
        {service.description}
      </p>

      <Link
        href="/services"
        className="mt-5 inline-flex items-center text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900"
      >
        Learn More
        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}