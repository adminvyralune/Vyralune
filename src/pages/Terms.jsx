import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Terms() {
  return (
    <>
      <Navbar />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1 className="legal-headline">Terms of Service</h1>
            <p className="legal-subheadline">
              Last updated: December 2026. These terms govern your use of the Vyralune website and services.
            </p>
          </div>
        </section>

        <section className="legal-content" aria-labelledby="terms-heading">
          <div className="container">
            <h2 id="terms-heading" className="section-header">Agreement to Terms</h2>
            <p className="legal-text">
              By accessing or using vyralune.com and submitting our contact forms, you agree to these Terms of Service. If you do not agree, please do not use the site or submit any information.
            </p>

            <h2 className="section-header">Services</h2>
            <p className="legal-text">
              Vyralune provides UGC video production, product demonstration, and testimonial video services as described on our website. All pricing, timelines, and deliverables are confirmed in a written proposal or agreement before work begins.
            </p>

            <h2 className="section-header">Content Ownership & Usage Rights</h2>
            <p className="legal-text">
              Clients own all final delivered content in perpetuity. Full paid ad usage rights across all platforms are included at no extra cost. Raw footage and project files are provided upon request.
            </p>

            <h2 className="section-header">Revisions</h2>
            <p className="legal-text">
              Two revision rounds per asset are included in all packages. Additional revisions are billed at $75 per round unless otherwise agreed in writing.
            </p>

            <h2 className="section-header">Turnaround</h2>
            <p className="legal-text">
              Standard turnaround is 5–7 business days from approved scripts to final delivery. Rush timelines may be available for retainer clients and are subject to a separate agreement.
            </p>

            <h2 className="section-header">Limitation of Liability</h2>
            <p className="legal-text">
              Vyralune is not responsible for platform algorithm changes, ad account performance, or media spend outcomes. We deliver creative assets as specified; performance results vary by brand, offer, and media strategy.
            </p>

            <h2 className="section-header">Governing Law</h2>
            <p className="legal-text">
              These terms are governed by the laws of the jurisdiction in which Vyralune is registered.
            </p>

            <h2 className="section-header">Contact Us</h2>
            <p className="legal-text">
              Questions about these terms? Email admin.vyralune@gmail.com.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
