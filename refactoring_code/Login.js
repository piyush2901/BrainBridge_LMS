import logo from "./logo.jpg";
import googleicon from "./googleicon.png";
import appleicon from "./appleicon.png";
import facebookicon from "./facebookicon.png";
import "./login.css";
import {Link} from "react-router-dom";

export function Login() {
  return (
    <div>
      <div className='logo-container'>
        <img className='logo-style' src={logo} alt='no_image' />
      </div>
      <form className='login-container-parent'>
        <div className='login-container'>
          <h2 className='login-txt'>Sign in to your account</h2>

          <div className='loginview-style-parent'>
            <a
              href='www.google.com'
              target='_blank'
              className='loginview-style'>
              <p>Student</p>
            </a>
            <a
              href='www.google.com'
              target='_blank'
              className='loginview-style'>
              <p>Instructor/Admin</p>
            </a>
          </div>
          <label className='txt1'>Email</label>
          <input
            type='text'
            placeholder='mail@mail.com'
            name='name'
            className='input'
          />
          <a href='www.google.com' target='_blank' className='recover1'>
            Reset Email?
          </a>
          <label className='txt2'>Password</label>
          <input
            type='password'
            placeholder='6digits'
            name='password'
            className='input'
          />

          <a href='www.google.com' target='_blank' className='recover2'>
            Forgotten Password?
          </a>

          <div className='checkbox'>
            <input type='checkbox' />
            Remember me
          </div>
          <button className='login-btn'>
            <div>Login</div>
          </button>
          <div className='or'>
            <p>----------------------Or----------------------</p>
          </div>

          <div className='alt-login'>
            <a href='https://www.google.com' target='_blank' className='glink'>
              {" "}
              <div className='Google'>
                <img className='google-style' src={googleicon} alt='no_image' />
                <p className='g-text'>Continue with Google</p>
              </div>
            </a>
            <a href='https://www.google.com' target='_blank' className='glink'>
              {" "}
              <div className='Apple'>
                <img className='apple-style' src={appleicon} alt='no_image' />
                <p className='a-text'>Continue with Apple</p>
              </div>
            </a>
            <a href='https://www.google.com' target='_blank' className='glink'>
              {" "}
              <div className='Facebook'>
                <img
                  className='facebook-style'
                  src={facebookicon}
                  alt='no_image'
                />
                <p className='f-text'>Continue with Facebook</p>
              </div>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
