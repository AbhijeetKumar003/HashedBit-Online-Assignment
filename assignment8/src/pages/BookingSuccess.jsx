import { useLocation, useNavigate } from "react-router-dom";

function BookingSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="page">
        <div className="container">
          <h1>No Booking Found</h1>
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container success">
        <h1>Seat Booked Successfully 🎉</h1>
        <p><b>Booking ID:</b> {state.bookingId}</p>
        <p><b>Name:</b> {state.name}</p>
        <p><b>Email:</b> {state.email}</p>
        <p><b>Mobile:</b> {state.mobile}</p>
      </div>
    </div>
  );
}

export default BookingSuccess;
