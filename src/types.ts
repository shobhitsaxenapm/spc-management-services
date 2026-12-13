export type Page = 'home' | 'solutions' | 'talent' | 'insights' | 'company';

export type SectorId = 'government' | 'public-health' | 'corporate' | 'development';

export type SolutionsSection = 'services' | 'sectors';

export type ContactSource = {
  sourcePage: string;
  sourceSection: string;
  ctaName: string;
};
