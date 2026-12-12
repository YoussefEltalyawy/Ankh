import prisma from "../lib/db";
import { Note } from "@/app/types";

async function getNotes(userId: string): Promise<Note[]> {
  try {
    return await prisma.note.findMany({
      where: { userId },
      select: { id: true, content: true },
    });
  } catch (err) {
    console.error("Error fetching notes:", err);
    throw new Error("Failed to fetch notes");
  }
}

export default getNotes;
