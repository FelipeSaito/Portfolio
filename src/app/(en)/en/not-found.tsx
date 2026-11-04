import { NotFoundContent } from "@/components/pages/NotFound/NotFoundContent";

// 404 dentro do site em inglês (ex.: /en/projects/nope), com header e footer.
export default function NotFound() {
  return <NotFoundContent locale="en" />;
}
