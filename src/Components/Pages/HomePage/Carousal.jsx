import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { CarousalData } from './CarousalData.js';

const Carousel = () => {
    const items = CarousalData.map((item) => (
        <img
            src={item.image}
            alt={item.alt}
            className="block h-64 w-full object-cover object-center md:h-96"
            key={item.image}
        />
    ));

    return (
        <div className="relative w-full overflow-hidden">
            <AliceCarousel
            items={items}
            disableButtonsControls
            autoPlay
            autoPlayInterval={4000}
            infinite
        />
        </div>
    );
};

export default Carousel;
