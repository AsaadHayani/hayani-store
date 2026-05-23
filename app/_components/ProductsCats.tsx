import { useQuery, axiosClient, CONSTANTS } from "@/app/exports";

interface ProductProps {
  _id: string;
  name: string;
  price: number;
  image: { url: string };
  category: {
    _id: string;
    name: string;
  };
}

interface ProductsCatsProps {
  setSelectedCategory: (e: string) => void;
  selectedCategory: string;
  products: ProductProps[];
}

const ProductsCats = ({
  setSelectedCategory,
  selectedCategory,
  products,
}: ProductsCatsProps) => {
  const { data } = useQuery<{ _id: string; name: string }[]>({
    queryKey: [CONSTANTS.CATEGORIES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.CATEGORIES);
      return data;
    },
  });

  return (
    <div className="flex justify-center gap-4 flex-wrap">
      <div
        style={{ borderRadius: 50 }}
        className={`my-btn
          ${
            selectedCategory === "all"
              ? "bg-gradient text-white"
              : "border-gradient"
          }
        `}
        onClick={() => setSelectedCategory("all")}
      >
        All ({products.length})
      </div>
      {data?.map(({ _id, name }: { _id: string; name: string }) => {
        const count = products.filter(
          (p: ProductProps) => p.category?._id === _id
        ).length;

        return (
          <div
            key={_id}
            onClick={() => setSelectedCategory(_id)}
            style={{ borderRadius: 50 }}
            className={`my-btn
              ${
                selectedCategory === _id
                  ? "bg-gradient text-white"
                  : "border-gradient"
              }
            `}
          >
            {`${name} (${count})`}
          </div>
        );
      })}
    </div>
  );
};

export default ProductsCats;
