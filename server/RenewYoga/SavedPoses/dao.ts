import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function SavedPosesDao() {
  const findSavedPoses = (userId) =>
    model.find({ user: userId }).sort({ createdAt: -1 });
  const findSave = (userId, poseId) => model.findOne({ user: userId, poseId });
  const createSave = (save) => model.create({ ...save, _id: uuidv4() });
  const deleteSave = (userId, poseId) =>
    model.deleteOne({ user: userId, poseId });

  return { findSavedPoses, findSave, createSave, deleteSave };
}
