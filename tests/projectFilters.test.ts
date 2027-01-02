import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects.ts';
import { getProjectsByCategory } from '../src/utils/projectFilters.ts';

test('All returns the five projects in their original order', () => {
    const result = getProjectsByCategory(projects, 'All');
    assert.equal(result.length, 5);
    assert.deepEqual(result, projects);
});

test('AI and business automation returns the IT service desk project', () => {
    const result = getProjectsByCategory(projects, 'AI & business automation');
    assert.equal(result.length, 1);
    assert.equal(result[0].repo, 'ai-it-service-desk');
});

test('Distributed systems returns the two matching projects', () => {
    const result = getProjectsByCategory(projects, 'Distributed systems');
    assert.deepEqual(
        result.map((project) => project.repo),
        ['peer-to-peer-computing-system', 'distributed-chat-system'],
    );
});

test('Full-stack development returns the banking project', () => {
    const result = getProjectsByCategory(projects, 'Full-stack development');
    assert.equal(result.length, 1);
    assert.equal(result[0].repo, 'banking-management-system');
});

test('UX research and design returns EcoQuest', () => {
    const result = getProjectsByCategory(projects, 'UX research & design');
    assert.equal(result.length, 1);
    assert.equal(result[0].repo, 'ecoquest-ui-design');
});

test('Unknown categories return an empty array', () => {
    assert.deepEqual(getProjectsByCategory(projects, 'unknown'), []);
});
