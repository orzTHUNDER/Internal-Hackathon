import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { Box } from "@mui/material";
import "../styles/Footer.css";

const styles = {
  footerWrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "24.3vh", // Ensure the wrapper spans the entire viewport height
  },
  footer: {
    backgroundColor: "rgb(0,0,41)",
    padding: "20px 0", // Adjust padding as needed
    marginTop: "auto", // Push the footer to the bottom
    color: "#f3e8e8", // Text color
  },
};

export default function Footer() {
  return (
    <div style={styles.footerWrapper}>
      <Box
        sx={styles.footer}
        component="footer"
        className="footer"
      >
        <Container maxWidth="sm">
          <Typography variant="body2" align="center">
            {"Copyright © "}
            <Link color="#f3e8e8" href="/">
              Code-Nexus
            </Link>{" "}
            {new Date().getFullYear()}
            {"."}
          </Typography>
        </Container>
      </Box>
    </div>
  );
}

