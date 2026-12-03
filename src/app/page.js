import Hero from "@/sections/hero/Hero"
import styles from "./page.module.css"

export default function Home(){
  return (
    <main>
      <Hero />
      <section className="vh-100 d-flex align-items-center justify-content-center" id="contact"><h1>CONTACT</h1></section>
    </main>
  )
}