import react,{useState} from "react"

function App(){
  const item= "Pizza";
  const price=200;
  const [quantity,setQuantity]=useState(1);

  function IncrementQuantity(){
    if(quantity<10){
      setQuantity(quantity+1);
    }
  }

  function DecrementQuantity(){
    if(quantity>1){
      setQuantity(quantity-1);
    }
  }

  const totalPrice= quantity*price;
  return(

    <div>
      <h1> QuickBite Order Manager</h1>
      <h2>{item}</h2>
      <p>₹{price}</p>
      <p>Quantity: {quantity}</p>
      <button onClick={IncrementQuantity}>+</button>
      <button onClick={DecrementQuantity}>-</button>

      <p>Total Amount : ₹{totalPrice}</p>
    </div>
  )
}
export default App;