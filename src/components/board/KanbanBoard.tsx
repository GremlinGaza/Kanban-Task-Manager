import { useMemo, useState } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useTaskStore } from '@/store/useTaskStore';
import { BoardColumn } from './BoardColumn';
import { TaskCard } from './TaskCard';
import { Task } from '@/types';

export function KanbanBoard() {
  const { boards, activeBoardId, tasks, searchQuery, priorityFilter, moveTask, reorderTask } = useTaskStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const activeBoard = boards.find(b => b.id === activeBoardId);
  
  const columns = activeBoard?.columns || [];
  
  // Memoize tasks by column to avoid unnecessary recalculations
  const tasksByColumn = useMemo(() => {
    const acc: Record<string, Task[]> = {};
    columns.forEach(col => {
      acc[col.id] = [];
    });
    
    // Apply filters
    const filteredTasks = tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesPriority = priorityFilter ? task.priority === priorityFilter : true;
      return matchesSearch && matchesPriority;
    });

    filteredTasks.forEach(task => {
      if (acc[task.columnId]) {
        acc[task.columnId].push(task);
      }
    });
    return acc;
  }, [tasks, columns, searchQuery, priorityFilter]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const onDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.type === 'Task') {
      setActiveTask(active.data.current.task);
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === 'Task';
    const isOverTask = over.data.current?.type === 'Task';
    const isOverColumn = over.data.current?.type === 'Column';

    if (!isActiveTask) return;

    // Moving task over another task
    if (isActiveTask && isOverTask) {
      const activeTask = tasks.find(t => t.id === activeId);
      const overTask = tasks.find(t => t.id === overId);
      
      if (!activeTask || !overTask) return;

      if (activeTask.columnId !== overTask.columnId) {
        // Move to a different column
        const overColumnTasks = tasksByColumn[overTask.columnId];
        const overIndex = overColumnTasks.findIndex(t => t.id === overId);
        moveTask(activeTask.id, overTask.columnId, overIndex);
      } else {
        // Reorder in same column
        const columnTasks = tasksByColumn[activeTask.columnId];
        const overIndex = columnTasks.findIndex(t => t.id === overId);
        reorderTask(activeTask.id, overIndex);
      }
    }

    // Moving task over an empty column area
    if (isActiveTask && isOverColumn) {
      const activeTask = tasks.find(t => t.id === activeId);
      if (activeTask && activeTask.columnId !== overId) {
        const overColumnTasks = tasksByColumn[overId as string] || [];
        moveTask(activeTask.id, overId as string, overColumnTasks.length);
      }
    }
  };

  const onDragEnd = () => {
    setActiveTask(null);
  };

  if (!activeBoard) return null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex h-full gap-6 p-1 overflow-x-auto overflow-y-hidden pb-4">
        {columns.map((column) => (
          <BoardColumn 
            key={column.id} 
            column={column} 
            tasks={tasksByColumn[column.id] || []} 
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
