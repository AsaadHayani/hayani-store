interface RadioOrderProps {
  check1: boolean;
  onChange1: () => void;
  check2: boolean;
  onChange2: () => void;
}

const RadioOrder = ({
  check1,
  onChange1,
  check2,
  onChange2,
}: RadioOrderProps) => (
  <>
    <label className="text-center block ">Payment Method</label>
    <div className="flex items-center justify-evenly">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name="payment"
          value="cash"
          checked={check1}
          onChange={onChange1}
        />
        Cash
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name="payment"
          value="card"
          checked={check2}
          onChange={onChange2}
        />
        Card
      </label>
    </div>
  </>
);

export default RadioOrder;
