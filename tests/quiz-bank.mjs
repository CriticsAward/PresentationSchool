import assert from 'node:assert/strict';
import {topics, questions} from '../src/pilot/quiz-bank.mjs';
import {sceneSvg} from '../src/pilot/quiz-view.mjs';

assert.equal(topics.length, 10);
assert.equal(questions.length, 100);
const ids = new Set();
const correctPositions = {A: 0, B: 0, C: 0};
for (const topic of topics) {
  const topicQuestions = questions.filter(question => question.topicId === topic.id);
  assert.equal(topicQuestions.length, 10, `${topic.id}: expected 10 questions`);
  assert.equal(new Set(topicQuestions.map(q => q.prompt)).size, 10, `${topic.id}: unique prompts`);
  assert.deepEqual(
    Object.fromEntries(['basic', 'medium', 'advanced'].map(level => [level, topicQuestions.filter(q => q.difficulty === level).length])),
    {basic: 2, medium: 5, advanced: 3},
    `${topic.id}: difficulty distribution`
  );
}
for (const question of questions) {
  assert.ok(!ids.has(question.id), `duplicate id ${question.id}`);
  ids.add(question.id);
  assert.ok(question.prompt && question.explanation && question.scene.alt, `${question.id}: required copy`);
  assert.equal(question.options.length, 3, `${question.id}: three options`);
  assert.equal(new Set(question.options.map(option => option.text)).size, 3, `${question.id}: unique options`);
  assert.ok(question.options.every(option => option.text), `${question.id}: no empty options`);
  assert.ok(question.options.some(option => option.id === question.correctOptionId), `${question.id}: correct answer key`);
  correctPositions[question.correctOptionId]++;
  const svg = sceneSvg(question);
  assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), `${question.id}: scene SVG`);
}
assert.ok(Math.max(...Object.values(correctPositions)) - Math.min(...Object.values(correctPositions)) <= 1);
console.log('Quiz bank: 10 topics, 100 questions, difficulty and answer balance OK.');
