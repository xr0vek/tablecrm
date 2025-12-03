import { useAppSelector } from "./api/hooks"
import { OrderForm } from "./components/OrderForm"
import { TokenForm } from "./components/TokenForm"
import { selectToken } from "./entities/tokenSlice"

function App() {
  const token = useAppSelector(selectToken)
  
  return (
      <div className="w-screen h-screen flex items-center justify-center bg-stone-100 p-6">
        <div className="w-md p-4 rounded-xl bg-white shadow-xl">
          <TokenForm/>
          {!(token.value == '') && <OrderForm/>}
        </div>
      </div>
  )
}

export default App
