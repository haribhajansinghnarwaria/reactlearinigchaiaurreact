import { useEffect } from "react";
import { useLoaderData } from "react-router-dom"
import { useState } from "react";

function Github (){


    const data = useLoaderData();

    // const [data , setData] = useState();

    // useEffect (() => {
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //     .then( response => response.json())
    //     .then(data => {
    //         console.log(data);
    //         setData(data)
    //     })
    //     .catch(error => { console.error("Error fetching data:", error);
    //         console.log("hari")
    //      })

    // }, [])
    return (
        <>
        <div className = 'tex-center m-4 bg-gray-600 text-white p-4 text-3xl'>Github followers : {data?.followers}</div>
        <img src = {data?.avatar_url} alt = "Git picture" width = {300}/>
        </>
    )
}
// one important things to be note here we should always use data? like this with optional operaotor not like this data because useEffect is called after rendering when component is got mounted and then it doesnot have value because we are trying to access data here and it will get after rendering so it will throw an error 
export default Github

// to use useLoader 
export const githubInfoLoader = async () => {
    const response = await fetch("https://api.github.com/users/hiteshchoudhary")
    return response.json();
}