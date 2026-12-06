import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type User = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  role: "STUDENT" | "TEACHER";
  waiver?: {
    signedAt?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
  };
  title?: string;
  bio?: string[];
  image?: string;
  createdAt?: string;
  waiverSignedAt?: string;
};

export type NewUser = {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: "STUDENT" | "TEACHER";
};

export const signin = async (credentials: {
  username: string;
  password: string;
}) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/signin`,
    credentials,
  );
  return response.data as User;
};

export const signup = async (user: NewUser) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signup`, user);
  return response.data as User;
};

export const signout = async () => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signout`);
  return response.data;
};

export const profile = async () => {
  const response = await axiosWithCredentials.post(`${USERS_API}/profile`);
  return response.data as User;
};

export const findUserById = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}`);
  return response.data as User;
};

export const findTeachers = async () => {
  const response = await axiosWithCredentials.get(`${USERS_API}?role=TEACHER`);
  return response.data as User[];
};

export const updateUser = async (user: Partial<User> & { _id: string }) => {
  const response = await axiosWithCredentials.put(
    `${USERS_API}/${user._id}`,
    user,
  );
  return response.data as User;
};

export const signWaiver = async (
  userId: string,
  waiver: { emergencyContactName: string; emergencyContactPhone: string },
) => {
  const { data } = await axiosWithCredentials.put(
    `${USERS_API}/${userId}/waiver`,
    waiver,
  );
  return data as User;
};
