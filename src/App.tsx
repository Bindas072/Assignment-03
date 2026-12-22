
import BlogHome from "./Pages/BlogHome/BlogHome";
import Header from "./Components/Layout/Header/Header";
import Footer from "./Components/Layout/Footer/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      <Header />

      <main className="flex-1">
        <BlogHome />
      </main>

      <Footer /> 

    </div>
  );
}

export default App;
