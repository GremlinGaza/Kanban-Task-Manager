import { KanbanSquare, LayoutDashboard, Settings, Calendar, PieChart, Users, ChevronDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function Sidebar() {
  return (
    <div className="flex h-full w-64 flex-col border-r bg-card text-card-foreground">
      <div className="p-4 flex items-center gap-2 font-semibold text-lg border-b">
        <KanbanSquare className="w-6 h-6 text-primary" />
        <span>TaskFlow</span>
      </div>
      
      <div className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex items-center justify-between w-full border rounded-md px-3 py-2 text-sm hover:bg-muted/50 transition-colors">
              <span>Personal Workspace</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[220px]">
            <DropdownMenuItem>Personal Workspace</DropdownMenuItem>
            <DropdownMenuItem>Team Workspace</DropdownMenuItem>
            <DropdownMenuItem><Plus className="w-4 h-4 mr-2" /> New Workspace</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1 py-2">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
            <LayoutDashboard className="w-4 h-4 mr-3" /> Dashboard
          </Button>
          <Button variant="secondary" className="w-full justify-start font-medium">
            <KanbanSquare className="w-4 h-4 mr-3" /> Boards
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
            <Calendar className="w-4 h-4 mr-3" /> Calendar
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
            <PieChart className="w-4 h-4 mr-3" /> Analytics
          </Button>
        </div>
        
        <div className="mt-8">
          <div className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Projects</div>
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span> Website Redesign
            </Button>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span> Mobile App MVP
            </Button>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span> Marketing Campaign
            </Button>
          </div>
        </div>
      </ScrollArea>

      <div className="p-4 border-t space-y-2">
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
          <Users className="w-4 h-4 mr-3" /> Team
        </Button>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
          <Settings className="w-4 h-4 mr-3" /> Settings
        </Button>
        
        <div className="pt-4 mt-4 border-t flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
