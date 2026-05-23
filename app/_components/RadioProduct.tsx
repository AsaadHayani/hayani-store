interface RadioProductProps {
  check1: boolean;
  onChange1: () => void;
  check2: boolean;
  onChange2: () => void;
}

const RadioProduct = ({
  check1,
  onChange1,
  check2,
  onChange2,
}: RadioProductProps) => (
  <>
    <label className="text-center block">Status:</label>
    <div className="flex items-center justify-evenly">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name="isSold"
          checked={check1}
          onChange={onChange1}
        />
        Sold
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name="isSold"
          checked={check2}
          onChange={onChange2}
        />
        Available
      </label>
    </div>
  </>
);

export default RadioProduct;
