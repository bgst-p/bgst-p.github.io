<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import type { ProjectItem } from '../data/profile';

	interface Props {
		project: ProjectItem | null;
		onclose: () => void;
	}

	let { project, onclose }: Props = $props();
	let closeBtnEl: HTMLButtonElement | undefined = $state();

	function getHostname(url: string): string {
		try {
			return new URL(url).hostname.replace(/^www\./, '');
		} catch {
			return url;
		}
	}

	$effect(() => {
		if (!project) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeBtnEl?.focus();

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	});

	function handleKeydown(e: KeyboardEvent) {
		if (project && e.key === 'Escape') {
			onclose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if project}
	<div class="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
		<!-- Backdrop -->
		<button
			type="button"
			tabindex="-1"
			aria-label="Close project details"
			onclick={onclose}
			transition:fade={{ duration: 180 }}
			class="fixed inset-0 cursor-default bg-slate-900/45 backdrop-blur-xs"
		></button>

		<!-- Bottom sheet on mobile, centered sheet on desktop -->
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="project-drawer-title"
			transition:fly={{
				y: typeof window !== 'undefined' && window.innerWidth < 640 ? 280 : 20,
				duration: 240,
				easing: cubicOut
			}}
			class="relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl border border-slate-200/80 bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl"
		>
			<!-- Mobile drag-handle indicator -->
			<div class="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
				<span class="h-1 w-10 rounded-full bg-slate-300"></span>
			</div>

			<!-- Header -->
			<div class="flex items-start justify-between gap-3 px-6 pt-4 pb-3 sm:pt-6">
				<div class="min-w-0">
					<span
						class="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-600/20"
					>
						{project.badge}
					</span>
					<h2
						id="project-drawer-title"
						class="mt-2 text-xl font-bold tracking-tight text-slate-900"
					>
						{project.title}
					</h2>
					<p class="mt-0.5 truncate text-xs font-medium text-slate-400">
						{getHostname(project.liveUrl)}
					</p>
				</div>

				<button
					bind:this={closeBtnEl}
					type="button"
					aria-label="Close dialog"
					onclick={onclose}
					class="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="h-4.5 w-4.5"
						aria-hidden="true"
					>
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</button>
			</div>

			<!-- Scrollable body -->
			<div class="overflow-y-auto px-6 pb-5">
				<p class="text-sm leading-relaxed text-slate-600">{project.description}</p>

				<div class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200/80">
					<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
					{project.privacyNote}
				</div>

				<div class="mt-5">
					<h3 class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
						Key Highlights
					</h3>
					<ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
						{#each project.highlights as item (item)}
							<li class="flex items-start gap-2.5">
								<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div class="mt-5">
					<h3 class="text-xs font-semibold tracking-wider text-slate-500 uppercase">
						Tech &amp; Focus
					</h3>
					<div class="mt-2.5 flex flex-wrap gap-1.5">
						{#each project.tech as tag (tag)}
							<span
								class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
							>
								{tag}
							</span>
						{/each}
					</div>
				</div>
			</div>

			<!-- Footer actions -->
			<div class="flex flex-wrap items-center gap-2.5 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href={project.liveUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
				>
					<span>Open Live App</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="h-4 w-4"
						aria-hidden="true"
					>
						<path d="M15 3h6v6" />
						<path d="M10 14 21 3" />
						<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
					</svg>
				</a>

				<a
					href={project.repoUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="currentColor"
						class="h-4 w-4"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
							clip-rule="evenodd"
						/>
					</svg>
					<span>Source</span>
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
		</div>
	</div>
{/if}
