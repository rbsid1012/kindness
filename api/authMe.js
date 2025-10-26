// app/api/authMe.js
export async function GET() {
  return new Response(
    JSON.stringify({
      full_name: "John Doe",
      profile_photo: "/default-avatar.png",
      college: "Demo College",
      total_points: 100,
      current_rank: "Beginner",
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
