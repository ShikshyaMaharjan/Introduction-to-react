import Header from './header';
import Footer from './footer';
function App() {
    return ( 
        <>
        <Header />
        <h1 style={{color:"lightcoral",backgroundColor:"lightgreen"}}>
            Hello, React</h1>;
        <div className="container">
            This is a container.
        </div>
    <h2>This is heading</h2>
    <Footer />
    </>
    );
}

export default App; //bacis structure ho