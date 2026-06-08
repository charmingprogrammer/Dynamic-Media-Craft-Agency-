import React from "react";

const RefundPolicy = () => {
  return (
    <section className="bg-background text-foreground py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold">Refund & Cancellation Policy</h1>
          <p className="mt-4 text-muted-foreground">
            Understand our policies regarding payments, cancellations, and
            refunds.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Last updated: February 2026
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">1. No Refund Policy</h3>
            <p className="text-sm text-muted-foreground">
              Due to the nature of digital services, all payments made are
              non-refundable once the project has started.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">2. Project Cancellation</h3>
            <p className="text-sm text-muted-foreground">
              Clients may request cancellation before project initiation. Once
              work has begun, cancellation charges may apply.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">3. Partial Refunds</h3>
            <p className="text-sm text-muted-foreground">
              Partial refunds may be considered only if no significant work has
              been completed. Decision will be at our discretion.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">4. Delays</h3>
            <p className="text-sm text-muted-foreground">
              Delays caused by the client (lack of response, missing inputs) are
              not eligible for refunds.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-3">5. Service Issues</h3>
            <p className="text-sm text-muted-foreground">
              If you're not satisfied, we will work to resolve issues through
              revisions as per agreed scope.
            </p>
          </div>

          {/* Contact */}
          <div className="p-6 rounded-2xl border border-primary bg-card">
            <h3 className="font-semibold mb-3">6. Contact Us</h3>
            <p className="text-sm text-muted-foreground">
              For refund-related queries, contact:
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

export default RefundPolicy;
