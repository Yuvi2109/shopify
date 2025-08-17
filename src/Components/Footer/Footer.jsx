import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.jpeg'

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer-logo">
            <img src={logo} alt="" style={{height:"60px"}} />
            <p>ShopKaro.com</p>
            <ul className="footer-links">
                <li>Home</li>
                <li>Product</li>
                <li>Office</li>
                <li>Company</li>
                <li>Contact</li>
            </ul>
            <div className="footer-social-icon">
                <div className="footer-icon-container">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu-SLOw6ExVrFiq1Q0HtsUDLHnqyZdzmxgD4n_HggMYiSCcBvQpWbsAcpprwZgCldUiW4&usqp=CAU" alt="" 
                    style={{height:"60px",width:"60px"}}/>
                </div>
                <div className="footer-icon-container">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw0QMb9bOoiocd-ia4ASbeitfkm4VkeHflRDg-NaHhn8IL9NqJYjkpLFAp5NpvP2xhHng&usqp=CAU" alt="" 
                    style={{height:"40px",width:"40px"}}/>   
                </div>
                <div className="footer-icon-container">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbpvtsn6YKxz50kqXzSnBA5m-AeBUAVIzlxO6XgQDeQzmY7t-Ys4ldWjT8D_dyLGjcTCI&usqp=CAU" alt=""
                    style={{height:"40px",width:"40px"}} />
                </div>
            </div>
        </div>
        <div className="footer-copy-right">
            <hr />
            <p>Copyright @ 2023 - ALL Right Reserved </p>
        </div>
      </div>
    </div>
  )
}

export default Footer
