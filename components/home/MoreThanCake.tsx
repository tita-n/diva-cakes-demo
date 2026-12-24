import Link from "next/link";

export default function MoreThanCake() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="split reverse">
          <div className="split-img">
            <img src="https://www.codebuff.com/api/v1/generate-image/b773d536-3676-44ef-809b-603ac476e71e.jpg" alt="Banana loaf and muffins with milk on a wooden table" loading="lazy" />
          </div>
          <div className="split-copy">
            <span className="eyebrow">More than cake</span>
            <h2>Cupcakes, loaves & small chops too</h2>
            <p>
              Add cupcakes, cake in a can, banana loaves, muffins, cake slices or small chops to
              any order. Great for office treats, party favours and gifting.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/cakes/cupcakes" className="btn btn-outline btn-sm">
                Cupcakes
              </Link>
              <Link href="/cakes/cake-in-a-can" className="btn btn-outline btn-sm">
                Cake in a Can
              </Link>
              <Link href="/cakes/banana-loaves" className="btn btn-outline btn-sm">
                Banana Loaves
              </Link>
              <Link href="/cakes/small-chops" className="btn btn-outline btn-sm">
                Small Chops
              </Link>
              <Link href="/cakes/muffins" className="btn btn-outline btn-sm">
                Muffins
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
