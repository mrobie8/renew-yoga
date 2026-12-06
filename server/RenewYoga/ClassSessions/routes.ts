import ClassSessionsDao from "./dao";

export default function ClassSessionRoutes(app) {
  const dao = ClassSessionsDao();

  const findSessions = async (req, res) => {
    const { from, teacher } = req.query;
    const sessions = await dao.findSessions({ from, teacher });
    res.json(sessions);
  };

  const findSessionById = async (req, res) => {
    const session = await dao.findSessionById(req.params.sessionId);
    if (!session) {
      res.sendStatus(404);
      return;
    }
    res.json(session);
  };

  const createSession = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser || currentUser.role !== "TEACHER") {
      res.sendStatus(403);
      return;
    }
    const newSession = await dao.createSession({
      ...req.body,
      teacher: currentUser._id,
    });
    res.json(newSession);
  };

  // Only the teacher who owns a session can change or delete it
  const isOwner = async (req) => {
    const currentUser = req.session["currentUser"];
    const session = await dao.findSessionById(req.params.sessionId);
    return currentUser && session && session.teacher === currentUser._id;
  };

  const updateSession = async (req, res) => {
    if (!(await isOwner(req))) {
      res.sendStatus(403);
      return;
    }
    const { _id, teacher, ...updates } = req.body;
    await dao.updateSession(req.params.sessionId, updates);
    res.json(await dao.findSessionById(req.params.sessionId));
  };

  const deleteSession = async (req, res) => {
    if (!(await isOwner(req))) {
      res.sendStatus(403);
      return;
    }
    await dao.deleteSession(req.params.sessionId);
    res.sendStatus(200);
  };

  app.get("/api/class-sessions", findSessions);
  app.get("/api/class-sessions/:sessionId", findSessionById);
  app.post("/api/class-sessions", createSession);
  app.put("/api/class-sessions/:sessionId", updateSession);
  app.delete("/api/class-sessions/:sessionId", deleteSession);
}
