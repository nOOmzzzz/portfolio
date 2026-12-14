import { LanguageProvider } from "@/context/LanguageContext";
import { ConsoleShell } from "@/components/console/ConsoleShell";

export default function Home() {
  return (
    <LanguageProvider>
      <ConsoleShell />
    </LanguageProvider>
  );
}
