// app/api/config/route.ts - API configuration endpoint
export async function GET() {
  return Response.json({
    model: 'gpt-4o',
    modelDisplayName: 'GPT-4o'
  });
}
