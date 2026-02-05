
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchDesertProducts, addToCart } from './store';
import "./Style.css";

function Deserts() {
  const dispatch = useDispatch();

  // ✅ Redux state
  const { loading, desertItems, error } = useSelector(state => state.desert);

  // ✅ Fetch deserts from backend on mount
  useEffect(() => {
    dispatch(fetchDesertProducts());
  }, [dispatch]);

  // Pagination
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(desertItems.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = desertItems.slice(start, start + itemsPerPage);

  // Render star rating
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i}>
        {i < Math.floor(rating) ? "★" : i < rating ? "⭐" : "☆"}
      </span>
    ));
  };

  if (loading) return <h2 className="text-center mt-5">Loading deserts...</h2>;
  if (error) return <h2 className="text-center mt-5 text-danger">{error}</h2>;

  return (
    <>
      <h1 className="text-center mt-3 fw-bold veg-heading">Deserts</h1>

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
                  <p className="veg-rating">
                    {renderStars(item.rating)}
                    <span className="rating-number"> {item.rating}</span>
                  </p>
                  <p className="veg-price">{item.price}</p>
                  <p className="veg-desc">{item.desc}</p>
                  <button className="add-btn" onClick={() => dispatch(addToCart(item))}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="pagination-box text-center mb-4">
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

export default Deserts;
