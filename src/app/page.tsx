import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/95 backdrop-blur-sm border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Image
            src="/logo.svg"
            alt="The Divorce Attorney's Edge"
            width={200}
            height={50}
            className="h-10 w-auto"
          />
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--primary)] transition-colors">About</a>
            <a href="#learn" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--primary)] transition-colors">What You'll Learn</a>
            <a href="#subscribe" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--primary)] transition-colors">Subscribe</a>
          </div>
          <a
            href="#subscribe"
            className="bg-[var(--primary)] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[var(--primary-dark)] transition-colors"
          >
            Listen Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[var(--accent)]/10 text-[var(--accent-dark)] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/>
                </svg>
                Podcast for Divorce & Family Law Attorneys
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--primary)] leading-tight mb-6">
                The Divorce Attorney's <span className="text-[var(--accent)]">Edge</span>
              </h1>
              <p className="text-xl md:text-2xl text-[var(--muted)] mb-4 font-serif italic">
                What's working in divorce firm marketing and why.
              </p>
              <p className="text-lg text-[var(--foreground)]/80 mb-8 leading-relaxed">
                Each episode unpacks real-world strategies, campaigns, and tools—with lessons from attorneys and experts—so you can make smarter decisions about your firm's marketing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#subscribe"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[var(--primary-dark)] transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                  </svg>
                  Start Listening
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[var(--primary)] text-[var(--primary)] px-8 py-4 rounded-full text-lg font-medium hover:bg-[var(--primary)] hover:text-white transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Decorative background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-3xl transform rotate-3"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] rounded-3xl transform -rotate-3 opacity-20"></div>
                {/* Main card */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center h-full">
                  <Image
                    src="/icon.svg"
                    alt="The Divorce Attorney's Edge Icon"
                    width={160}
                    height={160}
                    className="mb-6"
                  />
                  <h2 className="text-2xl font-bold text-[var(--primary)] text-center mb-2">The Divorce Attorney's Edge</h2>
                  <p className="text-[var(--muted)] text-center">New episodes weekly</p>
                  <div className="flex items-center gap-1 mt-4">
                    {[1,2,3,4,5].map((star) => (
                      <svg key={star} className="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary)] mb-4">
              Built for Attorneys Who Want Results
            </h2>
            <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto">
              Stop guessing what works. Get actionable insights from attorneys and marketing experts who've been in the trenches.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[var(--background)] rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-[var(--primary)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--primary)] mb-3">Real Strategies</h3>
              <p className="text-[var(--muted)]">
                No fluff or theory—just proven marketing tactics that divorce attorneys are using right now to grow their practices.
              </p>
            </div>
            <div className="bg-[var(--background)] rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-[var(--accent)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--accent-dark)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--primary)] mb-3">Expert Guests</h3>
              <p className="text-[var(--muted)]">
                Learn from successful divorce attorneys and marketing professionals who share their wins, losses, and lessons learned.
              </p>
            </div>
            <div className="bg-[var(--background)] rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-[var(--primary)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--primary)] mb-3">Measurable Results</h3>
              <p className="text-[var(--muted)]">
                Every episode focuses on strategies you can implement and metrics you can track to improve your firm's bottom line.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section id="learn" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary)] mb-6">
                What You'll Learn
              </h2>
              <p className="text-lg text-[var(--muted)] mb-8">
                Each episode dives deep into the marketing strategies that move the needle for divorce and family law practices.
              </p>
              <ul className="space-y-4">
                {[
                  "How to differentiate your firm in a crowded market",
                  "Digital marketing strategies that actually convert",
                  "Building a referral network that keeps working",
                  "Content marketing for family law practices",
                  "Managing your online reputation effectively",
                  "Budgeting and ROI tracking for marketing spend"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--accent)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-[var(--foreground)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-[var(--primary)] mb-6">Recent Topics</h3>
              <div className="space-y-4">
                {[
                  { title: "Google Ads for Divorce Attorneys: What's Working in 2025", duration: "42 min" },
                  { title: "Building Trust Through Client Testimonials", duration: "38 min" },
                  { title: "SEO Strategies That Actually Work for Family Law", duration: "45 min" },
                  { title: "The Power of Educational Content Marketing", duration: "36 min" }
                ].map((episode, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-[var(--background)] rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 bg-[var(--primary)] rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-[var(--foreground)] truncate">{episode.title}</h4>
                      <p className="text-sm text-[var(--muted)]">{episode.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section id="subscribe" className="py-20 px-6 bg-[var(--primary)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Subscribe to The Divorce Attorney's Edge
          </h2>
          <p className="text-xl text-white/80 mb-12">
            Listen on your favorite podcast platform
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Apple Podcasts", icon: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm0-14a6 6 0 100 12 6 6 0 000-12zm0 10c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4z" },
              { name: "Spotify", icon: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.622.622 0 01-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.622.622 0 11-.277-1.215c3.809-.87 7.076-.496 9.712 1.115a.622.622 0 01.207.857zm1.223-2.722a.779.779 0 01-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.779.779 0 01-.451-1.491c3.632-1.102 8.147-.568 11.231 1.328a.779.779 0 01.257 1.072zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71a.934.934 0 11-.543-1.788c3.532-1.072 9.404-.865 13.115 1.338a.934.934 0 01-.955 1.607z" },
              { name: "Google Podcasts", icon: "M12 2v4m0 4v8m0 0v2m-4-8v4m0 0v2m8-10v2m0 4v4M8 6v2m8 0v2" },
              { name: "YouTube", icon: "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" }
            ].map((platform) => (
              <a
                key={platform.name}
                href="#"
                className="flex flex-col items-center gap-3 bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition-colors"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-[var(--primary)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d={platform.icon}/>
                  </svg>
                </div>
                <span className="text-white font-medium text-sm">{platform.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary)] mb-4">
            Never Miss an Episode
          </h2>
          <p className="text-lg text-[var(--muted)] mb-8">
            Get notified when new episodes drop, plus exclusive marketing tips delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-[var(--accent)] text-white px-8 py-4 rounded-full font-medium hover:bg-[var(--accent-dark)] transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm text-[var(--muted)] mt-4">
            No spam, unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[var(--foreground)]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/icon.svg"
                alt="The Divorce Attorney's Edge"
                width={48}
                height={48}
              />
              <div>
                <p className="text-white font-bold">The Divorce Attorney's Edge</p>
                <p className="text-white/60 text-sm">What's working in divorce firm marketing</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} The Divorce Attorney's Edge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
