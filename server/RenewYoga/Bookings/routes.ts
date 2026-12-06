import BookingsDao from "./dao";
import ClassSessionsDao from "../ClassSessions/dao";

export default function BookingRoutes(app) {
  const dao = BookingsDao();
  const sessionsDao = ClassSessionsDao();

  // Returns the logged-in user if the URL's :userId is them, otherwise null
  const me = (req) => {
    const currentUser = req.session["currentUser"];
    return currentUser && currentUser._id === req.params.userId
      ? currentUser
      : null;
  };

  const findBookingsForUser = async (req, res) => {
    if (!me(req)) {
      res.sendStatus(403);
      return;
    }
    const bookings = await dao.findBookingsForStudent(req.params.userId);
    // Skip bookings whose class was deleted
    res.json(bookings.filter((booking) => booking.session));
  };

  const bookSession = async (req, res) => {
    const currentUser = me(req);
    if (!currentUser || currentUser.role !== "STUDENT") {
      res.sendStatus(403);
      return;
    }
    if (!currentUser.waiver?.signedAt) {
      res
        .status(400)
        .json({ message: "Please sign the liability waiver before booking." });
      return;
    }
    const { sessionId } = req.params;
    const session = await sessionsDao.findSessionById(sessionId);
    if (!session || session.status !== "SCHEDULED") {
      res.status(400).json({ message: "This class is not available." });
      return;
    }
    if (await dao.findBooking(currentUser._id, sessionId)) {
      res.status(400).json({ message: "You already booked this class." });
      return;
    }
    const bookedCount = await dao.countBookingsForSession(sessionId);
    if (bookedCount >= session.capacity) {
      res.status(400).json({ message: "Sorry, this class is full." });
      return;
    }
    const booking = await dao.createBooking(currentUser._id, sessionId);
    res.json(booking);
  };

  const cancelBooking = async (req, res) => {
    const currentUser = me(req);
    if (!currentUser) {
      res.sendStatus(403);
      return;
    }
    await dao.deleteBooking(currentUser._id, req.params.sessionId);
    res.sendStatus(200);
  };

  // The teacher who owns a class can see who booked it
  const findRoster = async (req, res) => {
    const currentUser = req.session["currentUser"];
    const session = await sessionsDao.findSessionById(req.params.sessionId);
    if (!currentUser || !session || session.teacher !== currentUser._id) {
      res.sendStatus(403);
      return;
    }
    res.json(await dao.findStudentsForSession(req.params.sessionId));
  };

  app.get("/api/users/:userId/bookings", findBookingsForUser);
  app.post("/api/users/:userId/bookings/:sessionId", bookSession);
  app.delete("/api/users/:userId/bookings/:sessionId", cancelBooking);
  app.get("/api/class-sessions/:sessionId/bookings", findRoster);
}
