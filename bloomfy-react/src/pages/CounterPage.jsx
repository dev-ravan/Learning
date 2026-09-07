import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, incrementBy, decrementBy } from "../state/counter/counterSlice";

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
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(incrementBy(2))}
        >
          Increment By 2
        </button>
        <button
          className="p-3 bg-black text-white rounded-2xl"
          onClick={() => dispatch(decrementBy(2))}
        >
          Decrement By 2
        </button>
      </div>
    </>
  );
};

export default CounterPage;
