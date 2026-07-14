import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useTaskStore } from '@/store/useTaskStore';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, AlignLeft, Tag, User, ListTodo, Paperclip, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

export function TaskModal() {
  const { selectedTaskId, setSelectedTaskId, tasks } = useTaskStore();
  
  const task = tasks.find(t => t.id === selectedTaskId);
  
  if (!task) return null;

  const priorityColors = {
    Low: 'bg-blue-500/10 text-blue-500',
    Medium: 'bg-yellow-500/10 text-yellow-500',
    High: 'bg-orange-500/10 text-orange-500',
    Urgent: 'bg-red-500/10 text-red-500',
  };

  return (
    <Dialog open={!!selectedTaskId} onOpenChange={(open: boolean) => !open && setSelectedTaskId(null)}>
      <DialogContent className="max-w-2xl bg-card border-border sm:rounded-xl">
        <DialogHeader className="mb-4">
          <div className="flex justify-between items-start gap-4">
            <DialogTitle className="text-xl font-bold">{task.title}</DialogTitle>
          </div>
          <p className="text-sm text-muted-foreground">in list <span className="underline decoration-muted-foreground/30">{task.columnId}</span></p>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <AlignLeft className="w-5 h-5 text-muted-foreground" />
                <h3>Description</h3>
              </div>
              <div className="pl-7">
                {task.description ? (
                  <p className="text-sm text-muted-foreground leading-relaxed">{task.description}</p>
                ) : (
                  <div className="bg-muted/50 rounded-md p-3 text-sm text-muted-foreground">
                    Add a more detailed description...
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <MessageSquare className="w-5 h-5 text-muted-foreground" />
                <h3>Activity</h3>
              </div>
              <div className="pl-7">
                <div className="bg-muted/30 border rounded-md p-3 text-sm text-muted-foreground text-center">
                  Activity feed will be displayed here.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority</h4>
              <Badge variant="outline" className={`font-semibold ${priorityColors[task.priority]}`}>
                {task.priority}
              </Badge>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Due Date</h4>
              {task.dueDate ? (
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{format(new Date(task.dueDate), 'PPP')}</span>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">No due date</span>
              )}
            </div>

            {task.labels.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Labels</h4>
                <div className="flex flex-wrap gap-1">
                  {task.labels.map(label => (
                    <Badge key={label} variant="secondary">{label}</Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Actions</h4>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <User className="w-4 h-4 mr-2" /> Assign to me
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Tag className="w-4 h-4 mr-2" /> Labels
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <ListTodo className="w-4 h-4 mr-2" /> Checklist
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Calendar className="w-4 h-4 mr-2" /> Dates
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Paperclip className="w-4 h-4 mr-2" /> Attachment
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
