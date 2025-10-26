// app/api/rewards.js
export async function GET() {
  return new Response(
    JSON.stringify([
      { id: 1, name: "Gift Card", cost: 100 },
      { id: 2, name: "T-Shirt", cost: 50 },
    ]),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
