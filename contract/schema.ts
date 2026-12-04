export type ComponentKind = 'Component' | 'Pattern';
export type LifecycleState = 'active' | 'phasing-out' | 'deprecated';
export type KitVersion = 'AWD 2.0' | 'AWD 1.3';

// Shared design system size vocabulary
export const AWD_SIZES = ['sm', 'md', 'lg', 'xl'] as const;
export type AWDSize = typeof AWD_SIZES[number];

// Supported Button properties
export const AWD_BUTTON_APPEARANCES = ['primary'] as const;
export const AWD_BUTTON_SIZES = ['sm', 'lg', 'xl'] as const;
export const AWD_BUTTON_STATES = ['default', 'hover', 'focus', 'disabled'] as const;

export type AWDButtonAppearance = typeof AWD_BUTTON_APPEARANCES[number];
export type AWDButtonSize = typeof AWD_BUTTON_SIZES[number];
export type AWDButtonState = typeof AWD_BUTTON_STATES[number];

export interface ComponentProperties {
  appearance?: readonly string[];
  size?: readonly AWDSize[];
  state?: readonly string[];
}

export interface ManifestItem {
  /** Immutable Contract ID shared across Web UI Kit, React UI Kit, Figma, and Design Inspector */
  id: string;
  name: string;
  kind: ComponentKind;
  selector: string;
  source: string;
  dependencies?: string;
  variants: string;
  properties?: ComponentProperties;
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
