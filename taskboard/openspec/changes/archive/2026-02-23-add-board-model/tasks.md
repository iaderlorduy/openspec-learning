## 1. Project Structure

- [x] 1.1 Create `src/models/` directory
- [x] 1.2 Create `src/repositories/` directory

## 2. Board Model

- [x] 2.1 Create `src/models/board.ts` with the `Board` interface (id, name, description, createdAt, updatedAt)
- [x] 2.2 Export `CreateBoardInput` type with required `name` and optional `description`

## 3. Board Repository

- [x] 3.1 Create `src/repositories/board-repository.ts` with `BoardRepository` class using an internal `Map<string, Board>`
- [x] 3.2 Implement `create(input: CreateBoardInput): Board` — validates name, generates UUID, sets timestamps
- [x] 3.3 Implement `getById(id: string): Board | undefined`
- [x] 3.4 Implement `getAll(): Board[]`
- [x] 3.5 Implement `update(id: string, input: Partial<CreateBoardInput>): Board` — validates name if provided, refreshes updatedAt, throws if not found
- [x] 3.6 Implement `delete(id: string): void` — throws if board not found

## 4. Validation

- [x] 4.1 Add name validation in `create`: throw error if name is empty or whitespace-only after trimming
- [x] 4.2 Add name validation in `update`: throw error if name is provided but empty or whitespace-only after trimming

## 5. Wiring

- [x] 5.1 Add barrel exports in `src/models/index.ts` and `src/repositories/index.ts`
- [x] 5.2 Update `src/index.ts` to import and instantiate `BoardRepository` with a basic smoke test
