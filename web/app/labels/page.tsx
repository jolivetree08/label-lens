import LabelsList from "./labels-list";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="mb-8 text-center text-4xl font-bold">Labels</h1>
      <LabelsList />
    </main>
  );
}
