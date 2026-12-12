"use server";
import { getCurrentUser } from "../lib/auth-utils";
import prisma from "../lib/db";

async function deleteNote(noteId: string) {
  const user = await getCurrentUser();

  try {
    await prisma.note.delete({
      where: { id: noteId, userId: user.id },
    });
  } catch (err) {
    console.error("Error deleting note:", err);
    throw new Error("Failed to delete note");
  }
}

export default deleteNote;
