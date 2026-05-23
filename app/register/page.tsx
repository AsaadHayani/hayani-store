"use client";
import {
  COOKIES,
  axiosClient,
  Button,
  Input,
  useMutation,
  LayoutSign,
} from "@/app/exports";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify/unstyled";

interface FormSignProps {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const Page = () => {
  const [form, setForm] = useState<FormSignProps>({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [weakPass, setWeakPass] = useState<boolean>(false);
  const [mutchPass, setMutchPass] = useState(false);
  const [emailExists, setEmailExists] = useState<boolean>(false);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post("register", form);
      return data;
    },
    onSuccess: (data) => {
      COOKIES.set("Bearer", data.token, { path: "/" });
      window.location.href = "/dashboard";
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) setEmailExists(true);
      }
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.password.length < 8) return setWeakPass(true);
    if (form.password !== form.password_confirmation) return setMutchPass(true);

    mutate();
  };

  return (
    <LayoutSign handleSubmit={handleSubmit} isLogin={false}>
      <Input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleFormChange}
      />
      <Input
        type="email"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={handleFormChange}
      />
      {emailExists && (
        <p className="text-red-600 text-lg">Email already exists</p>
      )}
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
      <Input
        type="password"
        placeholder="Confirm Password"
        name="password_confirmation"
        value={form.password_confirmation}
        onChange={handleFormChange}
      />
      {mutchPass && (
        <p className="text-red-600 text-lg">Passwords do not match</p>
      )}
      <Button text="Register" isPending={isPending} />
    </LayoutSign>
  );
};

export default Page;
