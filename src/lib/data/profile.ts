/**
 * Single source of truth for profile metadata, social links, and featured projects.
 */

export type ProjectCategory = 'tool' | 'client';
export type ProjectAccent = 'indigo' | 'emerald' | 'sky' | 'amber' | 'violet' | 'slate';

export interface SocialLink {
	id: 'github' | 'linkedin' | 'email';
	label: string;
	href: string;
	external: boolean;
}

export interface ProjectItem {
	id: string;
	title: string;
	shortTagline: string;
	category: ProjectCategory;
	badge: string;
	accent: ProjectAccent;
	description: string;
	highlights: string[];
	tech: string[];
	liveUrl: string;
	repoUrl: string;
	privacyNote: string;
}

export const profile = {
	name: 'Bagas Satria Pambudi',
	handle: '@bgst-p',
	role: 'Web Developer · Privacy-First Browser Tools',
	tagline:
		'Building fast, client-side web apps that process files directly in your browser with zero server uploads.',
	availability: 'Open to collaborate & freelance',
	location: 'Indonesia',
	email: 'bagassatriap3@gmail.com', // TODO: replace with your real email address
	siteUrl: 'https://your-profile-domain.netlify.app', // TODO: replace after Netlify deploy
};

export const socialLinks: readonly SocialLink[] = [
	{
		id: 'github',
		label: 'GitHub',
		href: 'https://github.com/bgst-p',
		external: true
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/bagas-satria-pambudi/',
		external: true
	},
	{
		id: 'email',
		label: 'Email',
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
		accent: 'indigo',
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
		accent: 'emerald',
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
		accent: 'sky',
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
		accent: 'amber',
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
		accent: 'violet',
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
	},
	{
		id: 'msme-embun-lawu',
		title: 'Depot Air Embun Lawu',
		shortTagline: 'Business profile landing page for an MSME refillable water station in Solo',
		category: 'client',
		badge: 'CLIENT WORK',
		accent: 'slate',
		description:
			'A business profile landing page for UMKM Depot Air Embun Lawu Solo, designed to expand digital marketing reach, showcase products and refill services, and help customers connect directly.',
		highlights: [
			'Clear business profile layout showcasing products and refill services',
			'Built to expand digital visibility for a local MSME (UMKM) in Solo',
			'Direct contact pathways making it easy for customers to reach the store'
		],
		tech: ['Landing Page', 'Business Profile', 'Responsive Web', 'ReactJS'],
		liveUrl: 'https://embunlawu.netlify.app/',
		repoUrl: 'https://github.com/bgst-p/MSME-EmbunLawu',
		privacyNote: 'Live MSME website · Solo, Indonesia'
	}
];
