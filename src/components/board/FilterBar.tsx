import { useTaskStore } from '@/store/useTaskStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { ListFilter, ArrowUpDown } from 'lucide-react';

export function FilterBar() {
  const { priorityFilter, setPriorityFilter } = useTaskStore();

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="outline" size="sm" className="h-8 border-dashed">
            <ListFilter className="w-4 h-4 mr-2 text-muted-foreground" />
            Priority {priorityFilter && <span className="ml-1 text-primary font-semibold">({priorityFilter})</span>}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuLabel>Filter by Priority</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setPriorityFilter(null)}>
            All Priorities
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setPriorityFilter('Low')}>Low</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setPriorityFilter('Medium')}>Medium</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setPriorityFilter('High')}>High</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setPriorityFilter('Urgent')}>Urgent</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="outline" size="sm" className="h-8">
            <ArrowUpDown className="w-4 h-4 mr-2 text-muted-foreground" />
            Sort
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuLabel>Sort By</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Due Date</DropdownMenuItem>
          <DropdownMenuItem>Alphabetically</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
