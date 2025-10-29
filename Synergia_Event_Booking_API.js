import express from 'express';
const app=express();
const PORT=5001
app.use(express.json());
let bookings=[
    
  {
    id: 1,
    eventName: "React Workshop",
    customerName: "Alice Johnson",
    bookingDate: "2025-10-30",
    createdAt: "2025-10-25T10:15:00.000Z"
  },
  {
    id: 2,
    eventName: "Node.js Bootcamp",
    customerName: "Bob Smith",
    bookingDate: "2025-11-05",
    createdAt: "2025-10-26T09:45:00.000Z"
  },
  {
    id: 3,
    eventName: "AI Summit 2025",
    customerName: "Charlie Davis",
    bookingDate: "2025-12-01",
    createdAt: "2025-10-27T08:20:00.000Z"
  },
  {
    id: 4,
    eventName: "Express.js Advanced Training",
    customerName: "Diana Brown",
    bookingDate: "2025-11-12",
    createdAt: "2025-10-27T11:05:00.000Z"
  }
];


let bookingId=5;

app.get("/bookings", (req, res) => {
  if (bookings.length === 0) {
    return res.status(200).json({ message: "No bookings found yet." });
  }
  res.status(200).json({
    message: "Bookings fetched successfully.",
    count: bookings.length,
    data: bookings,
  });
});

// ✅ Get booking by ID
app.get("/bookings/:id", (req, res) => {
  const id = Number(req.params.id);
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  res.status(200).json({
    message: "Booking fetched successfully.",
    data: booking,
  });
});

// ✅ Create a new booking
app.post("/bookings", (req, res) => {
  const { eventName, customerName, bookingDate } = req.body;

  // Basic validation
  if (!eventName || !customerName || !bookingDate) {
    return res
      .status(400)
      .json({ message: "Please provide eventName, customerName, and bookingDate." });
  }

  const newBooking = {
    id: bookingId++,
    eventName,
    customerName,
    bookingDate,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);

  res.status(201).json({
    message: "Booking created successfully.",
    data: newBooking,
  });
});

// ✅ Update an existing booking
app.put("/bookings/:id", (req, res) => {
  const id = Number(req.params.id);
  const { eventName, customerName, bookingDate } = req.body;

  const bookingIndex = bookings.findIndex((b) => b.id === id);

  if (bookingIndex === -1) {
    return res.status(404).json({ message: "Booking not found." });
  }

  // Keep existing values if not provided
  const updatedBooking = {
    ...bookings[bookingIndex],
    eventName: eventName || bookings[bookingIndex].eventName,
    customerName: customerName || bookings[bookingIndex].customerName,
    bookingDate: bookingDate || bookings[bookingIndex].bookingDate,
    updatedAt: new Date().toISOString(),
  };

  bookings[bookingIndex] = updatedBooking;

  res.status(200).json({
    message: "Booking updated successfully.",
    data: updatedBooking,
  });
});

// ✅ Delete a booking
app.delete("/bookings/:id", (req, res) => {
  const id = Number(req.params.id);
  const bookingIndex = bookings.findIndex((b) => b.id === id);

  if (bookingIndex === -1) {
    return res.status(404).json({ message: "Booking not found." });
  }

  const deletedBooking = bookings.splice(bookingIndex, 1);

  res.status(200).json({
    message: "Booking deleted successfully.",
    deleted: deletedBooking[0],
  });
});

// ------------------- SERVER ------------------- //

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});