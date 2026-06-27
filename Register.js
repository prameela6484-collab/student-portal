import { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: ""
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/students/register",
      form
    );

    alert("Registered Successfully");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <input
        placeholder="Course"
        onChange={(e) =>
          setForm({ ...form, course: e.target.value })
        }
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;