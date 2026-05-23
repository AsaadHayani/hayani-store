"use client";
import {
  COOKIES,
  Input,
  Button,
  axiosClient,
  useMutation,
  LayoutSign,
} from "@/app/exports";
import axios from "axios";
import { ChangeEvent, useState } from "react";

interface FormState {
  email: string;
  password: string;
}

const Page = () => {
  const [form, setForm] = useState<FormState>({
    email: "asaad@gmail.com",
    password: "12345678",
  });
  const [existEmail, setExistEmail] = useState<boolean>(false);
  const [weakPass, setWeakPass] = useState<boolean>(false);

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post("login", form);
      return data;
    },
    onSuccess: (data) => {
      COOKIES.set("Bearer", data.token);
      window.location.href = "/dashboard";
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) setExistEmail(true);
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password.length < 8) return setWeakPass(true);

    mutate();
  };

  return (
    <LayoutSign handleSubmit={handleSubmit}>
      <Input
        type="email"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={handleFormChange}
      />
      {existEmail && <p className="text-red-600 text-lg">Email not found</p>}
      <Input
        type="password"
        placeholder="Password"
        name="password"
        value={form.password}
        onChange={handleFormChange}
      />
      {weakPass && (
        <p className="text-red-600 text-lg">
          Password must be at least 8 characters
        </p>
      )}
      <Button text="Login" isPending={isPending} />
    </LayoutSign>
  );
};

export default Page;
