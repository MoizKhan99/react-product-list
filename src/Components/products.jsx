function ProductList({ product }) {
    const { name, price, quantity, category, image, description } = product;
    console.log(name, price, quantity, category, image, description)
    return (
        <div className="card">
            <img src={image} alt={name} className="card-image" />
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p className="card-description">{description}</p>
                <p className="card-price">₹{price}</p>
                <p className="card-meta">Category: {category}</p>
                <p className="card-meta">In stock: {quantity}</p>
            </div>
        </div>
    )
}

export default ProductList