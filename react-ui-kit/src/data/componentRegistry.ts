import React from 'react';
import { components as contractComponents } from '../../../contract/manifest';
import type {
  ContractEntry,
  KitVersion,
  LifecycleState,
  ManifestItem,
} from '../../../contract/schema';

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

export interface ComponentRegistryEntry extends ContractEntry {
  componentId: string;
  category: string;
  repoPath: string;
  renderPreview: () => React.ReactNode;
  verification: ComponentVerification;
}

export const GITHUB_REPO_BASE =
  'https://github.com';

export const PORTFOLIO_LIVE_BASE = 'https://angelawallace.net';

function toPascalCase(id: string): string {
  return id
    .split('-')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join('');
}

function extractFigmaNodeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/node-id=([^&]+)/);
  return match ? decodeURIComponent(match[1]).replace('-', ':') : null;
}

function resolveLiveUrl(live?: string): string | null {
  if (!live) return null;
  return `${PORTFOLIO_LIVE_BASE}/${live.replace(/^\.\.\//, '')}`;
}

const reactComponentPreviews: Record<string, () => React.ReactNode> = {};

export const initialComponentRegistry: ComponentRegistryEntry[] = (
  contractComponents as ManifestItem[]
).map((item) => {
  const reactExportName = toPascalCase(item.id);
  const repoPath = `react-ui-kit/src/components/${reactExportName}`;
  const figmaUrl = item.figma && item.figma.trim() !== '' ? item.figma : null;
  const figmaNodeId = figmaUrl ? extractFigmaNodeId(figmaUrl) : null;
  const kitVersion: KitVersion = 'AWD 2.0';
  const lifecycle: LifecycleState = 'active';
  const customPreview = reactComponentPreviews[item.id];

  return {
    ...item,
    componentId: item.id,
    category: item.kind,
    kitVersion,
    lifecycle,
    reactExportName,
    repoPath,
    githubUrl: `${GITHUB_REPO_BASE}/${repoPath}`,
    figmaUrl,
    figmaNodeId,
    liveUrl: resolveLiveUrl(item.live),
    renderPreview:
      customPreview ??
      (() =>
        React.createElement(
          'div',
          { 'data-awd-id': item.id },
          React.createElement('code', null, item.selector),
          React.createElement(
            'div',
            { style: { fontSize: '0.8rem', opacity: 0.75, marginTop: '0.25rem' } },
            `${item.variants} (${item.source})`
          )
        )),
    verification: {
      typecheckPassed: Boolean(customPreview),
      buildPassed: Boolean(customPreview),
      visualDiffPercent: null,
      figmaDescriptionIdMatched: Boolean(figmaUrl),
      lastCheckedAt: null,
    },
  };
});
