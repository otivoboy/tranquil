import { Metadata } from "next";
import { OptimizerForm } from "./optimizer-form";

export const metadata: Metadata = {
  title: "Schedule Optimizer — Tranquil Yoga Kenya",
  description: "AI-powered tool to optimize class schedules based on attendance and availability.",
  robots: "noindex, nofollow" // Prevent search engines from indexing this admin-like page
};

export default function OptimizerPage() {
  return (
    <div className="animate-fade-up">
      <section className="page-header px-4">
        <h1 className="page-title">Automated Schedule Optimizer</h1>
        <p className="page-subtitle">
          Use our AI assistant to analyze attendance data and instructor
          availability, generating suggestions to minimize conflicts and
          maximize participation.
        </p>
      </section>

      <section className="py-12 md:py-16 px-6 md:px-12">
        <div className="w-full">
          <OptimizerForm />
        </div>
      </section>
    </div>
  );
}
