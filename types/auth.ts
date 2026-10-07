export type Client = {
  id: string;
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  createdAt: string;
};

export type AuthSession = {
  token: string;
  client: Client;
};
