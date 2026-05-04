"use client"

import { useParams } from "next/navigation";

const Docs = () => {
    const {params = []} = useParams()
    console.log(params)
    if (params.length == 2){
        return (
            <h1>
                Viewing docs for feature {params[0]} and concept {params[1]}
            </h1>
        )
    }
    else if (params.length === 1){
        return (
            <h1>
                viewing docs for feature {params[0]}
            </h1>
        )
    }
    return (
        <div>
            <h1 className="text-2xl">Docs Home Page</h1>
        </div>
    );
};

export default Docs;