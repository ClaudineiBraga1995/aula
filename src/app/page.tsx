import { Metadata } from "next"

export const metadata:Metadata={
  title:'Home - Aula Nest JS do zero!',
  description:'Aprenddendo Nest do zero!',
  openGraph:{
    title:'Aprendendo next ',
    description:'Aprenddendo Nest do zero!'
  }
}
export default function Home(){
  return(
    <div>
      <h1>
        Pagina Home
      </h1>
    </div>
  )
}