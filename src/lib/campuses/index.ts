export {
  campusHighlightIconOptions,
  campusHighlightsFromJson,
  campusStatusLabel,
  canPublishCampusRecord,
  defaultCampusHighlights,
  facilitiesFromJson,
  parseCampusFormData,
  quickFactFromJson,
  textFromJson,
} from './campus-validation';
export type { CampusFormValues, CampusHighlight, CampusValidationResult } from './campus-validation';
export {
  getPublishedCampusBySlug,
  getPublishedCampuses,
  getRelatedPublishedCampuses,
  publicCampusInclude,
  toPublicCampus,
} from './campus-queries';
export type { PublicCampus, PublicCampusProgram } from './campus-queries';
