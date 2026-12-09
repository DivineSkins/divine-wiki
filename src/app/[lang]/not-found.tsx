import { TrackNotFound } from "@/components/analytics";
import { NotFoundState } from "@/components/not-found-state";

export default function NotFound() {
  return (
    <>
      <TrackNotFound />
      <NotFoundState docsHref="/en/docs" homeHref="/" />
    </>
  );
}
