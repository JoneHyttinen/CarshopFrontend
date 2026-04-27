import { Container, AppBar, Toolbar, Typography } from "@mui/material";
import "./App.css";
import CarList from "./components/CarList";

function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1 }}>
            Car Shop
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 4 }}>
        <CarList />
      </Container>
    </>
  );
}

export default App;
