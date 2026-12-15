import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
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
  const nowy = Object.values(landings).find((l: any) => l.stareAdresy?.includes(slug)) as any;
  if (slug && nowy) return <Navigate to={nowy.path} replace />;
  return gotowe || typeof window === 'undefined' ? <NotFound /> : null;
};

export default CmsTrasa;
