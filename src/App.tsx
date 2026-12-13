/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Page, ContactSource, SectorId, SolutionsSection } from './types';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Solutions } from './pages/Solutions';
import { TalentHub } from './pages/TalentHub';
import { Insights } from './pages/Insights';
import { Company } from './pages/Company';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => window.location.hash === '#careers' ? 'talent' : 'home');
  const [contactSource, setContactSource] = useState<ContactSource | null>(null);
  const [activeSector, setActiveSector] = useState<SectorId>('government');
  const [activeSolutionsTab, setActiveSolutionsTab] = useState<SolutionsSection>('services');
  const pendingScrollRef = useRef<string | null>(null);

  const navigateToContact = useCallback((source: ContactSource) => {
    setContactSource(source);
    if (currentPage === 'company') {
      // Already on the page, just scroll
      setTimeout(() => {
        document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      // Navigate first, then scroll after render
      pendingScrollRef.current = 'contact-section';
      setCurrentPage('company');
    }
  }, [currentPage]);

  const navigateToSolutions = useCallback((opts?: { section?: SolutionsSection; sector?: SectorId }) => {
    const targetSection = opts?.section ?? 'services';
    const elementId = targetSection === 'sectors' ? 'solutions-sectors' : 'solutions-services';
    if (opts?.sector) {
      setActiveSector(opts.sector);
    }
    setActiveSolutionsTab(targetSection);
    if (currentPage === 'solutions') {
      setTimeout(() => {
        document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      pendingScrollRef.current = elementId;
      setCurrentPage('solutions');
    }
  }, [currentPage]);

  useEffect(() => {
    const targetId = pendingScrollRef.current;
    if (targetId) {
      pendingScrollRef.current = null;
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setPage={setCurrentPage} navigateToContact={navigateToContact} navigateToSolutions={navigateToSolutions} />;
      case 'solutions':
        return (
          <Solutions
            setPage={setCurrentPage}
            navigateToContact={navigateToContact}
            activeSector={activeSector}
            setActiveSector={setActiveSector}
            activeTab={activeSolutionsTab}
            setActiveTab={setActiveSolutionsTab}
          />
        );
      case 'talent':
        return <TalentHub setPage={setCurrentPage} navigateToContact={navigateToContact} />;
      case 'insights':
        return <Insights setPage={setCurrentPage} navigateToContact={navigateToContact} />;
      case 'company':
        return <Company setPage={setCurrentPage} contactSource={contactSource} navigateToContact={navigateToContact} />;
      default:
        return <Home setPage={setCurrentPage} navigateToContact={navigateToContact} navigateToSolutions={navigateToSolutions} />;
    }
  };

  return (
    <Layout currentPage={currentPage} setPage={setCurrentPage} navigateToContact={navigateToContact}>
      {renderPage()}
    </Layout>
  );
}
