import { useState } from "react";
import { Check, ChevronDown, Send, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const serviceOptions = [
  { value: "website", label: "Website Development" },
  { value: "app", label: "App Development" },
  { value: "seo", label: "UI/UX Design" },
  { value: "marketing", label: "Custom Software Development" },
  { value: "Digital Strategy", label: "Digital Strategy" },
  { value: "Maintenance & Support", label: "Maintenance & Support" },
];

const budgetOptions = [
  { value: "10k-20k", label: "Rs. 10K - Rs. 20K" },
  { value: "50k-100k", label: "Rs. 50K - Rs. 100K" },
  { value: "100k+", label: "Rs. 100K+" },
];

const timelineOptions = [
  { value: "urgent", label: "Urgent" },
  { value: "1-month", label: "Within 1 Month" },
  { value: "flexible", label: "Flexible" },
];

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();

    if (!formData.service || !formData.budget || !formData.timeline) {
      setLoading(false);

      toast({
        title: "Please complete the dropdowns",
        description: "Select a service, budget, and timeline before sending.",
        variant: "destructive",
      });

      return;
    }

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxVpvV9tvHWWc6CcbWqYmabpiZStXaVHWw3epgOwHKwkC5gLMjtoB30yD_zqEuGCDng/exec",
        {
          method: "POST",
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (result.status === "success") {
        toast({
          title: "Enquiry Submitted!",
          description: "We'll get back to you within 24 hours.",
        });

        setFormData({
          name: "",
          phone: "",
          email: "",
          company: "",
          service: "",
          budget: "",
          timeline: "",
          message: "",
        });

        setLoading(false);
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      setLoading(false);

      toast({
        title: "Error!",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side */}
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-3">
              Get in Touch
            </p>

            <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight">
              Let's Build Something{" "}
              <span className="text-gradient">Amazing</span>
            </h2>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              Ready to bring your idea to life? Drop us a message and our team
              will get back to you within 24 hours.
            </p>

            <div className="mt-10 space-y-6">
              {[
                {
                  icon: Mail,
                  text: "Dynamicmediacraft@gmail.com",
                  href: "mailto:Dynamicmediacraft@gmail.com",
                },
                {
                  icon: Phone,
                  text: "+91 8292857826",
                  href: "tel:+918292857826",
                },
                {
                  icon: MapPin,
                  text: "Muzaffarpur, Bihar",
                  href: "https://maps.google.com/?q=Muzaffarpur,+Bihar",
                },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon size={18} className="text-primary" />
                  </div>

                  <span className="text-muted-foreground">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.text}
                    </a>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Name
              </label>

              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Phone
              </label>

              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
                placeholder="Your phone number"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Email
              </label>

              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground outline-none"
              />
            </div>

            {/* Company */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Company (Optional)
              </label>

              <input
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Your company"
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground outline-none"
              />
            </div>

            {/* Service */}
            <CustomDropdown
              label="Service Required"
              placeholder="Select Service"
              value={formData.service}
              options={serviceOptions}
              onChange={(value) => setFormData({ ...formData, service: value })}
            />

            {/* Budget */}
            <CustomDropdown
              label="Budget"
              placeholder="Select Budget"
              value={formData.budget}
              options={budgetOptions}
              onChange={(value) => setFormData({ ...formData, budget: value })}
            />

            {/* Timeline */}
            <CustomDropdown
              label="Timeline"
              placeholder="Select Timeline"
              value={formData.timeline}
              options={timelineOptions}
              onChange={(value) =>
                setFormData({ ...formData, timeline: value })
              }
            />

            {/* Message */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Message
              </label>

              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground resize-none outline-none"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-primary text-primary-foreground py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            >
              {loading ? "Sending..." : "Send Message"}

              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

type DropdownOption = {
  value: string;
  label: string;
};

const CustomDropdown = ({
  label,
  placeholder,
  value,
  options,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
}) => {
  const [open, setOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <label className="text-sm font-medium text-foreground mb-2 block">
        {label}
      </label>

      {/* Trigger */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
          open
            ? "border-border bg-card"
            : "border-border bg-background hover:bg-card"
        }`}
      >
        <span
          className={`truncate text-sm ${
            selected ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {selected?.label ?? placeholder}
        </span>

        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
        >
          <div
            className="max-h-64 overflow-y-auto p-1 scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {options.map((option) => {
              const active = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors duration-150 ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  }`}
                >
                  <span>{option.label}</span>

                  {active && <Check size={16} className="text-foreground" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactSection;
