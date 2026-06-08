import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="bg-background text-foreground py-20">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold">
            About <span className="text-gradient">Dynamic Media Craft</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            We don’t just create content. We build growth systems that turn
            attention into trust — and trust into revenue.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-3">Who We Are</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dynamic Media Craft is a growth-focused digital agency helping
              founders, coaches, service businesses, and startups build
              authority and scale online with clarity.
            </p>
            <p className="text-sm text-muted-foreground mt-3">
              We work as growth partners — not vendors.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-3">Why We Exist</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Most businesses fail online because they post without strategy,
              chase trends, and rely on disconnected freelancers.
            </p>
            <p className="text-sm text-primary mt-3">
              Our job is simple: turn attention into trust, trust into leads,
              and leads into growth.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-3">
              What Makes Us Different
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Strategy before execution</li>
              <li>• Transparent pricing & clear deliverables</li>
              <li>• System-based growth, not random posting</li>
              <li>• Founder-level involvement</li>
            </ul>
          </div>

          {/* Card 4 (Highlighted) */}
          <div className="p-6 rounded-2xl bg-card border border-primary shadow-lg">
            <h3 className="text-lg font-semibold mb-3">What We Actually Do</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Short-form content strategy & execution</li>
              <li>• Social media growth systems</li>
              <li>• Brand positioning & authority building</li>
              <li>• Performance tracking & reporting</li>
            </ul>
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-24 text-center">
          <h2 className="text-2xl font-semibold">Our Process</h2>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              "Onboarding & Research",
              "Strategy & Roadmap",
              "Execution",
              "Optimization",
              "Growth",
            ].map((step, index) => (
              <div
                key={index}
                className="px-5 py-2 rounded-lg bg-card border border-border text-sm"
              >
                {step}
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            We work best with businesses serious about long-term growth. We may
            not be a fit if you're only looking for cheap posting or instant
            virality.
          </p>

          {/* CTA */}
          <div className="mt-10">
            <Link
              to="/contact"
              className="bg-gradient-primary text-primary-foreground py-4 rounded-xl font-semibold px-8 hover:opacity-90 transition-opacity"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
