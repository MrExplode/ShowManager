import { createColumnHelper } from '@tanstack/svelte-table'
import type { DataTableFeatures } from '#lib/components/table_features.ts'
import { formatTime, type AudioTrack } from '#lib/data/types.ts'

const columnHelper = createColumnHelper<DataTableFeatures, AudioTrack>()

export const columns = columnHelper.columns([
    columnHelper.accessor((track) => formatTime(track.start, { pad: true, frames: true }), {
        id: 'startTime',
        header: 'Start'
    }),
    columnHelper.accessor('path', { header: 'File' }),
    columnHelper.accessor((track) => track.volume * 100, { id: 'volume', header: 'Volume' })
])
