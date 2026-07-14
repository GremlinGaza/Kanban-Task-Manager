import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, Paperclip, GripVertical, CheckSquare, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useTaskStore } from '@/store/useTaskStore';
import { motion } from 'framer-motion';
import React from 'react';

interface TaskCardProps {
  task: Task;
  isOverlay?: boolean;
}

// Ensure Card can accept Framer Motion props by wrapping it
const MotionCard = motion(React.forwardRef<HTMLDivElement, React.ComponentProps<typeof Card>>((props, ref) => (
  <Card ref={ref} {...props} />
)));

export function TaskCard({ task, isOverlay }: TaskCardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const { setSelectedTaskId } = useTaskStore();

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const priorityColors = {
    Low: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20',
    High: 'bg-orange-500/10 text-orange-500 hover:bg-orange-500/20',
    Urgent: 'bg-red-500/10 text-red-500 hover:bg-red-500/20',
  };

  if (isDragging) {
    return (
      <div 
        ref={setNodeRef} 
        style={style} 
        className="opacity-50 h-[150px] bg-muted/50 rounded-lg border-2 border-dashed border-primary/50"
      />
    );
  }

  return (
    <MotionCard 
      ref={setNodeRef}
      style={style}
      layoutId={task.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => !isOverlay && setSelectedTaskId(task.id)}
      className={cn(
        "cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group relative mb-3",
        isOverlay ? "rotate-2 scale-105 shadow-xl cursor-grabbing" : ""
      )}
    >
      <div 
        {...attributes} 
        {...listeners} 
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-foreground"
      >
        <GripVertical className="h-4 w-4" />
      </div>
      
      <CardHeader className="p-4 pb-2 space-y-0">
        <div className="flex justify-between items-start mb-2">
          <div className="flex gap-1 flex-wrap">
            {task.labels.map(label => (
              <Badge key={label} variant="secondary" className="text-[10px] px-1.5 py-0">
                {label}
              </Badge>
            ))}
          </div>
          <Badge variant="outline" className={cn("text-[10px] font-semibold", priorityColors[task.priority])}>
            {task.priority}
          </Badge>
        </div>
        <h3 className="font-semibold text-sm leading-tight pr-6">{task.title}</h3>
        {task.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {task.description}
          </p>
        )}
      </CardHeader>

      <CardContent className="p-4 pt-0">
        {task.progress !== undefined && (
          <div className="w-full bg-secondary h-1.5 rounded-full mt-3 mb-1 overflow-hidden">
            <div 
              className="bg-primary h-full rounded-full" 
              style={{ width: `${task.progress}%` }}
            />
          </div>
        )}

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {task.dueDate && (
              <div className={cn("flex items-center gap-1", new Date(task.dueDate) < new Date() ? "text-destructive" : "")}>
                <Calendar className="h-3 w-3" />
                <span>{format(new Date(task.dueDate), 'MMM d')}</span>
              </div>
            )}
            
            {task.checklistCount && task.checklistCount.total > 0 && (
              <div className="flex items-center gap-1">
                <CheckSquare className="h-3 w-3" />
                <span>{task.checklistCount.completed}/{task.checklistCount.total}</span>
              </div>
            )}
            
            {task.commentCount !== undefined && task.commentCount > 0 && (
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                <span>{task.commentCount}</span>
              </div>
            )}

            {task.attachmentCount !== undefined && task.attachmentCount > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="h-3 w-3" />
                <span>{task.attachmentCount}</span>
              </div>
            )}
          </div>

          {task.assignee && (
            <Avatar className="h-6 w-6 border border-background">
              <AvatarImage src={task.assignee.avatarUrl} />
              <AvatarFallback className="text-[10px]">{task.assignee.name.charAt(0)}</AvatarFallback>
            </Avatar>
          )}
        </div>
      </CardContent>
    </MotionCard>
  );
}
