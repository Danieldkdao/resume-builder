"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";
import Img1 from "@/../public/2.png";
import Img2 from "@/../public/3.png";
import Img3 from "@/../public/4.png";
import Img4 from "@/../public/5.png";

const testimonials = [
  {
    image: Img1,
    name: "Briar Martin",
    tag: "neilstellar",
  },
  {
    image: Img2,
    name: "Avery Johnson",
    tag: "averywrites",
  },
  {
    image: Img3,
    name: "Jordan Lee",
    tag: "jordantalks",
  },
  {
    image: Img4,
    name: "Avery Johnson",
    tag: "averywrites",
  },
];

const MarqueeComponent = () => {
  return (
    <div className="flex flex-col w-full gap-10">
      <Marquee speed={60} gradient>
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="shadow-md border hover:shadow-lg border-gray-200 mx-2 p-5 rounded-xl flex flex-col w-80 h-full gap-2"
          >
            <div className="flex items-center gap-2">
              <Image
                src={item.image}
                alt="User testimonial image"
                height={40}
                className="rounded-full"
              />
              <div>
                <h1 className="text-lg">{item.name}</h1>
                <p className="text-sm text-gray-500">@{item.tag}</p>
              </div>
            </div>
            <p>
              Radiant made undercutting all of our competitors an absolute
              breeze.
            </p>
          </div>
        ))}
      </Marquee>
      <Marquee speed={60} direction="right" gradient>
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="shadow-md border hover:shadow-lg border-gray-200 mx-2 p-5 rounded-xl flex flex-col w-80 h-full gap-2"
          >
            <div className="flex items-center gap-2">
              <Image
                src={item.image}
                alt="User testimonial image"
                height={40}
                className="rounded-full"
              />
              <div>
                <h1 className="text-lg">{item.name}</h1>
                <p className="text-sm text-gray-500">@{item.tag}</p>
              </div>
            </div>
            <p>
              Radiant made undercutting all of our competitors an absolute
              breeze.
            </p>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default MarqueeComponent;
