import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed by{' '}
        <Link to="/about" className="footer-link">
          Lucas Mello
        </Link>
      </p>
    </footer>
  )
}

export default Footer