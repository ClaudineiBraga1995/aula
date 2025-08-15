import { Suspense } from "react";
import { PostProps } from "../page"
import { PostInfo } from "./componentes/post";

export default async function DetailPost({
        params
    }:{
        params:Promise<{id:string}>
    }){

    const {id} = await params;

    // await new Promise(resolve => setTimeout(resolve, 4000)) //aqui esta delimitando o tempo min. para que a requisição retorne o post no caso demora 4 segundos

    // const response = await fetch(`https://dummyjson.com/posts/${id}`)
    // const date: PostProps= await response.json()
    return(
        <div>
            <h1 className="text-4xl font-bold text-center">Detalhes do post: {id}</h1>
            <Suspense fallback={<h1>Carregando...</h1>}>
                <PostInfo id={id}/>
            </Suspense>
            
        
            {/* <h2>{date.title}</h2>
            <p>{date.body}</p> */}

        </div>
    )
}