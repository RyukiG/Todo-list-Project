import { useEffect } from "react"
import { TodoHeader } from "./TodoHeader"
import { TodoFooter } from "./TodoFooter"
import { TodoContainer } from "./TodoContainer"

export function HomePage() {
  useEffect(() => {
    document.title = 'Home'
  })
  
  return(
    <div className="min-h-screen flex flex-col">
      <TodoHeader />
      <TodoContainer />
      <TodoFooter />
    </div>
  )
}