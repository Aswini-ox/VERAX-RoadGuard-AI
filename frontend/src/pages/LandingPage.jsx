import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../assets';
import { BrandLogo } from '../components/BrandLogo';
import { LeafletMap } from '../components/LeafletMap';
import { VisionCanvas } from '../components/VisionCanvas';

const LANDING_MARKERS = [
  { lat: 11.0168, lng: 76.9558, popup: 'CAM-001: Coimbatore Highway (DEMO DATA)' },
  { lat: 11.085, lng: 77.042, popup: 'CAM-002: Rural Road Section A (DEMO DATA)' },
  { lat: 11.124, lng: 77.115, popup: 'CAM-003: Highway Junction (DEMO DATA)' },
  { lat: 11.032, lng: 76.982, popup: 'CAM-004: Pedestrian Crossing (DEMO DATA)' },
  { lat: 11.158, lng: 77.185, popup: 'CAM-005: Road Inspection Zone (DEMO DATA)' },
];

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewRunning, setPreviewRunning] = useState(false);

  return (
    <div className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-surface-container/95 backdrop-blur-md border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <BrandLogo variant="landing" />
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            <a href="#how-it-works" className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              How It Works
            </a>
            <a href="#capabilities" className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              Capabilities
            </a>
            <a href="#live-monitoring" className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              Live Monitoring
            </a>
            <a href="#smart-map" className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              Smart Map
            </a>
            <a href="#impact" className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              Impact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/sign-in"
              className="hidden sm:inline-flex items-center justify-center h-[36px] px-4 rounded border border-outline bg-surface-container text-on-surface hover:border-primary font-label text-label-lg"
            >
              Sign In
            </Link>
            <Link
              to="/command-centre"
              className="inline-flex items-center justify-center h-[36px] px-4 rounded bg-surface-navy text-on-navy font-label text-label-lg hover:opacity-95"
            >
              Launch Command Centre
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container border-t border-outline px-4 py-4 flex flex-col gap-3">
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="font-label text-label-lg text-on-surface py-1">How It Works</a>
            <a href="#capabilities" onClick={() => setMobileMenuOpen(false)} className="font-label text-label-lg text-on-surface-variant py-1">Capabilities</a>
            <a href="#live-monitoring" onClick={() => setMobileMenuOpen(false)} className="font-label text-label-lg text-on-surface-variant py-1">Live Monitoring</a>
            <a href="#smart-map" onClick={() => setMobileMenuOpen(false)} className="font-label text-label-lg text-on-surface-variant py-1">Smart Map</a>
            <Link to="/sign-in" className="font-label text-label-lg text-on-primary-container py-1">Sign In</Link>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO SECTION */}
        <section id="hero" className="bg-surface-container-low border-b border-outline py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  <span>Monitoring Status: Demo Simulation Active (24 Cameras)</span>
                </div>
                <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                  VERAX – RoadGuard AI
                </h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-2xl">
                  Intelligent Road Safety. Smarter Traffic. Safer Futures. Transform highway video, traffic telemetry, and geospatial intelligence into actionable safety insights.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <Link
                  to="/command-centre"
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span>Explore Platform</span>
                </Link>
                <Link
                  to="/command-centre"
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded bg-surface-navy text-on-navy font-label text-label-lg hover:opacity-95"
                >
                  <span>Launch Command Centre</span>
                </Link>
              </div>
            </div>

            <div className="relative rounded-md overflow-hidden border border-outline bg-surface-navy shadow-sm">
              <img
                src={ASSETS.landing_hero}
                alt="VERAX Smart City Highway Operations Centre"
                className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-navy/95 via-surface-navy/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-surface-navy/90 backdrop-blur-md border border-outline/30 rounded-md p-4">
                  <span className="font-label text-label-sm text-electric-blue block">Computer Vision</span>
                  <span className="font-title text-title-md text-on-navy mt-1 block">AI-Powered Detection</span>
                  <span className="font-body text-table-md text-on-navy-variant block mt-0.5">YOLO + OpenCV vehicle &amp; hazard tracking</span>
                </div>
                <div className="bg-surface-navy/90 backdrop-blur-md border border-outline/30 rounded-md p-4">
                  <span className="font-label text-label-sm text-electric-blue block">Corridor Telemetry</span>
                  <span className="font-title text-title-md text-on-navy mt-1 block">Smart Traffic Monitoring</span>
                  <span className="font-body text-table-md text-on-navy-variant block mt-0.5">24 demo camera feeds &amp; density analytics</span>
                </div>
                <div className="bg-surface-navy/90 backdrop-blur-md border border-outline/30 rounded-md p-4">
                  <span className="font-label text-label-sm text-electric-blue block">Geospatial Twin</span>
                  <span className="font-title text-title-md text-on-navy mt-1 block">Road Risk Intelligence</span>
                  <span className="font-body text-table-md text-on-navy-variant block mt-0.5">OpenStreetMap + Leaflet risk corridors</span>
                </div>
                <div className="bg-surface-navy/90 backdrop-blur-md border border-outline/30 rounded-md p-4">
                  <span className="font-label text-label-sm text-electric-blue block">Human-in-the-Loop</span>
                  <span className="font-title text-title-md text-on-navy mt-1 block">Incident Verification</span>
                  <span className="font-body text-table-md text-on-navy-variant block mt-0.5">NEW → INVESTIGATING → VERIFIED → RESOLVED</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROJECT IMPACT (MoRTH 2024 Verified Data) */}
        <section id="impact" className="py-section bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-sm text-secondary">Project Impact • Official MoRTH 2024 Data</span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Every road has risks. Every risk deserves attention.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Verified national data from the Ministry of Road Transport and Highways (MoRTH) highlights the urgency of proactive, explainable road safety monitoring across India&apos;s highways and rural roads.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://morth.gov.in/backend/documents/uploaded/Road%20Accidents%20in%20India%20-%202024.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-[44px] px-5 rounded bg-surface-navy text-on-navy font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">open_in_new</span>
                  <span>View Official MoRTH Report</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">MoRTH 2024 Verified</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">4,87,707</span>
                <h3 className="font-title text-title-md text-on-surface">Road Accidents</h3>
                <p className="font-body text-table-md text-on-surface-variant">Recorded across Indian national highways and rural roads in 2024.</p>
              </article>
              <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">MoRTH 2024 Verified</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">1,77,175</span>
                <h3 className="font-title text-title-md text-on-surface">Fatalities</h3>
                <p className="font-body text-table-md text-on-surface-variant">Underscoring the need for continuous risk prioritization.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 3. HOW VERAX WORKS */}
        <section id="how-it-works" className="py-section bg-surface-container-low border-b border-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div>
              <span className="font-label text-label-sm text-on-primary-container">Operational Pipeline</span>
              <h2 className="font-headline text-headline-lg text-on-surface mt-1">How VERAX Works</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { step: '01. Observe', text: 'Ingest highway CCTV, uploaded MP4 footage, and weather telemetry.', tone: 'text-on-primary-container' },
                { step: '02. Detect', text: 'Identify vehicles, pedestrians, and potholes with YOLO + OpenCV.', tone: 'text-secondary' },
                { step: '03. Analyse', text: 'Track trajectories, zone crossings, and calibrated speed profiles.', tone: 'text-on-primary-container' },
                { step: '04. Prioritise', text: 'Score road segments and queue unverified events for review.', tone: 'text-secondary' },
                { step: '05. Respond', text: 'Verify incidents, assign officers, and export operational reports.', tone: 'text-on-primary-container' },
              ].map((item) => (
                <div key={item.step} className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm">
                  <span className={`font-label text-label-sm ${item.tone}`}>{item.step}</span>
                  <p className="font-body text-table-md text-on-surface-variant mt-2">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PLATFORM CAPABILITIES */}
        <section id="capabilities" className="py-section bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div>
              <span className="font-label text-label-sm text-secondary">Platform Capabilities</span>
              <h2 className="font-headline text-headline-lg text-on-surface mt-1">Smart City Road Intelligence Modules</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <span className="material-symbols-outlined text-on-primary-container text-[24px]" aria-hidden="true">videocam</span>
                  <h3 className="font-title text-title-md text-on-surface mt-2">Live CCTV Monitoring</h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">24 demonstration camera records with playback, MP4 upload, and tracking overlays.</p>
                </div>
                <Link to="/camera-management" className="font-label text-label-lg text-on-primary-container hover:underline">Open Camera Wall →</Link>
              </article>
              <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <span className="material-symbols-outlined text-secondary text-[24px]" aria-hidden="true">visibility</span>
                  <h3 className="font-title text-title-md text-on-surface mt-2">AI Detection Centre</h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">Red high-risk, blue vehicle, green normal, and amber warning detection overlays.</p>
                </div>
                <Link to="/live-vision" className="font-label text-label-lg text-on-primary-container hover:underline">Open AI Detection →</Link>
              </article>
              <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <span className="material-symbols-outlined text-on-primary-container text-[24px]" aria-hidden="true">map</span>
                  <h3 className="font-title text-title-md text-on-surface mt-2">Smart Road Map</h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">Interactive Leaflet + OpenStreetMap corridor digital twin with severity &amp; camera filters.</p>
                </div>
                <Link to="/risk-intelligence-map" className="font-label text-label-lg text-on-primary-container hover:underline">Open Smart Map →</Link>
              </article>
            </div>
          </div>
        </section>

        {/* 5. LIVE MONITORING PREVIEW */}
        <section id="live-monitoring" className="py-section bg-surface-container-low border-b border-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-on-primary-container">AI-Powered Detection</span>
                <h2 className="font-headline text-headline-lg text-on-surface mt-1">Live Vision Demonstration Preview</h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewRunning((v) => !v)}
                  className="inline-flex items-center gap-2 h-[44px] px-5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {previewRunning ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{previewRunning ? 'Stop Analysis' : 'Start Analysis'}</span>
                </button>
                <Link
                  to="/live-vision"
                  className="inline-flex items-center gap-2 h-[44px] px-5 rounded bg-surface-container border border-outline text-on-surface hover:border-primary font-label text-label-lg"
                >
                  Open Detection Centre
                </Link>
              </div>
            </div>

            <div className="bg-surface-navy border border-outline rounded-md p-[20px] grid grid-cols-1 lg:grid-cols-12 gap-6 text-on-navy shadow-sm">
              <div className="lg:col-span-8 relative rounded overflow-hidden border border-outline/30">
                <img
                  src={ASSETS.cam_001}
                  alt="Coimbatore Highway demonstration feed"
                  className="w-full h-[340px] object-cover"
                />
                <VisionCanvas active={previewRunning} />
                <div className="absolute top-3 left-3 bg-surface-navy/90 border border-outline/40 px-3 py-1 rounded-sm font-mono text-mono-sm text-electric-blue">
                  DEMO DATA • CAM-001 Coimbatore Highway
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-outline/30 pb-2">
                    <span className="font-title text-title-md">Detection Summary</span>
                    <span className="font-mono text-mono-sm text-on-navy-variant">
                      {previewRunning ? 'Demo Simulation Active' : 'Standby'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-surface-navy border border-outline/30 rounded p-3">
                      <span className="font-label text-label-sm text-on-navy-variant block">Cars</span>
                      <span className="font-kpi text-kpi-lg text-electric-blue tabular-nums">612</span>
                    </div>
                    <div className="bg-surface-navy border border-outline/30 rounded p-3">
                      <span className="font-label text-label-sm text-on-navy-variant block">Motorcycles</span>
                      <span className="font-kpi text-kpi-lg text-on-navy tabular-nums">384</span>
                    </div>
                    <div className="bg-surface-navy border border-outline/30 rounded p-3">
                      <span className="font-label text-label-sm text-on-navy-variant block">Trucks</span>
                      <span className="font-kpi text-kpi-lg text-electric-blue tabular-nums">164</span>
                    </div>
                    <div className="bg-surface-navy border border-outline/30 rounded p-3">
                      <span className="font-label text-label-sm text-on-navy-variant block">Buses</span>
                      <span className="font-kpi text-kpi-lg text-on-navy tabular-nums">88</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/command-centre"
                  className="w-full h-[44px] inline-flex items-center justify-center rounded bg-primary text-on-primary font-label text-label-lg"
                >
                  Open Command Centre
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. INTERACTIVE MONITORING NETWORK */}
        <section id="smart-map" className="py-section bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-secondary">Interactive Monitoring Network</span>
                <h2 className="font-headline text-headline-lg text-on-surface mt-1">Smart Road Intelligence Map</h2>
              </div>
              <Link
                to="/risk-intelligence-map"
                className="inline-flex items-center gap-2 h-[44px] px-5 rounded bg-surface-navy text-on-navy font-label text-label-lg"
              >
                Open Full Smart Map
              </Link>
            </div>
            <div className="bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
              <LeafletMap
                center={[11.05, 77.05]}
                zoom={10}
                heightClass="h-[380px]"
                scrollWheelZoom={false}
                markers={LANDING_MARKERS}
              />
              <div className="px-5 py-3 bg-surface-container-high border-t border-outline flex flex-wrap items-center justify-between gap-2 font-mono text-mono-md text-on-surface-variant">
                <span>DEMO DATA • Coimbatore–Salem Corridor • 24 Camera Nodes</span>
                <span>Map data © OpenStreetMap contributors</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-navy text-on-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <span className="font-headline text-title-md block mb-2">VERAX – RoadGuard AI</span>
            <p className="font-body text-table-md text-on-navy-variant">Intelligent Road Safety. Smarter Traffic. Safer Futures.</p>
          </div>
          <div>
            <span className="font-label text-label-sm text-on-navy-variant block mb-2">Platform</span>
            <ul className="flex flex-col gap-1.5 font-body text-table-md text-on-navy-variant">
              <li><Link to="/command-centre" className="hover:text-electric-blue">Command Centre</Link></li>
              <li><Link to="/live-vision" className="hover:text-electric-blue">AI Detection</Link></li>
              <li><Link to="/risk-intelligence-map" className="hover:text-electric-blue">Smart Map</Link></li>
            </ul>
          </div>
          <div>
            <span className="font-label text-label-sm text-on-navy-variant block mb-2">Operations</span>
            <ul className="flex flex-col gap-1.5 font-body text-table-md text-on-navy-variant">
              <li><Link to="/incident-centre" className="hover:text-electric-blue">Incidents</Link></li>
              <li><Link to="/camera-management" className="hover:text-electric-blue">Camera Management</Link></li>
              <li><Link to="/ai-insights" className="hover:text-electric-blue">Analytics &amp; Reports</Link></li>
            </ul>
          </div>
          <div>
            <span className="font-label text-label-sm text-on-navy-variant block mb-2">Architecture</span>
            <p className="font-body text-table-md text-on-navy-variant">React, Tailwind CSS, Leaflet, Recharts, FastAPI, OpenCV, YOLO.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
