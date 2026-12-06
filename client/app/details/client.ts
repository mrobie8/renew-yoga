import axios from "axios";
import type { Pose } from "../search/client";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const POSES_API = `${HTTP_SERVER}/api/poses`;
const REVIEWS_API = `${HTTP_SERVER}/api/reviews`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type Review = {
  _id: string;
  author: { _id: string; firstName: string; lastName: string } | null;
  poseId: number;
  poseName: string;
  rating: number;
  text: string;
  createdAt: string;
};

export type SavedPose = {
  _id: string;
  poseId: number;
  poseName: string;
  poseImage: string;
  createdAt: string;
};

// Reviews
export const findReviewsForPose = async (poseId: string | number) => {
  const { data } = await axiosWithCredentials.get(
    `${POSES_API}/${poseId}/reviews`,
  );
  return data as Review[];
};

export const createReview = async (pose: Pose, text: string) => {
  const { data } = await axiosWithCredentials.post(
    `${POSES_API}/${pose.id}/reviews`,
    {
      text,
      poseName: pose.english_name,
    },
  );
  return data as Review;
};

export const deleteReview = async (reviewId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${REVIEWS_API}/${reviewId}`,
  );
  return data;
};

export const findReviewsByUser = async (userId: string) => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}/${userId}/reviews`,
  );
  return data as Review[];
};

export const findRecentReviews = async () => {
  const { data } = await axiosWithCredentials.get(`${REVIEWS_API}/recent`);
  return data as Review[];
};

// Saved poses
export const findSavedPoses = async (userId: string) => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}/${userId}/saved-poses`,
  );
  return data as SavedPose[];
};

export const savePose = async (userId: string, pose: Pose) => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/saved-poses/${pose.id}`,
    {
      poseName: pose.english_name,
      poseImage: pose.url_png,
    },
  );
  return data;
};

export const unsavePose = async (userId: string, poseId: number) => {
  const { data } = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}/saved-poses/${poseId}`,
  );
  return data;
};
