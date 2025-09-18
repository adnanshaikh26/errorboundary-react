import './App.css';


const navStyle = {
  background: '#4F8A8B',
  padding: '1rem',
  color: 'white',
};
const asideStyle = {
  background: '#FBD46D',
  padding: '1rem',
  minWidth: '150px',
};
const mainStyle = {
  background: '#F76B8A',
  padding: '1rem',
  flex: 1,
};
const footerStyle = {
  background: '#24305E',
  padding: '1rem',
  color: 'white',
  textAlign: 'center',
};
const layoutStyle = {
  display: 'flex',
  minHeight: '80vh',
};

function App() {
  null.show()
  const clickHandler =()=>{
    console.log("Clicked")
  }
  return (
    <div className="App">
      <nav style={navStyle} onClick={clickHandler}>Navigation</nav>
      <div style={layoutStyle}>
        <aside style={asideStyle}>Aside</aside>
        <main style={mainStyle}>Main Content</main>
      </div>
      <footer style={footerStyle}>Footer</footer>
    </div>
  );
}

export default App;
