import { randomUUID } from 'crypto';
import { Board, CreateBoardInput } from '../models/board';

export class BoardRepository {
  private boards: Map<string, Board> = new Map();

  create(input: CreateBoardInput): Board {
    const trimmedName = input.name.trim();
    if (!trimmedName) {
      throw new Error('Board name cannot be empty');
    }

    const board: Board = {
      id: randomUUID(),
      name: trimmedName,
      description: input.description?.trim() || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.boards.set(board.id, board);
    return board;
  }

  getById(id: string): Board | undefined {
    return this.boards.get(id);
  }

  getAll(): Board[] {
    return Array.from(this.boards.values());
  }

  update(id: string, input: Partial<CreateBoardInput>): Board {
    const board = this.boards.get(id);
    if (!board) {
      throw new Error(`Board with id "${id}" not found`);
    }

    if (input.name !== undefined) {
      const trimmedName = input.name.trim();
      if (!trimmedName) {
        throw new Error('Board name cannot be empty');
      }
      board.name = trimmedName;
    }

    if (input.description !== undefined) {
      board.description = input.description.trim();
    }

    board.updatedAt = new Date();

    this.boards.set(id, board);
    return board;
  }

  delete(id: string): void {
    if (!this.boards.has(id)) {
      throw new Error(`Board with id "${id}" not found`);
    }
    this.boards.delete(id);
  }
}
