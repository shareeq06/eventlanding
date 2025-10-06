import React from "react";
import Header from "./components/header";
import About from "./components/about";
import Speakers from "./components/speakers";
import Schedule from "./components/schedule";
import CallToAction from "./components/calltoaction";
import Footer from "./components/footer";

function App() {
    return (
        <div>
            <Header />
            <About />
            <Speakers />
            <Schedule />
            <CallToAction />
            <Footer />
        </div>
    );
}

export default App;