import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);
    function increment(){
        setCount(count+1);
    }

    return(
        <>
        <div className="flex flex-col justify-center items-center p-10">
            <div className="flex flex-col gap-5 bg-amber-100 px-10 py-10 rounded-2xl">
                <h1 className="text-2xl text-center">Counter</h1>
                <h1 className="text-center">{count}</h1>
                <button onClick={increment} className="bg-green-400 w-24  text-center ">+</button>
            </div>
            
        </div>
            
        </>
    )
}