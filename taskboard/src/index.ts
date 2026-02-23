import { BoardRepository, CardRepository } from './repositories';

console.log("TaskBoard starting...");

// Initialize repositories
const boardRepository = new BoardRepository();
const cardRepository = new CardRepository(boardRepository);

// Board smoke test
const newBoard = boardRepository.create({ name: 'Sprint 1', description: 'First sprint' });
console.log('Created board:', newBoard);

const retrieved = boardRepository.getById(newBoard.id);
console.log('Retrieved board:', retrieved);

const updated = boardRepository.update(newBoard.id, { name: 'Sprint 1 - Updated' });
console.log('Updated board:', updated);

// Card smoke test
console.log('\n--- Card operations ---');

// Create cards
const card1 = cardRepository.create({
  title: 'Implement feature',
  boardId: newBoard.id,
  columnId: 'col-1',
  priority: 'high',
  status: 'todo',
});
console.log('Created card 1:', card1);

const card2 = cardRepository.create({
  title: 'Fix bug',
  boardId: newBoard.id,
  columnId: 'col-1',
  priority: 'urgent',
  status: 'in_progress',
  labels: ['frontend', 'bug'],
});
console.log('Created card 2:', card2);

const card3 = cardRepository.create({
  title: 'Review PR',
  boardId: newBoard.id,
  columnId: 'col-2',
  priority: 'medium',
  labels: ['review'],
});
console.log('Created card 3:', card3);

// Test filtering
const urgentCards = cardRepository.find({ priority: 'urgent' });
console.log('Urgent cards:', urgentCards.length);

const frontendCards = cardRepository.find({ labels: ['frontend'] });
console.log('Frontend cards:', frontendCards.length);

// Test sorting
const allCards = cardRepository.getAll();
const sortedCards = cardRepository.sortByPriority(allCards);
console.log('Sorted by priority:', sortedCards.map((c) => c.title));

boardRepository.delete(newBoard.id);
console.log('\nCleaned up');