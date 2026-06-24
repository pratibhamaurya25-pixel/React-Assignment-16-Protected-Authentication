import {BrowserRouter,Routes, Route} from 'react-router-dom';
import Login from "./pages/Login";
import Movies from "./pages/Movie";
import MoviesDetails from "./pages/MovieDetails";
import ProtectedRoute from "./components/ProtectedRoute";

function App(){
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
      path = "/movies"
      element={
        <ProtectedRoute>
          <Movies />
        </ProtectedRoute>
      }
    />

    <Route
    path="/movies/:id"
    element={
      <ProtectedRoute>
        <MoviesDetails />
      </ProtectedRoute>
    }
    />
    </Routes>
    </BrowserRouter>
  )
}

export default App;