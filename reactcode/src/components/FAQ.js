import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
 
import "../styles/Faq.css"
 
const theme = createTheme({
  typography: {
    fontFamily: 'Roboto', // Specify your desired font family here
    // fontSize: '16px'
  },
});
 
export default function FAQ() {
  const [expanded, setExpanded] = React.useState(false);
 
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };
 
  return (
    <ThemeProvider theme={theme}>
      <Container
      id="faq"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: { xs: 3, sm: 6 },
      }}
    >
      <Typography
        component="h2"
        variant="h4"
        color="white"
        sx={{
          width: { sm: "100%", md: "60%" },
          textAlign: { sm: "left", md: "center" },
        }}
      style={{fontFamily:'inherit', /*fontSize:'30px',*/ fontWeight:'bold'}}
       
        className="faq-title"
      >
        Frequently asked questions
      </Typography>
      <Box sx={{ width: "100%", display:"flex", flexWrap:"wrap", justifyContent:"space-between" }} className="faq-container">
        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1d-content"
              id="panel1d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
                Who can participate in Code-Nexus?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                Code-Nexus is exclusively for Incedo employees. Teams can consist
                of a minimum of 1 and a maximum of 4 members.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>

        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2d-content"
              id="panel2d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
                When is the registration deadline?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                The registration window for Code-Nexus closes on April 15th.
                Ensure your team is registered before this date.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>
        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3d-content"
              id="panel3d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
                How long does the hackathon run?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                Code-Nexus runs until April 30th, providing participants ample
                time to ideate and implement their innovative solutions.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>

        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel4d-content"
              id="panel4d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
                What happens after submitting an idea?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                Each idea submitted undergoes a domain-specific review by
                panelists. If accepted, teams proceed to the final round where
                they implement and submit their solutions for judging.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>

        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel5"}
            onChange={handleChange("panel5")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel5d-content"
              id="panel5d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
                How are ideas evaluated in the final round?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                Ideas are reviewed by a panel of judges based on various criteria,
                including innovation, feasibility, impact, and implementation
                quality.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>

        <div className="faq-item">
          <Accordion
            expanded={expanded === "panel6"}
            onChange={handleChange("panel6")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel6d-content"
              id="panel6d-header"
            >
              <Typography component="h3" variant="subtitle2" className="question-faq" style={{fontWeight:'bold'}}>
              What rewards are offered for participating in Code-Nexus?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                gutterBottom
                sx={{ maxWidth: { sm: "100%", md: "70%" } }}
                className="answer-faq"
              >
                Exciting Amazon vouchers of substantial amounts await the top 3 winners of Code-Nexus!
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>
      </Box>
    </Container>
    </ThemeProvider>
   
  );
}

