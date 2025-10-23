import React from "react";

function Form1() {
  return (
    <form className="text-blue-500">
      <h1 className="text-amber-900" >Registration Form</h1>

      <label htmlFor="f-name">First Name:</label>
      <input type="text" placeholder="Enter Your First Name" id="f-name" />
      <br />
      <br />

      <label htmlFor="l-name">Last Name:</label>
      <input type="text" placeholder="Enter Your Last Name" id="l-name" />
      <br />
      <br />

      <label htmlFor="email">Email:</label>
      <input type="email" placeholder="Enter Your Email" id="email" />
      <br />
      <br />

      <label htmlFor="contact">Contact:</label>
      <input type="tel" placeholder="Enter Your Contact No" id="contact" />
      <br />
      <br />

      <label htmlFor="password">Password:</label>
      <input type="password" placeholder="Enter Your Password" id="password" />
      <br />
      <br />

      <label htmlFor="address">Address:</label>
      <input type="text" placeholder="Enter Your Address" id="address" />
      <br />
      <br />

      <label>Gender:</label>

      <input type="radio" name="gender" id="male" value="Male" />
      <label htmlFor="male">Male</label>

      <input type="radio" name="gender" id="female" value="Female" />
      <label htmlFor="female">Female</label>
      <br />
      <br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form1;
