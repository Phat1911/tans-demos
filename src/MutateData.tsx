import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react"

interface Todo {
  id?: number;
  title: string;
  completed: boolean;
}

const postTodo = async (newTodo: Todo) => {
  const res = await fetch ("https://jsonplaceholder.typicode.com/todos", {
    method: 'POST',
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(newTodo),
  });

  if (!res.ok) throw new Error ("Error");
  return res.json();
}

const getTodo = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!res.ok) throw new Error("Error");
  return res.json();
}

const MutateData = () => {
    const queryClient = useQueryClient();
    const [title, setTitle] = useState <string> (""); 

    const { mutate, error, status } = useMutation({
      mutationFn: postTodo,
      onSuccess: (newTodo: Todo) => {
        queryClient.setQueryData <Todo[]> ((['todo']), (old = []) => [newTodo, ...old]);
      },
      onError: (error) => console.error(error),
    });

    const { data, isLoading } = useQuery({
      queryKey: ['todo'],
      queryFn: getTodo,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (title.trim() === "") return;

      mutate({title, completed: false});
      setTitle("");
    };

    return (
      <div>
        <h1>Create a new todo</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="type a title" onChange={(e) => setTitle(e.target.value)} />
          <button type="submit" disabled={status === 'pending'}>{status === 'pending' ? "Adding..." : "Add Todo"}</button>
        </form>

        <div>
          { isLoading && <h1>Loading...</h1> }
          { data && <pre>{JSON.stringify(data, null, 2)}</pre> } 
        </div>
      </div>
    )
}

export default MutateData