import Box from "@mui/material/Box";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import { useShoppingCart } from "./ShoppingCartContext";

const CartItems = ({ id, quantity }) => {
  const [products, setProducts] = useState([]);
  const {removeItem }= useShoppingCart()
  console.log(id);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        setProducts(response.data.products);
        console.log(products.title);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);
  const item = products.find((i) =>{ return i.id === id})
  if(!item) return null;

  return (
    <Box display="flex" margin="40px auto">
      <CardMedia
              component="img"
              image={item.thumbnail}
              alt={item.title}
              sx={{
                width: 200,
                height: 200,
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
            <Box display="flex" flexDirection="column" marginLeft="0">
              <Box display="flex" marginBottom="10px">

      <Typography>{item.title}  </Typography>
      <Typography sx={{fontSize : ".65rem" , marginLeft : "2px" , marginRight : "10px"} }>x{quantity}</Typography>
      <Button variant="contained" onClick={()=> removeItem(id)}>x</Button>
              </Box> 
      <Typography>${item.price * quantity}</Typography>
            </Box>
    </Box>
  );
};

export default CartItems;
