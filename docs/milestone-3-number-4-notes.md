# Where I left off on #3.4:

TypeScript's React.createElement is having trouble inferring the union prop type (AwdButtonPrimaryAsButton | AwdButtonPrimaryAsAnchor) when passed as a plain object literal.

Quick Fix: Pass AwdButtonPrimaryProps explicitly (or rename the file to .tsx)

In react-ui-kit/src/data/componentRegistry.ts, import AwdButtonPrimaryProps on line 9 and type the two props objects explicitly so TypeScript knows which branch of the union you are using:
1. Line 9 (Import the prop types):ts
import {
  AwdButtonPrimary,
  type AwdButtonPrimaryAsAnchor,
  type AwdButtonPrimaryAsButton,
} from '../components/AwdButtonPrimary';
Use code with caution.
2. Lines 61–81 (Type the two React.createElement calls cleanly):ts
const reactComponentPreviews: Record<string, () => React.ReactNode> = {
  'awd-button-primary': () =>
    React.createElement(
      'div',
      { style: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' } },
      React.createElement<AwdButtonPrimaryAsAnchor>(
        AwdButtonPrimary,
        {
          variant: 'intro',
          href: '#featured-work',
          onClick: (e) => e.preventDefault(),
        },
        'Featured work'
      ),
      React.createElement<AwdButtonPrimaryAsButton>(
        AwdButtonPrimary,
        { variant: 'small', type: 'button' },
        'Contact'
      )
    ),
};
Use code with caution.
Save componentRegistry.ts (Cmd + S)—both red squiggles on lines 68–72 and 77 will disappear immediately!
Once those red squiggles clear and Row 1 (Featured work + Contact) renders live in your browser, let me know if you're ready to convert Row 2 (awd-link-text)!
