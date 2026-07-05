/** Crisp inline flag SVGs (no emoji), so they render identically across platforms. */

export function FlagFR() {
	return (
		<svg
			className="lang-toggle-flag"
			viewBox="0 0 3 2"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			<rect width="1" height="2" x="0" fill="#0055A4" />
			<rect width="1" height="2" x="1" fill="#ffffff" />
			<rect width="1" height="2" x="2" fill="#EF4135" />
		</svg>
	);
}

export function FlagGB() {
	return (
		<svg
			className="lang-toggle-flag"
			viewBox="0 0 60 30"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			<clipPath id="lang-toggle-gb-clip">
				<path d="M0,0 v30 h60 v-30 z" />
			</clipPath>
			<g clipPath="url(#lang-toggle-gb-clip)">
				<rect width="60" height="30" fill="#012169" />
				<path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
				<path
					d="M0,0 L60,30 M60,0 L0,30"
					clipPath="url(#lang-toggle-gb-clip)"
					stroke="#C8102E"
					strokeWidth="4"
				/>
				<path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
				<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
			</g>
		</svg>
	);
}
