import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import { useShoppingCart } from "./ShoppingCartContext";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { getItemQuantity, decreaseItemQuantity, increaseItemQuantity , removeItem } =
    useShoppingCart();
  const quantity = getItemQuantity(product.id);

  return (
    <>
      <Card
        sx={{
          maxWidth: 300,
          margin: { xs: "20px auto", lg: "20px auto" },
          boxShadow: 4,
          borderRadius: 3,
          
          transition: "all 0.3s ease",
          "&:hover": { marginTop: "-10px" , cursor: "pointer"},
        }}
      >
          <Box display="flex" justifyContent="center" p={2} position="relative">
            <CardMedia
              component="img"
              image={product.thumbnail}
              alt={product.title}
              sx={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
          </Box>
          <CardContent sx={{position : "relative"}}>
            <Typography gutterBottom variant="h6" component="div" noWrap>
              {product.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" noWrap>
              {product.description}
            </Typography>

            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mt={2}
            >
              <Typography variant="h6" color="primary">
                ${product.price}
              </Typography>
              <Typography
                sx={{
                  backgroundColor: "var(--third-color)",
                  position: "absolute",
                  top: "-230px",
                  right: "-1px",
                }}
              >
                {product.availabilityStatus}
              </Typography>
              <Rating
                value={product.rating}
                precision={0.5}
                readOnly
                size="small"
              />
            </Box>
            <Button
              
              variant="outlined"
              sx={{ mt: 1, borderRadius: 2  , marginBottom : "20px"}}
              component={Link}
              to={`/product-details/${product.id}`}
            >
              View Details
            </Button>

            {quantity === 0 ? (
              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 2,
                  borderRadius: 2,
                  backgroundColor: "var(--third-color)",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  increaseItemQuantity(product.id);
                }}
              >
                Buy Now
              </Button>
            ) : (
              <Box >
                <Box display="flex" justifyContent="space-between">

                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    increaseItemQuantity(product.id);
                  }}
                  variant="contained"
                  sx={{ backgroundColor: "var(--third-color)" }}
                  >
                  +
                </Button>
                <Typography>{quantity} item in Cart</Typography>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    decreaseItemQuantity(product.id);
                  }}
                  variant="contained"
                  sx={{  color : "black", backgroundColor: "var(--third-color)" }}
                  >
                  -
                </Button>
                  </Box>
                  <Box marginTop="5px" >

                <Button onClick={()=> removeItem(product.id)} variant="contained" width="" sx={{backgroundColor : "red" , textAlign : "center" }}>Remove Items</Button>
                  </Box>
              </Box>
              
            )}
          </CardContent>
      </Card>
    </>
  );
};

export default ProductCard;
