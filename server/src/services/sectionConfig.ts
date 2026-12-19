import { educationSchema, linkSchema, projectSchema, skillSchema } from '../validation/schemas.js';
import { educationSelect, linkSelect, projectSelect, skillSelect } from './selects.js';

export const sections = {
  skills: { label: 'Skill', model: 'skill', schema: skillSchema, select: skillSelect },
  education: { label: 'Education entry', model: 'educationEntry', schema: educationSchema, select: educationSelect },
  projects: { label: 'Project', model: 'portfolioProject', schema: projectSchema, select: projectSelect },
  links: { label: 'Link', model: 'portfolioLink', schema: linkSchema, select: linkSelect }
};