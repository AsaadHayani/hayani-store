"use client";

import {
  axiosClient,
  ErrorMessage,
  CONSTANTS,
  Loading,
  useQuery,
} from "@/app/exports";

const Page = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: [CONSTANTS.STORE_DETAILS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.STORE_DETAILS);
      return data;
    },
  });

  const content = [
    { name: "Products", count: data?.products },
    { name: "Categories", count: data?.categories },
    { name: "Users", count: data?.users },
    { name: "My Orders", count: data?.orders },
  ];

  return (
    <>
      {isPending && <Loading />}
      {isError && <ErrorMessage />}

      <div className="my-grid text-center w-full border-gradient shadow-2xl rounded-full p-4">
        {content.map(({ name, count }) => (
          <h3 className="text-gradient text-xl font-bold" key={name}>
            {name} = {count}
          </h3>
        ))}
      </div>
    </>
  );
};

export default Page;
