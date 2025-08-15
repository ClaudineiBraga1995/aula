import { Metadata } from "next"

export const metadata:Metadata={
  title:'Home - Aula Nest JS do zero!',
  description:'Aprenddendo Nest do zero!',
  openGraph:{
    title:'Aprendendo next ',
    description:'Aprenddendo Nest do zero!'
  },
  robots:{
    index:true,
    follow:true,
    nocache: true,
    googleBot:{
      index:true,
      follow:true
    }
  }
}

export const  revalidate = 60;
export default function Home(){
  const randomNunber= Math.random()*10;
  return(
    
    <div>
      <h1>
        Pagina Home
      </h1>
      <h2>Numero Gerado: {randomNunber}</h2>
    </div>
  )
}