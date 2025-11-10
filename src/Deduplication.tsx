import { useQuery } from "@tanstack/react-query"

const Deduplication = () => {
    const { data } = useQuery({
        queryKey: ["randomnumber"],
        queryFn: () => Math.random(),
    });
    
    return (
        <div>
            {data}
        </div>
    )
}

export default Deduplication