## ADDED Requirements

### Requirement: Card entity structure
The system SHALL represent a Card as a TypeScript interface with the following properties: `id` (string, UUID), `title` (string), `description` (string), `status` (CardStatus), `priority` (CardPriority), `assignee` (string | null), `boardId` (string), `columnId` (string), `dueDate` (Date | null), `labels` (string[]), `createdAt` (Date), and `updatedAt` (Date).

#### Scenario: Card interface has all required fields
- **WHEN** a Card object is created
- **THEN** it SHALL contain all 12 fields (`id`, `title`, `description`, `status`, `priority`, `assignee`, `boardId`, `columnId`, `dueDate`, `labels`, `createdAt`, `updatedAt`) with their respective types

### Requirement: Card status values
The system SHALL support exactly three card statuses: `"todo"`, `"in_progress"`, and `"done"`. These SHALL be represented as a string union type `CardStatus` with a companion const array `CARD_STATUSES` for runtime validation.

#### Scenario: Valid status values
- **WHEN** the list of valid card statuses is queried
- **THEN** the system returns exactly `["todo", "in_progress", "done"]`

#### Scenario: Invalid status rejected
- **WHEN** a card is created with status `"cancelled"`
- **THEN** the system SHALL throw an error listing the valid status values

### Requirement: Card priority levels
The system SHALL support exactly four priority levels: `"urgent"`, `"high"`, `"medium"`, and `"low"`. These SHALL be represented as a string union type `CardPriority` with a companion const array `CARD_PRIORITIES` for runtime validation. The default priority SHALL be `"medium"`.

#### Scenario: Valid priority values
- **WHEN** the list of valid card priorities is queried
- **THEN** the system returns exactly `["urgent", "high", "medium", "low"]`

#### Scenario: Default priority is medium
- **WHEN** a card is created without specifying a priority
- **THEN** the card's priority SHALL be `"medium"`

#### Scenario: Invalid priority rejected
- **WHEN** a card is created with priority `"critical"`
- **THEN** the system SHALL throw an error listing the valid priority values

### Requirement: Card title validation
The system SHALL require a non-empty `title` when creating or updating a Card. Leading and trailing whitespace SHALL be trimmed before validation.

#### Scenario: Create card with valid title
- **WHEN** a card is created with title `"Implement login page"`
- **THEN** the card is successfully created with that title

#### Scenario: Create card with empty title
- **WHEN** a card is created with an empty string title
- **THEN** the system SHALL throw an error with a descriptive message

#### Scenario: Create card with whitespace-only title
- **WHEN** a card is created with title `"   "`
- **THEN** the system SHALL throw an error because the trimmed title is empty

#### Scenario: Update card with empty title
- **WHEN** an existing card's title is updated to `""`
- **THEN** the system SHALL throw an error with a descriptive message

### Requirement: Board existence validation
The system SHALL validate that `boardId` references an existing Board when creating or updating a Card. The validation SHALL use a BoardRepository instance received via constructor injection.

#### Scenario: Create card with valid boardId
- **WHEN** a card is created with a boardId that corresponds to an existing Board
- **THEN** the card is successfully created

#### Scenario: Create card with invalid boardId
- **WHEN** a card is created with a boardId that does not match any existing Board
- **THEN** the system SHALL throw an error indicating the board was not found

#### Scenario: Update card with invalid boardId
- **WHEN** an existing card's boardId is updated to an id that does not match any existing Board
- **THEN** the system SHALL throw an error indicating the board was not found

### Requirement: Card creation
The system SHALL allow creating a new Card by providing `title`, `boardId`, and `columnId` as required fields. Optional fields are: `description` (default: `""`), `status` (default: `"todo"`), `priority` (default: `"medium"`), `assignee` (default: `null`), `dueDate` (default: `null`), and `labels` (default: `[]`). The system SHALL auto-generate `id` (UUID), `createdAt`, and `updatedAt` timestamps.

#### Scenario: Create card with required fields only
- **WHEN** a card is created with only title `"Fix bug"`, boardId, and columnId
- **THEN** the system returns a Card with generated UUID id, the given title, description `""`, status `"todo"`, priority `"medium"`, assignee `null`, dueDate `null`, labels `[]`, and both timestamps set to the current time

#### Scenario: Create card with all fields
- **WHEN** a card is created with title, description, status `"in_progress"`, priority `"high"`, assignee `"alice"`, boardId, columnId, dueDate, and labels `["frontend", "urgent"]`
- **THEN** the system returns a Card with all the provided values and auto-generated id and timestamps

### Requirement: Card retrieval by ID
The system SHALL allow retrieving a single Card by its `id`. If no card exists with the given id, the system SHALL return `undefined`.

#### Scenario: Retrieve existing card
- **WHEN** a card exists and is requested by its id
- **THEN** the system returns the full Card object

#### Scenario: Retrieve non-existent card
- **WHEN** a card is requested with an id that does not exist
- **THEN** the system returns `undefined`

### Requirement: Card listing
The system SHALL allow retrieving all cards as an array. If no cards exist, the system SHALL return an empty array.

#### Scenario: List all cards
- **WHEN** five cards have been created across two boards
- **THEN** the system returns an array containing all five cards

#### Scenario: List cards when none exist
- **WHEN** no cards have been created
- **THEN** the system returns an empty array

### Requirement: Card update
The system SHALL allow updating a Card's mutable fields (`title`, `description`, `status`, `priority`, `assignee`, `boardId`, `columnId`, `dueDate`, `labels`) by its `id`. The `updatedAt` timestamp SHALL be refreshed on every update. The `id` and `createdAt` SHALL remain unchanged. If the card does not exist, the system SHALL throw an error.

#### Scenario: Update card title and status
- **WHEN** an existing card's title is updated to `"Updated title"` and status to `"done"`
- **THEN** the card reflects the new values and `updatedAt` is refreshed

#### Scenario: Update card assignee to null
- **WHEN** an existing card's assignee is updated to `null`
- **THEN** the card's assignee becomes `null` (unassigned)

#### Scenario: Update non-existent card
- **WHEN** an update is attempted for a card id that does not exist
- **THEN** the system SHALL throw an error with a descriptive message

### Requirement: Card deletion
The system SHALL allow deleting a Card by its `id`. If the card does not exist, the system SHALL throw an error.

#### Scenario: Delete existing card
- **WHEN** an existing card is deleted by its id
- **THEN** the card is removed and can no longer be retrieved

#### Scenario: Delete non-existent card
- **WHEN** a delete is attempted for a card id that does not exist
- **THEN** the system SHALL throw an error with a descriptive message

### Requirement: Card filtering
The system SHALL provide a `find(filter)` method that accepts a `CardFilter` object with optional fields: `status`, `priority`, `assignee`, `boardId`, and `labels`. All provided filter conditions SHALL be combined with AND logic. The `labels` filter SHALL match cards that contain *any* of the specified labels (OR within the labels dimension). If no filter is provided or the filter is empty, all cards SHALL be returned.

#### Scenario: Filter by status
- **WHEN** `find({ status: "todo" })` is called and 3 of 5 cards have status `"todo"`
- **THEN** the system returns the 3 matching cards

#### Scenario: Filter by multiple criteria
- **WHEN** `find({ status: "todo", priority: "high", boardId: "board-1" })` is called
- **THEN** the system returns only cards matching ALL three conditions

#### Scenario: Filter by labels (any match)
- **WHEN** `find({ labels: ["frontend", "bug"] })` is called
- **THEN** the system returns cards that have at least one of `"frontend"` OR `"bug"` in their labels array

#### Scenario: Filter by assignee
- **WHEN** `find({ assignee: "alice" })` is called
- **THEN** the system returns only cards where assignee is `"alice"`

#### Scenario: Empty filter returns all cards
- **WHEN** `find({})` is called
- **THEN** the system returns all cards

### Requirement: Card ordering by priority and date
The system SHALL provide a sort method that orders cards by priority weight ascending (`urgent`: 0, `high`: 1, `medium`: 2, `low`: 3), then by `createdAt` ascending (oldest first) as a tiebreaker. The sorted result SHALL be a new array (no mutation of the original).

#### Scenario: Cards sorted by priority
- **WHEN** cards with priorities `"low"`, `"urgent"`, and `"medium"` are sorted
- **THEN** the result order is `"urgent"`, `"medium"`, `"low"`

#### Scenario: Same priority sorted by creation date
- **WHEN** three cards all with priority `"high"` created at times T1, T3, T2 are sorted
- **THEN** the result order is T1, T2, T3 (oldest first)

#### Scenario: Sort does not mutate original array
- **WHEN** an array of cards is sorted
- **THEN** the original array remains in its original order

### Requirement: Card ID generation
The system SHALL generate card IDs using `crypto.randomUUID()`. Each generated ID SHALL be unique.

#### Scenario: Generated IDs are UUIDs
- **WHEN** a card is created
- **THEN** its `id` matches the UUID v4 format
