import React from "react";

const TermsAndConditions = () => {
  return (
    <section className="bg-background text-foreground py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          <p className="mt-4 text-muted-foreground">
            Please read these terms carefully before using our services.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Last updated: February 2026
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">1. Acceptance of Terms</h3>
            <p className="text-sm text-muted-foreground">
              By accessing or using our services, you agree to be bound by these
              Terms & Conditions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">2. Services</h3>
            <p className="text-sm text-muted-foreground">
              Dynamic Media Craft provides digital services including web
              development, app development, and growth solutions. Scope will be
              defined in proposals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">3. Payments</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Payments must be made as per agreed milestones</li>
              <li>• Delays may affect project delivery timelines</li>
              <li>• All fees are non-refundable unless stated otherwise</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">4. Client Responsibilities</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Provide accurate information and requirements</li>
              <li>• Timely feedback and approvals</li>
              <li>• Necessary access to platforms/tools</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">5. Intellectual Property</h3>
            <p className="text-sm text-muted-foreground">
              Final deliverables become the client's property upon full payment.
              We reserve the right to showcase work in our portfolio.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">6. Limitation of Liability</h3>
            <p className="text-sm text-muted-foreground">
              We are not liable for indirect damages, business losses, or
              third-party issues beyond our control.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">7. Termination</h3>
            <p className="text-sm text-muted-foreground">
              Either party may terminate the agreement with prior notice.
              Payments for completed work must be cleared.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">8. Changes to Terms</h3>
            <p className="text-sm text-muted-foreground">
              We may update these terms from time to time. Updates will be
              posted on this page.
            </p>
          </div>

          {/* Contact */}
          <div className="p-6 rounded-2xl border border-primary bg-card">
            <h3 className="font-semibold mb-3">9. Contact Us</h3>
            <p className="text-sm text-muted-foreground">
              For any questions, contact us:
            </p>
            <div className="text-sm text-muted-foreground mt-3">
              <p>📧 dynamicmediacraft@gmail.com</p>
              <p>📞 +91 8292857826</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
