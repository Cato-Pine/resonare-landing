import WaitlistForm from "@/components/WaitlistForm";
import FeatureCard from "@/components/FeatureCard";
import StepCard from "@/components/StepCard";

// Icons as inline SVGs for simplicity
const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" x2="12" y1="19" y2="22"/>
  </svg>
);

const MessageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
);

const SmartphoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
    <path d="M12 18h.01"/>
  </svg>
);

const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const PaletteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5"/>
    <circle cx="17.5" cy="10.5" r=".5"/>
    <circle cx="8.5" cy="7.5" r=".5"/>
    <circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Hero Section */}
      <section className="relative hero-gradient">
        <div className="max-w-5xl mx-auto px-4 py-24 md:py-32">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 rounded-lg bg-[#05F26C] flex items-center justify-center">
              <span className="text-[#0a0a0a] font-mono font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">Resonare</span>
          </div>

          {/* Hero Content */}
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Speak Your App{" "}
              <span className="text-[#05F26C]">Into Existence</span>
            </h1>
            <p className="text-lg md:text-xl text-[#737373] mb-8 max-w-2xl leading-relaxed">
              Transform your voice into a working mobile app. No coding required.
              Just describe what you want, answer 6 simple questions, and watch
              your app come to life.
            </p>

            {/* Waitlist CTA */}
            <WaitlistForm />

            {/* Social proof */}
            <p className="mt-6 text-sm text-[#737373]">
              Join 100+ builders on the waitlist
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            No Code. No Problem.
          </h2>
          <p className="text-[#737373] text-lg max-w-2xl mx-auto">
            We handle all the technical complexity so you can focus on your idea.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<MicIcon />}
            title="Voice-First Design"
            description="Just speak your app idea naturally. No forms to fill, no technical jargon to learn."
          />
          <FeatureCard
            icon={<MessageIcon />}
            title="6 Simple Questions"
            description="Our AI asks the right questions to understand exactly what you need. Quick and painless."
          />
          <FeatureCard
            icon={<CodeIcon />}
            title="AI-Powered Generation"
            description="Watch as your app is built in real-time. Matrix-style code streaming included."
          />
          <FeatureCard
            icon={<SmartphoneIcon />}
            title="Real Android Apps"
            description="Get an actual APK you can install on your phone. Not a prototype, a real app."
          />
          <FeatureCard
            icon={<ZapIcon />}
            title="Instant Preview"
            description="Test your app in-browser before downloading. Make changes with your voice."
          />
          <FeatureCard
            icon={<PaletteIcon />}
            title="Your Colors, Your Style"
            description="Pick your brand color and we generate a complete theme. Your app, your identity."
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-[#737373] text-lg max-w-2xl mx-auto">
            From idea to installed app in minutes, not months.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          <StepCard
            number="1"
            title="Describe Your App"
            description="Open Resonare and tap record. Tell us what app you want to build in your own words."
          />
          <StepCard
            number="2"
            title="Answer 6 Questions"
            description="Our AI asks about features, users, integrations, and your preferred color scheme."
          />
          <StepCard
            number="3"
            title="Watch It Build"
            description="See your app generated in real-time with our Matrix-style code visualization."
          />
          <StepCard
            number="4"
            title="Test & Install"
            description="Preview in-app, then download the APK and install directly on your Android device."
          />
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Will You Build?
          </h2>
          <p className="text-[#737373] text-lg max-w-2xl mx-auto">
            People are using Resonare to build all kinds of personal apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-[#171717] border border-[#262626] rounded-lg">
            <p className="text-[#05F26C] font-mono text-sm mb-2">&ldquo;I want a...</p>
            <p className="text-lg text-[#ededed]">Habit tracker that reminds me to drink water and do stretches throughout the day</p>
          </div>
          <div className="p-6 bg-[#171717] border border-[#262626] rounded-lg">
            <p className="text-[#05F26C] font-mono text-sm mb-2">&ldquo;I want a...</p>
            <p className="text-lg text-[#ededed]">Simple expense tracker for my side hustle that shows weekly totals</p>
          </div>
          <div className="p-6 bg-[#171717] border border-[#262626] rounded-lg">
            <p className="text-[#05F26C] font-mono text-sm mb-2">&ldquo;I want a...</p>
            <p className="text-lg text-[#ededed]">Grocery list app that my family can share and check items off together</p>
          </div>
          <div className="p-6 bg-[#171717] border border-[#262626] rounded-lg">
            <p className="text-[#05F26C] font-mono text-sm mb-2">&ldquo;I want a...</p>
            <p className="text-lg text-[#ededed]">Journal app where I can write daily gratitudes and track my mood</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="p-8 md:p-12 bg-[#171717] border border-[#262626] rounded-lg text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your App?
          </h2>
          <p className="text-[#737373] text-lg max-w-xl mx-auto mb-8">
            Join the waitlist and be the first to know when Resonare launches.
            Early access for waitlist members.
          </p>
          <div className="flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-[#262626]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#05F26C] flex items-center justify-center">
              <span className="text-[#0a0a0a] font-mono font-bold text-sm">R</span>
            </div>
            <span className="font-semibold">Resonare</span>
          </div>
          <p className="text-[#737373] text-sm">
            &copy; {new Date().getFullYear()} Resonare. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
