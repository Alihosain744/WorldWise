import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>About WorldWide.</h2>
          <p>
            Travel isn't just about destinations, it's about the stories,
            memories, and experiences you collect along the way. Our app is
            designedto help you capture every step of your journey and turn your
            travels into a visual story.
          </p>
          <p>
            With intuitive world map, you can log every places you 've visited.
            from major cities to hidden gems. Add notes to each location,
            creating a digital passport that grows with every trip
          </p>
        </div>
      </section>
    </main>
  );
}
