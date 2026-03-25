import Game1 from "@/components/Game1";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center gap-6 pt-8 pb-10">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-black sm:text-5xl">
          Selamat Datang!
        </h1>
      </div>

      <Game1 />
    </main>
  );
}
