export function Backdrop() {
  return (
    <div
      data-glisse-backdrop=""
      aria-hidden="true"
      className="fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(60rem 40rem at 10% 0%, #4f46e5 0%, transparent 60%), radial-gradient(50rem 40rem at 100% 100%, #c026d3 0%, transparent 55%), radial-gradient(40rem 30rem at 50% 50%, #0ea5e9 0%, transparent 60%), #0b0b14",
      }}
    />
  );
}
