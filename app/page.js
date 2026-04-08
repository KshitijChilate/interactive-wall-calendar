import InteractiveCalendar from "@/components/InteractiveCalendar";

export default function Home() {
  return (
    <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <InteractiveCalendar />
    </main>
  );
}
