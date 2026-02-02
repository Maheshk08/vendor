import React, { useState } from 'react';
import { Button } from "@/app/components/ui/button";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { ChevronRight, ChevronDown, Layout, Layers, Shield, DollarSign, Target } from "lucide-react";

interface DashboardSidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const categories = [
  { id: 'cat-a', label: 'Core HR' },
  { id: 'cat-b', label: 'Payroll & Compliance' },
  { id: 'cat-c', label: 'Recruitment (ATS)' },
  { id: 'cat-d', label: 'Learning & Dev' },
  { id: 'cat-e', label: 'Performance' },
  { id: 'cat-f', label: 'Comp & Benefits' },
  { id: 'cat-g', label: 'Engagement' },
  { id: 'cat-h', label: 'Analytics' },
];

const subSections = [
  { id: 'features', label: 'Feature Coverage', icon: Layout },
  { id: 'tco', label: 'Financial Analysis', icon: DollarSign },
  { id: 'risk', label: 'Risk Matrix', icon: Shield },
];

export function DashboardSidebar({ activeSection, onNavigate }: DashboardSidebarProps) {
  const [expandedCat, setExpandedCat] = useState<string | null>(null);

  const handleCatClick = (catId: string) => {
    setExpandedCat(expandedCat === catId ? null : catId);
    onNavigate(catId);
  };

  return (
    <div className="w-64 fixed inset-y-0 left-0 bg-white border-r border-slate-200 z-50 flex flex-col shadow-sm">
      <div className="h-16 flex items-center px-6 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2 text-[#0A1628] font-bold text-xl tracking-tight">
          <div className="w-8 h-8 bg-gradient-to-br from-[#0891b2] to-[#164e63] rounded-lg flex items-center justify-center text-white shadow-md">
            HF
          </div>
          <span>HCM Fit<span className="text-[#0891b2]">.ai</span></span>
        </div>
      </div>

      <ScrollArea className="flex-1 py-6 px-4">
        <div className="space-y-6">
          
          {/* CATEGORIES NAVIGATION */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((cat) => {
                const isActive = activeSection.startsWith(cat.id);
                const isExpanded = expandedCat === cat.id;

                return (
                  <div key={cat.id}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={`w-full justify-between font-medium text-sm h-auto py-2.5 ${
                        isActive ? 'bg-slate-100 text-[#0891b2]' : 'text-slate-600 hover:text-slate-900'
                      }`}
                      onClick={() => handleCatClick(cat.id)}
                    >
                      <span>{cat.label}</span>
                      {isExpanded ? <ChevronDown className="w-4 h-4 opacity-50" /> : <ChevronRight className="w-4 h-4 opacity-50" />}
                    </Button>

                    {/* Sub-menu */}
                    {isExpanded && (
                      <div className="ml-4 pl-3 border-l border-slate-200 space-y-1 mt-1 mb-2 animate-in slide-in-from-left-2 duration-200">
                        {subSections.map((sub) => (
                          <button
                            key={sub.id}
                            onClick={(e) => { e.stopPropagation(); onNavigate(`${cat.id}-${sub.id}`); }}
                            className="flex items-center gap-2 w-full text-left text-xs text-slate-500 hover:text-[#0891b2] py-1.5 transition-colors"
                          >
                            <sub.icon className="w-3 h-3" />
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-slate-100 my-2"></div>

          {/* OUTPUT NAVIGATION */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
              Decision Output
            </h3>
            <Button 
              variant="ghost" 
              className={`w-full justify-start ${activeSection === 'recommendation' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'}`}
              onClick={() => onNavigate('recommendation')}
            >
              <Target className="w-4 h-4 mr-2" />
              Recommended Stack
            </Button>
            {/* Removed Rankings Button Here */}
            <Button 
              variant="ghost" 
              className={`w-full justify-start ${activeSection === 'roadmap' ? 'bg-slate-100 text-slate-900' : 'text-slate-600'}`}
              onClick={() => onNavigate('roadmap')}
            >
              <Layers className="w-4 h-4 mr-2" />
              Action Roadmap
            </Button>
          </div>

        </div>
      </ScrollArea>
    </div>
  );
}