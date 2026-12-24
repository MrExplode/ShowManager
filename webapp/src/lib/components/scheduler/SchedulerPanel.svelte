<script lang="ts">
    import * as Card from '#lib/components/ui/card/index.ts'
    import DataTable from '#lib/components/DataTable.svelte'
    import { events } from '#lib/data/scheduler.ts'
    import { columns } from '#lib/components/scheduler/event_columns.ts'
    import CreateEventDialog from './CreateEventDialog.svelte'
    import { ScrollArea } from '#lib/components/ui/scroll-area/index.ts'
</script>

<Card.Root class="h-full">
    <Card.Header>
        <Card.Title>Scheduler</Card.Title>
        <Card.Description>Events fired against the show clock</Card.Description>
        <Card.Action>
            <CreateEventDialog />
        </Card.Action>
    </Card.Header>
    <Card.Content>
        <ScrollArea class="h-64">
            <DataTable data={$events} {columns} />
        </ScrollArea>
    </Card.Content>
</Card.Root>
