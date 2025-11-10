import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react"

const fetchTodo = async (id: number) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    if (!res.ok) throw new Error ("Network is not response");
    return res.json();
}

const RefetchInterval = () => {
    const [currentId, setCurrentId] = useState(1);

    const {data, error, isLoading} = useQuery({
        queryKey: ["todo", currentId],
        queryFn: () => fetchTodo(currentId),
        refetchInterval: 10000,      
    })

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setCurrentId((prev) => (prev < 200 ? prev + 1 : 1));
    //     }, 3000);

    //     return () => clearInterval(interval);
    // }, []);

    if (isLoading) return <h1>Loading...</h1>;
    if (error) return <p>{error.message}</p>;

    return (
        <div>
            <h1>Todo</h1>
            <pre>{JSON.stringify(data, null, 2)}</pre>
            <button onClick={() => setCurrentId((prev) => (prev < 200 ? prev + 1 : 1))}>Next</button> 
        </div>
    )
}

export default RefetchInterval