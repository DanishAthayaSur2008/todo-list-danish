import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TodoItem({ text, deleteTodo }) {
  const itemRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      itemRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
  }, []);

  return (
    <div className="todo-item" ref={itemRef}>
      <span>{text}</span>
      <button className="delete-btn" onClick={deleteTodo}>X</button>
    </div>
  );
}
