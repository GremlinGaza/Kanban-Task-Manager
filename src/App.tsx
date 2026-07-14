import { MainLayout } from './components/layout/MainLayout';
import { TooltipProvider } from './components/ui/tooltip';
import { KanbanBoard } from './components/board/KanbanBoard';
import { TaskModal } from './components/modals/TaskModal';

import { FilterBar } from './components/board/FilterBar';

function App() {
  return (
    <TooltipProvider>
      <MainLayout>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Main Workspace</h2>
            <div className="flex items-center space-x-2">
              <FilterBar />
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <KanbanBoard />
          </div>
        </div>
      </MainLayout>
      <TaskModal />
    </TooltipProvider>
  );
}

export default App;
