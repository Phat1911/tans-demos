import { useQuery } from "@tanstack/react-query";

const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!res.ok) throw new Error("Something was wrong");
    return res.json();
}

const WithTanstackQuery = () => {
    const { data, error, isLoading } = useQuery({
        queryKey: ['todo'],
        queryFn: fetchData,
    });

    return (
        <div>
            <h1>Data</h1>
            { isLoading && <h2>Loading...</h2> }
            { error && <p>{error.message}</p> }
            { <pre>{JSON.stringify(data, null, 3)}</pre> }
        </div>    
    )
}

export default WithTanstackQuery