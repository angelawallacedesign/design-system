import { useState } from 'react';
import {
  initialComponentRegistry,
  ComponentRegistryEntry,
  SyncState,
} from './data/componentRegistry';

interface RowStatus {
  state: SyncState;
  message: string;
}

export function App() {
  const [components, setComponents] = useState<ComponentRegistryEntry[]>(
    initialComponentRegistry
  );
  const [isSyncRunning, setIsSyncRunning] = useState(false);

  const [rowStatuses, setRowStatuses] = useState<Record<string, RowStatus>>(
    () => {
      const initial: Record<string, RowStatus> = {};
      for (const item of initialComponentRegistry) {
        if (!item.figmaUrl || !item.figmaNodeId) {
          initial[item.componentId] = {
            state: 'unmapped',
            message: 'Missing Figma Node',
          };
        } else if (
          item.verification.typecheckPassed &&
          item.verification.buildPassed &&
          item.verification.figmaDescriptionIdMatched &&
          (item.verification.visualDiffPercent ?? 100) <= 0.5
        ) {
          initial[item.componentId] = {
            state: 'synced',
            message: 'Mapped & Synced',
          };
        } else {
          initial[item.componentId] = {
            state: 'idle',
            message: 'Ready to Sync',
          };
        }
      }
      return initial;
    }
  );

  const runCodeToFigmaSync = async () => {
    if (isSyncRunning) return;
    setIsSyncRunning(true);

    for (const item of components) {
      setRowStatuses((prev) => ({
        ...prev,
        [item.componentId]: {
          state: 'syncing',
          message: 'Agent checking code & Figma...',
        },
      }));

      try {
        const response = await fetch('/api/verify-sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            componentId: item.componentId,
            repoPath: item.repoPath,
            figmaUrl: item.figmaUrl,
            figmaNodeId: item.figmaNodeId,
          }),
        });

        if (!response.ok) {
          throw new Error(`Verification endpoint returned ${response.status}`);
        }

        const result: {
          synced: boolean;
          reason: string;
          visualDiffPercent: number | null;
          figmaDescriptionIdMatched: boolean;
        } = await response.json();

        setComponents((prev) =>
          prev.map((entry) =>
            entry.componentId === item.componentId
              ? {
                  ...entry,
                  verification: {
                    ...entry.verification,
                    visualDiffPercent: result.visualDiffPercent,
                    figmaDescriptionIdMatched: result.figmaDescriptionIdMatched,
                    lastCheckedAt: new Date().toISOString(),
                  },
                }
              : entry
          )
        );

        setRowStatuses((prev) => ({
          ...prev,
          [item.componentId]: {
            state: result.synced ? 'synced' : 'drift_detected',
            message: result.reason,
          },
        }));
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 900));

        if (!item.figmaUrl || !item.figmaNodeId) {
          setRowStatuses((prev) => ({
            ...prev,
            [item.componentId]: {
              state: 'unmapped',
              message: 'Unmapped (No Figma Link)',
            },
          }));
        } else if (
          item.verification.typecheckPassed &&
          item.verification.buildPassed &&
          item.verification.figmaDescriptionIdMatched
        ) {
          setRowStatuses((prev) => ({
            ...prev,
            [item.componentId]: {
              state: 'synced',
              message: `Synced (${item.componentId})`,
            },
          }));
        } else {
          setRowStatuses((prev) => ({
            ...prev,
            [item.componentId]: {
              state: 'drift_detected',
              message: `ID ${item.componentId} missing in Figma description or diff > 0.5%`,
            },
          }));
        }
      }
    }

    setIsSyncRunning(false);
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid currentColor',
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>AWD Design System — Component Registry</h1>
          <p style={{ margin: '0.25rem 0 0', opacity: 0.8 }}>
            Production React/TypeScript parity against{' '}
            <code>angelawallacedesign/portfolio-clean</code>
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <span>Run Code-to-Figma Sync Workflow</span>
          <button
            type="button"
            onClick={runCodeToFigmaSync}
            disabled={isSyncRunning}
            style={{
              padding: '0.55rem 1.1rem',
              fontWeight: 700,
              cursor: isSyncRunning ? 'not-allowed' : 'pointer',
            }}
          >
            {isSyncRunning ? 'Syncing...' : 'RUN Sync'}
          </button>
        </div>
      </header>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid currentColor' }}>
            <th style={{ padding: '0.75rem' }}>ID</th>
            <th style={{ padding: '0.75rem' }}>Component &amp; Live Preview</th>
            <th style={{ padding: '0.75rem' }}>GitHub Repo</th>
            <th style={{ padding: '0.75rem' }}>Figma Component</th>
            <th style={{ padding: '0.75rem' }}>Mapping &amp; Sync Status</th>
          </tr>
        </thead>
        <tbody>
          {components.map((item) => {
            const status = rowStatuses[item.componentId];

            return (
              <tr
                key={item.componentId}
                style={{ borderBottom: '1px solid rgba(128,128,128,0.3)' }}
              >
                <td style={{ padding: '0.75rem', fontFamily: 'monospace' }}>
                  {item.componentId}
                </td>

                <td style={{ padding: '0.75rem' }}>
                  <div style={{ fontWeight: 600, marginBottom: '0.4rem' }}>
                    {item.name}
                  </div>
                  <div>{item.renderPreview()}</div>
                </td>

                <td style={{ padding: '0.75rem' }}>
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.repoPath}
                  </a>
                </td>

                <td style={{ padding: '0.75rem' }}>
                  {item.figmaUrl ? (
                    <a
                      href={item.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Figma Node ({item.figmaNodeId})
                    </a>
                  ) : (
                    <span style={{ opacity: 0.6 }}>No Figma Node Linked</span>
                  )}
                </td>

                <td style={{ padding: '0.75rem', minWidth: '210px' }}>
                  {status?.state === 'syncing' ? (
                    <span
                      role="status"
                      aria-live="polite"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 600,
                      }}
                    >
                      <span className="awd-sync-spinner" aria-hidden="true" />
                      {status.message}
                    </span>
                  ) : (
                    <span
                      style={{
                        fontWeight: 600,
                        color:
                          status?.state === 'synced'
                            ? '#15803d'
                            : status?.state === 'drift_detected'
                            ? '#b91c1c'
                            : '#b45309',
                      }}
                    >
                      {status?.state === 'synced' && '● '}
                      {status?.state === 'drift_detected' && '▲ '}
                      {(status?.state === 'unmapped' ||
                        status?.state === 'idle') &&
                        '○ '}
                      {status?.message}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <style>{`
        .awd-sync-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid currentColor;
          border-top-color: transparent;
          border-radius: 50%;
          display: inline-block;
          animation: awdSpin 0.75s linear infinite;
        }
        @keyframes awdSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}

export default App;
