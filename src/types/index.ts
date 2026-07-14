export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Assignee {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
  labels: string[];
  assignee?: Assignee;
  columnId: string;
  progress?: number;
  checklistCount?: { completed: number; total: number };
  commentCount?: number;
  attachmentCount?: number;
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
}

export interface Board {
  id: string;
  title: string;
  columns: Column[];
}
