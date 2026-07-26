"use client";

import { IUser } from "@/models/user.model";
import { RootState } from "@/redux/store";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaPaperPlane, FaUserCircle } from "react-icons/fa";
import { useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";

interface Message {
  sender: string;
  text: string;
}

function SupportChats() {
  const { userData } = useSelector((state: RootState) => state.user);
  const myId = String(userData?._id);
  const [users, setUsers] = useState<IUser[]>();
  const [activeUser, setActiveUser] = useState<IUser>();
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  if (!myId) {
    return (
      <div className=" min-h-screen flex items-center justify-center text-white bg-black">
        Loading....
      </div>
    );
  }
  useEffect(() => {
    const fetchChatUser = async () => {
      try {
        const result = await axios.get("/api/support/active-user");
        console.log(result.data);
        setUsers(result.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchChatUser();
  }, []);

  useEffect(() => {
    if (!activeUser) return;
    const fetchChatMessage = async () => {
      try {
        const result = await axios.post("/api/support/get", {
          withUserId: activeUser?._id,
        });

        setMessages(result.data);
      } catch (error: any) {
        console.log(error.response.data.message);
      }
    };
    fetchChatMessage();
  }, [activeUser]);

  const sendMessage = async () => {
    if (!text.trim() || !activeUser) return;
    try {
      const result = await axios.post("/api/support/send", {
        receiverId: activeUser._id,
        text,
      });
      setMessages((prev) => [
        ...prev,
        {
          sender: myId,
          text,
          createdAt: new Date(),
        },
      ]);
      setText("");
    } catch (error: any) {
      console.log(error.response.data.message);
    }
  };

  const getSuggestions = async () => {
    if (!messages.length || !activeUser || !userData?.role) return;

    const lastMessage = messages[messages.length - 1];

    setLoadingSuggestions(true);

    try {
      const result = await axios.post("/api/support/ai-suggestions", {
        message: lastMessage.text,
        role: userData.role,
        targetRole: activeUser.role,
      });
      setSuggestions(result.data.suggestions);
      setLoadingSuggestions(false);
    } catch (error) {
      console.log(error);
      setLoadingSuggestions(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 p-3 sm:p-6">
      <div className=" max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 h-[90vh]">
        <div className="bg-black/50 border border-white/20 p-4 overflow-y-auto rounded-2xl">
          <h2 className=" text-white font-semibold text-lg mb-4">
            Support Chat
          </h2>
          {userData?.role !== "admin" && (
            <p className=" text-yellow-50 bg-yellow-800 my-2 p-3 rounded-xl leading-relaxed text-xs mt-1">
              {userData?.role === "user" && (
                <>
                  Note : The Vendor's response may take 1-2 hours. In some
                  cases, you may recieve a reply sooner.
                </>
              )}
              {userData?.role === "vendor" && (
                <>
                  Note : The Admin's response may take 1-2 hours. In some cases,
                  you may recieve a reply sooner.
                </>
              )}
            </p>
          )}
          {users?.length === 0 ? (
            <p className=" text-gray-400 text-center text-sm">No User Found</p>
          ) : (
            <div className=" space-y-3 mt-3 overflow-y-auto">
              {users?.map((u, i) => (
                <div
                  key={i}
                  className={`flex items-center p-3 gap-3 rounded-xl cursor-pointer transition ${activeUser?._id === u?._id ? "bg-blue-600/20 border border-gray-500 shadow-lg" : "hover:bg-white/5 border border-transparent"}`}
                  onClick={() => setActiveUser(u)}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 flex items-center justify-center">
                    {u?.image ? (
                      <Image
                        src={u?.image}
                        alt={u?.name}
                        width={48}
                        height={48}
                        className=" object-cover"
                      />
                    ) : (
                      <FaUserCircle className=" text-gray-400 w-12 h-12" />
                    )}
                  </div>
                  <div className=" min-w-0 flex-1">
                    <p className=" text-white font-medium text-sm truncate">
                      {u?.name}
                    </p>
                    <p className=" text-gray-400 text-xs truncate">
                      {u?.role === "admin"
                        ? "Admin Support"
                        : u?.shopName || u?.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="md:col-span-2 bg-black/50 border border-white/20 rounded-2xl flex flex-col overflow-hidden">
          {!activeUser ? (
            <div className="flex flex-1 items-center justify-center text-gray-400">
              Select a chat to start conversation
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-4 overflow-y-auto p-4">
                {messages.map((msg, i) => {
                  const isMe = msg.sender === myId;
                  const avatarUser = isMe ? userData : activeUser;

                  return (
                    <div
                      key={i}
                      className={`flex items-end gap-3 ${
                        isMe ? "justify-end" : "justify-start"
                      }`}
                    >
                      {/* Avatar Left */}
                      {!isMe && (
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20">
                          {avatarUser?.image ? (
                            <Image
                              src={avatarUser.image}
                              alt="user"
                              width={36}
                              height={36}
                              className="object-cover"
                            />
                          ) : (
                            <FaUserCircle className="w-9 h-9 text-gray-400" />
                          )}
                        </div>
                      )}

                      {/* Message */}
                      <div
                        className={`max-w-[70%] px-4 py-2.5 text-sm rounded-2xl ${
                          isMe
                            ? "bg-blue-600 text-white rounded-br-sm"
                            : "bg-white/20 text-gray-200 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* Avatar Right */}
                      {isMe && (
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20">
                          {avatarUser?.image ? (
                            <Image
                              src={avatarUser.image}
                              alt="me"
                              width={36}
                              height={36}
                              className="object-cover"
                            />
                          ) : (
                            <FaUserCircle className="w-9 h-9 text-gray-400" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="px-4 pb-2">
                <button
                  className=" text-xs px-4 py-1.5 rounded-full bg-purple-600/20 text-purple-300 hover:bg-purple-600/30 transition border border-purple-500/30 disabled:opacity-50 z-50"
                  onClick={getSuggestions}
                  disabled={loadingSuggestions}
                >
                  {loadingSuggestions ? (
                    <ClipLoader size={20} color="white" />
                  ) : (
                    "  Get AI Suggestions"
                  )}
                </button>
              </div>
              {suggestions.length > 0 && (
                <div className="px-4 pb-2 flex gap-2 flex-wrap">
                  {suggestions.map((s, i) => (
                    <div
                      className="text-xs rounded-full px-3 py-1 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 transition text-blue-300"
                      onClick={() => setText(s)}
                      key={i}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
              <div className="p-3 border-t border-white/10 bg-black/60 flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  onChange={(e) => setText(e.target.value)}
                  value={text}
                  className="flex-1 bg-black/80 border border-white/20 rounded-full px-5 py-2.5 outline-none focus:border-blue-500 text-white"
                />
                <button
                  onClick={sendMessage}
                  disabled={!text.trim()}
                  className=" bg-blue-600 hover:bg-blue-700 rounded-full w-11 h-11 flex items-center justify-center disabled:opacity-50"
                >
                  <FaPaperPlane className=" text-white text-sm" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default SupportChats;
