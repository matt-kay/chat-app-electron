import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ConversationDTO, MessageDTO } from "../../shared/types";
import "./ChatPage.css";

const DEFAULT_SENDER = "me"; // demo identity

export function ChatPage() {
  const [conversations, setConversations] = useState<ConversationDTO[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const [newConvoTitle, setNewConvoTitle] = useState("");
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const endRef = useRef<HTMLDivElement | null>(null);

  const activeTitle = useMemo(
    () => conversations.find(c => c.id === activeId)?.title ?? "Chat",
    [conversations, activeId]
  );

  const visibleConvos = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(c => c.title.toLowerCase().includes(q));
  }, [conversations, search]);

  async function refreshConversations() {
    const list = await window.chatApi.listConversations();
    setConversations(list);
    if (!activeId && list[0]) setActiveId(list[0].id);
  }

  async function loadMessages(conversationId: string) {
    const list = await window.chatApi.listMessages(conversationId);
    setMessages(list);
    queueMicrotask(() => endRef.current?.scrollIntoView({ behavior: "smooth" }));
  }

  useEffect(() => {
    (async () => {
      setError(null);
      try {
        await refreshConversations();
      } catch (e: any) {
        setError(e?.message ?? "Failed to load conversations");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeId) loadMessages(activeId).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  async function onCreateConversation(e: React.FormEvent) {
    e.preventDefault();
    const title = newConvoTitle.trim();
    if (!title) return;

    setBusy(true);
    setError(null);
    try {
      const convo = await window.chatApi.createConversation(title);
      setNewConvoTitle("");
      await refreshConversations();
      setActiveId(convo.id);
    } catch (e: any) {
      setError(e?.message ?? "Failed to create chat");
    } finally {
      setBusy(false);
    }
  }

  async function onSend(e: React.FormEvent) {
    e.preventDefault();
    if (!activeId) return;
    const text = draft.trim();
    if (!text) return;

    setBusy(true);
    setError(null);
    setDraft("");

    try {
      await window.chatApi.sendMessage(activeId, DEFAULT_SENDER, text);
      await refreshConversations();
      await loadMessages(activeId);
    } catch (e: any) {
      setError(e?.message ?? "Failed to send message");
      setDraft(text);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wa-root">
      {/* Top app bar (WhatsApp-ish) */}
      <header className="wa-appbar">
        <div className="wa-appbarLeft">
          <div className="wa-logo">WhatsChat</div>
        </div>
        <div className="wa-appbarRight">
          <button className="wa-iconBtn" title="Refresh" onClick={() => refreshConversations()}>
            ⟳
          </button>
          <button className="wa-iconBtn" title="New chat" onClick={() => (document.getElementById("waNewChat") as HTMLInputElement | null)?.focus()}>
            ＋
          </button>
        </div>
      </header>

      {error && <div className="wa-error">{error}</div>}

      <div className="wa-shell">
        {/* Sidebar */}
        <aside className="wa-sidebar">
          <div className="wa-sidebarTop">
            <div className="wa-profile">
              <div className="wa-avatar">M</div>
              <div className="wa-profileMeta">
                <div className="wa-profileName">Mattosha</div>
                <div className="wa-profileSub">Local demo • DDD core</div>
              </div>
            </div>
          </div>

          <div className="wa-search">
            <input
              className="wa-searchInput"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search or start new chat"
            />
          </div>

          <form className="wa-newChat" onSubmit={onCreateConversation}>
            <input
              id="waNewChat"
              className="wa-newChatInput"
              value={newConvoTitle}
              onChange={e => setNewConvoTitle(e.target.value)}
              placeholder="New chat title…"
            />
            <button className="wa-newChatBtn" type="submit" disabled={!newConvoTitle.trim() || busy}>
              Create
            </button>
          </form>

          <div className="wa-chatList">
            {loading ? (
              <div className="wa-listEmpty">Loading chats…</div>
            ) : visibleConvos.length === 0 ? (
              <div className="wa-listEmpty">No chats yet. Create one above.</div>
            ) : (
              visibleConvos.map(c => (
                <button
                  key={c.id}
                  className={`wa-chatRow ${c.id === activeId ? "is-active" : ""}`}
                  onClick={() => setActiveId(c.id)}
                >
                  <div className="wa-chatAvatar">{initials(c.title)}</div>
                  <div className="wa-chatInfo">
                    <div className="wa-chatTopLine">
                      <div className="wa-chatTitle">{c.title}</div>
                      <div className="wa-chatTime">{formatClock(c.updatedAt)}</div>
                    </div>
                    <div className="wa-chatPreview">
                      Updated {formatRelativeTime(c.updatedAt)}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Chat pane */}
        <main className="wa-chat">
          <div className="wa-chatHeader">
            <div className="wa-chatHeaderLeft">
              <div className="wa-chatHeaderAvatar">{initials(activeTitle)}</div>
              <div className="wa-chatHeaderMeta">
                <div className="wa-chatHeaderTitle">{activeId ? activeTitle : "Select a chat"}</div>
                <div className="wa-chatHeaderSub">
                  {activeId ? `${messages.length} messages` : "Choose a conversation from the left"}
                </div>
              </div>
            </div>
            <div className="wa-chatHeaderRight">
              <button className="wa-iconBtn" title="Search in chat">⌕</button>
              <button className="wa-iconBtn" title="More">⋯</button>
            </div>
          </div>

          <div className="wa-wallpaper">
            {!activeId ? (
              <div className="wa-emptyChat">
                <div className="wa-emptyIcon">💬</div>
                <div className="wa-emptyTitle">Start chatting</div>
                <div className="wa-emptyText">
                  Create a chat on the left, then send your first message.
                </div>
              </div>
            ) : messages.length === 0 ? (
              <div className="wa-emptyChat">
                <div className="wa-emptyIcon">✨</div>
                <div className="wa-emptyTitle">No messages yet</div>
                <div className="wa-emptyText">Say hi 👋</div>
              </div>
            ) : (
              <div className="wa-messageStream">
                {messages.map(m => {
                  const mine = m.senderId === DEFAULT_SENDER;
                  return (
                    <div key={m.id} className={`wa-msgRow ${mine ? "is-mine" : ""}`}>
                      <div className={`wa-bubble ${mine ? "is-mine" : ""}`}>
                        <div className="wa-bubbleText">{m.text}</div>
                        <div className="wa-bubbleMeta">
                          <span>{formatClock(m.createdAt)}</span>
                          {mine && <span className="wa-ticks">✓✓</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={endRef} />
              </div>
            )}
          </div>

          <form className="wa-compose" onSubmit={onSend}>
            <button className="wa-emojiBtn" type="button" title="Emoji (demo)">😊</button>
            <input
              className="wa-composeInput"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder={activeId ? "Type a message" : "Select a chat first"}
              disabled={!activeId || busy}
            />
            <button className="wa-sendBtn" type="submit" disabled={!activeId || !draft.trim() || busy} title="Send">
              ➤
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

function initials(title: string) {
  const t = title.trim();
  if (!t) return "C";
  const parts = t.split(/\s+/).slice(0, 2);
  return parts.map(p => p[0]?.toUpperCase() ?? "").join("");
}

function formatClock(iso: string) {
  const d = new Date(iso);
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}

function formatRelativeTime(iso: string) {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const s = Math.max(0, Math.floor(diff / 1000));
  if (s < 10) return "just now";
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  return `${days}d ago`;
}
