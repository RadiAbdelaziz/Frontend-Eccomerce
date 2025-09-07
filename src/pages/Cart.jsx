import Typography from "@mui/material/Typography";
import CartItems from "../components/CartItems"
import { useShoppingCart } from "../components/ShoppingCartContext"
import Box from "@mui/material/Box";



const Cart = () => {

  const {cartItem} = useShoppingCart();
    if (cartItem.length === 0) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h6">You have no items in your cart.</Typography>
      </Box>
    );
  }
  return (
    <div>
      {cartItem.map((items)=> {

      return  <CartItems {...items} /> ;
      })}
      
      
    </div>
  )
}

export default Cart

