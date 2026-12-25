<script lang="ts">
	import { onDestroy } from 'svelte';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import avatar from '#lib/assets/125743117.webp';
	import ProjectDrawer from '../lib/components/ProjectDrawer.svelte';
	import { profile, projects, socialLinks, type ProjectItem } from '../lib/data/profile';

	const currentYear = new Date().getFullYear();
	const toolProjects = projects.filter((item) => item.category === 'tool');

	let isProjectsOpen = $state(false);
	let selectedProject = $state<ProjectItem | null>(null);
	let emailCopied = $state(false);
	let linkCopied = $state(false);

	let emailTimer: ReturnType<typeof setTimeout> | null = null;
	let shareTimer: ReturnType<typeof setTimeout> | null = null;

	onDestroy(() => {
		if (emailTimer) clearTimeout(emailTimer);
		if (shareTimer) clearTimeout(shareTimer);
	});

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

				<!-- Top-left subtle Share button -->
				<div class="absolute top-3.5 left-4">
					<button
						type="button"
						onclick={() => void shareProfile()}
						aria-label="Share profile link"
						class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-xs backdrop-blur-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 {linkCopied
							? 'border-emerald-300/80 bg-emerald-50/95 text-emerald-700'
							: 'border-white/75 bg-white/80 text-slate-600 hover:bg-white'}"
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
								class="h-3 w-3"
								aria-hidden="true"
							>
								<path d="M20 6 9 17l-5-5" />
							</svg>
							<span>Copied!</span>
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="h-3 w-3"
								aria-hidden="true"
							>
								<circle cx="18" cy="5" r="3" />
								<circle cx="6" cy="12" r="3" />
								<circle cx="18" cy="19" r="3" />
								<line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
								<line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
							</svg>
							<span>Share</span>
						{/if}
					</button>
				</div>

				<!-- Top-right small Logo placeholder -->
				<!-- TODO: Ganti SVG di bawah ini (atau ganti dengan <img src={logo} alt="Logo" class="h-full w-full object-contain" />) sesuai logo kamu sendiri -->
				<div class="absolute top-3.5 right-4">
					<div
						class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-white/85 p-1.5 text-indigo-600 shadow-xs backdrop-blur-xs"
						aria-label="Logo"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="h-full w-full"
							aria-hidden="true"
						>
							<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
							<path d="M12 12 4 7.5" />
							<path d="M12 12l8-4.5" />
							<path d="M12 12v9" />
						</svg>
					</div>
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
			</div>
		</header>

		<!-- Social Links Section (Vertical) -->
		<section class="mt-6" aria-label="Social links">
			<div class="space-y-2.5">
				{#each socialLinks as social (social.id)}
					{#if social.id === 'email'}
						<button
							type="button"
							onclick={() => void copyEmail()}
							class="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left shadow-xs transition duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.99] {emailCopied
								? 'border-emerald-300 bg-emerald-50/90'
								: 'border-slate-200/90 bg-white hover:border-indigo-300 hover:shadow-sm'}"
						>
							<div
								class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition {emailCopied
									? 'bg-emerald-100 text-emerald-700 ring-emerald-600/20'
									: 'bg-slate-50 text-slate-600 ring-slate-200/80'}"
								aria-hidden="true"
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
										class="h-4.5 w-4.5"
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
										class="h-4.5 w-4.5"
									>
										<rect width="20" height="16" x="2" y="4" rx="2" />
										<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
									</svg>
								{/if}
							</div>

							<div class="min-w-0 flex-1">
								<p
									class="text-sm font-semibold {emailCopied
										? 'text-emerald-800'
										: 'text-slate-900 transition group-hover:text-indigo-700'}"
								>
									{emailCopied ? 'Email Copied!' : social.label}
								</p>
								<p
									class="truncate text-xs {emailCopied
										? 'text-emerald-700/80'
										: 'text-slate-500'}"
								>
									{emailCopied ? 'Ready to paste into your mail app' : social.subtitle}
								</p>
							</div>

							<div
								class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition {emailCopied
									? 'text-emerald-600'
									: 'text-slate-300 group-hover:text-indigo-500'}"
								aria-hidden="true"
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
										class="h-4 w-4"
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
										class="h-4 w-4"
									>
										<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
										<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
									</svg>
								{/if}
							</div>
						</button>
					{:else}
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<a
							href={social.href}
							target="_blank"
							rel="noopener noreferrer"
							class="group flex w-full items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 text-left shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.99]"
						>
							<div
								class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 ring-1 ring-inset ring-slate-200/80"
								aria-hidden="true"
							>
								{#if social.id === 'github'}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="currentColor"
										class="h-4.5 w-4.5 text-slate-800"
									>
										<path
											fill-rule="evenodd"
											d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
											clip-rule="evenodd"
										/>
									</svg>
								{:else if social.id === 'linkedin'}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="currentColor"
										class="h-4.5 w-4.5 text-[#0A66C2]"
									>
										<path
											d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
										/>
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
										class="h-4.5 w-4.5 text-[#E1306C]"
									>
										<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
										<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
										<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
									</svg>
								{/if}
							</div>

							<div class="min-w-0 flex-1">
								<p class="text-sm font-semibold text-slate-900 transition group-hover:text-indigo-700">
									{social.label}
								</p>
								<p class="truncate text-xs text-slate-500">{social.subtitle}</p>
							</div>

							<div
								class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500"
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
									class="h-4 w-4"
								>
									<path d="M7 7h10v10" />
									<path d="M7 17 17 7" />
								</svg>
							</div>
						</a>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					{/if}
				{/each}
			</div>
		</section>

		<!-- Projects Section (Bootstrap-style Accordion) -->
		<section class="mt-8" aria-labelledby="projects-heading">
			<div
				class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-xs transition hover:border-slate-300/90"
			>
				<h2 id="projects-heading">
					<button
						id="projects-accordion-trigger"
						type="button"
						aria-expanded={isProjectsOpen}
						aria-controls="projects-accordion-panel"
						onclick={() => (isProjectsOpen = !isProjectsOpen)}
						class="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 {isProjectsOpen
							? 'bg-slate-50/90'
							: 'hover:bg-slate-50/70'}"
					>
						<div class="flex min-w-0 items-center gap-3">
							<div
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition {isProjectsOpen
									? 'bg-indigo-50 text-indigo-600 ring-indigo-200/70'
									: 'bg-slate-100 text-slate-600 ring-slate-200/80 group-hover:text-slate-800'}"
								aria-hidden="true"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.9"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="h-4.5 w-4.5"
								>
									<path
										d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
									/>
								</svg>
							</div>

							<div class="min-w-0">
								<div class="flex flex-wrap items-center gap-2">
									<span class="text-sm font-semibold text-slate-800">
										Project (Web Tools)
									</span>
									<span
										class="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-inset ring-slate-200/80 tabular-nums"
									>
										{toolProjects.length} tools
									</span>
								</div>
								<p class="mt-0.5 truncate text-xs text-slate-400">
									{isProjectsOpen
										? 'Tap any tool for details, demo, and source'
										: 'Tap to expand the list of web tools'}
								</p>
							</div>
						</div>

						<!-- Rotating accordion chevron -->
						<div
							class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-transform duration-200 {isProjectsOpen
								? 'rotate-180 text-indigo-600'
								: 'group-hover:text-slate-600'}"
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
								class="h-4 w-4"
							>
								<path d="m6 9 6 6 6-6" />
							</svg>
						</div>
					</button>
				</h2>

				{#if isProjectsOpen}
					<div
						id="projects-accordion-panel"
						role="region"
						aria-labelledby="projects-accordion-trigger"
						transition:slide={{ duration: 220, easing: cubicOut }}
					>
						<div class="divide-y divide-slate-100 border-t border-slate-200/75">
							{#each toolProjects as project (project.id)}
								<button
									type="button"
									onclick={() => (selectedProject = project)}
									class="group flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50/90 focus-visible:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 active:bg-slate-100/70"
								>
									<!-- Uniform neutral icon tile -->
									<div
										class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 ring-1 ring-inset ring-slate-200/70 transition group-hover:text-slate-700"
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
												class="h-4 w-4"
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
												class="h-4 w-4"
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
												class="h-4 w-4"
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
												class="h-4 w-4"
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
												class="h-4 w-4"
											>
												<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
												<circle cx="9" cy="9" r="2" />
												<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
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
												class="h-4 w-4"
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
										<div class="flex flex-wrap items-center gap-1.5">
											<span class="text-[13px] font-medium text-slate-800 transition group-hover:text-slate-950">
												{project.title}
											</span>
											<span
												class="inline-flex items-center rounded-full bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-medium tracking-wide text-slate-500 ring-1 ring-inset ring-slate-200/80"
											>
												{project.badge}
											</span>
										</div>

										<p class="mt-0.5 truncate text-[11.5px] text-slate-400">
											{project.shortTagline}
										</p>
									</div>

									<!-- Subtle chevron -->
									<div
										class="flex h-6 w-6 shrink-0 items-center justify-center text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500"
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
											class="h-4 w-4"
										>
											<path d="m9 18 6-6-6-6" />
										</svg>
									</div>
								</button>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</section>

		<footer class="mt-10 border-t border-slate-200/70 pt-5 text-center text-xs text-slate-400">
			<p>© {currentYear} {profile.name}</p>
		</footer>
	</main>
</div>

<ProjectDrawer project={selectedProject} onclose={() => (selectedProject = null)} />
