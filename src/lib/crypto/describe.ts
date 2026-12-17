import type { Language } from '../i18n/ui';
import { sectionOf, type Slug } from './catalog';
import { addressDescription } from './address/copy';
import { mathDescription } from './math/copy';
import lessons from './lessons.json';

export function describe(slug: Slug, lang: Language) {
	if (slug === 'quantum-security-guide') return lessons[lang].intro;
	if (slug === 'post-quantum-algorithms') return lessons[lang].comparison;
	const section = sectionOf(slug);
	return section === 'fees' || section === 'scenarios'
		? mathDescription(slug, lang)
		: addressDescription(slug, lang);
}
