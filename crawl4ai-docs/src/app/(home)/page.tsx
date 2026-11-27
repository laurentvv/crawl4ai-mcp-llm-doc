"use client";

import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';

// Premium Spotlight Card Component
const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden border border-white/[0.08] bg-white/[0.01] rounded-xl transition-colors group ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,138,0,0.1), transparent 40%)`,
        }}
      />
      {/* Inner border glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(255,138,0,0.3), transparent 40%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />
      <div className="relative h-full p-8">{children}</div>
    </div>
  );
};

// Icons
const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);
const TerminalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
);
const BotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
);
const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);
const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>
);
const NetworkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>
);

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen bg-[#050505] text-neutral-300 font-sans selection:bg-orange-900 selection:text-orange-50 relative overflow-hidden">
      
      {/* Background SVG Grid (Voice Studio style) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridPattern)" />
        </svg>
        {/* Radial fade for the grid */}
        <div className="absolute inset-0 bg-[#050505] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,#050505_100%)]"></div>
      </div>

      {/* Floating Particles / Glows */}
      <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header Navigation */}
      <header className="relative z-50 w-full border-b border-white/[0.05] bg-[#050505]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded bg-orange-500 text-black flex items-center justify-center">
              <CodeIcon />
            </div>
            <span className="text-white font-bold tracking-tight">CRAWL4AI <span className="text-neutral-500 font-normal">[MCP SERVER]</span></span>
          </div>
          <nav className="hidden md:flex gap-8 items-center text-neutral-400">
            <Link href="#features" className="hover:text-white transition-colors">FEATURES</Link>
            <Link href="#setup" className="hover:text-white transition-colors">SETUP</Link>
            <Link href="/docs" className="hover:text-white transition-colors">DOCS</Link>
            <a href="https://github.com/laurentvv/crawl4ai-mcp-llm" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded border border-white/5 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              STAR ON GITHUB
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Status Pill */}
        <div className="flex items-center gap-2 mb-8 text-xs font-mono text-orange-400 bg-orange-400/10 px-4 py-1.5 rounded-full border border-orange-400/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          STATUS: v0.3.0 READY // MCP APPS + PLUGIN ACTIVE
        </div>
        
        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
          Give your AI the power <br />
          <span className="text-orange-500">to surf the web.</span>
        </h1>
        
        <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
          The Model Context Protocol (MCP) server for Crawl4AI — now with interactive MCP Apps. <br className="hidden md:block"/>
          Crawl pages with glob URL filters, stream clean Markdown resources, and explore results natively inside Antigravity.
        </p>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
          <Link href="/docs" className="bg-orange-500 text-black px-8 py-3.5 rounded font-bold hover:bg-orange-400 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all flex items-center gap-2">
            GET STARTED
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Link>
          <a href="https://github.com/laurentvv/crawl4ai-mcp-llm" target="_blank" rel="noreferrer" className="bg-white/5 text-white border border-white/10 px-8 py-3.5 rounded font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
            VIEW SOURCE
          </a>
        </div>
      </section>

      {/* Terminal Mockup (Voice Studio style app preview) */}
      <section className="px-6 max-w-5xl mx-auto relative z-10 -mt-4 pb-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0A0A] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative">
          {/* Mac window header */}
          <div className="h-10 border-b border-white/[0.08] bg-[#0f0f0f] flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            <div className="ml-4 text-xs font-mono text-neutral-500">Claude Desktop — MCP Session</div>
          </div>
          {/* Content */}
          <div className="p-6 font-mono text-sm leading-relaxed text-neutral-300">
            <div className="flex gap-4 mb-4">
              <span className="text-orange-400 shrink-0">User:</span>
              <span>Can you read the developer documentation at https://api.stripe.com/docs and explain their authentication flow?</span>
            </div>
            <div className="flex gap-4 mb-4">
              <span className="text-amber-400 shrink-0">Claude:</span>
              <div>
                <span className="text-neutral-500 italic">Calling tool `crawl` with args:</span><br/>
                <span className="text-neutral-500 italic pl-4">{`{ "url": "https://api.stripe.com/docs", "wait_for_selector": "#main-content", "magic": true }`}</span><br/>
                <span className="text-green-400">✓ Page loaded successfully (Playwright Magic Mode bypassed bot protections)</span><br/>
                <span className="text-green-400">✓ Extracted 42KB of pristine Markdown content</span><br/>
                <span className="text-green-400">✓ Surfaced 15 internal links for further navigation</span><br/>
                <br/>
                I have read the documentation. The authentication flow uses Bearer tokens. Here is how you implement it...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-24 px-6 max-w-5xl mx-auto relative z-10 border-t border-white/[0.05]">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for AI Workflows</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">Real-world scenarios where CRAWL4AI_MCP unlocks new capabilities for your AI assistant.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard className="col-span-1 p-0">
            <div className="text-white font-semibold mb-3">Automated Research</div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Ask Claude to analyze multiple competitor websites. The crawler extracts pricing pages and feature matrices into clean Markdown, allowing the AI to build a comprehensive competitive analysis table in seconds.
            </p>
            <div className="text-xs font-mono text-orange-400/80 bg-orange-400/10 px-3 py-1.5 rounded inline-block">Use case: Competitive Analysis</div>
          </SpotlightCard>

          <SpotlightCard className="col-span-1 p-0">
            <div className="text-white font-semibold mb-3">Deep Tech Support</div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Give your AI a starting documentation URL. Thanks to automatic link surfacing, the AI autonomously navigates through nested pages to find the exact API endpoint you need to solve your code error.
            </p>
            <div className="text-xs font-mono text-green-400/80 bg-green-400/10 px-3 py-1.5 rounded inline-block">Use case: Autonomous Navigation</div>
          </SpotlightCard>

          <SpotlightCard className="col-span-1 p-0">
            <div className="text-white font-semibold mb-3">Market Intelligence</div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Bypass aggressive bot protections (like Cloudflare) using Magic Mode. Extract financial news articles cleanly by targeting specific CSS selectors like <code>article.main-content</code>, ignoring ads and noise.
            </p>
            <div className="text-xs font-mono text-amber-400/80 bg-amber-400/10 px-3 py-1.5 rounded inline-block">Use case: Targeted Extraction</div>
          </SpotlightCard>
        </div>
      </section>

      {/* Bento Grid / Features */}
      <section id="features" className="py-24 px-6 max-w-5xl mx-auto relative z-10 border-t border-white/[0.05]">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Engineered for LLMs</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">Not just a scraper. A fully integrated bridge between your AI assistant and the dynamic, modern web.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          
          {/* Feature 1 */}
          <SpotlightCard className="col-span-1 lg:col-span-2">
            <div className="text-orange-400 mb-6 group-hover:scale-110 transition-transform origin-left">
              <FileTextIcon />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">LLM-Optimized Markdown</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Raw HTML is noisy and expensive for LLMs. Crawl4AI-MCP parses DOM elements and returns pristine, structured Markdown that fits perfectly within the context window, drastically reducing token usage.
            </p>
          </SpotlightCard>

          {/* Feature 2 */}
          <SpotlightCard className="col-span-1">
            <div className="text-amber-400 mb-6 group-hover:scale-110 transition-transform origin-left">
              <ZapIcon />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Magic Mode</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Bypass Cloudflare and anti-bot protections seamlessly by simulating real browser behavior via Playwright. Never get blocked by a 403 again.
            </p>
          </SpotlightCard>

          {/* Feature 3 */}
          <SpotlightCard className="col-span-1">
            <div className="text-yellow-400 mb-6 group-hover:scale-110 transition-transform origin-left">
              <TerminalIcon />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">SPA & React Support</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Modern web apps are heavily reliant on JavaScript. Easily wait for specific CSS selectors or inject custom JS before extracting content.
            </p>
          </SpotlightCard>

          {/* Feature 4 */}
          <SpotlightCard className="col-span-1 lg:col-span-2">
            <div className="text-green-400 mb-6 group-hover:scale-110 transition-transform origin-left">
              <NetworkIcon />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Interactive MCP Apps &amp; URL Glob Filtering</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Ships pre-bundled inline crawl cards, the Crawl4AI Explorer side panel (paginated results, full-text search, per-page TOC), a custom <code>.crawl.md</code> file viewer, and glob <code>include_patterns</code> / <code>exclude_patterns</code> — with zero Node.js required.
            </p>
          </SpotlightCard>

        </div>

        {/* Visual MCP Apps Showcase */}
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#0A0A0A] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between mb-3 px-2">
            <span className="text-xs font-mono text-orange-400">MCP APPS PREVIEW // ANTIGRAVITY</span>
            <Link href="/docs/mcp-apps" className="text-xs font-mono text-neutral-400 hover:text-white transition-colors">
              Explore MCP Apps →
            </Link>
          </div>
          <img
            src="/images/mcp-apps-preview.png"
            alt="Crawl4AI MCP Apps in Antigravity: Inline Crawl Card and Crawl4AI Explorer side panel"
            className="w-full rounded-lg border border-white/[0.06]"
          />
        </div>
      </section>

      {/* Quick Setup Section */}
      <section id="setup" className="py-24 px-6 max-w-5xl mx-auto relative z-10 border-t border-white/[0.05]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Zero Configuration.</h2>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              Run the server directly using <code>uvx</code> with no Node.js or global Python install. Works with Claude Desktop, Claude Code, Cline, and Google Antigravity.
            </p>
            <Link href="/docs/installation" className="text-orange-500 font-semibold hover:text-orange-400 flex items-center gap-2">
              Read the Setup Guide <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>
          <div className="bg-[#0A0A0A] p-6 rounded-xl border border-white/[0.08] font-mono text-sm">
            <div className="text-neutral-500 mb-2">// mcp_config.json / claude_desktop_config.json</div>
            <pre className="text-neutral-300 overflow-x-auto">
{`{
  "mcpServers": {
    "crawl": {
      "command": "uvx",
      "args": [
        "--python",
        "3.13",
        "crawl4ai-mcp-llm@latest"
      ]
    }
  }
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] bg-[#050505] py-12 px-6 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-neutral-500 text-sm font-mono flex items-center gap-2">
            <CodeIcon />
            <span>© {new Date().getFullYear()} CRAWL4AI-MCP by laurentvv</span>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a href="https://github.com/laurentvv/crawl4ai-mcp-llm" className="text-neutral-500 hover:text-white transition-colors">GitHub</a>
            <Link href="/docs" className="text-neutral-500 hover:text-white transition-colors">Documentation</Link>
          </div>
        </div>
      </footer>
      
    </main>
  );
}
