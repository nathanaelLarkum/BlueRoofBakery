"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { Download, FileCheck, X } from "lucide-react";
import { useState } from "react";

const certifications = [
  {
    id: 1,
    name: "Food Hygiene Rating",
    issuer: "Local Food Standards Authority",
    date: "2024",
    filePath: "/certifications/food-hygiene-rating.pdf",
    rating: "5-Star",
  },
  {
    id: 2,
    name: "Commercial Kitchen Approval",
    issuer: "Environmental Health Department",
    date: "2023",
    filePath: "/certifications/commercial-kitchen-approval.pdf",
  },
  {
    id: 3,
    name: "Food Business Registration",
    issuer: "Local Authority",
    date: "2023",
    filePath: "/certifications/food-business-registration.pdf",
  },
  {
    id: 4,
    name: "Allergen Management Certificate",
    issuer: "Food Safety Standards",
    date: "2024",
    filePath: "/certifications/allergen-management.pdf",
  },
];

function PreviewModal({
  isOpen,
  cert,
  onClose,
}: {
  isOpen: boolean;
  cert: typeof certifications[0] | null;
  onClose: () => void;
}) {
  if (!isOpen || !cert) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      style={{ backdropFilter: "blur(4px)" }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col"
      >
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg2)" }}
        >
          <h3
            className="font-heading text-xl font-semibold"
            style={{ color: "var(--primary)" }}
          >
            {cert.name}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors"
            style={{
              backgroundColor: "var(--bg)",
              color: "var(--fg)",
            }}
            aria-label="Close preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <iframe
            src={cert.filePath}
            className="w-full h-full"
            title={`${cert.name} Preview`}
          />
        </div>

        <div
          className="flex items-center justify-between p-6 border-t"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg2)" }}
        >
          <p className="font-body text-sm" style={{ color: "var(--muted)" }}>
            {cert.issuer} • {cert.date}
          </p>
          <a
            href={cert.filePath}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-body font-semibold text-sm transition-all duration-200"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--contrast1)",
            }}
          >
            <Download size={16} />
            Download
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CertificationCard({
  cert,
  delay,
  onPreview,
}: {
  cert: typeof certifications[0];
  delay: number;
  onPreview: (cert: typeof certifications[0]) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onClick={() => onPreview(cert)}
      className="p-6 rounded-lg transition-all duration-200 cursor-pointer hover:shadow-lg"
      style={{
        backgroundColor: "var(--bg2)",
        border: "1px solid var(--border)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: "var(--primary)" }}
          >
            <FileCheck size={24} style={{ color: "var(--contrast1)" }} />
          </div>
          <div>
            <h3
              className="font-heading text-lg font-semibold"
              style={{ color: "var(--primary)" }}
            >
              {cert.name}
            </h3>
            {cert.rating && (
              <p
                className="font-body text-sm font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {cert.rating}
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="font-body text-sm mb-2" style={{ color: "var(--muted)" }}>
        {cert.issuer}
      </p>
      <p className="font-body text-xs mb-4" style={{ color: "var(--muted)" }}>
        {cert.date}
      </p>

      <div className="flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPreview(cert);
          }}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-body font-semibold text-sm transition-all duration-200"
          style={{
            backgroundColor: "var(--primary)",
            color: "var(--contrast1)",
          }}
        >
          View
        </button>
        
      </div>
    </motion.div>
  );
}

export default function FoodSafetyPage() {
  const [previewCert, setPreviewCert] = useState<typeof certifications[0] | null>(null);

  return (
    <div style={{ backgroundColor: "var(--bg)" }}>
      <PreviewModal
        isOpen={previewCert !== null}
        cert={previewCert}
        onClose={() => setPreviewCert(null)}
      />

      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl font-semibold mb-3" style={{ color: "var(--primary)" }}>
            Food Safety & Standards
          </h1>
          <p className="font-body text-base" style={{ color: "var(--muted)" }}>
            Our certifications and compliance.
          </p>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-16">
        <motion.section
          aria-labelledby="food-standards-authority"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0 }}
          className="mb-16"
        >
          <h2
            id="food-standards-authority"
            className="font-heading text-3xl sm:text-4xl font-semibold mb-5"
            style={{ color: "var(--primary)" }}
          >
            Food Standards Authority
          </h2>
          <div className="font-body text-base leading-relaxed space-y-4" style={{ color: "var(--muted)" }}>
            <p>
              Blue Roof Bakery is fully registered with the local food standards authority and operates under a 5-star food hygiene rating. This rating reflects our commitment to maintaining the highest standards of cleanliness, food safety practices, and regulatory compliance.
            </p>
            <p>
              Our kitchen is regularly inspected and assessed by qualified environmental health officers. All baking facilities, storage areas, and preparation surfaces meet or exceed the requirements set out in food safety legislation. We take these assessments seriously and view them as an essential part of operating responsibly.
            </p>
          </div>
        </motion.section>

        <motion.section
          aria-labelledby="our-certifications"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            id="our-certifications"
            className="font-heading text-3xl sm:text-4xl font-semibold mb-8"
            style={{ color: "var(--primary)" }}
          >
            Our Certifications
          </h2>
          <p className="font-body text-base leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
            Below you'll find all of our current certifications and compliance documents. You can view or download each one to verify our standards and registrations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                delay={0.15 + index * 0.05}
                onPreview={setPreviewCert}
              />
            ))}
          </div>
        </motion.section>
      </article>
    </div>
  );
}