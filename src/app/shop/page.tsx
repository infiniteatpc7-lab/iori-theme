import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore SaaS add-ons, digital products, and templates in the Iori Shop.",
};

const products = [
  { id: 1, title: "Iori SaaS Analytics Pro", price: "$49.00", img: "https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img1.png" },
  { id: 2, title: "Cloud Automation Kit", price: "$79.00", img: "https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img2.png" },
  { id: 3, title: "Enterprise UI Bundle", price: "$99.00", img: "https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img3-1.png" },
  { id: 4, title: "Growth Marketing Playbook", price: "$29.00", img: "https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img4-1.png" },
];

export default function ShopPage() {
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <div className="row mb-40">
          <div className="col-lg-12 text-center">
            <span className="title-line line-48">Our Store</span>
            <h1 className="color-brand-1 mt-10 mb-15">Digital Products &amp; Add-ons</h1>
          </div>
        </div>
        <div className="row">
          {products.map((p) => (
            <div key={p.id} className="col-lg-3 col-md-6 mb-30">
              <div className="card-offer hover-up">
                <div className="card-image mb-15">
                  <img src={p.img} alt={p.title} className="bd-rd8 w-100" />
                </div>
                <div className="card-info">
                  <h5 className="color-brand-1 mb-10">{p.title}</h5>
                  <p className="font-md-bold color-brand-1 mb-15">{p.price}</p>
                  <Link href="/cart" className="btn btn-brand-1-full font-sm">
                    Add to Cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
