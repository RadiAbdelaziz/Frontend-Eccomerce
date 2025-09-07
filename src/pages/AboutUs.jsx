import React from "react";
import { Box, Typography, Container } from "@mui/material";

const AboutRadiShope = () => {
  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        About Radi Shope
      </Typography>

      <Typography variant="body1" paragraph>
        Welcome to <strong>Radi Shope</strong> — your all-in-one online destination for everything you
        need, from everyday essentials to trending products. Whether you’re shopping for electronics,
        home goods, fashion, or accessories, we’ve got you covered.
      </Typography>

      <Typography variant="body1" paragraph>
        We believe shopping should be easy, affordable, and fun. That’s why we bring together a wide
        variety of quality products in one place, with competitive prices and fast delivery across Saudi Arabia.
      </Typography>

      <Typography variant="body1" paragraph>
        At Radi Shope, customer satisfaction comes first. We carefully select our items, work with
        trusted suppliers, and provide support every step of the way.
      </Typography>

      <Typography variant="body1" paragraph>
        Based in <strong>Riyadh, Saudi Arabia</strong>, we proudly deliver to all regions of the Kingdom.
        With Radi Shope, you get value, convenience, and trust — all in one shop.
      </Typography>

      <Typography variant="body1" paragraph>
        Thank you for choosing <strong>Radi Shope</strong>. We’re excited to serve you!
      </Typography>
    </Container>
  );
};

export default AboutRadiShope;
