import { Clock } from "./_components/Clock";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 px-10 py-6">
      <h1 className="text-3xl font-bold">10. Hydration без расхождения текста</h1>
      <Clock />
    </div>
  );
}
