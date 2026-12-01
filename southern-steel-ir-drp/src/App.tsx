import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { CommandNav, NAV_ITEMS } from './components/CommandNav';
import { HeroSection } from './components/HeroSection';
import { SystemContextArch } from './components/SystemContextArch';
import { RansomwareSimulation } from './components/RansomwareSimulation';
import { BIAOverviewSection } from './components/BIAOverviewSection';
import { IRLifecycleAndSafety } from './components/IRLifecycleAndSafety';
import { IncidentTimeline } from './components/IncidentTimeline';
import { DisasterRecoveryFlow } from './components/DisasterRecoveryFlow';
import { RecoveryDashboard } from './components/RecoveryDashboard';
import { CommunicationLegalSection } from './components/CommunicationLegalSection';
import { RoadmapSection } from './components/RoadmapSection';
import { TabletopExercise } from './components/TabletopExercise';
import { ConclusionVerification } from './components/ConclusionVerification';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#040814] text-slate-100 relative">
        <CommandNav activeSection={activeSection} />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="lg:pl-60 pr-4 pl-4 sm:px-6 max-w-[1440px] mx-auto"
        >
          <HeroSection />
          <SystemContextArch />
          <RansomwareSimulation />
          <BIAOverviewSection />
          <IRLifecycleAndSafety />
          <IncidentTimeline />
          <DisasterRecoveryFlow />
          <RecoveryDashboard />
          <CommunicationLegalSection />
          <RoadmapSection />
          <TabletopExercise />
          <ConclusionVerification />
        </motion.main>
      </div>
    </MotionConfig>
  );
}
