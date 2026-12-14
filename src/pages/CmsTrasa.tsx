import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLandings, useCmsGotowe } from '@/lib/cms';
import UslugaLanding from './UslugaLanding';
import NotFound from './NotFound';

// Nowe podstrony dodane w panelu działają od razu, zanim trafią do następnej publikacji.
const CmsTrasa = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  const landings = useLandings();
  const gotowe = useCmsGotowe();
  if (slug && landings[slug]) return <UslugaLanding id={slug} />;
  return gotowe || typeof window === 'undefined' ? <NotFound /> : null;
};

export default CmsTrasa;
