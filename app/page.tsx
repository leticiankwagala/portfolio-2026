export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-6xl font-bold tracking-tighter">
        Hi, I'm Leticia
      </h1>
      <p className="mt-4 text-xl text-muted-foreground">
        Building high-performance web experiences for you.
      </p>
      
      {/* This is where your Bento Grid will go later */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-5xl">
        <div className="h-40 bg-secondary rounded-3xl p-6 border border-border">Project 1</div>
        <div className="h-40 bg-secondary rounded-3xl p-6 border border-border">Project 2</div>
        <div className="h-40 bg-secondary rounded-3xl p-6 border border-border">About Me</div>
      </div>
    </main>
  );
}