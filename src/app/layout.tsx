import "./globals.css";
import {Header} from "../components/header"
import { Metadata } from "next";

export const metadata:Metadata={
  title:'Aula Nest JS do zero!',
  description:'Aprenddendo Nest do zero!',
  openGraph:{
    title:'Aprendendo next ',
    description:'Aprenddendo Nest do zero!'
  }
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` antialiased`}
      >
        <Header/>
        {children} {/*e o que esta renderizando a pagina home*/}
      </body>
    </html>
  );
}
