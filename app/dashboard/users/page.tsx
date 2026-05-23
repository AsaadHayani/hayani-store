"use client";

import {
  axiosClient,
  CONSTANTS,
  Link,
  Loading,
  ModalDelCat,
  Title,
  Context,
  BtnRemove,
  useQuery,
  useMutation,
  toast,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import { SquarePen } from "lucide-react";
import { useContext, useState } from "react";

interface UserProps {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

const Page = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [user, setUser] = useState<{ _id: string; name: string } | null>(null);

  const { data, isPending, isError, refetch } = useQuery<UserProps[]>({
    queryKey: [CONSTANTS.USERS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.USERS);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.USERS}/${id}`),
    onSuccess: () => {
      toast.success("User deleted successfully");
      refetch();
    },
    onError: () => toast.error("Failed to delete user"),
  });

  const deleteAllMutation = useMutation({
    mutationFn: async () => await axiosClient.delete(CONSTANTS.USERS),
    onSuccess: () => {
      toast.success("All users deleted successfully");
      refetch();
    },
    onError: () => toast.error("Failed to delete users"),
  });

  const context = useContext(Context);
  const { globalSearch } = context!;
  const filteredUsers = data?.filter(({ name, email }: UserProps) =>
    globalSearch === ""
      ? true
      : name.toLowerCase().includes(globalSearch.toLowerCase()) ||
        email.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      <Title
        title="All Users"
        text="Delete All Users"
        disabled={data?.length === 0}
        handleDelete={deleteAllMutation.mutate}
      />
      {(isPending ||
        deleteMutation.isPending ||
        deleteAllMutation.isPending) && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}
      {isOpen && (
        <ModalDelCat
          name={user!.name}
          setIsOpen={setIsOpen}
          handleDelete={() => {
            setIsOpen(false);
            deleteMutation.mutate(user!._id);
          }}
        />
      )}

      <div className="overflow-x-auto w-full border-gradient rounded-md">
        <table className="w-full">
          <thead className="text-gradient border-b-2 border-gradient text-lg">
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {filteredUsers?.map(({ _id, name, email, role }: UserProps) => (
              <tr key={_id}>
                <td>{name}</td>
                <td className={role === "admin" ? "text-gradient" : ""}>
                  {email}
                </td>
                <td className="py-2 flex justify-center gap-4">
                  <Link
                    href={`/dashboard/edit-user/${_id}`}
                    style={{ borderRadius: 50, padding: 10 }}
                    className="bg-gradient my-btn text-white"
                  >
                    <SquarePen />
                  </Link>

                  {role !== "admin" && (
                    <BtnRemove
                      handleClick={() => {
                        setUser({ _id, name });
                        setIsOpen(true);
                      }}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Page;
