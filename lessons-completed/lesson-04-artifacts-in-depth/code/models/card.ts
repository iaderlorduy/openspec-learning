export type CardStatus = "todo" | "in_progress" | "done";
export const CARD_STATUSES: CardStatus[] = ["todo", "in_progress", "done"];

export type CardPriority = "urgent" | "high" | "medium" | "low";
export const CARD_PRIORITIES: CardPriority[] = ["urgent", "high", "medium", "low"];

export const PRIORITY_WEIGHTS: Record<CardPriority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export interface Card {
  id: string;
  title: string;
  description: string;
  status: CardStatus;
  priority: CardPriority;
  assignee: string | null;
  boardId: string;
  columnId: string;
  dueDate: Date | null;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type CreateCardInput = {
  title: string;
  boardId: string;
  columnId: string;
  description?: string;
  status?: CardStatus;
  priority?: CardPriority;
  assignee?: string | null;
  dueDate?: Date | null;
  labels?: string[];
};

export type CardFilter = {
  status?: CardStatus;
  priority?: CardPriority;
  assignee?: string | null;
  boardId?: string;
  labels?: string[];
};
