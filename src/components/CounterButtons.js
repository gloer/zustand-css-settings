import { useCounterStore } from "../store/counterStore";
export default function CounterButtons() {
    const count = useCounterStore((state) => state.count);
    const increment = useCounterStore((state) => state.increment);
    const decrement = useCounterStore((state) => state.decrement);
}