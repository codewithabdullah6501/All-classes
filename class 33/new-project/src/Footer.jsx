import './App.css'

function Footer() {
  return (
    <footer className="foot">
      <div className="footer-wrapper">
        <div className="footer-image">
          <img src="https://class-nine-sigma.vercel.app/images/ashreitech.png" alt="ashreitech logo" />
        </div>
        <div className="footer-links">
          <nav>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer