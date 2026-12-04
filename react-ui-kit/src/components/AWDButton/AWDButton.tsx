import React from 'react';

import type {
  AWDButtonAppearance,
  AWDButtonSize,
} from '../../../../contract/schema';

interface BaseProps {
  appearance?: AWDButtonAppearance;
  size?: AWDButtonSize;
  children: React.ReactNode;
  className?: string;
}

export type AWDButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type AWDButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type AWDButtonProps =
  | AWDButtonAsButton
  | AWDButtonAsAnchor;

/**
 * @awdId awd-button
 * @contract contract/manifest.ts#awd-button
 * @cssSource css/components.css (.awd-button)
 */
export function AWDButton(props: AWDButtonProps) {
  const {
    appearance = 'primary',
    size = 'xl',
    children,
    className,
    ...rest
  } = props;

  const classes = [
    'awd-button',
    appearance,
    size,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (typeof props.href === 'string') {
    const anchorProps =
      rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a
        {...anchorProps}
        href={props.href}
        data-awd-id="awd-button"
        data-awd-appearance={appearance}
        data-awd-size={size}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const buttonProps =
    rest as React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      {...buttonProps}
      type={buttonProps.type ?? 'button'}
      data-awd-id="awd-button"
      data-awd-appearance={appearance}
      data-awd-size={size}
      className={classes}
    >
      {children}
    </button>
  );
}
