import { useQueries } from "@tanstack/react-query";
import { useState } from "react";

const fetchTodos = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos`);
    if (!res.ok) throw new Error ("Network is not response");
    return res.json();
};

const fetchPosts = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    if (!res.ok) throw new Error ("Network is not response");
    return res.json();
};

const FetchFormMultipleEndpoint = () => {
    const [currentTodoId, setCurrentTodoId] = useState(1);
    const [currentPostId, setCurrentPostId] = useState(1);

    const results = useQueries({
        queries: [
            { queryKey: ['todos'], queryFn: fetchTodos},
            { queryKey: ['posts'], queryFn: fetchPosts},
        ]
    });

    const [todosQuery, postsQuery] = results;

    if (todosQuery.isLoading || postsQuery.isLoading) return <h1>Loading...</h1>

    console.log("----------", results);

    return (
        <div>
            <button onClick={() => {
                setCurrentTodoId((prev) => (prev < 200 ? prev + 1 : 1));
                setCurrentPostId((prev) => (prev < 200 ? prev + 1 : 1));
            }}>Next</button>

            <h1>Todo:</h1>
            <pre>{JSON.stringify(todosQuery.data.find((t: any) => t.userId === currentTodoId), null, 2)}</pre>
            
            <h1>Post:</h1>
            <pre>{JSON.stringify(postsQuery.data.find((p: any) => p.userId === currentPostId), null, 2)}</pre>
        </div>
    )
}

export default FetchFormMultipleEndpoint