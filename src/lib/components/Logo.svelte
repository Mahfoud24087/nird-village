<script lang="ts">
	let { size = 40 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
	<circle cx="24" cy="24" r="23" fill="#dcecdf" stroke="#235537" stroke-width="2" />
	<path d="M6 34 Q24 22 42 34 L42 40 Q24 46 6 40 Z" fill="#5aa06f" />
	<rect x="14" y="21" width="20" height="13" rx="1" fill="#fffaf0" stroke="#173727" stroke-width="1.6" />
	<path d="M11 22 L24 10 L37 22 Z" fill="#e8742a" stroke="#173727" stroke-width="1.6" stroke-linejoin="round" />
	<rect x="21" y="26" width="6" height="8" rx="1" fill="#235537" />
	<circle cx="36" cy="12" r="3" fill="#f8b878" />
</svg>
