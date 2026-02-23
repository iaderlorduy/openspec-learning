import { randomUUID } from 'crypto';
import { Card, CardFilter, CreateCardInput, CARD_PRIORITIES, CARD_STATUSES, PRIORITY_WEIGHTS } from '../models/card';
import { BoardRepository } from './board-repository';

export class CardRepository {
  private cards: Map<string, Card> = new Map();

  constructor(private boardRepository: BoardRepository) {}

  create(input: CreateCardInput): Card {
    // Validate title
    const trimmedTitle = input.title.trim();
    if (!trimmedTitle) {
      throw new Error('Card title cannot be empty');
    }

    // Validate boardId exists
    if (!this.boardRepository.getById(input.boardId)) {
      throw new Error(`Board with id "${input.boardId}" not found`);
    }

    // Validate status if provided
    if (input.status && !CARD_STATUSES.includes(input.status)) {
      throw new Error(`Invalid status "${input.status}". Valid values: ${CARD_STATUSES.join(', ')}`);
    }

    // Validate priority if provided
    if (input.priority && !CARD_PRIORITIES.includes(input.priority)) {
      throw new Error(`Invalid priority "${input.priority}". Valid values: ${CARD_PRIORITIES.join(', ')}`);
    }

    const card: Card = {
      id: randomUUID(),
      title: trimmedTitle,
      description: input.description?.trim() || '',
      status: input.status || 'todo',
      priority: input.priority || 'medium',
      assignee: input.assignee ?? null,
      boardId: input.boardId,
      columnId: input.columnId,
      dueDate: input.dueDate ?? null,
      labels: input.labels || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.cards.set(card.id, card);
    return card;
  }

  getById(id: string): Card | undefined {
    return this.cards.get(id);
  }

  getAll(): Card[] {
    return Array.from(this.cards.values());
  }

  update(id: string, input: Partial<CreateCardInput>): Card {
    const card = this.cards.get(id);
    if (!card) {
      throw new Error(`Card with id "${id}" not found`);
    }

    // Validate title if provided
    if (input.title !== undefined) {
      const trimmedTitle = input.title.trim();
      if (!trimmedTitle) {
        throw new Error('Card title cannot be empty');
      }
      card.title = trimmedTitle;
    }

    // Validate boardId if provided
    if (input.boardId !== undefined) {
      if (!this.boardRepository.getById(input.boardId)) {
        throw new Error(`Board with id "${input.boardId}" not found`);
      }
      card.boardId = input.boardId;
    }

    // Validate status if provided
    if (input.status !== undefined) {
      if (!CARD_STATUSES.includes(input.status)) {
        throw new Error(`Invalid status "${input.status}". Valid values: ${CARD_STATUSES.join(', ')}`);
      }
      card.status = input.status;
    }

    // Validate priority if provided
    if (input.priority !== undefined) {
      if (!CARD_PRIORITIES.includes(input.priority)) {
        throw new Error(`Invalid priority "${input.priority}". Valid values: ${CARD_PRIORITIES.join(', ')}`);
      }
      card.priority = input.priority;
    }

    // Update optional fields
    if (input.description !== undefined) {
      card.description = input.description.trim();
    }

    if (input.assignee !== undefined) {
      card.assignee = input.assignee ?? null;
    }

    if (input.columnId !== undefined) {
      card.columnId = input.columnId;
    }

    if (input.dueDate !== undefined) {
      card.dueDate = input.dueDate ?? null;
    }

    if (input.labels !== undefined) {
      card.labels = input.labels;
    }

    card.updatedAt = new Date();
    this.cards.set(id, card);
    return card;
  }

  delete(id: string): void {
    if (!this.cards.has(id)) {
      throw new Error(`Card with id "${id}" not found`);
    }
    this.cards.delete(id);
  }

  find(filter: CardFilter): Card[] {
    return Array.from(this.cards.values()).filter((card) => {
      if (filter.status !== undefined && card.status !== filter.status) {
        return false;
      }
      if (filter.priority !== undefined && card.priority !== filter.priority) {
        return false;
      }
      if (filter.assignee !== undefined && card.assignee !== filter.assignee) {
        return false;
      }
      if (filter.boardId !== undefined && card.boardId !== filter.boardId) {
        return false;
      }
      if (filter.labels !== undefined && filter.labels.length > 0) {
        // Match cards that contain ANY of the specified labels
        const hasMatchingLabel = filter.labels.some((label) => card.labels.includes(label));
        if (!hasMatchingLabel) {
          return false;
        }
      }
      return true;
    });
  }

  sortByPriority(cards: Card[]): Card[] {
    return [...cards].sort((a, b) => {
      const weightDiff = PRIORITY_WEIGHTS[a.priority] - PRIORITY_WEIGHTS[b.priority];
      if (weightDiff !== 0) {
        return weightDiff;
      }
      return a.createdAt.getTime() - b.createdAt.getTime();
    });
  }
}
