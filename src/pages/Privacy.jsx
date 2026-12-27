import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1 className="legal-headline">Privacy Policy</h1>
            <p className="legal-subheadline">
              Last updated: December 2026. This policy describes how Vyralune collects, uses, and protects your personal information.
            </p>
          </div>
        </section>

        <section className="legal-content" aria-labelledby="privacy-heading">
          <div className="container">
            <h2 id="privacy-heading" className="section-header">Information We Collect</h2>
            <p className="legal-text">
              When you submit our contact or lead magnet forms, we collect your name, email address, company name, website, and any details you voluntarily provide about your brand, budget, timeline, and goals.
            </p>

            <h2 className="section-header">How We Use Your Information</h2>
            <p className="legal-text">
              We use your information to respond to your inquiry, send requested materials (such as the UGC creative brief), and follow up about our services. We do not sell your data to third parties.
            </p>

            <h2 className="section-header">Email Communications</h2>
            <p className="legal-text">
              By submitting a form, you consent to receive email communications from Vyralune. You may unsubscribe at any time by replying to any email or contacting us at admin.vyralune@gmail.com.
            </p>

            <h2 className="section-header">Data Security</h2>
            <p className="legal-text">
              We use industry-standard form handling (Formspree) to receive submissions. All data is transmitted over HTTPS. We retain submissions only as long as needed to respond to your request.
            </p>

            <h2 className="section-header">Your Rights</h2>
            <p className="legal-text">
              You may request access to, correction of, or deletion of your personal data by emailing admin.vyralune@gmail.com.
            </p>

            <h2 className="section-header">Contact Us</h2>
            <p className="legal-text">
              Questions about this policy? Email admin.vyralune@gmail.com.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
