import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const SESSIONS_API = `${HTTP_SERVER}/api/class-sessions`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type ClassSession = {
  _id: string;
  title: string;
  startsAt: string;
  durationMin: number;
  capacity: number;
  price: number;
  teacher: { _id: string; firstName: string; lastName: string } | null;
  featuredPoseIds: number[];
  status: "SCHEDULED" | "CANCELLED";
};

export const findSessions = async (
  filters: { from?: string; teacher?: string; pose?: string | number } = {},
) => {
  const { data } = await axiosWithCredentials.get(SESSIONS_API, {
    params: filters,
  });
  return data as ClassSession[];
};

export const createSession = async (session: Partial<ClassSession>) => {
  const { data } = await axiosWithCredentials.post(SESSIONS_API, session);
  return data as ClassSession;
};

export const updateSession = async (
  session: Partial<ClassSession> & { _id: string },
) => {
  const { data } = await axiosWithCredentials.put(
    `${SESSIONS_API}/${session._id}`,
    session,
  );
  return data as ClassSession;
};

export const deleteSession = async (sessionId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${SESSIONS_API}/${sessionId}`,
  );
  return data;
};

export type Booking = {
  _id: string;
  student: string;
  session: ClassSession;
  createdAt: string;
};
export type RosterStudent = {
  _id: string;
  firstName: string;
  lastName: string;
};

export const findMyBookings = async (userId: string) => {
  const { data } = await axiosWithCredentials.get(
    `${USERS_API}/${userId}/bookings`,
  );
  return data as Booking[];
};

export const bookSession = async (userId: string, sessionId: string) => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/bookings/${sessionId}`,
  );
  return data;
};

export const cancelBooking = async (userId: string, sessionId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}/bookings/${sessionId}`,
  );
  return data;
};

export const findRoster = async (sessionId: string) => {
  const { data } = await axiosWithCredentials.get(
    `${SESSIONS_API}/${sessionId}/bookings`,
  );
  return data as RosterStudent[];
};
