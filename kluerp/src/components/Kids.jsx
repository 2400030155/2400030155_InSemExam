import React from 'react'

const Kids = () => {
  return (
     <div style={{ display: "flex", justifyContent: "center", gap: "50px", marginTop: "20px" }}>
      
      {/* Left side - 3 images */}
      <div>
        {Array(3).fill().map((_, index) => (
          <div key={index} style={{ marginBottom: "30px", textAlign: "center" }}>
            <img 
              src="Toys.png" 
              alt="Toy" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Buy now</button>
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
              src="Toys.png" 
              alt="Toy" 
              style={{ width: "200px", height: "200px" }} 
            />
            <div style={{ marginTop: "10px" }}>
              <button type="button" style={{ marginRight: "10px" }}>Buy now</button>
              <button type="button">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Kids
