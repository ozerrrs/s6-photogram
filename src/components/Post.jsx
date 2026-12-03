import { HandsClappingIcon } from "@phosphor-icons/react";
/* İlgili dosyadan PostComment'i import et */
import PostComment from "./PostComment";

/* PostList componentı bu componenta props olarak ne gönderiyor, incele ve kodun geri kalanını buna göre düzenle.
key={postData.id} item={postData} onClap={clapAction} */
export default function Post(/* burada ne olmalı? */ key, item, onClap) {
  return (
    <div className="post">
      <img src={item.imageUrl} /> {/* imageUrl */}
      <div className="post-header">
        <span className="post-owner">{item.username}</span> {/* username */}
        <span>&middot;</span>
        <span className="post-date">{item.timestamp}</span> {/* timestamp */}
        {/* buttona onClick ver, burada onClap'i post'un id'sini vererek kullan. */}
        <button className="post-clap"  onClick={() => onClap(key)}>
          <HandsClappingIcon />
          <span></span> {/* claps sayısı */  item.claps} 
        </button>
      </div>
      <div className="post-comments">
        {/*
          Postun comments arrayini, PostComment ve map metodu kullanarak listele.
          
          - key vermeyi unutma, değer olarak id'yi kullanabilirsin.
          - map metodu ve key kullanımını PostList dosyasından öğrenebilirsin.
          - PostComment'e props olarak 1 tane veri göndermen bekleniyor. Ne göndermelisin? sampleData'yı inceleyerek bulabilirsin.
        */}
        {item.comments.map((comment) => (  
       <PostComment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
