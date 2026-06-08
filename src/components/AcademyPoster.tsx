import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, Users } from "lucide-react";

const AcademyPoster = () => {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-primary/5 backdrop-blur-sm">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-accent/0" />
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative z-10 p-8 md:p-16 lg:p-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm mb-6">
                <Sparkles size={16} className="text-primary" />
                <span className="text-primary font-semibold">
                  New Learning Path
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Unlock Your Digital Potential with{" "}
                <span className="text-gradient">DMC Academy</span>
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Transform your skills and advance your career with expert-led
                courses in video production, web development, and digital
                marketing. Learn from industry leaders and join a thriving
                community of creators and developers.
              </p>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Industry-leading instructors with real-world experience
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Lifetime access to all course materials and updates
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Recognized certifications upon course completion
                  </span>
                </div>
              </div>

              <Link
                to="/Academy"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-4 text-lg font-semibold text-primary-foreground glow-primary transition duration-300 hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Academy
                <ArrowRight size={20} />
              </Link>
            </div>

            {/* Right Side - Visual */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Card 1 */}
                <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-400/30 p-6 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20 mb-4">
                    <BookOpen className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="font-bold mb-2 text-foreground">
                    Video Production
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Create stunning visual content
                  </p>
                </div>

                {/* Card 2 */}
                <div className="rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-400/30 p-6 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/20 mb-4">
                    <BookOpen className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold mb-2 text-foreground">
                    Web Development
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Build modern web applications
                  </p>
                </div>

                {/* Card 3 */}
                <div className="rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-400/30 p-6 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/20 mb-4">
                    <BookOpen className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="font-bold mb-2 text-foreground">
                    Digital Marketing
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Master growth strategies
                  </p>
                </div>

                {/* Card 4 - Stats */}
                <div className="rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/30 p-6 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 mb-4">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-bold mb-2 text-foreground">5000+</h3>
                  <p className="text-xs text-muted-foreground">
                    Active students learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademyPoster;
