import DeskPanel from "../../components/DeskPanel";

export const metadata = {
  title: "Studio desk",
  robots: { index: false, follow: false },
};

export default function DeskPage() {
  return (
    <div className="page">
      <div className="wrap">
        <DeskPanel />
      </div>
    </div>
  );
}
