import { NotFoundContent } from "@/components/pages/NotFound/NotFoundContent";

// 404 dentro do site em português (ex.: /projetos/nao-existe), com header e footer.
export default function NotFound() {
  return <NotFoundContent locale="pt" />;
}
