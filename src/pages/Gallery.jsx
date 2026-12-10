import { useState } from "react";
import Modal from "../components/Modal";

// Ilagay ang mga litrato mo sa public/images at ilista rito
const photos = [
  { id: 1, src: "images/friends.jpg", caption: "Group photo with my closest friends in SHS!"},
  { id: 2, src: "images/myself.jpg", caption: "MYSELLFF!" },
  { id: 3, src: "images/Spolarium.jpg", caption: "I try to be an aesthetic person in this one :3 with Spoliarium"  },
];

const url = (src) => `${import.meta.env.BASE_URL}${src}`;

function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="gallery">
      <h2>Documentation Gallery</h2>
      <p>Check out my pictures! It's all about me btw :DDDD.</p>

      <div className="grid">
        {photos.map((p) => (
          <figure key={p.id} className="thumb" onClick={() => setSelected(p)}>
            <img src={url(p.src)} alt={p.caption} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <>
            <img src={url(selected.src)} alt={selected.caption} className="portal-img" />
            <p>{selected.caption}</p>
          </>
        )}
      </Modal>
    </section>
  );
}

export default Gallery;