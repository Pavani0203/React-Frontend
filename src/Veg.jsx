import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchVegProducts } from "./store";
import "./Style.css";
import { toast } from "react-toastify";

function Veg() {
 
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchVegProducts());
  },[]);

  //=======================
  const{loading,vegItems,error}=useSelector((globalSate) => globalSate.veg);

  const itemsPerPage = 4;
  const totalPages = Math.ceil(vegItems.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = vegItems.slice(start, start + itemsPerPage);


  return (
    <>
      <h1 className="text-center mt-3 fw-bold veg-heading">Premium Veg Menu</h1>

      <div className="container mt-4">
        <div className="row">
          {currentItems.map((item) => (
            <div className="col-md-3 mb-4" key={item.id}>
              <div className="veg-card shadow-sm">

                <div className="veg-img-wrap">
                  <img src={item.img} alt={item.name} className="veg-img" />
                </div>

                <div className="card-body text-center">
                  <h5 className="veg-title">{item.name}</h5>

                  {/* ⭐ STAR RATING */}
                  <p className="veg-rating">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i}>
                        {i < Math.floor(item.rating)
                          ? "★"
                          : i < item.rating
                          ? "⭐"
                          : "☆"}
                      </span>
                    ))}
                    <span className="rating-number"> {item.rating}</span>
                  </p>

                  <p className="veg-price">{item.price}</p>
                  <p className="veg-desc">{item.desc}</p>

                  <button className="add-btn" onClick={() =>{ dispatch(addToCart(item));
                                                              toast.success((`${item.name} added to cart`),
                                                              {
                                                                closeOnClick:false,
                                                                autoClose:2000,
                                                                pauseOnHover:false
                                        
                                                              })}}>
                                             Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="pagination-box">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ⬅ Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`page-num ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next ➡
        </button>
      </div>
    </>
  );
}

export default Veg;
