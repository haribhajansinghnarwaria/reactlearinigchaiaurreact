import { useParams } from "react-router-dom"


export default function User() {
    const {userId} = useParams(); // Note I got error here as I didnot use curly braces while recieving UserId but why that I will check
    return (
        <>
        <div className = "bg-gray-600 text-white text3xl p-4">User : {userId}</div>
        </>
    )

}