<script lang="ts">
    import { connected } from '#lib/data/control.ts'
    import LoadingScreen from '#lib/components/LoadingScreen.svelte'
    import LandingScreen from '#lib/components/LandingScreen.svelte'
</script>

{#if $connected}
    <LandingScreen />
{:else}
    <LoadingScreen />
{/if}
