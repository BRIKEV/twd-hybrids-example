import { define, html, router, store } from 'hybrids'
import Todo from '../models/todo'
import { sharedStyles } from '../styles'

interface TodosView extends HTMLElement {
  todos: Todo[]
  todoTitle: string
  description: string
  date: string
}

function setField(field: 'todoTitle' | 'description' | 'date') {
  return (host: TodosView, event: Event) => {
    host[field] = (event.target as HTMLInputElement).value
  }
}

async function createTodo(host: TodosView, event: Event) {
  event.preventDefault()
  if (!host.todoTitle || !host.description || !host.date) {
    return
  }

  try {
    await store.set(Todo, {
      title: host.todoTitle,
      description: host.description,
      date: host.date,
    })
    host.todoTitle = ''
    host.description = ''
    host.date = ''
  } catch (error) {
    console.error('Failed to create todo:', error)
  }
}

async function deleteTodo(host: TodosView, event: Event) {
  const id = (event.currentTarget as HTMLElement).dataset.id
  try {
    await store.set(store.get(Todo, id), null)
  } catch (error) {
    console.error('Failed to delete todo:', error)
  }
}

const TodosView = define<TodosView>({
  [router.connect]: {
    url: '/todos',
  },
  tag: 'todos-view',
  todos: store([Todo]),
  todoTitle: '',
  description: '',
  date: '',
  render: ({ todos, todoTitle, description, date }) =>
    html`
      <div class="todos">
        <h1 class="todos-title">My Todos</h1>

        <div class="todos-grid">
          <div class="card">
            <h2>Create a New Todo</h2>
            <form onsubmit="${createTodo}" class="form">
              <div class="field">
                <label for="title">Title</label>
                <input
                  id="title"
                  type="text"
                  value="${todoTitle}"
                  oninput="${setField('todoTitle')}"
                  placeholder="Enter todo title"
                />
              </div>

              <div class="field">
                <label for="description">Description</label>
                <textarea
                  id="description"
                  oninput="${setField('description')}"
                  placeholder="Enter todo description"
                  rows="3"
                  value="${description}"
                ></textarea>
              </div>

              <div class="field">
                <label for="date">Date</label>
                <input id="date" type="date" value="${date}" oninput="${setField('date')}" />
              </div>

              <button type="submit" class="button button-block">Create Todo</button>
            </form>
          </div>

          <div class="list">
            <h2>Todo Items</h2>

            ${store.pending(todos as any) && html`<div class="muted center">Loading todos...</div>`}
            ${store.error(todos as any) &&
            html`<div class="card center"><p class="muted">Could not load todos.</p></div>`}
            ${store.ready(todos as any) &&
            (todos.length === 0
              ? html`
                  <div class="card center">
                    <p class="muted">No todos yet. Create one above!</p>
                  </div>
                `
              : todos.map(
                  (todo) => html`
                    <div class="card">
                      <div class="todo-head">
                        <h3>${todo.title}</h3>
                        <button
                          class="button button-danger"
                          data-id="${todo.id}"
                          onclick="${deleteTodo}"
                        >
                          Delete
                        </button>
                      </div>
                      <p class="todo-description">${todo.description}</p>
                      <p class="todo-date">Date: ${todo.date}</p>
                    </div>
                  `.key(todo.id),
                ))}
          </div>
        </div>
      </div>
    `.css`${sharedStyles}`,
})

export default TodosView
