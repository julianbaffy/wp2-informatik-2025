<script lang="ts">
	import { page } from '$app/state';
	import logo from '$lib/images/APG-logo.jpg';
	import github from '$lib/images/github.svg';
</script>

<header>
	<div class="header-container">
	<div class="corner">
		<a href="https://www.apostelgymnasium.de/" target="_blank" rel="noopener">
			<img src={logo} alt="Apostelgymnasium" />
		</a>
	</div>

	<nav>
		<svg viewBox="0 0 2 3" aria-hidden="true">
			<path d="M0,0 L1,2 C1.5,3 1.5,3 2,3 L2,0 Z" />
		</svg>
		<ul>
			<li aria-current={page.url.pathname === '/' ? 'page' : undefined}>
				<a href="/">Home</a>
			</li>
			<li aria-current={page.url.pathname === '/websites' ? 'page' : undefined}>
				<a href="/websites">Websites</a>
			</li>
			<li aria-current={page.url.pathname === '/pygames' ? 'page' : undefined}>
				<a href="/pygames">Pygames</a>
			</li>
		</ul>
		<svg viewBox="0 0 2 3" aria-hidden="true">
			<path d="M0,0 L0,3 C0.5,3 0.5,3 1,2 L2,0 Z" />
		</svg>
	</nav>

	<div class="corner transparent">
		<a href="https://github.com/julianbaffy/wp2-informatik-2025">
			<img src={github} alt="GitHub" />
		</a>
	</div>
	</div>
</header>

<style>
	header{
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		width: 100%;
		z-index: 50;
		padding-bottom: 1em;
	}

	.header-container {
		display: flex;
		justify-content: space-between;
	}

	.corner {
		width: 3em;
		height: 3em;
		margin-inline: 0.5em;
		flex-shrink: 0;
	}

	.corner a {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}

	.corner img {
		width: 2em;
		height: 2em;
		object-fit: contain;
	}

	nav {
		display: flex;
		justify-content: center;
		--background: rgba(255, 255, 255, 1);
	}

	svg {
		width: 2em;
		height: 3em;
		display: block;
	}

	path {
		fill: var(--background);
	}

	ul {
		position: relative;
		padding: 0;
		margin: 0;
		height: 3em;
		display: flex;
		justify-content: center;
		align-items: center;
		list-style: none;
		background: var(--background);
		background-size: contain;
	}

	li {
		position: relative;
		height: 100%;
	}

	li[aria-current='page']::before {
		--size: 6px;
		content: '';
		width: 0;
		height: 0;
		position: absolute;
		top: 0;
		left: calc(50% - var(--size));
		border: var(--size) solid transparent;
		border-top: var(--size) solid var(--color-theme-1);
	}

	nav a {
		display: flex;
		height: 100%;
		align-items: center;
		padding: 0 0.5rem;
		color: var(--color-text);
		font-weight: 700;
		font-size: 0.875rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-decoration: none;
		transition: color 150ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		a:hover {
			color: var(--color-theme-1);
		}
	}

	@media (max-width: 420px) {
		nav a {
			padding: 0 0.35rem;
			letter-spacing: 0.06em;
		}
	}
</style>
