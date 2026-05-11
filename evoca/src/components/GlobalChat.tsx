import React, { useState, useEffect, useRef } from "react";
import { db, auth } from "../firebaseConfig";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  doc,
  serverTimestamp,
  where,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const GlobalChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [user, setUser] = useState<any>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [view, setView] = useState<"contacts" | "chat">("contacts");
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [contacts, setContacts] = useState<any[]>([]);
  const [callId, setCallId] = useState<string | null>(null);
  const [incomingCall, setIncomingCall] = useState<any>(null);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnection = useRef<RTCPeerConnection | null>(null);
  const localStream = useRef<MediaStream | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const ringtoneRef = useRef<HTMLAudioElement | null>(null);

  const servers: RTCConfiguration = {
    iceServers: [
      {
        urls: [
          "stun:stun1.l.google.com:19302",
          "stun:stun2.l.google.com:19302",
        ],
      },
    ],
    iceCandidatePoolSize: 10,
  };

  useEffect(() => {
    ringtoneRef.current = new Audio(
      "https://assets.mixkit.co/active_storage/sfx/1359/1359-preview.mp3",
    );
    ringtoneRef.current.loop = true;
  }, []);

  // Auth listener — only handles auth, nothing else
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged(async (u) => {
      setUser(u);
      if (u) {
        const userRef = doc(db, "users", u.uid);
        await setDoc(
          userRef,
          {
            uid: u.uid,
            displayName: u.displayName || "Անանուն",
            photoURL: u.photoURL || "",
            isOnline: true,
            lastSeen: serverTimestamp(),
          },
          { merge: true },
        );
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Contacts listener — separate useEffect, triggered when user changes
  useEffect(() => {
    if (!user) {
      setContacts([]);
      return;
    }

    const q = collection(db, "users");
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const allUsers = snapshot.docs
          .map((d) => d.data())
          .filter((c) => c.uid !== user.uid);
        setContacts(allUsers);
      },
      (error) => {
        console.error("Firestore error (contacts):", error);
      },
    );
    return () => unsub();
  }, [user]);

  // Incoming calls listener
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "calls"),
      where("to", "==", user.uid),
      where("status", "==", "pending"),
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const callDoc = snapshot.docs[0];
          setIncomingCall({ id: callDoc.id, ...callDoc.data() });
          ringtoneRef.current?.play().catch(() => {});
        } else {
          setIncomingCall(null);
          ringtoneRef.current?.pause();
          if (ringtoneRef.current) ringtoneRef.current.currentTime = 0;
        }
      },
      (error) => {
        console.error("Firestore error (calls):", error);
      },
    );
    return () => unsub();
  }, [user]);

  // Messages listener
  useEffect(() => {
    if (!user || !selectedContact) return;
    const chatId = [user.uid, selectedContact.uid].sort().join("_");
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc"),
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        setMessages(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (error) => {
        console.error("Firestore error (messages):", error);
      },
    );
    return () => unsub();
  }, [user, selectedContact]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const initPeerConnection = () => {
    peerConnection.current?.close();
    peerConnection.current = new RTCPeerConnection(servers);
    return peerConnection.current;
  };

  const getLocalStream = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    localStream.current = stream;
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }
    return stream;
  };

  const startVideoCall = async () => {
    if (!user || !selectedContact) return;
    setIsVideoOpen(true);
    const stream = await getLocalStream();
    const pc = initPeerConnection();
    stream.getTracks().forEach((track) => pc.addTrack(track, stream));

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    const callRef = doc(collection(db, "calls"));
    setCallId(callRef.id);

    // ICE candidates — caller side
    const callerCandidatesCollection = collection(callRef, "callerCandidates");
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        addDoc(callerCandidatesCollection, event.candidate.toJSON());
      }
    };

    const offerDescription = await pc.createOffer();
    await pc.setLocalDescription(offerDescription);

    await setDoc(callRef, {
      offer: { sdp: offerDescription.sdp, type: offerDescription.type },
      from: user.uid,
      to: selectedContact.uid,
      fromName: user.displayName,
      status: "pending",
    });

    onSnapshot(callRef, async (snapshot) => {
      const data = snapshot.data();
      if (!pc.currentRemoteDescription && data?.answer) {
        await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
      }
      if (data?.status === "ended" || data?.status === "declined") endCall();
    });

    // Listen for callee ICE candidates
    onSnapshot(collection(callRef, "calleeCandidates"), (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
          const candidate = new RTCIceCandidate(change.doc.data());
          pc.addIceCandidate(candidate).catch(console.error);
        }
      });
    });
  };

  const answerCall = async () => {
    if (!incomingCall || !user) return;
    ringtoneRef.current?.pause();
    setIsVideoOpen(true);
    const stream = await getLocalStream();
    const pc = initPeerConnection();
    stream.getTracks().forEach((track) => pc.addTrack(track, stream));

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    const callRef = doc(db, "calls", incomingCall.id);

    // ICE candidates — callee side
    const calleeCandidatesCollection = collection(callRef, "calleeCandidates");
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        addDoc(calleeCandidatesCollection, event.candidate.toJSON());
      }
    };

    await pc.setRemoteDescription(
      new RTCSessionDescription(incomingCall.offer),
    );
    const answerDescription = await pc.createAnswer();
    await pc.setLocalDescription(answerDescription);

    await updateDoc(callRef, {
      answer: { sdp: answerDescription.sdp, type: answerDescription.type },
      status: "active",
    });

    // Listen for caller ICE candidates
    onSnapshot(collection(callRef, "callerCandidates"), (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
          const candidate = new RTCIceCandidate(change.doc.data());
          pc.addIceCandidate(candidate).catch(console.error);
        }
      });
    });

    setCallId(incomingCall.id);
    setIncomingCall(null);
  };

  const declineCall = async () => {
    if (!incomingCall) return;
    ringtoneRef.current?.pause();
    await updateDoc(doc(db, "calls", incomingCall.id), { status: "declined" });
    setIncomingCall(null);
  };

  const endCall = async () => {
    if (callId) {
      await updateDoc(doc(db, "calls", callId), { status: "ended" });
    }
    ringtoneRef.current?.pause();
    localStream.current?.getTracks().forEach((t) => t.stop());
    peerConnection.current?.close();
    setIsVideoOpen(false);
    setCallId(null);
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !user || !selectedContact) return;
    const chatId = [user.uid, selectedContact.uid].sort().join("_");
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: newMessage,
      createdAt: serverTimestamp(),
      uid: user.uid,
    });
    setNewMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999]">
      {incomingCall && !isVideoOpen && (
        <div className="mb-3 bg-white rounded-2xl shadow-2xl p-4 w-[280px] border border-purple-100 animate-bounce">
          <p className="text-sm font-bold text-gray-800">📞 Մուտքային զանգ</p>
          <p className="text-xs text-gray-500 mb-3">{incomingCall.fromName}</p>
          <div className="flex gap-2">
            <button
              onClick={answerCall}
              className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm"
            >
              Պատասխանել
            </button>
            <button
              onClick={declineCall}
              className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm"
            >
              Մերժել
            </button>
          </div>
        </div>
      )}

      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#6b21ff] text-white px-6 py-3 rounded-full shadow-lg"
        >
          Chat
        </button>
      ) : (
        <div className="bg-white w-[350px] h-[550px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border">
          <div className="bg-[#6b21ff] p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              {view === "chat" && (
                <button onClick={() => setView("contacts")}>←</button>
              )}
              <span className="text-sm font-bold">
                {view === "chat" ? selectedContact?.displayName : "Կոնտակտներ"}
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-xl">
              &times;
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-50">
            {!user ? (
              <div className="h-full flex items-center justify-center p-6">
                <button
                  onClick={handleGoogleLogin}
                  className="bg-white border p-3 rounded-xl flex items-center gap-2 shadow-sm"
                >
                  Մուտք Google-ով
                </button>
              </div>
            ) : view === "contacts" ? (
              <div className="p-2 space-y-1">
                {contacts.length > 0 ? (
                  contacts.map((contact) => (
                    <div
                      key={contact.uid}
                      onClick={() => {
                        setSelectedContact(contact);
                        setView("chat");
                      }}
                      className="flex items-center gap-3 p-3 hover:bg-white rounded-xl cursor-pointer"
                    >
                      <img
                        src={
                          contact.photoURL || "https://via.placeholder.com/40"
                        }
                        className="w-10 h-10 rounded-full"
                        alt=""
                      />
                      <span className="text-sm font-medium">
                        {contact.displayName}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-400 mt-10 text-sm">
                    Ուրիշ օգտատերեր չեն գտնվել
                  </p>
                )}
              </div>
            ) : (
              <div className="p-4 space-y-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.uid === user.uid ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-2 rounded-xl text-sm ${msg.uid === user.uid ? "bg-[#6b21ff] text-white" : "bg-white border"}`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {user && view === "chat" && (
            <div className="p-3 border-t flex gap-2 items-center">
              <button onClick={startVideoCall} className="text-purple-600">
                📹
              </button>
              <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Գրել..."
                className="flex-1 bg-gray-100 p-2 rounded-lg outline-none text-sm"
              />
              <button onClick={sendMessage}>📩</button>
            </div>
          )}

          {isVideoOpen && (
            <div className="absolute inset-0 bg-black z-[1000] flex flex-col">
              <video
                ref={remoteVideoRef}
                className="flex-1 bg-gray-900 object-cover"
                autoPlay
                playsInline
              />
              <video
                ref={localVideoRef}
                className="absolute top-4 right-4 w-24 h-32 object-cover rounded-lg border-2 border-white/50"
                autoPlay
                playsInline
                muted
              />
              <button
                onClick={endCall}
                className="bg-red-600 p-4 m-4 rounded-full text-white self-center"
              >
                Անջատել
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalChat;
