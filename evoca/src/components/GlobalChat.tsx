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
  deleteDoc,
  arrayUnion,
  arrayRemove,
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

  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [selectedGroupUsers, setSelectedGroupUsers] = useState<string[]>([]);
  const [groupImageType, setGroupImageType] = useState<"initial" | "upload">(
    "initial",
  );
  const [groupBase64Image, setGroupBase64Image] = useState<string>("");

  const [stories, setStories] = useState<any[]>([]);
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [storyComment, setStoryComment] = useState("");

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

  useEffect(() => {
    if (!user) return;
    const timeLimit = Date.now() - 24 * 60 * 60 * 1000;

    const q = query(collection(db, "stories"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const activeStories = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }) as any)
        .filter((story) => {
          const createdAtMs = story.createdAt?.toDate
            ? story.createdAt.toDate().getTime()
            : Date.now();
          return createdAtMs > timeLimit;
        });
      setStories(activeStories);

      if (selectedStory) {
        const currentStillExists = activeStories.find(
          (s) => s.id === selectedStory.id,
        );
        if (!currentStillExists) setSelectedStory(null);
        else setSelectedStory(currentStillExists);
      }
    });
    return () => unsub();
  }, [user, selectedStory]);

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

  useEffect(() => {
    if (!user || !selectedContact) return;
    const chatId = selectedContact.isGroup
      ? selectedContact.uid
      : [user.uid, selectedContact.uid].sort().join("_");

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
    setTimeout(() => {
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    }, 100);
    return stream;
  };

  const startVideoCall = async () => {
    if (!user || !selectedContact || selectedContact.isGroup) return;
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

    onSnapshot(callRef, (snapshot) => {
      const data = snapshot.data();
      if (data?.status === "ended" || data?.status === "declined") endCall();
    });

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
    const chatId = selectedContact.isGroup
      ? selectedContact.uid
      : [user.uid, selectedContact.uid].sort().join("_");

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: newMessage,
      createdAt: serverTimestamp(),
      uid: user.uid,
      type: "text",
    });
    newMessage && setNewMessage("");
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          if (!user || !selectedContact) return;
          const chatId = selectedContact.isGroup
            ? selectedContact.uid
            : [user.uid, selectedContact.uid].sort().join("_");

          await addDoc(collection(db, "chats", chatId, "messages"), {
            audioUrl: base64Audio,
            createdAt: serverTimestamp(),
            uid: user.uid,
            type: "audio",
          });
        };
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const deleteMessage = async (messageId: string) => {
    if (!user || !selectedContact) return;
    const chatId = selectedContact.isGroup
      ? selectedContact.uid
      : [user.uid, selectedContact.uid].sort().join("_");

    try {
      await deleteDoc(doc(db, "chats", chatId, "messages", messageId));
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGroupBase64Image(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStoryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Img = reader.result as string;
      try {
        await addDoc(collection(db, "stories"), {
          imageUrl: base64Img,
          uid: user.uid,
          userDisplayName: user.displayName || "Անանուն",
          userPhoto: user.photoURL || "https://via.placeholder.com/40",
          createdAt: serverTimestamp(),
          likes: [],
          comments: [],
        });
      } catch (err) {
        console.error("Error adding story:", err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteStory = async (storyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Վստա՞հ եք, որ ուզում եք ջնջել այս Story-ն:")) return;
    try {
      await deleteDoc(doc(db, "stories", storyId));
      setSelectedStory(null);
    } catch (err) {
      console.error("Error deleting story:", err);
    }
  };

  const handleLikeStory = async (story: any) => {
    if (!user) return;
    const storyRef = doc(db, "stories", story.id);
    const hasLiked = story.likes?.includes(user.uid);

    await updateDoc(storyRef, {
      likes: hasLiked ? arrayRemove(user.uid) : arrayUnion(user.uid),
    });
  };

  const handleAddComment = async () => {
    if (!storyComment.trim() || !user || !selectedStory) return;
    const storyRef = doc(db, "stories", selectedStory.id);

    const newComment = {
      id: "comment_" + Date.now(),
      uid: user.uid,
      userName: user.displayName || "Անանուն",
      text: storyComment.trim(),
    };

    await updateDoc(storyRef, {
      comments: arrayUnion(newComment),
    });
    setStoryComment("");
  };

  const handleCreateGroup = async () => {
    if (!groupName.trim() || selectedGroupUsers.length === 0 || !user) return;
    const groupId = "group_" + Date.now();

    let finalPhoto = "";
    if (groupImageType === "initial") {
      const firstLetter = groupName.trim().charAt(0).toUpperCase();
      finalPhoto = `https://via.placeholder.com/100/6b21ff/ffffff?text=${encodeURIComponent(firstLetter)}`;
    } else {
      finalPhoto =
        groupBase64Image ||
        `https://via.placeholder.com/100/6b21ff/ffffff?text=G`;
    }

    const groupData = {
      uid: groupId,
      displayName: groupName,
      isGroup: true,
      createdBy: user.uid,
      members: [...selectedGroupUsers, user.uid],
      photoURL: finalPhoto,
    };

    await setDoc(doc(db, "users", groupId), groupData);
    setGroupName("");
    setSelectedGroupUsers([]);
    setGroupBase64Image("");
    setGroupImageType("initial");
    setIsGroupModalOpen(false);
  };

  const handleDeleteGroup = async (groupId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Վստա՞հ եք, որ ուզում եք ջնջել այս խումբը:")) return;
    try {
      await deleteDoc(doc(db, "users", groupId));
      if (selectedContact?.uid === groupId) {
        setView("contacts");
        setSelectedContact(null);
      }
    } catch (error) {
      console.error("Error deleting group:", error);
    }
  };

  const handleSelectUserForGroup = (uid: string) => {
    if (selectedGroupUsers.includes(uid)) {
      setSelectedGroupUsers(selectedGroupUsers.filter((id) => id !== uid));
    } else {
      setSelectedGroupUsers([...selectedGroupUsers, uid]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  const displayedContacts = contacts.filter((c) => {
    if (c.isGroup) {
      return c.members?.includes(user?.uid);
    }
    return true;
  });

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
        <div className="bg-white w-[350px] h-[550px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border relative">
          <div className="bg-[#6b21ff] p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              {view === "chat" && (
                <button onClick={() => setView("contacts")}>←</button>
              )}
              <span className="text-sm font-bold">
                {view === "chat" ? selectedContact?.displayName : "Կոնտակտներ"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {user && view === "contacts" && (
                <button
                  onClick={() => setIsGroupModalOpen(true)}
                  className="text-xl font-bold bg-white/20 w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/30"
                >
                  +
                </button>
              )}
              <button onClick={() => setIsOpen(false)} className="text-xl">
                &times;
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-50 flex flex-col">
            {user && view === "contacts" && (
              <div className="bg-white border-b p-2 flex gap-3 overflow-x-auto shrink-0 scrollbar-none">
                <label className="flex flex-col items-center justify-center shrink-0 cursor-pointer">
                  <div className="w-11 h-11 rounded-full bg-purple-50 border border-dashed border-purple-400 flex items-center justify-center text-purple-600 text-xs font-bold hover:bg-purple-100">
                    +
                  </div>
                  <span className="text-[10px] text-gray-500 mt-1">Story</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleStoryUpload}
                    className="hidden"
                  />
                </label>

                {stories.map((story) => (
                  <div
                    key={story.id}
                    onClick={() => setSelectedStory(story)}
                    className="flex flex-col items-center shrink-0 cursor-pointer"
                  >
                    <div className="p-[2px] rounded-full border-2 border-purple-600">
                      <img
                        src={story.userPhoto}
                        className="w-9 h-9 rounded-full object-cover"
                        alt=""
                      />
                    </div>
                    <span className="text-[10px] text-gray-600 mt-1 max-w-[50px] truncate">
                      {story.uid === user.uid ? "Իմը" : story.userDisplayName}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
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
                  {displayedContacts.length > 0 ? (
                    displayedContacts.map((contact) => (
                      <div
                        key={contact.uid}
                        onClick={() => {
                          setSelectedContact(contact);
                          setView("chat");
                        }}
                        className="flex items-center justify-between p-3 hover:bg-white rounded-xl cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              contact.photoURL ||
                              "https://via.placeholder.com/40"
                            }
                            className="w-10 h-10 rounded-full object-cover"
                            alt=""
                          />
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">
                              {contact.displayName}
                            </span>
                            {contact.isGroup && (
                              <span className="text-[10px] text-purple-600 font-bold">
                                Խումբ
                              </span>
                            )}
                          </div>
                        </div>
                        {contact.isGroup && contact.createdBy === user.uid && (
                          <button
                            onClick={(e) => handleDeleteGroup(contact.uid, e)}
                            className="text-red-500 hover:text-red-700 text-sm p-1"
                            title="Ջնջել խումբը"
                          >
                            🗑️
                          </button>
                        )}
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
                      className={`flex items-center gap-2 ${msg.uid === user.uid ? "justify-end" : "justify-start"}`}
                    >
                      {msg.uid === user.uid && (
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          className="text-red-500 hover:text-red-700 text-xs p-1"
                          title="Ջնջել"
                        >
                          🗑️
                        </button>
                      )}
                      <div
                        className={`max-w-[80%] p-2 rounded-xl text-sm ${msg.uid === user.uid ? "bg-[#6b21ff] text-white" : "bg-white border text-gray-800"}`}
                      >
                        {msg.type === "audio" ? (
                          <audio
                            src={msg.audioUrl}
                            controls
                            className="max-w-[180px] h-8"
                          />
                        ) : (
                          msg.text
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </div>

          {user && view === "chat" && (
            <div className="p-3 border-t flex gap-2 items-center">
              {!selectedContact?.isGroup && (
                <button
                  onClick={startVideoCall}
                  className="text-purple-600 text-lg"
                >
                  📹
                </button>
              )}
              {isRecording ? (
                <button
                  onClick={stopRecording}
                  className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center animate-pulse"
                >
                  ⏹️
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  className="text-purple-600 text-lg"
                >
                  🎙️
                </button>
              )}
              <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Գրել..."
                className="flex-1 bg-gray-100 p-2 rounded-lg outline-none text-sm"
                disabled={isRecording}
              />
              <button onClick={sendMessage} disabled={isRecording}>
                📩
              </button>
            </div>
          )}

          {isVideoOpen && (
            <div className="absolute inset-0 bg-slate-900 z-[4000] flex flex-col justify-between p-4">
              <div className="flex-1 relative bg-black rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 w-28 h-40 bg-gray-800 rounded-lg overflow-hidden border border-white/20 shadow-lg z-[4010]">
                  <video
                    ref={localVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex justify-center mt-4">
                <button
                  onClick={endCall}
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-full shadow-lg transition-all"
                >
                  Անջատել
                </button>
              </div>
            </div>
          )}

          {selectedStory && (
            <div className="absolute inset-0 bg-black/90 z-[3000] flex flex-col p-4 text-white">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <img
                    src={selectedStory.userPhoto}
                    className="w-8 h-8 rounded-full object-cover"
                    alt=""
                  />
                  <span className="text-xs font-bold">
                    {selectedStory.userDisplayName}
                  </span>
                </div>
                <div className="flex gap-2">
                  {selectedStory.uid === user?.uid && (
                    <button
                      onClick={(e) => handleDeleteStory(selectedStory.id, e)}
                      className="text-sm bg-red-600/50 p-1 px-2 rounded hover:bg-red-600"
                    >
                      🗑️
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedStory(null)}
                    className="text-xl font-bold"
                  >
                    &times;
                  </button>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center overflow-hidden rounded-xl bg-gray-900">
                <img
                  src={selectedStory.imageUrl}
                  className="max-w-full max-h-full object-contain"
                  alt=""
                />
              </div>

              <div className="flex items-center gap-2 my-2">
                <button
                  onClick={() => handleLikeStory(selectedStory)}
                  className="text-xl focus:scale-125 transition-transform"
                >
                  {selectedStory.likes?.includes(user?.uid) ? "❤️" : "🤍"}
                </button>
                <span className="text-xs font-semibold">
                  {selectedStory.likes?.length || 0} լայք
                </span>
              </div>

              <div className="h-24 overflow-y-auto space-y-1 bg-white/10 rounded-lg p-2 text-xs mb-2">
                {selectedStory.comments && selectedStory.comments.length > 0 ? (
                  selectedStory.comments.map((comm: any) => (
                    <div key={comm.id} className="border-b border-white/5 pb-1">
                      <span className="font-bold text-purple-300 mr-1">
                        {comm.userName}:
                      </span>
                      <span>{comm.text}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center text-[11px] mt-2">
                    Մեկնաբանություններ չկան
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Մեկնաբանել..."
                  value={storyComment}
                  onChange={(e) => setStoryComment(e.target.value)}
                  className="flex-1 bg-white/20 p-2 rounded-lg text-xs outline-none focus:bg-white/30"
                />
                <button
                  onClick={handleAddComment}
                  className="bg-purple-600 px-3 py-1 rounded-lg text-xs font-bold"
                >
                  Ուղարկել
                </button>
              </div>
            </div>
          )}

          {isGroupModalOpen && (
            <div className="absolute inset-0 bg-black/50 z-[2000] flex items-center justify-center p-4">
              <div className="bg-white w-full rounded-2xl p-4 flex flex-col max-h-[90%] overflow-y-auto">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-bold text-gray-800">
                    Ստեղծել Խումբ
                  </span>
                  <button
                    onClick={() => setIsGroupModalOpen(false)}
                    className="text-gray-500 text-lg"
                  >
                    &times;
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Խմբի անունը..."
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full border p-2 rounded-lg text-sm mb-3 outline-none focus:border-purple-500"
                />

                <div className="flex gap-4 mb-3 text-xs font-medium">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      name="imageType"
                      checked={groupImageType === "initial"}
                      onChange={() => setGroupImageType("initial")}
                      className="accent-purple-600"
                    />
                    Առաջին տառը/թիվը
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      name="imageType"
                      checked={groupImageType === "upload"}
                      onChange={() => setGroupImageType("upload")}
                      className="accent-purple-600"
                    />
                    Ներբեռնել նկար
                  </label>
                </div>

                {groupImageType === "upload" && (
                  <div className="mb-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="text-xs w-full text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                    {groupBase64Image && (
                      <img
                        src={groupBase64Image}
                        alt="Preview"
                        className="w-10 h-10 rounded-full mt-2 object-cover border"
                      />
                    )}
                  </div>
                )}

                <span className="text-xs font-bold text-gray-500 mb-2">
                  Ընտրել մասնակիցներին.
                </span>
                <div className="h-32 overflow-y-auto space-y-1 border rounded-lg p-2 mb-3 bg-gray-50">
                  {contacts
                    .filter((c) => !c.isGroup)
                    .map((contact) => (
                      <div
                        key={contact.uid}
                        onClick={() => handleSelectUserForGroup(contact.uid)}
                        className="flex items-center gap-2 p-2 hover:bg-white rounded-lg cursor-pointer text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={selectedGroupUsers.includes(contact.uid)}
                          onChange={() => {}}
                          className="accent-purple-600"
                        />
                        <span>{contact.displayName}</span>
                      </div>
                    ))}
                </div>

                <button
                  onClick={handleCreateGroup}
                  disabled={
                    !groupName.trim() || selectedGroupUsers.length === 0
                  }
                  className="w-full bg-[#6b21ff] text-white text-sm py-2 rounded-xl font-bold disabled:opacity-50"
                >
                  Ստեղծել
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalChat;
