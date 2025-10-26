// app/api/donations.js
export async function GET() {
  return new Response(
    JSON.stringify([
      { id: 1, cause: "Tree Plantation", amount: 100 },
      { id: 2, cause: "School Supplies", amount: 50 },
    ]),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
