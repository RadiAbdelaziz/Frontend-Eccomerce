import  { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import  Box  from '@mui/material/Box';
import Typography from "@mui/material/Typography";



const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        setProducts(response.data.products);
        console.log("hello")
        console.log(response.data)
        console.log(response.data.products)
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
<Box sx={{ textAlign: "center", my: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          All Products
        </Typography>
</Box>
    <Box display="flex" justifyContent="space-between" flexWrap="wrap" >
      {products.map((product)=> {
        return (
          
          <ProductCard product={product} />
        )
      })}
      </Box>
    </>
  );
};

export default Products;
