import { DummyData } from "../../data/Products"
function MainHeading() {
  return (
    <>
    <div className="parent">
    <div className="main-text">
        <span>We Sell Art, Not Just Fashion</span>
        <h1>All Collection</h1>
    </div>
    <div className="Available">
        <h1>{DummyData.length}</h1>
        <span>Pieces Available</span>
    </div>
    </div>
    </>
  )
}

export default MainHeading