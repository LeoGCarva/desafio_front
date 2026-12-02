import { useState, type ChangeEvent } from "react";
import * as zod from "zod";

type DataType = {
  email: string;
  name: string;
  password: string;
  repeatPass: string;
};

// _reactName: "onSubmit"
// _targetInst: null
// bubbles: true
// cancelable: true
// currentTarget: null
// defaultPrevented: true
// eventPhase: 3
// isDefaultPrevented: function functionThatReturnsTrue()
// isPropagationStopped: function functionThatReturnsFalse()
// isTrusted: true
// nativeEvent: submit { target: form, isTrusted: true, submitter: button, … }
// submitter: <button type="submit">
// target: <form>
// timeStamp: 53232
// type: "submit"

function validarEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

export default function SignupForm() {
  const [values, setValues] = useState<DataType>({
    email: "",
    name: "",
    password: "",
    repeatPass: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { value } = e.target;
    setValues({ ...values, [e.target.name]: [value]});
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const {email, name, password, repeatPass} = values;

    console.log(email)
    console.log(validarEmail(values.email))
  
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input
        type="text"
        placeholder="E-mail"
        name="email"
        onChange={handleChange}
      />
      <label htmlFor="name">Name</label>
      <input
        type="text"
        placeholder="Name"
        name="name"
        onChange={handleChange}
      />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        placeholder="Password"
        name="password"
        onChange={handleChange}
      />
      <label htmlFor="repeatPass">Repeat Password</label>
      <input
        type="password"
        placeholder="Repeat Password"
        name="repeatPass"
        onChange={handleChange}
      />

      <button type="submit">Sign-Up</button>
    </form>
  );
}
