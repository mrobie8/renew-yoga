import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function ReviewsDao() {
  const withAuthor = (query) => query.populate("author", "firstName lastName");

  const findReviewsForPose = (poseId) =>
    withAuthor(model.find({ poseId }).sort({ createdAt: -1 }));
  const findReviewsByAuthor = (authorId) =>
    model.find({ author: authorId }).sort({ createdAt: -1 });
  const findRecentReviews = (limit) =>
    withAuthor(model.find().sort({ createdAt: -1 }).limit(limit));
  const findReviewById = (reviewId) => withAuthor(model.findById(reviewId));
  const createReview = (review) => model.create({ ...review, _id: uuidv4() });
  const deleteReview = (reviewId) => model.deleteOne({ _id: reviewId });

  return {
    findReviewsForPose,
    findReviewsByAuthor,
    findRecentReviews,
    findReviewById,
    createReview,
    deleteReview,
  };
}
