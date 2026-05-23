"use client";
import { useState, useEffect } from "react";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Label,
  Input,
  Form,
  Loading,
  useQuery,
  useMutation,
  useQueryClient,
  toast,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import { useParams, useRouter } from "next/navigation";

interface UserProps {
  _id?: string;
  name?: string;
  email?: string;
}

const Page = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [form, setForm] = useState<UserProps>({
    name: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { data, isPending, isError } = useQuery({
    queryKey: [CONSTANTS.USERS, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.USERS}/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (data)
      setForm({
        name: data.name,
        email: data.email,
      });
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      return await axiosClient.put(`${CONSTANTS.USERS}/${id}`, form);
    },
    onSuccess: () => {
      toast.success("User updated successfully");
      queryClient.invalidateQueries({ queryKey: [CONSTANTS.USERS] });
      router.push("/dashboard/users");
    },
    onError: () => toast.error("Update failed"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate();
  };

  return (
    <Form handleSubmit={handleSubmit}>
      {isPending && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}

      <Label htmlFor="name" text="Full Name" />
      <Input
        name="name"
        type="text"
        placeholder="Full Name"
        value={form.name || ""}
        onChange={handleChange}
      />

      <Label htmlFor="email" text="Enter Email" />
      <Input
        name="email"
        type="email"
        placeholder="Enter Email"
        value={form.email || ""}
        onChange={handleChange}
      />

      <Button text="Update User" isPending={updateMutation.isPending} />
    </Form>
  );
};

export default Page;
