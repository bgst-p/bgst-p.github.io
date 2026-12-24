<script lang="ts">
	import { onDestroy } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import avatar from '#lib/assets/125743117.webp';
	import ProjectDrawer from '../lib/components/ProjectDrawer.svelte';
	import {
		profile,
		projects,
		socialLinks,
		type ProjectAccent,
		type ProjectCategory,
		type ProjectItem
	} from '../lib/data/profile';

	type FilterOption = 'all' | ProjectCategory;

	const FILTER_TABS: readonly { id: FilterOption; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'tool', label: 'Browser Tools' },
		{ id: 'client', label: 'Client Work' }
	];

	const ACCENT_BADGE: Record<ProjectAccent, string> = {
		indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
		emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
		sky: 'bg-sky-50 text-sky-700 ring-sky-600/20',
		amber: 'bg-amber-50 text-amber-800 ring-amber-600/20',
		violet: 'bg-violet-50 text-violet-700 ring-violet-600/20',
		slate: 'bg-slate-100 text-slate-700 ring-slate-600/15'
	};

	const ACCENT_ICON: Record<ProjectAccent, string> = {
		indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-600/15',
		emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-600/15',
		sky: 'bg-sky-50 text-sky-600 ring-sky-600/15',
		amber: 'bg-amber-50 text-amber-700 ring-amber-600/15',
		violet: 'bg-violet-50 text-violet-600 ring-violet-600/15',
		slate: 'bg-slate-100 text-slate-700 ring-slate-600/15'
	};

	const ACCENT_BAR: Record<ProjectAccent, string> = {
		indigo: 'bg-indigo-500',
		emerald: 'bg-emerald-500',
		sky: 'bg-sky-500',
		amber: 'bg-amber-500',
		violet: 'bg-violet-500',
		slate: 'bg-slate-500'
	};

	const ACCENT_CARD_HOVER: Record<ProjectAccent, string> = {
		indigo: 'hover:border-indigo-300',
		emerald: 'hover:border-emerald-300',
		sky: 'hover:border-sky-300',
		amber: 'hover:border-amber-300',
		violet: 'hover:border-violet-300',
		slate: 'hover:border-slate-300'
	};

	const currentYear = new Date().getFullYear();

	let activeFilter = $state<FilterOption>('all');
	let selectedProject = $state<ProjectItem | null>(null);
	let emailCopied = $state(false);
	let linkCopied = $state(false);

	let emailTimer: ReturnType<typeof setTimeout> | null = null;
	let shareTimer: ReturnType<typeof setTimeout> | null = null;

	let filterCounts = $derived<Record<FilterOption, number>>({
		all: projects.length,
		tool: projects.filter((item) => item.category === 'tool').length,
		client: projects.filter((item) => item.category === 'client').length
	});

	let filteredProjects = $derived(
		activeFilter === 'all' ? projects : projects.filter((item) => item.category === activeFilter)
	);

	onDestroy(() => {
		if (emailTimer) clearTimeout(emailTimer);
		if (shareTimer) clearTimeout(shareTimer);
	});

	function getHostname(url: string): string {
		try {
			return new URL(url).hostname.replace(/^www\./, '');
		} catch {
			return url;
		}
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			emailCopied = true;
			if (emailTimer) clearTimeout(emailTimer);
			emailTimer = setTimeout(() => {
				emailCopied = false;
			}, 2000);
		} catch {
			window.location.href = `mailto:${profile.email}`;
		}
	}

	async function shareProfile() {
		const shareUrl = window.location.href;
		if (navigator.share) {
			try {
				await navigator.share({
					title: `${profile.name} — ${profile.role}`,
					text: profile.tagline,
					url: shareUrl
				});
				return;
			} catch {
				// User cancelled share dialog or unsupported target; ignore silently
				return;
			}
		}

		try {
			await navigator.clipboard.writeText(shareUrl);
			linkCopied = true;
			if (shareTimer) clearTimeout(shareTimer);
			shareTimer = setTimeout(() => {
				linkCopied = false;
			}, 2000);
		} catch {
			// Ignore clipboard failure silently
		}
	}
</script>

<svelte:head>
	<title>{profile.name} — Links &amp; Projects</title>
	<meta name="description" content={profile.tagline} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="{profile.name} — Links & Projects" />
	<meta property="og:description" content={profile.tagline} />
	<meta property="og:url" content={profile.siteUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="{profile.name} — Links & Projects" />
	<meta name="twitter:description" content={profile.tagline} />
</svelte:head>

<div class="relative min-h-screen overflow-x-clip">
	<!-- Subtle ambient background layer -->
	<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
		<div
			class="absolute -top-28 left-1/2 h-80 w-176 -translate-x-1/2 rounded-full bg-indigo-200/45 blur-3xl"
		></div>
		<div
			class="absolute inset-x-0 top-0 h-96 opacity-60"
			style="background-image: radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.25) 1px, transparent 0); background-size: 22px 22px; mask-image: linear-gradient(to bottom, black 20%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 20%, transparent 100%);"
		></div>
	</div>

	<main class="relative z-10 mx-auto w-full max-w-xl px-4 py-8 sm:px-6 sm:py-12">
		<!-- Elevated Profile Hero Card -->
		<header class="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xs">
			<!-- Soft themed banner -->
			<div
				class="relative h-24 overflow-hidden bg-linear-to-br from-indigo-600/12 via-sky-500/8 to-emerald-500/12 sm:h-28"
			>
				<div
					class="absolute inset-0 opacity-45"
					style="background-image: radial-gradient(circle at 1px 1px, rgb(99 102 241 / 0.24) 1px, transparent 0); background-size: 16px 16px;"
					aria-hidden="true"
				></div>
				<div
					class="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-indigo-400/20 blur-2xl"
					aria-hidden="true"
				></div>
				<div
					class="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-emerald-400/15 blur-2xl"
					aria-hidden="true"
				></div>

				<div class="absolute top-3.5 right-4">
					<span
						class="inline-flex items-center rounded-full border border-white/75 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 shadow-xs backdrop-blur-xs"
					>
						{profile.handle}
					</span>
				</div>
			</div>

			<div class="px-5 pb-6 text-center sm:px-7 sm:pb-7">
				<!-- Overlapping larger avatar -->
				<div class="relative mx-auto -mt-16 w-fit sm:-mt-18">
					<div
						class="h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-lg ring-4 ring-indigo-50/90 sm:h-36 sm:w-36"
					>
						<img src={avatar} alt={profile.name} class="h-full w-full object-cover" />
					</div>
				</div>

				<!-- Availability pill with subtle live pulse -->
				<div
					class="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
				>
					<span class="relative flex h-2 w-2" aria-hidden="true">
						<span
							class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
					</span>
					<span>{profile.availability}</span>
				</div>

				<h1 class="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]">
					{profile.name}
				</h1>
				<p class="mt-0.5 text-sm font-medium text-indigo-600">{profile.role}</p>
				<p class="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-balance text-slate-600">
					{profile.tagline}
				</p>

				<!-- Balanced Quick Action Links -->
				<div class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
					{#each socialLinks as social (social.id)}
						{#if social.id === 'email'}
							<button
								type="button"
								onclick={() => void copyEmail()}
								class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold shadow-xs transition duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0 {emailCopied
									? 'border-emerald-300 bg-emerald-50 text-emerald-700'
									: 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'}"
							>
								{#if emailCopied}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-linejoin="round"
										class="h-3.5 w-3.5"
										aria-hidden="true"
									>
										<path d="M20 6 9 17l-5-5" />
									</svg>
								{:else}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round"
										class="h-3.5 w-3.5 text-slate-500"
										aria-hidden="true"
									>
										<rect width="20" height="16" x="2" y="4" rx="2" />
										<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
									</svg>
								{/if}
								<span>{emailCopied ? 'Copied!' : social.label}</span>
							</button>
						{:else}
							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={social.href}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0"
							>
								{#if social.id === 'github'}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="currentColor"
										class="h-3.5 w-3.5 text-slate-800"
										aria-hidden="true"
									>
										<path
											fill-rule="evenodd"
											d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
											clip-rule="evenodd"
										/>
									</svg>
								{:else}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="currentColor"
										class="h-3.5 w-3.5 text-[#0A66C2]"
										aria-hidden="true"
									>
										<path
											d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
										/>
									</svg>
								{/if}
								<span>{social.label}</span>
							</a>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
						{/if}
					{/each}

					<button
						type="button"
						onclick={() => void shareProfile()}
						class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold shadow-xs transition duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0 {linkCopied
							? 'border-emerald-300 bg-emerald-50 text-emerald-700'
							: 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'}"
					>
						{#if linkCopied}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2.2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="h-3.5 w-3.5"
								aria-hidden="true"
							>
								<path d="M20 6 9 17l-5-5" />
							</svg>
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="h-3.5 w-3.5 text-slate-500"
								aria-hidden="true"
							>
								<circle cx="18" cy="5" r="3" />
								<circle cx="6" cy="12" r="3" />
								<circle cx="18" cy="19" r="3" />
								<line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
								<line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
							</svg>
						{/if}
						<span>{linkCopied ? 'Copied!' : 'Share'}</span>
					</button>
				</div>
			</div>
		</header>

		<!-- Projects Section -->
		<section class="mt-9">
			<div class="flex flex-wrap items-center justify-between gap-2.5">
				<div>
					<h2 class="text-sm font-bold tracking-tight text-slate-900">Selected Projects</h2>
					<p class="mt-0.5 text-xs text-slate-500">
						Tap any card for details, live demo, and source code.
					</p>
				</div>

				<div class="flex items-center gap-1 rounded-xl border border-slate-200/70 bg-slate-100/90 p-1">
					{#each FILTER_TABS as tab (tab.id)}
						<button
							type="button"
							aria-pressed={activeFilter === tab.id}
							onclick={() => (activeFilter = tab.id)}
							class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 {activeFilter ===
							tab.id
								? 'bg-white text-slate-900 shadow-xs'
								: 'text-slate-600 hover:text-slate-900'}"
						>
							<span>{tab.label}</span>
							<span
								class="rounded-md px-1 py-0.5 text-[10px] leading-none tabular-nums {activeFilter ===
								tab.id
									? 'bg-indigo-50 text-indigo-600'
									: 'bg-slate-200/80 text-slate-500'}"
							>
								{filterCounts[tab.id]}
							</span>
						</button>
					{/each}
				</div>
			</div>

			<div class="mt-4 space-y-2.5">
				{#each filteredProjects as project, i (project.id)}
					<button
						type="button"
						in:fly={{ y: 10, duration: 220, delay: Math.min(i * 35, 180), easing: cubicOut }}
						onclick={() => (selectedProject = project)}
						class="group relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-4 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.99] {ACCENT_CARD_HOVER[
							project.accent
						]}"
					>
						<!-- Subtle left accent bar on hover -->
						<span
							class="absolute inset-y-0 left-0 w-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 {ACCENT_BAR[
								project.accent
							]}"
							aria-hidden="true"
						></span>

						<!-- Project icon tile -->
						<div
							class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition duration-200 group-hover:scale-105 {ACCENT_ICON[
								project.accent
							]}"
							aria-hidden="true"
						>
							{#if project.id === 'mini-media-converter'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<rect width="18" height="18" x="3" y="3" rx="2" />
									<path d="m10 8 6 4-6 4Z" />
								</svg>
							{:else if project.id === 'zk-file-encryptor'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
									<path d="M7 11V7a5 5 0 0 1 10 0v4" />
								</svg>
							{:else if project.id === 'pdf-toolkit'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
									<path d="M14 2v4a2 2 0 0 0 2 2h4" />
									<path d="M10 9H8" />
									<path d="M16 13H8" />
									<path d="M16 17H8" />
								</svg>
							{:else if project.id === 'local-data-studio'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<path d="M3 3v16a2 2 0 0 0 2 2h16" />
									<path d="M18 17V9" />
									<path d="M13 17V5" />
									<path d="M8 17v-3" />
								</svg>
							{:else if project.id === 'webp-image-converter'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
									<circle cx="9" cy="9" r="2" />
									<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
								</svg>
							{:else if project.id === 'msme-embun-lawu'}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
								</svg>
							{:else}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-5 w-5"
								>
									<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
									<path d="M12 12 4 7.5" />
									<path d="M12 12l8-4.5" />
									<path d="M12 12v9" />
								</svg>
							{/if}
						</div>

						<!-- Project text info -->
						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center gap-2">
								<span
									class="text-sm font-semibold text-slate-900 transition group-hover:text-indigo-700"
								>
									{project.title}
								</span>
								<span
									class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ring-1 ring-inset {ACCENT_BADGE[
										project.accent
									]}"
								>
									{project.badge}
								</span>
							</div>

							<p class="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
								{project.shortTagline}
							</p>

							<p class="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
								<span
									class="h-1.5 w-1.5 shrink-0 rounded-full {project.category === 'tool'
										? 'bg-emerald-500/80'
										: 'bg-indigo-400'}"
									aria-hidden="true"
								></span>
								<span class="truncate">{getHostname(project.liveUrl)}</span>
							</p>
						</div>

						<!-- Right chevron -->
						<div
							class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400 transition duration-200 group-hover:bg-indigo-50 group-hover:text-indigo-600"
							aria-hidden="true"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="h-4 w-4 transition duration-200 group-hover:translate-x-0.5"
							>
								<path d="m9 18 6-6-6-6" />
							</svg>
						</div>
					</button>
				{/each}
			</div>
		</section>

		<footer class="mt-10 border-t border-slate-200/70 pt-5 text-center text-xs text-slate-400">
			<p>© {currentYear} {profile.name} · {profile.location}</p>
		</footer>
	</main>
</div>

<ProjectDrawer project={selectedProject} onclose={() => (selectedProject = null)} />
