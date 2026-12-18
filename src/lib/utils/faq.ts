export type Faq = [question: string, answer: string][];

// Build FAQPage structured data from the same pairs the page renders, so the two never drift.
export function faqStructuredData(questions: Faq) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: questions.map(([name, text]) => ({
			'@type': 'Question',
			name,
			acceptedAnswer: { '@type': 'Answer', text }
		}))
	};
}
