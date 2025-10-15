import React from 'react'

const Electronics = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "50px", marginTop: "20px" }}>
      
      {/* Left side - 3 images */}
      <div>
        {Array(3).fill().map((_, index) => (
          <div key={index} style={{ marginBottom: "30px", textAlign: "center" }}>
            <img 
              src="Electronics.png" 
              alt="Electronics item" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Add to Cart</button>
              <button type="button">Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      {/* Right side - 3 images */}
      <div>
        {Array(3).fill().map((_, index) => (
          <div key={index} style={{ marginBottom: "30px", textAlign: "center" }}>
            <img 
              src="Electronics.png" 
              alt="Electronics item" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Add to Cart</button>
              <button type="button">Buy Now</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
    
}

export default Electronics
