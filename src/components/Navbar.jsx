import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import StoreIcon from "@mui/icons-material/Store";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ShoppingCartTwoToneIcon from "@mui/icons-material/ShoppingCartTwoTone";
import Drawercom from "./Drawercom";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { useShoppingCart } from "./ShoppingCartContext";

const Navbar = () => {
  const {cartQuantity} = useShoppingCart()
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };
  return (
    <AppBar position="static">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "var(--primary-color)",
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          sx={{ marginRight: "auto", width: "600px" }}
        >
          <StoreIcon sx={{ mr: 1 , color : "var(--third-color)" }} />
          <Link to="/" style={{ textDecoration: "none", color: "white" }}>
            <Typography
              variant="h6"
              sx={{
                 transition: "all 0.3s ease" ,
                color: "var(--forth-color) ",
                "&:hover": { fontSize: "25px" },
              }}
            >
              Radi Shope
            </Typography>
          </Link>
        </Box>

        <Box display={{ xs: "none", md: "flex" }} gap={3}>
          <Link
            to="/products"
            style={{ color: "white", textDecoration: "none" }}
          >
            <Typography
              sx={{
                 transition: "all 0.3s ease-in-out" ,
                "&:hover": { borderBottom: "2px solid var(--third-color)" },
              }}
            >
              Products
            </Typography>
          </Link>
          <Link
            to="/about-us"
            style={{ color: "white", textDecoration: "none" }}
          >
            <Typography
              sx={{
                transition : "all 0.3s ease-in-out" ,
                "&:hover": { borderBottom: "2px solid var(--third-color)" },
              }}
            >
              About Us
            </Typography>
          </Link>
        </Box>
        <Box display={{ xs: "none", md: "flex" }} margin={"auto"}>
          <Link to="/login">
            <Button
              sx={{
                backgroundColor: "var(--third-color)",
                marginRight: "10px",
                 transition: "all 0.3s ease-in-out" ,
                "&:hover": { backgroundColor: "var(--secondary-color)" },
              }}
              variant="contained"
            >
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button
              variant="contained"
              sx={{
                backgroundColor: "var(--third-color)",
                 transition: "all 0.3s ease-in-out" ,
                "&:hover": { backgroundColor: "var(--secondary-color)" },
              }}
            >
              Register
            </Button>
          </Link>
        </Box>
        <Link to="/cart" textDecoration="none">
        <Box position="relative">

        <ShoppingCartTwoToneIcon
          sx={{ cursor: "pointer", color : "var(--third-color)", marginLeft: { xs: "auto", md: "none" } }}
          />
          <Typography sx={{position : "absolute" , width : "15px" , height : "18px" , top : "10px" , right : "-5px" ,color : "var(--secondary-color)"  , backgroundColor : "var(--third-color)" ,  borderRadius : "50%" , textAlign : "center" , padding : "2px"}}>{cartQuantity} </Typography>
          </Box>
          </Link>
        <Box display={{sx : "block" , md : "none"}}>
          <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>
      <Box display={{xs : "block" , md : "none"}}>

      <Drawercom open={open} onClose={toggleDrawer}/>
      </Box>
    </AppBar>
  );
};

export default Navbar;
