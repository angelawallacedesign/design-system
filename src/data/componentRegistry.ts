import React from 'react';
// Import your converted React components as you build them:
// import { Button } from '../components/Button';

export type SyncState =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'drift_detected'
  | 'unmapped';

export interface ComponentVerification {
  typecheckPassed: boolean;
  buildPassed: boolean;
  visualDiffPercent: number | null;
  figmaDescriptionIdMatched: boolean;
  lastCheckedAt: string | null;
}

export interface ComponentRegistryEntry {
  /** Unique ID placed in both this registry and the Figma component's description box */
  componentId: string;
  name: string;
  category: 'Primitive' | 'Navigation' | 'Layout' | 'Module';
  /** Relative path inside angelawallacedesign/portfolio-clean */
  repoPath: string;
  /** Full GitHub URL generated from repoPath */
  githubUrl: string;
  /** Direct Figma URL with ?node-id=... */
  figmaUrl: string | null;
  figmaNodeId: string | null;
  /** Live React element rendered in the UI kit table */
  renderPreview: () => React.ReactNode;
  verification: ComponentVerification;
}

export const GITHUB_REPO_BASE =
  'https://github.com/angelawallacedesign/design-system/tree/main';

const buildGithubUrl = (repoPath: string): string =>
  `${GITHUB_REPO_BASE}/${repoPath.replace(/^\/+/, '')}`;

export const initialComponentRegistry: ComponentRegistryEntry[] = [
  {
    componentId: 'AWD-CMP-001',
    name: 'Primary Button',
    category: 'Primitive',
    repoPath: 'src/components/Button',
    githubUrl: buildGithubUrl('src/components/Button'),
    figmaUrl: 'https://www.figma.com/design/YOUR_FILE_KEY?node-id=101-202',
    figmaNodeId: '101:202',
    renderPreview: () =>
      React.createElement(
        'button',
        { className: 'btn btn-primary', type: 'button' },
        'Explore Case Study'
      ),
    verification: {
      typecheckPassed: true,
      buildPassed: true,
      visualDiffPercent: 0.1,
      figmaDescriptionIdMatched: true,
      lastCheckedAt: null,
    },
  },
  {
    componentId: 'AWD-CMP-002',
    name: 'Navigation Drawer',
    category: 'Navigation',
    repoPath: 'src/components/NavigationDrawer',
    githubUrl: buildGithubUrl('src/components/NavigationDrawer'),
    figmaUrl: 'https://www.figma.com/design/YOUR_FILE_KEY?node-id=104-510',
    figmaNodeId: '104:510',
    renderPreview: () =>
      React.createElement(
        'span',
        { className: 'badge' },
        'NavigationDrawer Preview'
      ),
    verification: {
      typecheckPassed: true,
      buildPassed: true,
      visualDiffPercent: null,
      figmaDescriptionIdMatched: false,
      lastCheckedAt: null,
    },
  },
  {
    componentId: 'AWD-CMP-003',
    name: 'Surface Node',
    category: 'Module',
    repoPath: 'src/components/SurfaceNode',
    githubUrl: buildGithubUrl('src/components/SurfaceNode'),
    figmaUrl: null,
    figmaNodeId: null,
    renderPreview: () =>
      React.createElement(
        'span',
        { className: 'badge' },
        'SurfaceNode Preview'
      ),
    verification: {
      typecheckPassed: false,
      buildPassed: false,
      visualDiffPercent: null,
      figmaDescriptionIdMatched: false,
      lastCheckedAt: null,
    },
  },
];
