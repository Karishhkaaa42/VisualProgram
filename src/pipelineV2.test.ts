import { describe, test, expectTypeOf, expect } from 'vitest';
import { query, where, groupBy, having, sort } from './pipelineV2';

type User = { id: number; name: string; age: number; city: string };

const users: User[] = [
    { id: 1, name: "Polina", age: 25, city: "NY" },
    { id: 2, name: "Arina", age: 16, city: "LA" },
    { id: 3, name: "Polina", age: 19, city: "LA" }
];

describe('Lab 5', () => {

    test('Should work with correct order and return data', () => {
        const q = query<User>(
            where<User>('name', 'Polina'),
            sort<User>('age')
        );
        const result = q(users);
        expect(result).toHaveLength(2);
        expect(result[0].age).toBe(19);
    });

    test('Should allow full chain: where -> groupBy -> having -> sort', () => {
        const q = query<User>(
            where<User>('name', 'Polina'),
            groupBy<User>('city'),
            having(g => g.items.length > 0),
            sort<any>('key')
        );
        expectTypeOf(q).toBeFunction();
    });

    test('Should ERROR if where is after sort', () => {
        query<User>(
            sort<User>('age'),
            where<User>('name', 'Polina')
        );
    });

    test('Should ERROR if where is after groupBy', () => {
        query<User>(
            groupBy<User>('city'),
            where<User>('name', 'Polina')
        );
    });
});