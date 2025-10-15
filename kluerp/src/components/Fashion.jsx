import React from 'react'

const Fashion = () => {
  return (
     <div style={{ display: "flex", justifyContent: "center", gap: "50px", marginTop: "20px" }}>
      
      {/* Left side - 3 images */}
      <div>
        {Array(3).fill().map((_, index) => (
          <div key={index} style={{ marginBottom: "30px", textAlign: "center" }}>
            <img 
              src="Fashion.png" 
              alt="Fashion item" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Buy Now</button>
              <button type="button">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      {/* Right side - 3 images */}
      <div>
        {Array(3).fill().map((_, index) => (
          <div key={index} style={{ marginBottom: "30px", textAlign: "center" }}>
            <img 
              src="Fashion.png" 
              alt="Fashion item" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Buy Now</button>
              <button type="button">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Fashion
