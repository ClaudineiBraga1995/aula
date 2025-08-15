// import Button from "@/components/button";

import Link from "next/link";
import test from "node:test";

export interface PostProps{
    id: number;
    title: string;
    body: string;
    userId: number;
}

interface ResponseProps{
    posts: PostProps[]
}

export const revalidate=60;

export default async function PostsPage(){
    const response = await fetch('https://dummyjson.com/posts', {
        cache: 'force-cache',
        next:{
            revalidate:60 // aqui ele está determinando o tempo para buscar os dados da api de forma que se não encontrar ele utiliza o ultimo dados que esta em queche
        }
    })
    const date: ResponseProps= await response.json()

     async function handleFetchPosts() {
                'use server'
                // console.log('clicou')
                const response = await fetch('https://dummyjson.com/posts')
                const date: ResponseProps= await response.json()
                console.log(date.posts)
            }

        

    async function handleSerchUsers(formDate: FormData){
        'use server'
       
        const userId =formDate.get('userId')
        console.log(userId)
        const response = await fetch(`https://dummyjson.com/posts/user/${userId}`)
        const date: ResponseProps= await response.json()

      console.log(date)
    }
   
    return(
        <div>
            <h1 className="text-center mt-5 mb-2 font-bold text-3xl">Todos os Posts</h1>
            {/* <Button/> */}
           <button onClick={handleFetchPosts}>buscar posts</button>

           <form className="flex gap-2 my-4" action={handleSerchUsers}> 
            <input type="text" placeholder="Id do usuário" className="border border-gray-200 p-2" name="userId"/>
            <button className="bg-blue-500 text-white p-2">Buscar usuário</button>
           </form>

            <div className="flex flex-col gap-4 mx-2">
                {date.posts.map(post =>(
                <div key={post.id} className="bg-gray-200 p-4 rounded-md">
                    <h2 className="font-bold">{post.title}</h2>
                    <p>{post.body}</p>
                    <Link className="text-blue-500" href={`/posts/${post.id}`}> 
                        Acessar Detalhes
                    </Link>
                </div>                
            ))}</div>
        </div>

    )
}

//https://www.youtube.com/watch?v=e6FigV2fLC8