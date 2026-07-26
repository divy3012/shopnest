import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";

export async function GET() {
  try {
    await connectDb();
    const session = await auth();
  } catch (error) {}
}
