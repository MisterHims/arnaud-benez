// src/content/works/index.ts
// Content of the Works pages, by language

import type { Locale } from '@/i18n/routing';
import { allWorksEn } from './all/en';
import { allWorksFr } from './all/fr';
import type { AllWorksContent } from './all/types';

export const getAllWorksContent = (locale: Locale): AllWorksContent => (locale === 'en' ? allWorksEn : allWorksFr);
