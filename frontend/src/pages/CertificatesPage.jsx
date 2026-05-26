import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { certificateService } from "../services";
import toast from "react-hot-toast";
import { Download, Eye } from "lucide-react";
import ModalWrapper from "../components/ui/ModalWrapper";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      setIsLoading(true);
      const response = await certificateService.getMyCertificates();
      setCertificates(response.data);
    } catch (error) {
      toast.error("Failed to load certificates");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (cert) => {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      `data:text/plain;charset=utf-8,${encodeURIComponent(
        `Certificate of Achievement\n\n${cert.title}\n\nAwarded to: [Your Name]\n\nCertificate No: ${cert.certificateNumber}\n\nDate: ${new Date(cert.issuedDate).toLocaleDateString()}`,
      )}`,
    );
    element.setAttribute("download", `${cert.title.replace(/\s+/g, "_")}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Certificate downloaded!");
  };

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
          <SectionHeader
            title="Certificates Portfolio"
            subtitle="Verified achievements and downloadable credentials."
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="card card-default">
              <p className="text-xs text-nature-text-secondary font-semibold uppercase tracking-widest">
                Total Certificates
              </p>
              <p className="text-2xl font-heading font-800 text-nature-text mt-2">
                {certificates.length}
              </p>
            </div>
            <div className="card card-default">
              <p className="text-xs text-nature-text-secondary font-semibold uppercase tracking-widest">
                Latest Issue
              </p>
              <p className="text-sm font-semibold text-nature-text mt-2">
                {certificates[0]
                  ? new Date(certificates[0].issuedDate).toLocaleDateString()
                  : "--"}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-4">
              <p className="text-xs text-[var(--text-muted)]">
                Portfolio Status
              </p>
              <p className="text-sm font-semibold text-green-600">Active</p>
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        {isLoading ? (
          <div className="py-12 text-center text-sm text-[var(--text-muted)]">
            Loading certificates...
          </div>
        ) : certificates.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={cert._id}
                className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
              >
                {/* Certificate Preview */}
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 mb-4">
                  <div className="text-center text-[var(--text-primary)]">
                    <p className="text-4xl mb-2">🏆</p>
                    <p className="font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Certificate #{cert.certificateNumber}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-sm text-[var(--text-secondary)]">
                    <strong>Description:</strong> {cert.description}
                  </p>
                  <p className="mb-4 text-sm text-[var(--text-secondary)]">
                    <strong>Issued:</strong>{" "}
                    {new Date(cert.issuedDate).toLocaleDateString()}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedCertificate(cert)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-2)]"
                    >
                      <Eye size={16} />
                      View
                    </button>
                    <button
                      onClick={() => handleDownload(cert)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95"
                    >
                      <Download size={16} />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No certificates yet"
            description="Earn certificates by completing events and activity milestones."
          />
        )}
      </section>
      <ModalWrapper
        isOpen={!!selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
        title="Certificate Preview"
      >
        {selectedCertificate ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <p className="text-lg font-semibold text-[var(--text-primary)]">
              {selectedCertificate.title}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {selectedCertificate.description}
            </p>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Certificate #{selectedCertificate.certificateNumber}
            </p>
          </div>
        ) : null}
      </ModalWrapper>
    </MainLayout>
  );
}
