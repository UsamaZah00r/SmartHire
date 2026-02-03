import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { MantineProvider } from "@mantine/core";
import { StyleSheetManager } from "styled-components";
import isPropValid from "@emotion/is-prop-valid";
import { BrowserRouter } from "react-router-dom"; 

createRoot(document.getElementById("root")).render(
  <MantineProvider>
    <StrictMode>
      <StyleSheetManager shouldForwardProp={isPropValid}>
        <BrowserRouter> 
          <App />
        </BrowserRouter>
      </StyleSheetManager>
    </StrictMode>
  </MantineProvider>
);
