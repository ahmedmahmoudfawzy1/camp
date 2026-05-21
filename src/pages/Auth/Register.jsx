import React, { useRef } from "react";
import MainButton from "../../components/mainButton/MainButton";

export default function Register() {
  // querySelector(className , tagName , id)
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  function handelRegister() {
    fetch("https://api.codingarabic.online/api/auth/register", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        name: nameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current.value,
        password_confirmation: confirmPasswordRef.current.value,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
  }
  return (
    <div className="flex justify-center py-5 px-15">
      <form
        className="flex flex-col gap-3 w-full lg:w-[40%]"
        onSubmit={(e) => {
          e.preventDefault();
          handelRegister();
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="p-4 rounded-lg bg-white outline-0 border border-[#22222233] w-full"
          ref={nameRef}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="p-4 rounded-lg bg-white outline-0 border border-[#22222233] w-full"
          ref={emailRef}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="p-4 rounded-lg bg-white outline-0 border border-[#22222233] w-full"
          ref={passwordRef}
        />
        <input
          type="password"
          name="password_confirmation"
          placeholder="Confirm Password"
          className="p-4 rounded-lg bg-white outline-0 border border-[#22222233] w-full"
          ref={confirmPasswordRef}
        />
        <MainButton text="Sign Up" />
      </form>
    </div>
  );
}
