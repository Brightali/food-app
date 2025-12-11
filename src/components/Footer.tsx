export const Footer = () => {
  return (
    <div className="bg-foreground ">
      <div className="inner-frame py-14 text-white text-sm flex flex-col md:flex-row justify-between">
        <div className="tracking-wider">
          <h2 className="font-semibold text-lg">Opening Hours</h2>
          <p className="leading-6">
            Mondays - Saturdays: 9:00AM - 10:30PM <br />
            Sundays: 11:00AM - 10:30PM
          </p>

          <h2 className=" font-semibold text-lg mt-4">Contact Us</h2>
          <p className="leading-6">
            email@gmail.com <br />
            08134559483
          </p>
        </div>
      </div>
    </div>
  );
};
