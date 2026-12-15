import * as R from 'react/jsx-runtime';
import { podmien } from './podmien';

export const Fragment = R.Fragment;
export const jsx = (t: any, p: any, k?: any) => (R as any).jsx(t, podmien(t, p), k);
export const jsxs = (t: any, p: any, k?: any) => (R as any).jsxs(t, podmien(t, p), k);
