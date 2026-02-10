import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const submit = () => {
    navigate("/success", {
      state: {
        ...form,
        bookingId: Math.floor(Math.random() * 100000)
      }
    });
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Book Your Seat</h1>

        <div className="form">
          <input
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            placeholder="Mobile"
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
          />

          <button onClick={submit}>Submit</button>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;
