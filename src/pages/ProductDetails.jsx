import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useShoppingCart } from "../components/ShoppingCartContext";

const ProductDetails = () => {
  const {increaseItemQuantity} = useShoppingCart()
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleProduct();
  }, [id]);

  return (
    <Box sx={{ maxWidth: 1200, margin: "auto", p: 2 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardMedia
              component="img"
              image={product?.thumbnail}
              alt={product?.title}
              sx={{ objectFit: "contain", height: 500 }}
            />
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product?.title}
          </Typography>

          <Rating value={product.rating || 0} readOnly />

          <Typography variant="h5" color="primary" sx={{ mt: 2 }}>
            ${product.price}
          </Typography>

          <Typography variant="body1" sx={{ my: 3 }}>
            {product.description}
          </Typography>
          <Typography
            sx={{
              fontSize: "1.5rem",
              margin: "5px 0",
              color: "var(--secondary-color)",
            }}
          >
            {product.category}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ mb: 3, fontWeight: 500, color: "text.secondary" }}
          >
            {product.shippingInformation}
          </Typography>
          <Typography>reviews</Typography>

          {product.reviews?.map((review, index) => {
            return (
              <Typography key={index} variant="body2" sx={{ mb: 1 }}>
                • {review.comment}
              </Typography>
            );
          })}

          <Button variant="contained" onClick={()=> increaseItemQuantity(product.id)} size="large" sx={{backgroundColor : "var(--third-color)"}}>
            Add to Cart
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductDetails;
