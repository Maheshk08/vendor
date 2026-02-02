import React, { useState, useEffect } from 'react';
import { DashboardHeader } from './components/decisive/dashboard-header';
import { CategoryAnalysis } from './components/decisive/category-analysis';
import { RecommendedStack } from './components/decisive/recommended-stack';
// Removed VendorRankings import
import { ActionRoadmap } from './components/decisive/action-roadmap';
import { DashboardSidebar } from './components/dashboard-sidebar';
import { VendorProfilePage } from './components/decisive/vendor-profile-page';

const categoryConfig = [
  { id: 'cat-a', title: 'Core HR', vendors: ['Workday', 'SAP', 'Darwinbox'] },
  { id: 'cat-b', title: 'Payroll & Compliance', vendors: ['ADP', 'Ramco', 'SAP'] },
  { id: 'cat-c', title: 'Recruitment (ATS)', vendors: ['Greenhouse', 'Lever', 'Workday'] },
  { id: 'cat-d', title: 'Learning & Dev', vendors: ['Cornerstone', 'Docebo', 'SAP'] },
  { id: 'cat-e', title: 'Performance', vendors: ['Lattice', 'Culture Amp', 'Workday'] },
  { id: 'cat-f', title: 'Comp & Benefits', vendors: ['Payscale', 'Salary.com', 'Workday'] },
  { id: 'cat-g', title: 'Engagement', vendors: ['Glint', 'Culture Amp', 'Workday'] },
  { id: 'cat-h', title: 'Analytics', vendors: ['Visier', 'Power BI', 'Tableau'] },
];

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'profile'>('dashboard');
  const [selectedVendor, setSelectedVendor] = useState<string>('');
  const [activeSection, setActiveSection] = useState('cat-a');

  // Unified Scroll Handler
  useEffect(() => {
    if (currentView !== 'dashboard') return;
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      const sectionIds = [
        ...categoryConfig.map(c => c.id), 
        'recommendation', 'roadmap' // Removed 'rankings' from scroll spy
      ];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const scrollToSection = (id: string) => {
    if (currentView !== 'dashboard') setCurrentView('dashboard');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] font-sans text-slate-900">
      {/* Sidebar */}
      <DashboardSidebar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <DashboardHeader />
        </div>

        <main className="max-w-7xl mx-auto w-full px-8 py-10 space-y-24">
          {currentView === 'dashboard' ? (
            <>
              {/* 1. RENDER THE 8 CATEGORY SECTIONS */}
              {categoryConfig.map((cat) => (
                <section key={cat.id} id={cat.id} className="scroll-mt-24">
                  <CategoryAnalysis 
                    id={cat.id} 
                    title={cat.title} 
                    vendors={cat.vendors} 
                  />
                </section>
              ))}

              {/* 2. RECOMMENDED OUTPUT */}
              <section id="recommendation" className="scroll-mt-24">
                <RecommendedStack />
              </section>

              {/* 3. RANKINGS SECTION REMOVED HERE */}

              {/* 4. ROADMAP */}
              <section id="roadmap" className="scroll-mt-24">
                <ActionRoadmap />
              </section>

              {/* 5. EXPORT BUTTON REMOVED HERE */}
            </>
          ) : (
            <VendorProfilePage 
              vendorId={selectedVendor} 
              onBack={() => setCurrentView('dashboard')} 
            />
          )}

          <div className="pt-12 pb-6 border-t border-slate-200 text-center text-sm text-slate-500">
            HR TEK SYSTEMS © 2026 | Confidential Decision Support
          </div>
        </main>
      </div>
    </div>
  );
}