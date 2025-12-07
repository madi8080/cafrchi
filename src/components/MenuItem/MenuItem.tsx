import "../MenuItem/MenuItem.css";
function MenuItem(attrs: {
  foodName: string;
  foodPrice: number;
  foodInfo: string;
  foodImg: any;
}) {
  return (
    <>
      <article className=" menu-item ">
        <img
          src={attrs.foodImg}
          alt=""
          width={250}
          height={200}
          className="himg"
        />
        <div className="food-info">
          {" "}
          <h2>همبرگر </h2>
          <p>گوشت چرخ کرده + سبزیجات</p>{" "}
        </div>
        <span>3</span>
        <div className="food-price">
          {" "}
          <strong>320000 </strong>{" "}
        </div>
      </article>

      <article className="menu-item unavailable">
        <img src={attrs.foodImg} />
        <div className="food-info">
          <h3>خوراک لوبیا</h3>
          <p> لوبیا + گوجه + روغن زیتون </p>
        </div>
        <span> 6</span>
        <div className="food-price">120000</div>
      </article>

      <article className="menu-item">
        <img src={attrs.foodImg} width={250} height={250} className="himg" />
        <div className="food-info">
          <h4>پیتزا</h4>
          <p>قارچ + گوشت + سس گوجه فرنگی</p>
        </div>
        <span>4</span>
        <div className="food-price">410000</div>
      </article>

      <article className="menu-item">
        <img src={attrs.foodImg} alt="" width={250} height={250} />
        <div className="food-info">
          <h5>سالاد سزار</h5>
          <p> کاهو + مرغ گریل + سس سیر</p>
        </div>
        <span>4</span>
        <div className="food-price">150000</div>
      </article>

      <article className="menu-item">
        <img src={attrs.foodImg} alt="" width={250} height={250} />
        <div className="food-info">
          <h6> پاستا آلفردو</h6>
          <p>مرغ + سس قارچ + سبزیجات </p>
        </div>
        <span>2</span>
        <div className="food-price">380000</div>
      </article>
    </>
  );
}

export default MenuItem;
