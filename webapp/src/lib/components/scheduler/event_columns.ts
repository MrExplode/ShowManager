import { createColumnHelper, renderComponent, renderSnippet } from '@tanstack/svelte-table'
import type { DataTableFeatures } from '#lib/components/table_features.ts'
import { formatTime, type ScheduledEvent } from '#lib/data/types.ts'
import { createRawSnippet } from 'svelte'
import EventTableAction from './EventTableAction.svelte'
import EventDetail from './EventDetail.svelte'
import ExecutionStatus from './ExecutionStatus.svelte'

const columnHelper = createColumnHelper<DataTableFeatures, ScheduledEvent>()

export const columns = columnHelper.columns([
    columnHelper.accessor((event) => formatTime(event.time, { pad: true }), {
        id: 'time',
        header: () => {
            const amountHeaderSnippet = createRawSnippet(() => ({
                render: () => `<div class="text-right">Time</div>`
            }))
            return renderSnippet(amountHeaderSnippet)
        }
    }),
    columnHelper.accessor('type', { header: 'Type' }),
    columnHelper.display({
        id: 'details',
        cell: ({ row }) => renderComponent(EventDetail, { event: row.original })
    }),
    columnHelper.display({
        id: 'executionStatus',
        cell: ({ row }) => renderComponent(ExecutionStatus, { event: row.original })
    }),
    columnHelper.display({
        id: 'actions',
        cell: ({ row }) => renderComponent(EventTableAction, { event: row.original })
    })
])
