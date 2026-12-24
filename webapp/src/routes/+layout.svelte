<script lang="ts">
    import { ModeWatcher } from 'mode-watcher'
    import { Toaster } from '#lib/components/ui/sonner/index.ts'
    import '../app.css'
    let { children } = $props()
</script>

<ModeWatcher defaultMode="dark" />
<Toaster position="bottom-right" />
{@render children()}
