// app/api/challenges.js
export async function GET() {
  return new Response(
    JSON.stringify([
      { id: 1, title: "Plant a Tree", points: 50 },
      { id: 2, title: "Help a Neighbor", points: 30 },
    ]),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
