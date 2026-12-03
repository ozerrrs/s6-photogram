/* Post componentından buraya neleri props olarak gönderdin? Onları burada kullan. */
export default function PostComment(props) {
  const { comment } = props;
  /* yorum sahibinin adı ve yorumu props'tan kullanılmalı */

  return (
    <p className="post-comment">
      <span>{comment.username}</span> {/* comment.username */}
      <span className="sep">&middot;</span>
      <span>{comment.text}</span> {/* comment.text */}
    </p>
  );
}
