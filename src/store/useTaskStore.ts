import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, Column, Board } from '../types';
import { arrayMove } from '@dnd-kit/sortable';
import { v4 as uuidv4 } from 'uuid';

interface TaskState {
  boards: Board[];
  activeBoardId: string | null;
  tasks: Task[];
  searchQuery: string;
  priorityFilter: string | null;
  
  // Actions
  setSearchQuery: (query: string) => void;
  setPriorityFilter: (priority: string | null) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, targetColumnId: string, newIndex: number) => void;
  reorderTask: (taskId: string, newIndex: number) => void;
  addColumn: (title: string, boardId: string) => void;
  updateColumn: (id: string, title: string) => void;
  deleteColumn: (id: string) => void;
  selectedTaskId: string | null;
  setSelectedTaskId: (id: string | null) => void;
}

const defaultColumns: Column[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Research competitor designs',
    description: 'Analyze Trello, Linear, and Notion UI patterns for inspiration.',
    priority: 'High',
    columnId: 'todo',
    labels: ['Design', 'Research'],
    createdAt: new Date().toISOString(),
    assignee: { id: 'u1', name: 'John Doe', avatarUrl: 'https://github.com/shadcn.png' },
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    commentCount: 2,
    attachmentCount: 1,
  },
  {
    id: '2',
    title: 'Initialize Vite Project with React and TS',
    description: 'Set up the base project structure and install dependencies.',
    priority: 'Urgent',
    columnId: 'in-progress',
    labels: ['Development', 'Setup'],
    createdAt: new Date().toISOString(),
    progress: 75,
    checklistCount: { completed: 3, total: 4 }
  },
  {
    id: '3',
    title: 'Setup Zustand Store for state management',
    priority: 'Medium',
    columnId: 'done',
    labels: ['Development'],
    createdAt: new Date().toISOString(),
  }
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      boards: [
        {
          id: 'default-board',
          title: 'Main Workspace',
          columns: defaultColumns,
        },
      ],
      activeBoardId: 'default-board',
      tasks: initialTasks,
      searchQuery: '',
      priorityFilter: null,
      selectedTaskId: null,

      setSelectedTaskId: (id) => set({ selectedTaskId: id }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setPriorityFilter: (priority) => set({ priorityFilter: priority }),

      addTask: (taskData) => set((state) => {
        const newTask: Task = {
          ...taskData,
          id: uuidv4(),
          createdAt: new Date().toISOString(),
        };
        return { tasks: [...state.tasks, newTask] };
      }),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task
        ),
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      })),

      moveTask: (taskId, targetColumnId, newIndex) => set((state) => {
        const taskIndex = state.tasks.findIndex((t) => t.id === taskId);
        if (taskIndex === -1) return state;

        const task = { ...state.tasks[taskIndex], columnId: targetColumnId };
        
        // Remove task from old position
        const newTasks = [...state.tasks];
        newTasks.splice(taskIndex, 1);
        
        // Find insert position in the global array
        const targetColumnTasks = newTasks.filter(t => t.columnId === targetColumnId);
        
        if (newIndex >= targetColumnTasks.length) {
          // Add to end of target column
          const lastTaskInTarget = targetColumnTasks[targetColumnTasks.length - 1];
          const insertIndex = lastTaskInTarget 
            ? newTasks.findIndex(t => t.id === lastTaskInTarget.id) + 1 
            : newTasks.length;
          newTasks.splice(insertIndex, 0, task);
        } else {
          // Insert at specific index in target column
          const taskAtTargetIndex = targetColumnTasks[newIndex];
          const insertIndex = newTasks.findIndex(t => t.id === taskAtTargetIndex.id);
          newTasks.splice(insertIndex, 0, task);
        }

        return { tasks: newTasks };
      }),

      reorderTask: (taskId, newIndex) => set((state) => {
        const taskIndex = state.tasks.findIndex((t) => t.id === taskId);
        if (taskIndex === -1) return state;
        
        const task = state.tasks[taskIndex];
        const columnTasks = state.tasks.filter(t => t.columnId === task.columnId);
        const taskCurrentColumnIndex = columnTasks.findIndex(t => t.id === taskId);
        
        if (taskCurrentColumnIndex === newIndex) return state;
        
        const taskAtTargetIndex = columnTasks[newIndex];
        const insertIndex = state.tasks.findIndex(t => t.id === taskAtTargetIndex.id);
        
        return { tasks: arrayMove(state.tasks, taskIndex, insertIndex) };
      }),

      addColumn: (title, boardId) => set((state) => ({
        boards: state.boards.map(b => b.id === boardId 
          ? { ...b, columns: [...b.columns, { id: uuidv4(), title }] }
          : b
        )
      })),

      updateColumn: (id, title) => set((state) => ({
        boards: state.boards.map(b => ({
          ...b,
          columns: b.columns.map(c => c.id === id ? { ...c, title } : c)
        }))
      })),

      deleteColumn: (id) => set((state) => ({
        boards: state.boards.map(b => ({
          ...b,
          columns: b.columns.filter(c => c.id !== id)
        }))
      })),
    }),
    {
      name: 'kanban-storage',
    }
  )
);
