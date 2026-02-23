## ADDED Requirements

### Requirement: Board entity structure
The system SHALL represent a Board as a TypeScript interface with the following properties: `id` (string, UUID), `name` (string), `description` (string), `createdAt` (Date), and `updatedAt` (Date).

#### Scenario: Board interface has all required fields
- **WHEN** a Board object is created
- **THEN** it SHALL contain `id`, `name`, `description`, `createdAt`, and `updatedAt` fields with their respective types

### Requirement: Board name validation
The system SHALL require a non-empty `name` when creating or updating a Board. Leading and trailing whitespace SHALL be trimmed before validation.

#### Scenario: Create board with valid name
- **WHEN** a board is created with name "My Project"
- **THEN** the board is successfully created with that name

#### Scenario: Create board with empty name
- **WHEN** a board is created with an empty string name
- **THEN** the system SHALL throw an error with a descriptive message

#### Scenario: Create board with whitespace-only name
- **WHEN** a board is created with name "   "
- **THEN** the system SHALL throw an error because the trimmed name is empty

### Requirement: Board creation
The system SHALL allow creating a new Board by providing a `name` and an optional `description`. The system SHALL auto-generate `id` (UUID), `createdAt`, and `updatedAt` timestamps. If `description` is omitted, it SHALL default to an empty string.

#### Scenario: Create board with name and description
- **WHEN** a board is created with name "Sprint 1" and description "Q1 sprint board"
- **THEN** the system returns a Board with a generated UUID id, the given name and description, and both timestamps set to the current time

#### Scenario: Create board with name only
- **WHEN** a board is created with name "Sprint 1" and no description
- **THEN** the system returns a Board with description set to ""

### Requirement: Board retrieval by ID
The system SHALL allow retrieving a single Board by its `id`. If no board exists with the given id, the system SHALL return `undefined`.

#### Scenario: Retrieve existing board
- **WHEN** a board with id "abc-123" exists and is requested by that id
- **THEN** the system returns the full Board object

#### Scenario: Retrieve non-existent board
- **WHEN** a board is requested with an id that does not exist
- **THEN** the system returns `undefined`

### Requirement: Board listing
The system SHALL allow retrieving all boards as an array. If no boards exist, the system SHALL return an empty array.

#### Scenario: List boards when boards exist
- **WHEN** three boards have been created
- **THEN** the system returns an array containing all three boards

#### Scenario: List boards when none exist
- **WHEN** no boards have been created
- **THEN** the system returns an empty array

### Requirement: Board update
The system SHALL allow updating a Board's `name` and/or `description` by its `id`. The `updatedAt` timestamp SHALL be refreshed on every update. The `id` and `createdAt` SHALL remain unchanged. If the board does not exist, the system SHALL throw an error.

#### Scenario: Update board name
- **WHEN** an existing board's name is updated to "New Name"
- **THEN** the board's name is "New Name" and `updatedAt` is refreshed

#### Scenario: Update non-existent board
- **WHEN** an update is attempted for a board id that does not exist
- **THEN** the system SHALL throw an error with a descriptive message

### Requirement: Board deletion
The system SHALL allow deleting a Board by its `id`. If the board does not exist, the system SHALL throw an error.

#### Scenario: Delete existing board
- **WHEN** an existing board is deleted by its id
- **THEN** the board is removed and can no longer be retrieved

#### Scenario: Delete non-existent board
- **WHEN** a delete is attempted for a board id that does not exist
- **THEN** the system SHALL throw an error with a descriptive message

### Requirement: Board ID generation
The system SHALL generate board IDs using `crypto.randomUUID()`. Each generated ID SHALL be unique.

#### Scenario: Generated IDs are UUIDs
- **WHEN** a board is created
- **THEN** its `id` matches the UUID v4 format
