import type { Source } from '../../../shared/schema';

/** The IEEE 802 family: local and metropolitan area networks. */
export const IEEE_802 = (section?: string, note?: string): Source => ({ spec: 'IEEE 802-2014, Overview and Architecture', ...(section ? { section } : {}), ...(note ? { note } : {}) });
