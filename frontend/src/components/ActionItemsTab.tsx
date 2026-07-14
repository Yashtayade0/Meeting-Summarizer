import type { ActionItem } from '@/types';
import { ClipboardCheck, User, Calendar as CalendarIcon, Circle } from 'lucide-react';

export default function ActionItemsTab({ actions }: { actions: ActionItem[] }) {
  if (!actions.length) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <ClipboardCheck className="w-8 h-8 text-text-secondary" />
        </div>
        <p className="text-text-primary font-medium mb-1">No action items found</p>
        <p className="text-sm text-text-secondary">
          No action items were identified in this meeting.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <p className="text-2xl font-semibold text-text-primary">{actions.length}</p>
          <p className="text-xs text-text-secondary mt-1">Total Tasks</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-semibold text-warning">
            {actions.filter((a) => a.status === 'pending').length}
          </p>
          <p className="text-xs text-text-secondary mt-1">Pending</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-semibold text-success">
            {actions.filter((a) => a.status === 'done').length}
          </p>
          <p className="text-xs text-text-secondary mt-1">Completed</p>
        </div>
      </div>

      {/* Action Items Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface border-b border-border">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider w-1/2">
                  Task
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Owner
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Deadline
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {actions.map((action) => (
                <tr
                  key={action.id}
                  className="hover:bg-surface/50 transition-colors group"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-start gap-2">
                      <Circle
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          action.status === 'done'
                            ? 'text-success fill-success'
                            : 'text-text-secondary'
                        }`}
                      />
                      <span className="text-text-primary font-medium">{action.task}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center text-white text-xs font-semibold">
                        {action.owner ? action.owner.charAt(0).toUpperCase() : '?'}
                      </div>
                      <span className="text-text-secondary">
                        {action.owner || 'Unassigned'}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-text-secondary">
                      {action.deadline ? (
                        <>
                          <CalendarIcon className="w-3.5 h-3.5" />
                          <span>{action.deadline}</span>
                        </>
                      ) : (
                        <span>—</span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={
                        action.status === 'done'
                          ? 'badge-success uppercase text-[10px] tracking-wider'
                          : 'badge-warning uppercase text-[10px] tracking-wider'
                      }
                    >
                      {action.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
