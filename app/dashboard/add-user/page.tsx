"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import {
  CONSTANTS,
  axiosClient,
  Label,
  Input,
  Form,
  Button,
  useMutation,
  toast,
} from "@/app/exports";
import { useRouter } from "next/navigation";

interface UserFormProps {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const Page = () => {
  const router = useRouter();

  const [form, setForm] = useState<UserFormProps>({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { mutate, isPending } = useMutation({
    mutationFn: async (user: UserFormProps) => {
      const res = await axiosClient.post(CONSTANTS.USERS, user);
      return res.data;
    },
    onSuccess: () => {
      toast.success("User added successfully");
      setForm({ name: "", email: "", password: "", password_confirmation: "" });
      router.push("/dashboard/users");
    },
    onError: () => toast.error("Failed to add user"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(form);
  };

  return (
    <>
      <Form handleSubmit={handleSubmit}>
        <Label htmlFor="name" text="Full Name" />
        <Input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleFormChange}
        />

        <Label htmlFor="email" text="Enter Email" />
        <Input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleFormChange}
        />

        <Label htmlFor="password" text="Password" />
        <Input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleFormChange}
        />

        <Label htmlFor="password_confirmation" text="Confirm Password" />
        <Input
          type="password"
          name="password_confirmation"
          placeholder="Confirm Password"
          value={form.password_confirmation}
          onChange={handleFormChange}
        />

        <Button text="Add User" isPending={isPending} />
      </Form>
    </>
  );
};

export default Page;
