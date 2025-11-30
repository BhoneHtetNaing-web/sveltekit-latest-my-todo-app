import { json } from '@sveltejs/kit';
let todos = [
    { id: 1, text: 'Learn SvelteKit', done: false },
    { id: 2, text: 'Build a full-stack app', done: false }
];

// GET /api/todos
export function GET() {
    return json(todos);
}

// POST /api/todos
export async function POST({ request }) {
    const { text } = await request.json();
    const newTodo = { id: Date.now(), text, done: false };
    todos.push(newTodo);
    return json(newTodo, { status: 201 });
}

// PUT /api/todos/:id
export async function PUT({ request }) {
    const { id,done } = await request.json();
    todos = todos.map(todo => todo.id === id ? { ...todos, done } : todo);
        return json({ success: ture });
    )
}

// DELETE /api/todos/:id
export async function DELETE({ request }) {
    const { id } = await request.json();
    todos = todos.filter(todo => todo.id !== id);
    return json({ success: true });
}