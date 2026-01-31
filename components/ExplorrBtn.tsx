'use client';
import Image from "next/image";

const ExplorrBtn = () => {
  return (
    <div>
      <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => console.log("Button clicked")}>
        <a href="#event">
            Explore Events
            <img src="/icons/arrow-down.svg" alt="arrow down" width={24} height={24 }/>
        </a>
      </button>
    </div>
  )
}

export default ExplorrBtn
