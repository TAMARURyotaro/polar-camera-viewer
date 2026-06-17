export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold">
        Polar Camera Viewer
      </h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-10">0°</div>
        <div className="border p-10">45°</div>
        <div className="border p-10">90°</div>
        <div className="border p-10">135°</div>
      </div>
    </main>
  );
}
