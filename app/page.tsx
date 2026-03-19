export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-lg">MonitoringAutomation</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a
          href="#contact"
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-950 border border-blue-800 text-blue-300 text-sm px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
          Real-time monitoring &amp; intelligent automation
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Monitor. Automate.{" "}
          <span className="text-blue-400">Scale.</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          End-to-end infrastructure monitoring and workflow automation solutions
          that keep your systems healthy and your team focused on what matters.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors w-full sm:w-auto"
          >
            Start Free Trial
          </a>
          <a
            href="#features"
            className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-colors w-full sm:w-auto"
          >
            See How It Works
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-800 bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "99.9%", label: "Uptime Guaranteed" },
            { value: "500+", label: "Clients Served" },
            { value: "<1s", label: "Alert Response" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-blue-400">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Comprehensive solutions designed for modern infrastructure needs.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "📡",
              title: "Infrastructure Monitoring",
              desc: "Full-stack visibility across servers, containers, databases, and cloud resources with real-time dashboards and intelligent alerting.",
            },
            {
              icon: "⚙️",
              title: "Workflow Automation",
              desc: "Automate repetitive tasks, incident responses, and deployment pipelines. Reduce human error and reclaim engineering time.",
            },
            {
              icon: "🔔",
              title: "Intelligent Alerting",
              desc: "Smart alert routing with escalation policies, on-call schedules, and integrations with Slack, PagerDuty, and email.",
            },
            {
              icon: "📊",
              title: "Analytics & Reporting",
              desc: "Deep performance insights with custom dashboards, SLA reporting, and trend analysis to make data-driven decisions.",
            },
            {
              icon: "🛡️",
              title: "Security Monitoring",
              desc: "Continuous threat detection, vulnerability scanning, and compliance monitoring to keep your systems secure.",
            },
            {
              icon: "☁️",
              title: "Cloud Optimization",
              desc: "Identify waste, right-size resources, and automate cost controls across AWS, GCP, and Azure environments.",
            },
          ].map((svc) => (
            <div
              key={svc.title}
              className="bg-gray-900 border border-gray-800 hover:border-blue-700 rounded-2xl p-6 transition-colors group"
            >
              <div className="text-3xl mb-4">{svc.icon}</div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-400 transition-colors">
                {svc.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-900/40 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-400 text-lg">Built for reliability. Designed for scale.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Zero-configuration setup",
                desc: "Deploy our agent in minutes. No complex configuration required — it auto-discovers your services and starts monitoring immediately.",
              },
              {
                title: "Multi-cloud & hybrid ready",
                desc: "Works seamlessly across AWS, GCP, Azure, on-prem, and hybrid environments from a single unified console.",
              },
              {
                title: "Powerful automation engine",
                desc: "Define runbooks and automation policies that execute automatically when conditions are met, reducing MTTR dramatically.",
              },
              {
                title: "Enterprise-grade security",
                desc: "SOC 2 Type II certified. All data encrypted in transit and at rest. Role-based access control and full audit logs.",
              },
            ].map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="mt-1 w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to get started?
        </h2>
        <p className="text-gray-400 text-xl mb-10 max-w-xl mx-auto">
          Talk to our team and get a personalized demo tailored to your infrastructure.
        </p>
        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            className="bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white placeholder-gray-500 transition-colors"
          />
          <input
            type="email"
            placeholder="Work email"
            className="bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white placeholder-gray-500 transition-colors"
          />
          <textarea
            rows={3}
            placeholder="Tell us about your infrastructure (optional)"
            className="bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none rounded-xl px-4 py-3 text-white placeholder-gray-500 transition-colors resize-none"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Request a Demo
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span>monitoringandautomationsolution.site</span>
          </div>
          <p>© 2026 Monitoring &amp; Automation Solutions. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
