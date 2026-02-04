import * as z from "zod"

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}

type TaskAction = 
    | {type: "ADD_TASK", payload: string}
    | {type: "TOOGLE_TASK", payload: number}
    | {type: "DELETE_TASK", payload: number}

const TodoSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const TaskStateSchema = z.object({
    todos: z.array(TodoSchema),
    length: z.number(),
    completed: z.number(),
    pending: z.number()
})


export const getTaskInitialState = (): TaskState => {
    const localStorageState = localStorage.getItem("tasks-state");
    if (!localStorageState) {
        return {
        todos: [],
        length: 0,
        completed: 0, 
        pending: 0
        }
    }

    const result = TaskStateSchema.safeParse(JSON.parse(localStorageState));
    if (result.error) {
        console.log(result.error);
        return {
            todos: [],
            length: 0,
            completed: 0, 
            pending: 0
        }
    }

    return result.data
}

export const TaskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case "ADD_TASK" : {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            }

            return {
                ...state, //para la propiedad completed ya aca no cambia
                todos: [...state.todos, newTodo],
                length: state.todos.length + 1,
                pending: state.pending + 1
            }
        }

        case "TOOGLE_TASK" : {
            let tareasCompletadas = 0;
            let tareasPendientes = 0;
            const newTodos = state.todos.map(task => {
                if (task.id === action.payload) {
                    return {
                        ...task, completed: !task.completed
                    }
                }
                return {...task}
            })

            for (let elem of newTodos) {
                if (elem.completed) ++tareasCompletadas
                ++tareasPendientes
            }
            
            return {
                todos: newTodos,
                length: newTodos.length,
                completed: tareasCompletadas,
                pending: tareasPendientes,
            }
        }

        case "DELETE_TASK" :{
            let tareasCompletadas = 0;
            let tareasPendientes = 0;
            const newTodos = state.todos.filter(task => task.id !== action.payload);

            for(let elem of newTodos) {
                if  (elem.completed) ++tareasCompletadas;
                ++tareasPendientes;
            }

            return {
                todos: newTodos,
                length: newTodos.length,
                completed: tareasCompletadas,
                pending: tareasPendientes
            }
        }
    }

    return state
}
