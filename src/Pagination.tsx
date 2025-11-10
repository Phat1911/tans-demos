import { useQuery } from "@tanstack/react-query";
import { useState } from "react"

const fetchTodos = async (page = 1, limit = 10) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`);
    if (!response) throw new Error("Network response was not ok");
    return response.json();
};

const Pagination = () => {
    const [currentPage, setCurrenPage] = useState (1);
    const pageSize = 10;
    const { data, isLoading, error } = useQuery({
        queryKey: ['todos', currentPage],
        queryFn: () => fetchTodos(currentPage, pageSize),
    });

    if (isLoading) return <h1>Loading...</h1>;
    if (error) return <h1>Error: {error.message}</h1>;

    const handlePrev = () => {
        setCurrenPage((prev) => Math.max(prev - 1, 1));
    };

    const handleNext = () => {
        setCurrenPage((prev) => Math.min(prev + 1, 200));
    };

    return (
        <div>
            <div>
                <button onClick={handlePrev}>Prev</button>
                <button onClick={handleNext}>Next</button>
            </div>
            <h1>Data</h1>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    )
}

export default Pagination