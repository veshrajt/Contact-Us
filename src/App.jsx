import './App.css';
import Header from "./components/header.jsx";
import ContactUs from "./components/Contact-Us.jsx";

function App() {
  return (
    <>
      <Header />

      <div className="container">
        <ContactUs />
      </div>
    </>
  );
}

export default App;