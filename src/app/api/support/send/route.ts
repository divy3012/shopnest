import { auth } from "@/auth";
import connectDb from "@/lib/connectDb";
import User from "@/models/user.model";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDb();
    const session = await auth();
    if (!session || !session.user?.id || !session.user?.email) {
      return NextResponse.json(
        { message: "Unauthoorized User" },
        { status: 400 },
      );
    }

    const senderId = session.user.id;
    const { receiverId, text } = await req.json();

    if (!receiverId || !text) {
      return NextResponse.json(
        { message: "Id and text required" },
        { status: 400 },
      );
    }

    const senderObjectId = new mongoose.Types.ObjectId(senderId);
    const recieverObjectId = new mongoose.Types.ObjectId(receiverId);

    await User.updateOne(
      {
        _id: senderObjectId,
        "chats.with": recieverObjectId,
      },
      {
        $push: {
          "chats.$.messages": {
            sender: senderObjectId,
            text,
            createdAt: new Date(),
          },
        },
      },
    );

    const senderHasChat = await User.findOne({
      _id: senderObjectId,
      "chats.with": recieverObjectId,
    });

    if (!senderHasChat) {
      await User.updateOne(
        { _id: senderObjectId },
        {
          $push: {
            chats: {
              with: recieverObjectId,
              messages: [
                { sender: senderObjectId, text, createdAt: new Date() },
              ],
            },
          },
        },
      );
    }

    await User.updateOne(
      {
        _id: recieverObjectId,
        "chats.with": senderObjectId,
      },
      {
        $push: {
          "chats.$.messages": {
            sender: senderObjectId,
            text,
            createdAt: new Date(),
          },
        },
      },
    );

    const recieverHasChat = await User.findOne({
      _id: recieverObjectId,
      "chats.with": senderObjectId,
    });

    if (!recieverHasChat) {
      await User.updateOne(
        { _id: recieverObjectId },
        {
          $push: {
            chats: {
              with: recieverObjectId,
              messages: [
                { sender: senderObjectId, text, createdAt: new Date() },
              ],
            },
          },
        },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { message: `send message error ${error}` },
      { status: 500 },
    );
  }
}
