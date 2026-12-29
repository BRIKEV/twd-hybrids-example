import { store, type Model } from 'hybrids'
import { fetchTodos, createTodo, deleteTodo, setTodoDone, type Todo, type NewTodo } from '../api/todos'

/**
 * Hybrids store model backed by the todos API.
 *
 * - `list` loads `GET /api/todos` for `store([Todo])`
 * - `set` with no id creates the todo (`POST /api/todos`)
 * - `set` with an id completes or reopens it (`PATCH /api/todos/:id`)
 * - `set` with `null` values deletes it (`DELETE /api/todos/:id`)
 *
 * `loose: true` makes the cached list refresh after every `set`,
 * and `cache: false` reloads the list every time the todos view connects.
 */
const Todo: Model<Todo> = {
  id: true,
  title: '',
  description: '',
  date: '',
  done: false,
  [store.connect]: {
    list: () => fetchTodos(),
    set: (id, values) => {
      if (values === null) {
        return deleteTodo(id as string).then(() => null)
      }
      if (id === undefined) {
        const { title, description, date } = values as Todo
        return createTodo({ title, description, date } as NewTodo)
      }
      return setTodoDone(id as string, (values as Todo).done)
    },
    cache: false,
    loose: true,
  },
}

export default Todo
