// demo seed data created using AI

import "dotenv/config";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import userModel from "../Users/model";
import sessionModel from "../ClassSessions/model";
import bookingModel from "../Bookings/model";
import reviewModel from "../Reviews/model";
import savedPoseModel from "../SavedPoses/model";
import { TEACHERS } from "./teachers";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/renew-yoga";
const POSE_API = "https://yoga-api-nzy4.onrender.com/v1/poses";

// ---------- Small helpers ----------
const DAY = 24 * 60 * 60 * 1000;
const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * DAY);
const randomInt = (min: number, max: number) =>
  min + Math.floor(Math.random() * (max - min + 1));
// Shuffle a copy of the list and take the first `count` items
const pickRandom = <T>(items: T[], count: number) =>
  [...items].sort(() => Math.random() - 0.5).slice(0, count);

// ---------- Teachers (from the live Meet Our Team page) ----------
const teachers = TEACHERS.map((teacher, index) => {
  const [firstName, lastName] = teacher.name.split(" ");
  const createdAt = daysAgo(400 - index * 10);
  return {
    _id: uuidv4(),
    username: firstName.toLowerCase(),
    password: "renew123",
    firstName,
    lastName,
    role: "TEACHER",
    title: teacher.role,
    bio: teacher.bio,
    image: teacher.image,
    createdAt,
    updatedAt: createdAt,
  };
});

// ---------- Students (all but Taylor have signed the waiver) ----------
const STUDENT_INFO = [
  {
    username: "alex",
    firstName: "Alex",
    lastName: "Rivera",
    phone: "978-555-0101",
    joinedDaysAgo: 120,
    contact: ["Maria Rivera", "978-555-0201"],
  },
  {
    username: "jordan",
    firstName: "Jordan",
    lastName: "Lee",
    phone: "978-555-0102",
    joinedDaysAgo: 95,
    contact: ["Chris Lee", "978-555-0202"],
  },
  {
    username: "sam",
    firstName: "Sam",
    lastName: "Patel",
    phone: "978-555-0103",
    joinedDaysAgo: 80,
    contact: ["Priya Patel", "978-555-0203"],
  },
  {
    username: "morgan",
    firstName: "Morgan",
    lastName: "Brooks",
    phone: "978-555-0104",
    joinedDaysAgo: 64,
    contact: ["Dana Brooks", "978-555-0204"],
  },
  {
    username: "casey",
    firstName: "Casey",
    lastName: "Kim",
    phone: "978-555-0105",
    joinedDaysAgo: 50,
    contact: ["Min Kim", "978-555-0205"],
  },
  {
    username: "riley",
    firstName: "Riley",
    lastName: "Santos",
    phone: "978-555-0106",
    joinedDaysAgo: 41,
    contact: ["Ana Santos", "978-555-0206"],
  },
  {
    username: "jamie",
    firstName: "Jamie",
    lastName: "Chen",
    phone: "978-555-0107",
    joinedDaysAgo: 30,
    contact: ["Wei Chen", "978-555-0207"],
  },
  {
    username: "taylor",
    firstName: "Taylor",
    lastName: "Nguyen",
    phone: "978-555-0108",
    joinedDaysAgo: 6,
    contact: null,
  },
];

const students = STUDENT_INFO.map((info) => {
  const createdAt = daysAgo(info.joinedDaysAgo);
  return {
    _id: uuidv4(),
    username: info.username,
    password: "student123",
    firstName: info.firstName,
    lastName: info.lastName,
    email: `${info.username}@example.com`,
    phone: info.phone,
    role: "STUDENT",
    ...(info.contact && {
      waiver: {
        signedAt: daysAgo(info.joinedDaysAgo - 1),
        emergencyContactName: info.contact[0],
        emergencyContactPhone: info.contact[1],
      },
    }),
    createdAt,
    updatedAt: createdAt,
  };
});

// ---------- Classes: last week plus the next two weeks ----------
// Real class names and lengths from the live Class Descriptions page; times are samples.
const DAILY_CLASSES = [
  { hour: 9, minute: 30, title: "Hot Power Yoga", durationMin: 75 },
  { hour: 12, minute: 0, title: "Inferno Hot Pilates", durationMin: 60 },
  { hour: 18, minute: 0, title: "Hot Power Hour", durationMin: 60 },
];
const EVENING_EXTRAS = [
  { title: "Sculpting Flow (Hot)", durationMin: 60 },
  { title: "Slow Flow and Restore", durationMin: 60 },
  { title: "Flow and Yin", durationMin: 75 },
];

const makeSessions = (teacherIds: string[]) => {
  const sessions: any[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let day = -7; day < 14; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    const classesToday = [
      ...DAILY_CLASSES,
      {
        hour: 19,
        minute: 30,
        ...EVENING_EXTRAS[(day + 21) % EVENING_EXTRAS.length],
      },
    ];

    classesToday.forEach((classInfo, index) => {
      const startsAt = new Date(date);
      startsAt.setHours(classInfo.hour, classInfo.minute);
      const createdAt = daysAgo(30);
      sessions.push({
        _id: uuidv4(),
        title: classInfo.title,
        startsAt,
        durationMin: classInfo.durationMin,
        capacity: 20,
        price: 27,
        teacher: teacherIds[((day + 7) * 4 + index) % teacherIds.length],
        status: "SCHEDULED",
        createdAt,
        updatedAt: createdAt,
      });
    });
  }
  return sessions;
};

// ---------- Bookings: 5-10 per student who signed the waiver ----------
const makeBookings = (sessions: any[], cancelledSession: any) => {
  const past = sessions.filter((session) => session.startsAt < now);
  const upcoming = sessions.filter(
    (session) => session.startsAt >= now && session.status === "SCHEDULED",
  );
  const bookings: any[] = [];

  const addBooking = (studentId: string, session: any) => {
    const createdAt = new Date(
      Math.min(session.startsAt.getTime() - 2 * DAY, now.getTime()),
    );
    bookings.push({
      _id: uuidv4(),
      student: studentId,
      session: session._id,
      createdAt,
      updatedAt: createdAt,
    });
  };

  students
    .filter((student) => student.waiver)
    .forEach((student) => {
      const total = randomInt(5, 10);
      const pastCount = randomInt(2, 4);
      pickRandom(past, pastCount).forEach((session) =>
        addBooking(student._id, session),
      );
      pickRandom(upcoming, total - pastCount).forEach((session) =>
        addBooking(student._id, session),
      );
    });

  // Alex also booked a class the studio later cancelled, to show "Cancelled by studio"
  addBooking(students[0]._id, cancelledSession);
  return bookings;
};

// ---------- Reviews: 2-3 per student, plus a few from teachers ----------
const REVIEW_TEXTS = [
  "Felt amazing after a long day at my desk. My lower back thanked me.",
  "Took me a few classes to get comfortable, but now it's one of my favorites.",
  "Great for opening up tight hips. I hold it a little longer every week.",
  "The heat makes this so much deeper. Breathe slowly and don't rush it.",
  "Tip: use a block if you can't reach the floor yet. It really helps your alignment.",
  "I used to dread this one and now I look forward to it. Progress!",
  "Such a calming pose. Perfect way to end a sweaty class.",
  "Harder than it looks! My legs were shaking, in a good way.",
  "My teacher's cue to keep the shoulders relaxed made a huge difference.",
  "Good stretch for runners. I do it after every long run now.",
  "Helps me focus on my breath when my mind is racing.",
  "Love how strong and grounded I feel holding this.",
  "Started with the modified version and finally did the full pose this week.",
  "Gentle on the body but you still feel it the next day.",
  "A must for anyone with tight shoulders from sitting all day.",
  "I remind students to keep breathing here. It's where the magic happens.",
  "One of the best poses for building balance and patience.",
  "Beautiful pose to practice slowly. Quality over depth.",
];

const makeReviews = (poses: any[]) => {
  const reviews: any[] = [];
  let textIndex = 0;

  const addReview = (authorId: string, pose: any) => {
    const createdAt = new Date(
      daysAgo(randomInt(1, 14)).getTime() - randomInt(0, 10) * 60 * 60 * 1000,
    );
    reviews.push({
      _id: uuidv4(),
      author: authorId,
      poseId: pose.id,
      poseName: pose.english_name,
      rating: randomInt(4, 5),
      text: REVIEW_TEXTS[textIndex % REVIEW_TEXTS.length],
      createdAt,
      updatedAt: createdAt,
    });
    textIndex++;
  };

  students.forEach((student) => {
    pickRandom(poses, randomInt(2, 3)).forEach((pose) =>
      addReview(student._id, pose),
    );
  });
  teachers.slice(0, 4).forEach((teacher) => {
    pickRandom(poses, 1).forEach((pose) => addReview(teacher._id, pose));
  });
  return reviews;
};

// ---------- Saved poses: 2-5 per student ----------
const makeSavedPoses = (poses: any[]) => {
  const saves: any[] = [];
  students.forEach((student) => {
    pickRandom(poses, randomInt(2, 5)).forEach((pose) => {
      const createdAt = daysAgo(randomInt(1, 20));
      saves.push({
        _id: uuidv4(),
        user: student._id,
        poseId: pose.id,
        poseName: pose.english_name,
        poseImage: pose.url_png,
        createdAt,
        updatedAt: createdAt,
      });
    });
  });
  return saves;
};

// ---------- Run it ----------
async function seed() {
  console.log(
    "Fetching poses from the pose API (the first request can take up to a minute)...",
  );
  const response = await fetch(POSE_API);
  if (!response.ok) {
    throw new Error(`Pose API returned ${response.status}`);
  }
  const poses = await response.json();

  await mongoose.connect(CONNECTION_STRING);
  await userModel.deleteMany({});
  await sessionModel.deleteMany({});
  await bookingModel.deleteMany({});
  await reviewModel.deleteMany({});
  await savedPoseModel.deleteMany({});

  const sessions = makeSessions(teachers.map((teacher) => teacher._id));

  // Cancel one evening class 3 days from now, so the "Cancelled" look shows up
  const cancelledSession = sessions.find(
    (session) =>
      session.startsAt > new Date(now.getTime() + 3 * DAY) &&
      session.startsAt.getHours() === 19,
  );
  cancelledSession.status = "CANCELLED";

  const bookings = makeBookings(sessions, cancelledSession);
  const reviews = makeReviews(poses);
  const savedPoses = makeSavedPoses(poses);

  // Insert straight into MongoDB so our own createdAt dates are kept
  await userModel.collection.insertMany([...teachers, ...students] as any[]);
  await sessionModel.collection.insertMany(sessions);
  await bookingModel.collection.insertMany(bookings);
  await reviewModel.collection.insertMany(reviews);
  await savedPoseModel.collection.insertMany(savedPoses);

  console.log(
    `Seeded ${teachers.length} teachers, ${students.length} students, ${sessions.length} classes, ` +
      `${bookings.length} bookings, ${reviews.length} reviews and ${savedPoses.length} saved poses.`,
  );
  console.log(
    "Logins: teachers use their first name + renew123 (e.g. maki), students use student123 (e.g. alex).",
  );
  console.log("Taylor (taylor / student123) has not signed the waiver.");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
