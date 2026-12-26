/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
	theme: {
		extend: {
			colors: {
				background: 'var(--color-paper)',
				surface:    'var(--color-surface)',
				surface2:   'var(--color-paper-deep)',
				primary:    'var(--color-ink)',
				divider:    'var(--color-rule)',
				secondary:  'var(--color-signal)',
				tertiary:   'var(--color-atlas)',
				'tertiary-light': 'var(--color-atlas-light)',
				quaternary: 'var(--color-ochre)',
				accent:     'var(--color-field)',
				'accent-light': 'var(--color-field-light)',
				text:       'var(--color-text)',
				muted:      'var(--color-muted)',
				faint:      'var(--color-faint)',
				success:    'var(--color-success)',
				warning:    'var(--color-warning)',
				danger:     'var(--color-danger)',
				info:       'var(--color-atlas)',
			},
			fontFamily: {
				sans:    ['var(--font-sans)'],
				serif:   ['var(--font-serif)'],
				display: ['var(--font-display)'],
			},
		},
		screens: {
			xs: '480px',
			ss: '620px',
			sm: '768px',
			md: '1060px',
			lg: '1200px',
			xl: '1700px',
		},
	},
	plugins: [],
}
