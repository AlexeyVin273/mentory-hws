import { SpinnerIcon } from "@phosphor-icons/react/ssr";

const LoadingCourse = () => {
  return (
    <div role="status" className="flex items-center gap-3">
      <SpinnerIcon aria-hidden="true" className="size-5 motion-safe:animate-spin" />
      <span>Загружаем курс…</span>
    </div>
  );
}

export default LoadingCourse;
