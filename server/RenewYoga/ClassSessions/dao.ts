import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function ClassSessionsDao() {
  const findSessions = ({ from, teacher }) => {
    const filter: any = {};
    if (from) filter.startsAt = { $gte: new Date(from) };
    if (teacher) filter.teacher = teacher;
    return model
      .find(filter)
      .sort({ startsAt: 1 })
      .populate("teacher", "firstName lastName");
  };
  const findSessionById = (sessionId) => model.findById(sessionId);
  const createSession = (session) =>
    model.create({ ...session, _id: uuidv4() });
  const updateSession = (sessionId, session) =>
    model.updateOne({ _id: sessionId }, { $set: session });
  const deleteSession = (sessionId) => model.deleteOne({ _id: sessionId });

  return {
    findSessions,
    findSessionById,
    createSession,
    updateSession,
    deleteSession,
  };
}
