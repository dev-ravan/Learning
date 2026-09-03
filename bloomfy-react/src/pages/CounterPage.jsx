import { useSelector, useDispatch } from "react-redux";
import { increement, decreement, addedBy } from "../state/counter/counterSlice";

const CounterPage = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <>
      <div className="flex flex-col bg-pink-100 h-screen justify-center items-center py-6 space-y-7">
        <h1 className="font-bold text-5xl">Counter Page</h1>
        <h1 className="font-bold text-5xl">{count}</h1>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(increement())}
        >
          Increement
        </button>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(decreement())}
        >
          Decreement
        </button>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(addedBy(2))}
        >
          Add By 2
        </button>
      </div>
    </>
  );
};

export default CounterPage;
