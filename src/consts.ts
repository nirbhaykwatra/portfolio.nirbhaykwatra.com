// Site-wide settings. Edit these; the rest of the site reads from here.

export const SITE_TITLE = 'Nirbhay Kwatra';
export const SITE_DESCRIPTION =
	'Portfolio of Nirbhay Kwatra, a game and full stack programmer in Vancouver.';

// Fill these in. Anything left empty is hidden, so there are never dead links.
export const LINKS = {
	email: '', // e.g. 'you@example.com'
	github: '', // full URL
	linkedin: '', // full URL
	resume: '', // e.g. '/resume.pdf' (put the file in public/)
};

// The kinds of work a project can be tagged with. To add one, add a line here
// and give it a colour; the schema, filters and tags pick it up.
export const DISCIPLINES = {
	game: { label: 'Game programming', color: '#f2b866' },
	fullstack: { label: 'Full stack', color: '#72c6e0' },
	level: { label: 'Level design', color: '#9ccf8a' },
	writing: { label: 'Writing', color: '#e7a0bd' },
} as const;

export type Discipline = keyof typeof DISCIPLINES;

// Upper limit for a project's recruiter summary (about 15-20 seconds of reading).
export const SUMMARY_WORD_LIMIT = 80;
