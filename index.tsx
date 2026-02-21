import React from 'react'

const Home = ()=>{
    cosnt [count,setCount] = useState(0);

    return (
        <div>
            <h1>当前计数：{count}</h1>
            <button onClick={()=>setCount(count+1)}>增加</button>
            <button onClick={()=>setCount(count-1)}>减少</button>
        </div>
    )
}