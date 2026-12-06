import axios from "axios";

const POSE_API = "https://yoga-api-nzy4.onrender.com/v1";

export type Pose = {
  id: number;
  english_name: string;
  sanskrit_name_adapted: string;
  sanskrit_name: string;
  translation_name: string;
  pose_description: string;
  pose_benefits: string;
  url_svg: string;
  url_png: string;
};

// keep full pose list after the first request, so later searches are faster
let allPoses: Pose[] | null = null;

export const findAllPoses = async () => {
  if (!allPoses) {
    const response = await axios.get(`${POSE_API}/poses`);
    allPoses = response.data as Pose[];
  }
  return allPoses;
};

export const searchPoses = async (criteria: string) => {
  const poses = await findAllPoses();
  const text = criteria.trim().toLowerCase();
  return poses.filter(
    (pose) =>
      pose.english_name.toLowerCase().includes(text) ||
      pose.sanskrit_name_adapted.toLowerCase().includes(text) ||
      pose.translation_name.toLowerCase().includes(text),
  );
};

export const findPoseById = async (poseId: string) => {
  const response = await axios.get(`${POSE_API}/poses`, {
    params: { id: poseId },
  });
  return response.data as Pose;
};
