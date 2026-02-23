## 1. Card Types & Constants

- [x] 1.1 Create `src/models/card.ts` with `CardStatus` string union type (`"todo" | "in_progress" | "done"`) and `CARD_STATUSES` const array
- [x] 1.2 Add `CardPriority` string union type (`"urgent" | "high" | "medium" | "low"`) and `CARD_PRIORITIES` const array
- [x] 1.3 Add `PRIORITY_WEIGHTS` map (`urgent: 0, high: 1, medium: 2, low: 3`)
- [x] 1.4 Define the `Card` interface with all 12 properties
- [x] 1.5 Define `CreateCardInput` type with required fields (`title`, `boardId`, `columnId`) and optional fields (`description`, `status`, `priority`, `assignee`, `dueDate`, `labels`)
- [x] 1.6 Define `CardFilter` type with optional fields (`status`, `priority`, `assignee`, `boardId`, `labels`)

## 2. Card Repository — CRUD

- [x] 2.1 Create `src/repositories/card-repository.ts` with `CardRepository` class that receives `BoardRepository` via constructor injection and uses an internal `Map<string, Card>`
- [x] 2.2 Implement `create(input: CreateCardInput): Card` — validate title (trim + non-empty), validate boardId exists via BoardRepository, validate status/priority if provided, apply defaults, generate UUID and timestamps
- [x] 2.3 Implement `getById(id: string): Card | undefined`
- [x] 2.4 Implement `getAll(): Card[]`
- [x] 2.5 Implement `update(id: string, input: Partial<CreateCardInput>): Card` — validate title if provided, validate boardId if provided, validate status/priority if provided, refresh updatedAt, throw if card not found
- [x] 2.6 Implement `delete(id: string): void` — throw if card not found

## 3. Validation Helpers

- [x] 3.1 Add title validation in `create` and `update`: throw error if title is empty or whitespace-only after trimming
- [x] 3.2 Add status validation: throw error if value is not in `CARD_STATUSES`, listing valid values in the error message
- [x] 3.3 Add priority validation: throw error if value is not in `CARD_PRIORITIES`, listing valid values in the error message
- [x] 3.4 Add boardId validation in `create` and `update`: throw error if `boardRepository.getById(boardId)` returns undefined

## 4. Filtering & Ordering

- [x] 4.1 Implement `find(filter: CardFilter): Card[]` — apply AND logic across all provided filter fields; for `labels`, match cards containing *any* of the specified labels; return all cards if filter is empty
- [x] 4.2 Implement `sortByPriority(cards: Card[]): Card[]` — return a new array sorted by `PRIORITY_WEIGHTS` ascending, then by `createdAt` ascending as tiebreaker; do not mutate the input array

## 5. Wiring & Exports

- [x] 5.1 Export all types and constants from `src/models/card.ts`
- [x] 5.2 Update `src/models/index.ts` barrel to re-export card types
- [x] 5.3 Export `CardRepository` from `src/repositories/card-repository.ts`
- [x] 5.4 Update `src/repositories/index.ts` barrel to re-export CardRepository
- [x] 5.5 Update `src/index.ts` to import and instantiate `CardRepository` (injecting `BoardRepository`) with a basic smoke test demonstrating create, filter, and sort
