import { PostProps } from "../../page"

export async function PostInfo({id}:{id:string}){
    await new Promise(resolve => setTimeout(resolve, 4000)) //aqui esta delimitando o tempo min. para que a requisição retorne o post no caso demora 4 segundos
    
    const response = await fetch(`https://dummyjson.com/posts/${id}`)
    const date: PostProps= await response.json()
    return( 
        <div>
            <h2>{date.title}</h2>
            <p>{date.body}</p>
        </div>
    )
}