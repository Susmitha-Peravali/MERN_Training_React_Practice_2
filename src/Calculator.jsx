import { useState } from "react";
export default function Calculator(){
  const [num1, setNum1] = useState();
  const [num2, setNum2] = useState();
  const [result, setResult] = useState(0);

  function handleSubmit(){
    setResult(num1+num2);
    setNum1(0);
    setNum2(0);
  }

  return (
    <>
      <div className="flex flex-col w-full h-screen justify-center items-center bg-amber-10">
        <div className="flex flex-col gap-7 bg-amber-100  shadow-2xl px-5 py-5 rounded-2xl w-80 h-90">
          <h1 className="text-center text-2xl font-mono py-4 font-bold">Calculator</h1>
          
          <input className="bg-white shadow-inner border-amber-200  p-2 rounded-2xl" type="number" placeholder="Number 1" onChange={(e)=>setNum1(Number(e.target.value))} value={num1}/>
          <input className="bg-white shadow-inner border-amber-200  p-2 rounded-2xl " type="number" placeholder="Number 2" onChange={(e) => setNum2(Number(e.target.value))} value={num2}/>
          <button onClick={handleSubmit} className=" bg-purple-400 rounded-2xl p-2">Submit</button>
          <h1 className="text-center">Answer: {result}</h1>
        </div>
        
      </div>
    </>
  );

}