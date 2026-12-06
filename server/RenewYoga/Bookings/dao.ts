import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function BookingsDao() {
  const findBookingsForStudent = (studentId) =>
    model
      .find({ student: studentId })
      .populate({
        path: "session",
        populate: { path: "teacher", select: "firstName lastName" },
      });

  const findStudentsForSession = async (sessionId) => {
    const bookings = await model
      .find({ session: sessionId })
      .populate("student", "firstName lastName");
    return bookings.map((booking) => booking.student);
  };

  const countBookingsForSession = (sessionId) =>
    model.countDocuments({ session: sessionId });
  const findBooking = (studentId, sessionId) =>
    model.findOne({ student: studentId, session: sessionId });
  const createBooking = (studentId, sessionId) =>
    model.create({ _id: uuidv4(), student: studentId, session: sessionId });
  const deleteBooking = (studentId, sessionId) =>
    model.deleteOne({ student: studentId, session: sessionId });

  return {
    findBookingsForStudent,
    findStudentsForSession,
    countBookingsForSession,
    findBooking,
    createBooking,
    deleteBooking,
  };
}
