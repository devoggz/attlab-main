export type StaffUser = {
  id: string;
  name: string;
  email: string;
  role: "STAFF" | "ADMIN";
};

export type StaffSession = {
  token: string;
  staff: StaffUser;
};
