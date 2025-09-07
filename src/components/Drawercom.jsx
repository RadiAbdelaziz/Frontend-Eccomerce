import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import { Link } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const Drawercom = ({ open, onClose }) => {
  return (
    <>
      <Drawer open={open} onClose={onClose}>
        <List>
          <ListItemButton sx={{ display: "block" }}>


            <Box>
              <Link to="/products" style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    textAlign: "center",
                    marginBottom: "10px",
                    color : "var(--primary-color)" ,
                    "&:hover": { color: "var(--third-color)" },
                  }}
                >
                  Products
                </Typography>
              </Link>
              <Link to="/about-us" style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    textAlign: "center",
                    marginBottom: "10px",
                    color : "var(--primary-color)" ,

                    "&:hover": { color: "var(--third-color)" },
                  }}
                >
                  About Us
                </Typography>
              </Link>
            </Box>
            <Box display="flex" sx={{ flexDirection: "column" }}>
              <Link to="/login">
                <Button
                  sx={{
                    backgroundColor: "var(--third-color)",
                    marginRight: "10px",
                    marginTop: "10px",
                    width: "80px",
                    "&:hover": { backgroundColor: "var(--secondary-color)" },
                  }}
                  variant="contained"
                >
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  sx={{
                    backgroundColor: "var(--third-color)",
                    marginRight: "10px",
                    marginTop: "10px",
                    width: "80px",
                    "&:hover": { backgroundColor: "var(--secondary-color)" },
                  }}
                  variant="contained"
                >
                  Register
                </Button>
              </Link>
            </Box>
          </ListItemButton>
        </List>
      </Drawer>
    </>
  );
};

export default Drawercom;
