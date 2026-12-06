import UsersDao from "./dao";

// Never send passwords back to the browser
const withoutPassword = (user) => {
  const { password, ...rest } = user.toObject ? user.toObject() : user;
  return rest;
};

// What other people are allowed to see: no email, phone or waiver
const publicProfile = (user) => ({
  _id: user._id,
  username: user.username,
  firstName: user.firstName,
  lastName: user.lastName,
  role: user.role,
  title: user.title,
  bio: user.bio,
  image: user.image,
});

// What a teacher can see about a student: public info plus contact details and waiver status
const studentForTeacher = (user) => ({
  ...publicProfile(user),
  email: user.email,
  phone: user.phone,
  waiverSignedAt: user.waiver?.signedAt,
});

export default function UserRoutes(app) {
  const dao = UsersDao();

  const signup = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ message: "Username and password are required" });
      return;
    }
    const existing = await dao.findUserByUsername(username);
    if (existing) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    const newUser = await dao.createUser(req.body);
    const currentUser = withoutPassword(newUser);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signin = async (req, res) => {
    const { username, password } = req.body;
    const user = await dao.findUserByCredentials(username, password);
    if (!user) {
      res.status(401).json({ message: "Incorrect username or password" });
      return;
    }
    const currentUser = withoutPassword(user);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signout = (req, res) => {
    req.session.destroy();
    res.sendStatus(200);
  };

  const profile = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(currentUser);
  };

  const findUsers = async (req, res) => {
    const { role } = req.query;
    const users = role
      ? await dao.findUsersByRole(role)
      : await dao.findAllUsers();
    res.json(users.map(publicProfile));
  };

  const findUserById = async (req, res) => {
    const user = await dao.findUserById(req.params.userId);
    if (!user) {
      res.sendStatus(404);
      return;
    }
    const currentUser = req.session["currentUser"];
    const isMe = currentUser && currentUser._id === user._id;
    const isTeacherViewingStudent =
      currentUser?.role === "TEACHER" && user.role === "STUDENT";
    res.json(
      isMe
        ? withoutPassword(user)
        : isTeacherViewingStudent
          ? studentForTeacher(user)
          : publicProfile(user),
    );
  };

  const updateUser = async (req, res) => {
    const { userId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser || currentUser._id !== userId) {
      res.sendStatus(403);
      return;
    }
    const { _id, username, role, password, waiver, ...updates } = req.body;
    await dao.updateUser(userId, updates);
    const updatedUser = withoutPassword(await dao.findUserById(userId));
    req.session["currentUser"] = updatedUser;
    res.json(updatedUser);
  };

  const signWaiver = async (req, res) => {
    const { userId } = req.params;
    const currentUser = req.session["currentUser"];
    if (
      !currentUser ||
      currentUser._id !== userId ||
      currentUser.role !== "STUDENT"
    ) {
      res.sendStatus(403);
      return;
    }
    const { emergencyContactName, emergencyContactPhone } = req.body;
    if (!emergencyContactName || !emergencyContactPhone) {
      res
        .status(400)
        .json({ message: "Emergency contact name and phone are required." });
      return;
    }
    await dao.updateUser(userId, {
      waiver: {
        signedAt: new Date(),
        emergencyContactName,
        emergencyContactPhone,
      },
    });
    const updatedUser = withoutPassword(await dao.findUserById(userId));
    req.session["currentUser"] = updatedUser;
    res.json(updatedUser);
  };

  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.post("/api/users/profile", profile);
  app.get("/api/users", findUsers);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.put("/api/users/:userId/waiver", signWaiver);
}
