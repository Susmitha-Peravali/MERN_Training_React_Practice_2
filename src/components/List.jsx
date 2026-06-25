export default function List({data}){
    return(
        <>
            <div className="flex flex-col gap-5 shadow-2xl p-5 bg-gray-200 rounded-2xl">
                <h1>{data.id}</h1>
                <h1>{data.name}</h1>
            </div>
        </>
    )
}