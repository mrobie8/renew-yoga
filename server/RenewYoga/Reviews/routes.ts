import ReviewsDao from "./dao";

export default function ReviewRoutes(app) {
  const dao = ReviewsDao();

  const findReviewsForPose = async (req, res) => {
    res.json(await dao.findReviewsForPose(Number(req.params.poseId)));
  };

  const createReview = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { text, poseName } = req.body;
    if (!text?.trim()) {
      res
        .status(400)
        .json({ message: "Please write a few words for your review." });
      return;
    }
    const review = await dao.createReview({
      author: currentUser._id,
      poseId: Number(req.params.poseId),
      poseName,
      text: text.trim(),
    });
    res.json(await dao.findReviewById(review._id));
  };

  const deleteReview = async (req, res) => {
    const currentUser = req.session["currentUser"];
    const review = await dao.findReviewById(req.params.reviewId);
    if (!currentUser || !review || review.author?._id !== currentUser._id) {
      res.sendStatus(403);
      return;
    }
    await dao.deleteReview(req.params.reviewId);
    res.sendStatus(200);
  };

  const findReviewsByUser = async (req, res) => {
    res.json(await dao.findReviewsByAuthor(req.params.userId));
  };

  const findRecentReviews = async (req, res) => {
    res.json(await dao.findRecentReviews(3));
  };

  app.get("/api/poses/:poseId/reviews", findReviewsForPose);
  app.post("/api/poses/:poseId/reviews", createReview);
  app.delete("/api/reviews/:reviewId", deleteReview);
  app.get("/api/users/:userId/reviews", findReviewsByUser);
  app.get("/api/reviews/recent", findRecentReviews);
}
