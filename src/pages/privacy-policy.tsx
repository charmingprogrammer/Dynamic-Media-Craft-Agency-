import React from "react";

const PrivacyPolicy = () => {
  return (
    <section className="bg-background text-foreground py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-4 text-muted-foreground">
            Your privacy matters. This policy explains how Dynamic Media Craft
            collects, uses, and protects your information.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Last updated: February 2026
          </p>
        </div>

        {/* Sections */}
        <div className="mt-12 space-y-8">
          {/* 1 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">1. Who We Are</h3>
            <p className="text-sm text-muted-foreground">
              Dynamic Media Craft (“we”, “our”, “us”) is a digital growth and
              development agency providing web development, app development, and
              growth management services.
            </p>
          </div>

          {/* 2 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">2. Information We Collect</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Personal details (name, email, phone number)</li>
              <li>• Business information shared via forms</li>
              <li>• Project requirements and communication details</li>
              <li>• Website usage data (basic analytics)</li>
            </ul>
          </div>

          {/* 3 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">
              3. How We Use Your Information
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• To understand your requirements and deliver services</li>
              <li>• To communicate project updates and proposals</li>
              <li>• To improve our services and website experience</li>
              <li>• For legal, security, and compliance purposes</li>
            </ul>
          </div>

          {/* 4 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">4. Data Sharing & Disclosure</h3>
            <p className="text-sm text-muted-foreground mb-2">
              We do not sell, trade, or rent your personal information. Data may
              only be shared with:
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Trusted tools (Google Sheets, hosting platforms)</li>
              <li>• Legal authorities if required by law</li>
            </ul>
          </div>

          {/* 5 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">5. Data Security</h3>
            <p className="text-sm text-muted-foreground">
              We implement reasonable technical and organizational measures to
              protect your data from unauthorized access, loss, or misuse.
            </p>
          </div>

          {/* 6 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">6. Cookies & Tracking</h3>
            <p className="text-sm text-muted-foreground">
              Our website may use cookies or analytics tools to improve
              performance and user experience. You can disable cookies via your
              browser settings.
            </p>
          </div>

          {/* 7 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">7. Third-Party Links</h3>
            <p className="text-sm text-muted-foreground">
              Our website may contain links to third-party websites. We are not
              responsible for their privacy practices or content.
            </p>
          </div>

          {/* 8 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">8. Your Rights</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Request access to your data</li>
              <li>• Request correction or deletion</li>
              <li>• Withdraw consent at any time</li>
            </ul>
          </div>

          {/* 9 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">9. Policy Updates</h3>
            <p className="text-sm text-muted-foreground">
              We may update this policy from time to time. Changes will be
              reflected on this page with a revised date.
            </p>
          </div>

          {/* 10 Contact */}
          <div className="p-6 rounded-2xl border border-primary bg-card">
            <h3 className="font-semibold mb-3">10. Contact Us</h3>
            <p className="text-sm text-muted-foreground mb-3">
              If you have any questions about this Privacy Policy, contact us:
            </p>

            <div className="text-sm text-muted-foreground space-y-2">
              <p>📧 Email: dynamicmediacraft@gmail.com</p>
              <p>📞 Phone: +91 8292857826</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
