import { useSyncExternalStore } from 'react';
import type { MissionOperation } from '@/services/missionPersistence';

type FeedbackTarget = { element: HTMLElement; editId?: string };

const listeners = new Set<() => void>();
let currentTarget: FeedbackTarget | null = null;
const snapshot = () => currentTarget;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function registerMissionSaveFeedback(element: HTMLElement, editId: string | undefined) {
  const target = { element, editId };
  currentTarget = target;
  listeners.forEach(listener => listener());
  return () => {
    if (currentTarget !== target) return;
    currentTarget = null;
    listeners.forEach(listener => listener());
  };
}

export function useMissionSaveFeedbackTarget(operation: MissionOperation | null) {
  const target = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!target || !operation) return null;
  const matches = operation.kind === 'create' ? !target.editId
    : operation.kind === 'edit' && operation.id === target.editId;
  return matches ? target.element : null;
}
