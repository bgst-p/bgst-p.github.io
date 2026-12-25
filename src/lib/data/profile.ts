/**
 * Single source of truth for profile metadata, social links, and web tool projects.
 */

export type ProjectCategory = 'tool';

export interface SocialLink {
	id: 'github' | 'linkedin' | 'instagram' | 'email';
	label: string;
	subtitle: string;
	href: string;
	external: boolean;
}

export interface ProjectItem {
	id: string;
	title: string;
	shortTagline: string;
	category: ProjectCategory;
	badge: string;
	description: string;
	highlights: string[];
	tech: string[];
	liveUrl: string;
	repoUrl: string;
	privacyNote: string;
}

export const profile = {
	name: 'Bagas Satria Pambudi',
	role: 'Web Developer · Privacy-First Browser Tools',
	tagline:
		'Building fast, client-side web apps that process files directly in your browser with zero server uploads.',
	availability: 'Open to collaborate & freelance',
	email: 'you@example.com', // TODO: pertahankan email asli kamu
	siteUrl: 'https://bgst-p.github.io' // TODO: sesuaikan jika URL berbeda
};

export const socialLinks: readonly SocialLink[] = [
	{
		id: 'github',
		label: 'GitHub',
		subtitle: 'github.com/bgst-p',
		href: 'https://github.com/bgst-p',
		external: true
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		subtitle: 'linkedin.com/in/bagas-satria-pambudi',
		href: 'https://www.linkedin.com/in/bagas-satria-pambudi/',
		external: true
	},
	{
		id: 'instagram',
		label: 'Instagram',
		subtitle: '@USERNAME_KAMU', // TODO: ganti dengan username Instagram kamu
		href: 'https://www.instagram.com/USERNAME_KAMU/', // TODO: ganti dengan URL Instagram kamu
		external: true
	},
	{
		id: 'email',
		label: 'Email',
		subtitle: profile.email,
		href: `mailto:${profile.email}`,
		external: false
	}
];

export const projects: readonly ProjectItem[] = [
	{
		id: 'mini-media-converter',
		title: 'Mini Media Converter',
		shortTagline: 'Trim, compress MP4, convert WebM/GIF, and extract audio via FFmpeg.wasm',
		category: 'tool',
		badge: 'FFMPEG WASM',
		description:
			'Client-side video and audio converter powered by self-hosted FFmpeg.wasm with multi-threaded SharedArrayBuffer support (COOP/COEP) and automatic single-thread fallback.',
		highlights: [
			'5 workflows: Trim (stream copy or re-encode), Compress MP4, Convert WebM, Video to GIF, and Audio Export',
			'Multi-threaded @ffmpeg/core-mt via cross-origin isolation with automatic fallback to single-thread core',
			'Self-hosted WASM assets copied on build to keep the Git repository lightweight with zero CDN dependencies'
		],
		tech: ['Svelte 5', 'TypeScript', 'Tailwind CSS', 'FFmpeg.wasm', 'SharedArrayBuffer'],
		liveUrl: 'https://minimediaconverter.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/Mini-Media-Converter',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'zk-file-encryptor',
		title: 'Zero-Knowledge File Encryptor',
		shortTagline: 'AES-256-GCM file encryption with custom .zkenc format and encrypted metadata',
		category: 'tool',
		badge: 'WEB CRYPTO',
		description:
			'Local-only file encryptor built with the native Web Crypto API (AES-256-GCM and PBKDF2-SHA256), Web Workers, and fflate using a custom .zkenc format with encrypted metadata.',
		highlights: [
			'Client-side AES-256-GCM authenticated encryption paired with PBKDF2-SHA256 key derivation',
			'Custom .zkenc format storing encrypted file metadata independently from server hosting',
			'Non-blocking processing inside Web Workers with archive support via fflate'
		],
		tech: ['Svelte 5', 'TypeScript', 'Tailwind CSS', 'Web Crypto API', 'Web Workers', 'fflate'],
		liveUrl: 'https://zeroknowledgefileencryptor.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/Zero-Knowledge-File-Encryptor',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'pdf-toolkit',
		title: 'PDF Toolkit',
		shortTagline: 'Merge, split, rotate, reorder PDF pages, and convert images to PDF',
		category: 'tool',
		badge: 'WEB WORKER',
		description:
			'Client-side PDF and Image-to-PDF toolkit to merge, split, rotate, reorder pages, and convert images directly in the browser with zero server uploads.',
		highlights: [
			'Merge, split, rotate, and reorder PDF pages in one clean workspace',
			'Convert image files into PDF documents locally without sending files online',
			'Offloads heavy document tasks to Web Workers for responsive interaction'
		],
		tech: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Tailwind CSS', 'Web Workers'],
		liveUrl: 'https://pdftoolkitwebworker.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/Pdf-Toolkit',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'local-data-studio',
		title: 'Local Data Studio',
		shortTagline: 'In-browser CSV, Excel, and SQLite workbench with SQL playground & charts',
		category: 'tool',
		badge: 'DATA TOOL',
		description:
			'Privacy-first, in-browser CSV, Excel, and SQLite workbench featuring one-click data cleaning, an SQL playground, virtual table rendering, and instant charts.',
		highlights: [
			'Inspect CSV, Excel, and SQLite datasets privately inside the browser',
			'One-click data cleaning helpers paired with an interactive SQL playground',
			'Virtual table view and instant chart visualization for quick exploration'
		],
		tech: ['TypeScript', 'CSV / Excel', 'SQLite', 'Charts', 'Client-Side'],
		liveUrl: 'https://localdatastudio.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/Local-Data-Studio',
		privacyNote: '100% local processing · Zero uploads'
	},
	{
		id: 'webp-image-converter',
		title: 'WebP Image Converter WASM',
		shortTagline: 'Batch convert and resize images to WebP locally with WebAssembly',
		category: 'tool',
		badge: 'WASM',
		description:
			'Fast, 100% client-side batch WebP image converter powered by WebAssembly and Web Workers. Convert, resize, and download images privately with zero server uploads.',
		highlights: [
			'Batch image conversion and resizing directly inside the browser',
			'Powered by WebAssembly and Web Workers to keep the UI smooth',
			'Zero server uploads—ideal for quick privacy-safe asset optimization'
		],
		tech: ['WebAssembly', 'Web Workers', 'Batch Processing', 'WebP', 'Client-Side'],
		liveUrl: 'https://webpimageconverterwasm.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/WebP-Image-Converter-WASM',
		privacyNote: '100% local processing · Zero uploads'
	}
];
