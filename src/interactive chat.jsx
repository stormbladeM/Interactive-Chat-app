import { useState } from "react";

const currentser = {
  image: {
    png: "./avatars/image-juliusomo.png",
    webp: "./images/avatars/image-juliusomo.webp",
  },
  username: "juliusomo",
};

const initialComments = [
  {
    id: 1,
    content:
      "Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.",
    createdAt: "1 month ago",
    score: 12,
    user: {
      image: {
        png: "./avatars/image-amyrobson.png",
        webp: "../images/avatars/image-amyrobson.webp",
      },
      username: "amyrobson",
    },
    replies: [],
  },
  {
    id: 2,
    content:
      "Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!",
    createdAt: "2 weeks ago",
    score: 5,
    user: {
      image: {
        png: "./avatars/image-maxblagun.png",
        webp: "./images/avatars/image-maxblagun.webp",
      },
      username: "maxblagun",
    },
    replies: [
      {
        id: 3,
        content:
          "If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.",
        createdAt: "1 week ago",
        score: 4,
        replyingTo: "maxblagun",
        user: {
          image: {
            png: "./avatars/image-ramsesmiron.png",
            webp: "./images/avatars/image-ramsesmiron.webp",
          },
          username: "ramsesmiron",
        },
      },

      {
        id: 4,
        content:
          "I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.",
        createdAt: "2 days ago",
        score: 2,
        replyingTo: "ramsesmiron",
        user: {
          image: {
            png: "./public/avatars/image-juliusomo.png",
            webp: "../avatars/image-amyrobson.webp",
          },
          username: "juliusomo",
        },
      },
    ],
  },
];
export default function InteractiveChat() {
  return (
    <div className="container">
      <ChatMessageBox />
    </div>
  );
}
function ChatMessageBox() {
  const [comments, setComments] = useState(initialComments);
  const [currentUser, setCurrentUser] = useState(currentser);
  function handleAddReply(newReply, parentId) {
    setComments((prevComments) =>
      prevComments.map((comment) =>
        comment.id === parentId
          ? { ...comment, replies: [...comment.replies, newReply] }
          : comment
      )
    );
  }
  return (
    <>
      <div className="message-container">
        {comments.map((comment) => (
          <MessageContent
            comment={comment}
            key={comment.id}
            currentUser={currentUser}
            onaddReply={handleAddReply}
          />
        ))}
      </div>
    </>
  );
}
function Button({
  onClick,
  children,
  color,
  backgroundColor,
  padding,
  borderRadius,
  icon,
}) {
  const Style = {
    background: backgroundColor,
    border: "none",
    color: color,
    padding: padding,
    borderRadius: borderRadius,
    dispay: "flex",
    alignItems: "center",
    gap: "5px",
    cursor: "pointer",
  };
  return (
    <button onClick={onClick} style={Style}>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          boxSizing: "border-box",
        }}
      >
        {icon && <img src={icon} alt="icon" className="icon" />}
        {children}
      </span>
    </button>
  );
}
function MessageContent({ comment, currentUser, onaddReply }) {
  const [isOpen, setIsOpen] = useState(false);
  function handleClick() {
    setIsOpen(!isOpen);
  }
  return (
    <>
      <div className="new">
        <div className="btn">bolly</div>
        <div className="mini">
          <div className="info">
            <img src={comment.user.image.png} className="image" />
            <h4>{comment.user.username}</h4>
            <p>{comment.createdAt}</p>
            <span className="reply">
              {currentUser.username !== comment.user.username ? (
                <Button
                  color="blue"
                  backgroundColor="none"
                  onClick={handleClick}
                  icon={"./avatars/icon-reply.svg"}
                >
                  Reply
                </Button>
              ) : (
                <div className="delete-edit">
                  <Button
                    color="red"
                    backgroundColor="none"
                    icon={"./avatars/icon-delete.svg"}
                  >
                    Delete
                  </Button>
                  <Button
                    color="blue"
                    backgroundColor="none"
                    icon={"./avatars/icon-edit.svg"}
                  >
                    Edit
                  </Button>
                </div>
              )}
            </span>
          </div>
          <div className="message">
            <p>
              {comment.replyingTo
                ? `@${comment.replyingTo} ${comment.content}`
                : comment.content}
            </p>
          </div>
        </div>
      </div>
      {isOpen === true && (
        <TextBlock
          currentUser={currentUser}
          onaddReply={onaddReply}
          parentId={comment.id}
          setIsOpen={setIsOpen}
          replyingTo={comment.user.username}
        />
      )}
      {comment.replies?.length > 0 && (
        <div className="replies" style={{ marginLeft: "20px" }}>
          {comment.replies.map((replies) => (
            <MessageContent
              comment={replies}
              key={replies.id}
              currentUser={currentUser}
              onaddReply={onaddReply}
            />
          ))}
        </div>
      )}
    </>
  );
}
function TextBlock({
  currentUser,
  onaddReply,
  parentId,
  setIsOpen,
  replyingTo,
}) {
  const [message, setMessage] = useState("");

  function handleReplyClick() {
    if (message.trim() === "") return;
    const newReply = {
      id: crypto.randomUUID(),
      content: message,
      createdAt: "now",
      score: 2,
      replyingTo: replyingTo,
      user: {
        image: currentUser.image,
        username: currentUser.username,
      },
    };
    onaddReply(newReply, parentId);
    setMessage("");
    setIsOpen(false);
  }

  return (
    <div className="text-block">
      <img src={currentUser.image.png} alt="" className="image" />
      <textarea
        typeof="text"
        placeholder="write your comment"
        className="text-area"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button
        backgroundColor=" hsl(238, 40%, 52%)"
        padding="5px"
        borderRadius="5px"
        onClick={handleReplyClick}
        icon={"./avatars/icon-reply.svg"}
      >
        Send
      </Button>
    </div>
  );
}
