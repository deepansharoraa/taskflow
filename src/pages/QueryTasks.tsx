import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type Todo = {
    userId : number;
    id : number;
    title : string;
    completed : boolean;
}

async function fetchTodos() : Promise<Todo[]> {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos");
    return result.json();
}



async function addTodo(todo : Todo) : Promise<Todo>{
    const result = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(todo)
    })
    return result.json();
}

async function deleteTodo(id : number){
    const result = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method : "DELETE"
    })
    return result.json();
}


export default function QueryTasks(){
    const queryClient = useQueryClient();
    const {data, isLoading, isError} = useQuery<Todo[]>({
        queryKey: ["todos"],
        queryFn: fetchTodos
    });
    const mutation = useMutation({
        mutationFn: addTodo,
        onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: ["todos"]
                });
            }
        
    });

    const deleteMutation = useMutation({
        mutationFn : deleteTodo,
        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey: ["todos"]
            })
        }
    })
    if(isLoading) return <h2>Loading ...</h2>
    if(isError) return <h2>Error fetching ToDos!</h2>
    return(
        <div>
            {data?.map((todo) => (
                <div key={todo.id}>
                    <h2>{todo.id}</h2>
                    <h2>{todo.title}</h2>
                    <h2>{todo.completed ? "Completed" : "Pending"}</h2>
                    <button onClick={() => deleteMutation.mutate(todo.id)}>Delete</button>
                </div>
            ))}
            <button onClick={() => {
                mutation.mutate({
                userId : 1,
                id : 0,
                title : "Learn React Query",
                completed : false
            })
            }}>Add Todo</button>
            {mutation.isPending && <p>Adding todo...</p>}
            {mutation.isSuccess && <p>Todo added successfully!</p>}
        </div>
    )
}