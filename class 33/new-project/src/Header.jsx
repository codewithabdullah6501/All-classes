import './App.css'

function Header() {
  return (
    <header className="head">
      <div className="header-wrapper">
        <div className="header-image">
          <img src="https://class-nine-sigma.vercel.app/images/ashreitech.png" alt="ashreitech logo" />
        </div>
        <div className="header-links">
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
    </header>
  )
}

export default Header