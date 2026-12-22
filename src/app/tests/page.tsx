import LensTest from "@/components/test/LensTest";

export const metadata = {
  title: "Tests de lentes — THE H BROS!",
};

export default function TestsPage() {
  return (
    <>
      <section className="mx-auto max-w-[1400px] px-5 pb-8 pt-16 md:px-10 md:pt-24">
        <h1 className="display text-6xl md:text-8xl">Tests de lentes</h1>
      </section>
      <LensTest />
    </>
  );
}
