import { Footer } from "./Footer";
import { Floaters } from "./Floaters";
import { Header } from "./Header";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#0B2E2C", background: "#FBF8F3", position: "relative", overflowX: "clip" }}>
      <div className="progress" />
      <Header />
      {children}
      <Footer />
      <Floaters />
    </div>
  );
}
