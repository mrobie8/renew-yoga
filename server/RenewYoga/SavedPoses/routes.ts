import SavedPosesDao from "./dao";

export default function SavedPoseRoutes(app) {
  const dao = SavedPosesDao();

  // returns the logged-in user if the URL's :userId is them, otherwise null
  const me = (req) => {
    const currentUser = req.session["currentUser"];
    return currentUser && currentUser._id === req.params.userId
      ? currentUser
      : null;
  };

  const findSavedPoses = async (req, res) => {
    res.json(await dao.findSavedPoses(req.params.userId));
  };

  const savePose = async (req, res) => {
    const currentUser = me(req);
    if (!currentUser) {
      res.sendStatus(403);
      return;
    }
    const poseId = Number(req.params.poseId);
    if (await dao.findSave(currentUser._id, poseId)) {
      res.sendStatus(200);
      return;
    }
    const { poseName, poseImage } = req.body;
    res.json(
      await dao.createSave({
        user: currentUser._id,
        poseId,
        poseName,
        poseImage,
      }),
    );
  };

  const unsavePose = async (req, res) => {
    const currentUser = me(req);
    if (!currentUser) {
      res.sendStatus(403);
      return;
    }
    await dao.deleteSave(currentUser._id, Number(req.params.poseId));
    res.sendStatus(200);
  };

  app.get("/api/users/:userId/saved-poses", findSavedPoses);
  app.post("/api/users/:userId/saved-poses/:poseId", savePose);
  app.delete("/api/users/:userId/saved-poses/:poseId", unsavePose);
}
