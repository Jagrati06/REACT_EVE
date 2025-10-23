import React from "react";

function Form1() {
  return (
    <form>
      <h1>Registration Form</h1>
      
      <input type="text" placeholder="Enter Your First Name" />
      <br />
      <br />
      <input type="text" placeholder="Enter Your Last Name" />
      <br />
      <br />
      <input type="email" placeholder="Enter Your Email" />
      <br />
      <br />
      <input type="contact" placeholder="Enter Your Contact No" />
      <br />
      <br />
      <input type="password" placeholder="Enter Your Password" />
      <br />
      <br />
      <input type="address" placeholder="Enter Your Address" />
      <br />
      <br />

      <input type="radio" name="gender" value="Male" />

      <input type="radio" name="gender" value="Female" />

      <button>Submit</button>
    </form>
  );
}

export default Form1;
