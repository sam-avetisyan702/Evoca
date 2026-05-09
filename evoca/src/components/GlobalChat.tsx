import React, { useState, useEffect } from "react";
import { db, auth } from "../firebaseConfig";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const GlobalChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((u) => setUser(u));

    const q = query(collection(db, "messages"), orderBy("createdAt", "asc"));
    const unsubscribeChat = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubscribeAuth();
      unsubscribeChat();
    };
  }, []);

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    await addDoc(collection(db, "messages"), {
      text: newMessage,
      createdAt: serverTimestamp(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL,
    });
    setNewMessage("");
  };

  const deleteMessage = async (id: string, msgUid: string) => {
    if (user?.uid === msgUid) {
      await deleteDoc(doc(db, "messages", id));
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#6b21ff] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#5516d6] transition-all flex items-center gap-2"
        >
          Chat
          <span className="w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
        </button>
      ) : (
        <div className="bg-white w-[350px] h-[500px] rounded-2xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden">
          <div className="bg-[#6b21ff] p-4 text-white flex justify-between items-center">
            {user ? (
              <div className="flex items-center gap-2">
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-9 h-9 rounded-full border-2 border-white/50"
                />
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold leading-none">
                    {user.displayName}
                  </span>
                  <button
                    onClick={() => signOut(auth)}
                    className="text-[10px] opacity-70 text-left hover:underline"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <span className="text-sm font-medium">Global Chat</span>
            )}
            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl hover:opacity-70"
            >
              &times;
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3">
            {!user ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
                <p className="text-sm text-gray-500">
                  Մուտք գործեք խոսելու համար
                </p>
                <button
                  onClick={handleGoogleLogin}
                  className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition-all shadow-sm"
                >
                  <img
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                    width="18"
                    alt="google"
                  />
                  Sign in with Google
                </button>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.uid === user.uid ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-2.5 rounded-2xl text-sm relative group shadow-sm ${
                      msg.uid === user.uid
                        ? "bg-[#6b21ff] text-white rounded-br-none"
                        : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                    {msg.uid === user.uid && (
                      <button
                        onClick={() => deleteMessage(msg.id, msg.uid)}
                        className="opacity-0 group-hover:opacity-100 absolute -top-2 -left-2 bg-red-500 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center transition-opacity"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                  <span className="text-[9px] text-gray-400 mt-1 mx-1">
                    {msg.displayName}
                  </span>
                </div>
              ))
            )}
          </div>

          {user && (
            <form
              onSubmit={sendMessage}
              className="p-4 border-t border-gray-100 flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Գրել հաղորդագրություն..."
                className="flex-1 bg-gray-50 px-3 py-2 rounded-xl outline-none text-sm border border-transparent focus:border-purple-200"
              />
              <button
                type="submit"
                className="text-[#6b21ff] p-1 hover:scale-110 transition-transform"
              >
                <svg
                  className="w-6 h-6 rotate-90"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalChat;
