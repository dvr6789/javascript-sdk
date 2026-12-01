import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Icon } from './Icon';
import './SectionHeading.css';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  linkLabel?: string;
  linkTo?: string;
  align?: 'between' | 'center';
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  linkLabel,
  linkTo,
  align = 'between',
  action,
}: SectionHeadingProps) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-head__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="section-title">{title}</h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {action}
      {!action && linkLabel && linkTo && (
        <Link to={linkTo} className="section-head__link">
          {linkLabel}
          <Icon name="arrow" size={15} />
        </Link>
      )}
    </div>
  );
}
