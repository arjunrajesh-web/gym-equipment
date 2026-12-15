// Marketing imagery (Unsplash, free license). Placeholders: swap for UNI sports / Toorx photography later.
// Avoid stock shots that show another equipment brand's logo.
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const media = {
  hero: { src: u("1778828494354-9b717d36dc99"), alt: "A dark, modern gym floor lit by a single line of light" },
  configure: { src: u("1674834727206-4bc272bfd8da"), alt: "Strength racks and weight plates in a dark gym" },
  craft: { src: u("1790094180995-2b95b0680009"), alt: "A red dual-station cable machine on a gym floor" },
  spaces: [
    { src: u("1740895307943-7878df384db1"), alt: "A row of treadmills in a dimly lit gym", caption: "Cardio floor" },
    { src: u("1598289431512-b97b0917affc"), alt: "Black and red indoor cycles in a studio", caption: "Indoor cycling studio" },
    { src: u("1689877020200-403d8542d95d"), alt: "A large gym filled with machines and weights", caption: "Commercial fit-out" },
    { src: u("1734630341082-0fec0e10126c"), alt: "A row of dumbbells on a rack", caption: "Free-weight zone" },
    { src: u("1770513649465-2c60c8039806"), alt: "A wide, dark gym hall with equipment", caption: "Hotel & residential gyms" },
    { src: u("1590487988256-9ed24133863e"), alt: "A rack and dumbbells in a black-and-white home gym", caption: "Garage gym" },
  ],
};
