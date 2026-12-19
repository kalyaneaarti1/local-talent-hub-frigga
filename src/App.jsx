import { BrowserRouter, Routes, Route } from "react-router-dom";
import SelectRole from "./Frontend/SelectRole";
import UserRegistration from "./Frontend/UserRegistration";
import Login from "./Frontend/Login";
import ArtistRegistration from "./Frontend/ArtistRegistration";
import ArtistProfile from "./Frontend/ArtistProfile";
import UserDashboard from "./Frontend/UserDashboard";
import ViewProfile from "./Frontend/ViewProfile";
import BookArtist from "./Frontend/BookArtist";
import UserProfile from './Frontend/UserProfile';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SelectRole />} />
        <Route path="/register" element={<UserRegistration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/artistregister" element={<ArtistRegistration />} />
        <Route path="/artistprofile" element={<ArtistProfile />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/userdashboard" element={<UserDashboard />} /> {/* 👈 ही ओळ जोडल्याने दोन्ही पाथ काम करतील */}
        <Route path="/viewprofile" element={<ViewProfile />} />
        <Route path="/bookartist" element={<BookArtist />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;