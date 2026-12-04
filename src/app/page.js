import Hero from "@/sections/hero/Hero"
import styles from "./page.module.css"

export default function Home(){
  return (
    <main>
      <Hero />
      <section className="vh-100 d-flex align-items-center justify-content-center" id="contact"><h2>CONTACT</h2></section>
    </main>
  )
}