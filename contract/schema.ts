export type ComponentKind = 'Component' | 'Pattern';
export type LifecycleState = 'active' | 'phasing-out' | 'deprecated';
export type KitVersion = 'AWD 2.0' | 'AWD 1.3';

export interface ManifestItem {
  /** Immutable Contract ID shared across Web UI Kit, React UI Kit, Figma, and Design Inspector */
  id: string;
  name: string;
  kind: ComponentKind;
  selector: string;
  source: string;
  dependencies?: string;
  variants: string;
  preview: string;
  live?: string;
  figma: string;
  review: string;
}

export interface ContractEntry extends ManifestItem {
  kitVersion: KitVersion;
  lifecycle: LifecycleState;
  reactExportName: string;
  reactRepoPath: string;
  githubUrl: string;
  figmaUrl: string | null;
  figmaNodeId: string | null;
  liveUrl: string | null;
}
