import Image from "next/image";
import { ArrowRight, Video, Calendar, Mail, Play, Sparkles, Zap, Clock } from "lucide-react";

function Youtube(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.082 0 12 0 12s0 3.918.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.918 24 12 24 12s0-3.918-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

function Instagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}
import Link from "next/link";
import { UserButton, SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();

  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-purple-500/30 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 pointer-events-none blur-[120px] bg-gradient-to-b from-purple-600 via-indigo-600 to-transparent rounded-full" />
      <div className="absolute top-[20%] -right-[20%] w-[600px] h-[600px] opacity-20 pointer-events-none blur-[100px] bg-blue-600 rounded-full" />
      <div className="absolute bottom-[-10%] -left-[10%] w-[600px] h-[600px] opacity-20 pointer-events-none blur-[100px] bg-pink-600 rounded-full" />

      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">VideoAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            {!userId ? (
              <>
                <Link href="/sign-in" className="hidden sm:block text-sm font-medium text-zinc-300 hover:text-white transition-colors">Log in</Link>
                <Link href="/sign-up" className="h-9 px-4 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
                <UserButton />
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center pt-32 relative z-10 w-full">
        {/* Hero Section */}
        <section className="w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center py-20 lg:py-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-zinc-300">The Future of Content Creation</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150 fill-mode-both">
            Create & Schedule <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400">Viral Short Videos</span> Automatically
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300 fill-mode-both">
            Generate stunning AI videos and auto-schedule them to YouTube Shorts, Instagram Reels, TikTok, and Email campaigns in one click.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500 fill-mode-both">
            {!userId ? (
              <SignInButton mode="modal" fallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard">
                <button className="h-14 px-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2 text-lg shadow-[0_0_40px_rgba(147,51,234,0.3)]">
                  Start Creating for Free <ArrowRight className="w-5 h-5" />
                </button>
              </SignInButton>
            ) : (
              <Link href="/dashboard" className="h-14 px-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2 text-lg shadow-[0_0_40px_rgba(147,51,234,0.3)]">
                Go to Dashboard <ArrowRight className="w-5 h-5" />
              </Link>
            )}
            
            <button className="h-14 px-8 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-2 text-lg backdrop-blur-sm">
              <Play className="w-5 h-5" /> Watch Demo
            </button>
          </div>

          {/* Social Proof / Integrations */}
          <div className="mt-24 pt-10 border-t border-white/10 w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700 fill-mode-both">
            <p className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-wider">Publish directly to</p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-70">
              <div className="flex items-center gap-2"><Youtube className="w-6 h-6" /><span className="font-semibold text-lg">YouTube</span></div>
              <div className="flex items-center gap-2"><Instagram className="w-6 h-6" /><span className="font-semibold text-lg">Instagram</span></div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
                <span className="font-semibold text-lg">TikTok</span>
              </div>
              <div className="flex items-center gap-2"><Mail className="w-6 h-6" /><span className="font-semibold text-lg">Email</span></div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to go viral</h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">Our powerful AI tools make content creation and distribution effortless.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-colors relative overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                <Video className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Video Generation</h3>
              <p className="text-zinc-400 leading-relaxed">Turn text prompts, articles, or scripts into highly engaging short-form videos with AI avatars and voiceovers.</p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-colors relative overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Auto-Scheduler</h3>
              <p className="text-zinc-400 leading-relaxed">Plan your content calendar for the entire month. We'll automatically publish your videos at the best times.</p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-colors relative overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Cross-Platform</h3>
              <p className="text-zinc-400 leading-relaxed">Optimize and post natively to YouTube Shorts, Instagram Reels, TikTok, and even embed in Email newsletters.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full max-w-5xl mx-auto px-6 py-24 relative z-10">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-[100px] pointer-events-none" />
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to scale your audience?</h2>
            <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of creators who are automating their video content creation and distribution.</p>
            
            {!userId ? (
              <SignInButton mode="modal" fallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard">
                <button className="h-14 px-8 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 text-lg relative z-10">
                  Get Started Now <ArrowRight className="w-5 h-5" />
                </button>
              </SignInButton>
            ) : (
              <Link href="/dashboard" className="h-14 px-8 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 text-lg relative z-10">
                Go to Dashboard <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-black/50 backdrop-blur-lg pt-16 pb-8 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight">VideoAI</span>
              </div>
              <p className="text-zinc-400 max-w-sm mb-6">
                The all-in-one AI video generator and scheduling platform for modern creators and brands.
              </p>
              <div className="flex items-center gap-4 text-zinc-400">
                <a href="#" className="hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">Video Generator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auto Scheduler</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-sm text-zinc-500">
            <p>© {new Date().getFullYear()} VideoAI. All rights reserved.</p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
