import type { ShipType } from '../../engine';

// Longitudinal profiles. Mirror the port side across the centreline.
const hulls: Record<ShipType, string> = {
  probe: 'M31 24V18H38V4H60V18H47V21H62Q66 10 75 10V24M43 4V18M50 4V18M56 4V18M38 11H60M75 12L84 24',
  miner: 'M9 24V14H19V9H48L55 12L74 4L93 12L88 13L74 9L58 18H65L72 24M22 10V24M30 10V24M38 10V24M46 10V24',
  freighter: 'M6 24V15H15V10H23V16H27V6H71V16H78V13L92 19V24M28 17H70M37 6V24M48 6V24M59 6V24M77 16V24',
  surveyor: 'M10 24V16H24L18 4H41L50 18H64Q72 5 78 7V22H96M24 16L50 18M30 4L37 17M78 7L84 21',
  colonyShip: 'M8 24V14H20Q27 0 34 12Q41 0 48 12Q55 0 62 14L76 14Q89 14 93 24M21 14H62M34 12V24M48 12V24M68 14V24',
  gasScoop: 'M11 24V14H24L30 10H50L60 18L89 3L75 21H85V24M28 11V24M50 11V24M60 18V24',
  battlecruiser: 'M6 24V12H18L12 4L51 11V14H66L95 22V24M20 8L38 19L68 19M15 16H25M26 20H38',
  troopship: 'M9 24V9H32L57 15H78L92 23V24M15 10V24M28 10V24M38 12V24M49 14V24M58 16V24',
  hospitalShip: 'M9 24V13H29V9H66V15L78 18L90 24M24 13V24M72 17V24M44 24V17H50V24H57',
};

export function Craft({ type }: { type: ShipType }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 48" className="craft">
      <path d="M0 24H100M50 0V48" stroke="currentColor" strokeDasharray="2 3" opacity=".4" />
      <g stroke="currentColor" fill="currentColor" fillOpacity=".13" strokeLinejoin="round">
        <path d={hulls[type]} />
        <path d={hulls[type]} transform="translate(0 48) scale(1 -1)" />
      </g>
      <path d="M34 24H66" stroke="#e2b579" strokeWidth="3" strokeDasharray="4 2" />
    </svg>
  );
}
