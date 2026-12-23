interface Heroprop {
    onShopNow: ()=>void
}
function Hero({onShopNow}:Heroprop) {

    return (
        <div className="hero">
            <video muted  loop autoPlay   playsInline src="/imges\mixkit-woman-in-a-red-dress-viewed-from-below-with-the-18213-hd-ready.mp4"></video>
           <div className="image-text">
           Wear Statement Pieces
           <p>
        Limited silhouettes crafted for bold women.
      </p>
      </div>

      
      <button onClick={onShopNow}>
              Shop Now
          </button>
        </div>
    );
}
export default Hero;